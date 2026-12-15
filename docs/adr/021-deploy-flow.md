# ADR-021: Deploy Flow — GitHub Actions + Status Polling

**Status:** Accepted, amended by [ADR-031](031-read-only-build-deploy-recording.md)
**Date:** 2026-04

## Context

Publishing a post or project requires rebuilding the static site (Vite + prerender) and deploying to Cloudflare Pages. Needed a way to trigger this from the editor and track deployment status.

## Decision

Use GitHub Actions `repository_dispatch` to trigger the deploy workflow, and poll the GitHub API for status.

### Flow

1. Author clicks Publish → `PUT /api/posts/:slug/publish`
2. Backend sets `status = 'published'`, `published_at = now()`, then `triggerDeploy()` (`src/api/deploy-trigger.ts`) fires `repository_dispatch` and opens the `deployments` row
3. Editor polls `GET /api/deploy/status` every 5s
4. Backend queries GitHub API for latest workflow run created after the trigger _(superseded by [ADR-031](031-read-only-build-deploy-recording.md): the status is the latest `deployments` row, written by `scripts/record-deploy.ts`)_
5. Maps run status: `queued` → building, `in_progress` → deploying, `completed` → success/failure
6. Editor shows spinner on deploying items, disables Save/Publish buttons

### Which writes rebuild (2026-11 amendment)

Content lives in Turso while the public site is prerendered at build time, so a write only becomes visible once the workflow runs. `triggerDeploy()` is therefore called from the API, on every write that changes what is public:

| Write                                                                                               | Rebuilds                                                                                       |
| --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| posts/projects `publish`, `unpublish`, `batch/publish`, `batch/unpublish`, `batch/delete`, `DELETE` | always                                                                                         |
| projects `PUT /reorder`                                                                             | always (portfolio order is on the public page)                                                 |
| pages `PUT`                                                                                         | only when the body carries `status` — the publish toggle; the 1s autosave does not             |
| albums `POST`/`PUT`/`DELETE`                                                                        | create only when `status = 'published'`; update/delete always (modal submits, no autosave)     |
| photos `PUT`/`DELETE`                                                                               | PUT only when the body carries `status` (the edit modal); the thumbnail backfill loop does not |
| posts/projects/pages `PUT` autosave, photo uploads, `POST /:id/reupload`                            | never — press the Deploy FAB                                                                   |

Editor autosave deliberately stays out: it fires on a debounce while typing, and a dispatch per pause would queue a build per keystroke break. The `published_snapshot` diff marks the row as having unpublished changes, and the Publish/Update button goes through `publish`, which does rebuild.

A rejected dispatch never fails the save — the content is already committed, so the route returns `200` with `deploy: { ok: false, code, ... }` and the FAB remains the manual path. `<deploy-fab>` polls `GET /api/deploy/status` every 15s while idle, so a build started by any admin page shows up on every admin page.

### Deployments Table

```sql
CREATE TABLE deployments (
  id TEXT PRIMARY KEY,
  triggered_by TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'building',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

### Key Design Choices

- Post set to `published` immediately (not `publishing`) so the build includes it
- Deploy status tracked in `deployments` table, not on the post itself
- Unpublished changes tracked via `published_at` column — `*` indicator derived from content comparison, not timestamps
- `beforeunload` warning when unpublished changes exist
- Resume polling on editor load for in-progress deployments

### Env Vars

- `GH_DEPLOY_TOKEN` — GitHub PAT with `repo` scope for `repository_dispatch`

## Consequences

- Deploy takes 1-2 minutes (GitHub Actions build + CF Pages deploy)
- `repository_dispatch` requires the trigger to be on the default branch
- Single deploy per publish/unpublish — batch operations trigger one deploy; a burst of dispatches is collapsed by the workflow's `concurrency.cancel-in-progress`, and the newest `deployments` row is what `/api/deploy/status` reports
- Polling stops after terminal state (success/failure) or on error
