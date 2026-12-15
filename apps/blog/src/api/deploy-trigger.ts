/**
 * GitHub deploy trigger — shared by the manual deploy endpoint and every route
 * whose write changes what the prerendered public site serves.
 *
 * A Turso-only change is invisible until the next build, so publishing has to
 * fire the same `repository_dispatch` the deploy workflow listens for
 * (.github/workflows/deploy-blog.yml) and open the `deployments` row that
 * scripts/record-deploy.ts later closes.
 */

import type { Client } from "@libsql/client";

const REPO = "gnuhhung317/monorepo";

export type DeployTriggerResult =
  | { ok: true; deploymentId: string }
  | {
      ok: false;
      code: "not_configured" | "dispatch_failed";
      error: string;
      status?: number;
      message?: string;
    };

export async function triggerDeploy(
  db: Client,
  ghToken: string | undefined,
  email: string,
): Promise<DeployTriggerResult> {
  const deployId = `gh-${Date.now().toString(36)}`;

  if (!ghToken) return { ok: false, code: "not_configured", error: "GH_DEPLOY_TOKEN not configured" };

  try {
    const response = await fetch(`https://api.github.com/repos/${REPO}/dispatches`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${ghToken}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "hung-portfolio",
      },
      body: JSON.stringify({ event_type: "deploy-blog", client_payload: { deploy_id: deployId } }),
    });
    if (!response.ok) {
      return {
        ok: false,
        code: "dispatch_failed",
        error: "GitHub dispatch failed",
        status: response.status,
        message: await response.text(),
      };
    }
  } catch {
    return { ok: false, code: "dispatch_failed", error: "GitHub dispatch failed" };
  }

  await db.execute({
    sql: "INSERT INTO deployments (id, triggered_by, status) VALUES (?, ?, 'building')",
    args: [deployId, email],
  });

  return { ok: true, deploymentId: deployId };
}
