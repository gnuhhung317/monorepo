/**
 * Deploy routes — trigger the deploy workflow and read its recorded status.
 * POST /deploy        → repository_dispatch with the new deployment id
 * GET  /deploy/status → latest deployment row (written by scripts/record-deploy.ts)
 */

import { Hono } from "hono";
import type { Env } from "../index.js";
import { triggerDeploy } from "../deploy-trigger.js";

export const deploy = new Hono<Env>()

  // Trigger deploy manually
  .post("/", async (c) => {
    const result = await triggerDeploy(c.get("db"), c.env.GH_DEPLOY_TOKEN, c.get("userEmail"));

    if (!result.ok) {
      if (result.code === "not_configured") return c.json({ error: result.error }, 500);
      return c.json({ error: result.error, status: result.status, message: result.message }, 502);
    }

    return c.json({ ok: true, deploymentId: result.deploymentId });
  })

  // Latest deployment status — the deploy workflow records the outcome
  .get("/status", async (c) => {
    const result = await c
      .get("db")
      .execute("SELECT id, status, created_at FROM deployments ORDER BY created_at DESC LIMIT 1");
    const row = result.rows[0];
    if (!row) return c.json({ status: "none", message: "no deployments" });
    return c.json({
      deploymentId: row.id as string,
      status: row.status as string,
      createdAt: row.created_at as string,
    });
  });
