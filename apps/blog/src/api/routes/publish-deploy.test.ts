import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import app from "../index.js";

const dbExecute = vi.hoisted(() => vi.fn());
vi.mock("../db/client.js", () => ({ createDb: () => ({ execute: dbExecute }) }));

const env = {
  DEV_AUTH_BYPASS: "1",
  GH_DEPLOY_TOKEN: "test-token",
  TURSO_URL: "file:unused",
  TURSO_AUTH_TOKEN: "unused",
};

const sqlLogs = (): string[] => dbExecute.mock.calls.map((call) => (call[0] as { sql: string }).sql);

const putJson = (path: string, body: unknown, requestEnv = env) =>
  app.request(
    path,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    },
    requestEnv,
  );

beforeEach(() => {
  dbExecute.mockResolvedValue({ rows: [] });
});

afterEach(() => {
  vi.unstubAllGlobals();
  dbExecute.mockReset();
});

describe("content publish triggers a rebuild", () => {
  it("publishing a post dispatches the deploy workflow", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await putJson("/api/posts/hello/publish", { title: "Hello" });
    const data = (await response.json()) as { deploy: { ok: boolean; deploymentId: string } };

    expect(response.status).toBe(200);
    expect(data.deploy.ok).toBe(true);
    expect(fetchMock.mock.calls[0][0]).toBe("https://api.github.com/repos/gnuhhung317/monorepo/dispatches");
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).client_payload).toEqual({ deploy_id: data.deploy.deploymentId });
    expect(sqlLogs()).toContain("INSERT INTO deployments (id, triggered_by, status) VALUES (?, ?, 'building')");
  });

  it("keeps the saved content when GitHub rejects the dispatch", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Bad credentials", { status: 401 })));

    const response = await putJson("/api/posts/hello/publish", { title: "Hello" });
    const data = (await response.json()) as { ok: boolean; deploy: { ok: boolean; code: string } };

    expect(response.status).toBe(200);
    expect(data.ok).toBe(true);
    expect(data.deploy).toMatchObject({ ok: false, code: "dispatch_failed" });
    expect(sqlLogs()[0]).toContain("UPDATE posts SET");
    expect(sqlLogs()).not.toContain("INSERT INTO deployments (id, triggered_by, status) VALUES (?, ?, 'building')");
  });

  it("treats a missing token as a warning, not a failed save", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const response = await putJson("/api/posts/hello/unpublish", {}, { ...env, GH_DEPLOY_TOKEN: "" });
    const data = (await response.json()) as { deploy: { ok: boolean; code: string } };

    expect(response.status).toBe(200);
    expect(data.deploy).toMatchObject({ ok: false, code: "not_configured" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rebuilds on a page publish toggle but not on a page autosave", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);

    await putJson("/api/pages/about", { content: "draft text" });
    expect(fetchMock).not.toHaveBeenCalled();

    const response = await putJson("/api/pages/about", { status: "published" });
    const data = (await response.json()) as { deploy: { ok: boolean } };

    expect(data.deploy.ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledOnce();
  });
});
