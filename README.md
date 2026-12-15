# monorepo — portfolio of Bùi Đức Hùng

This is a fork of the Maneki Technology design-system monorepo by Kien Nguyen. `packages/*` (the Web Component design system, charts, layouts) and `apps/catalog/` are that upstream MIT-licensed work, unmodified in intent and credited in `LICENSE`; what this fork owns is `apps/blog/` — the backend-flavoured portfolio running at **[portfolio.marcus.id.vn](https://portfolio.marcus.id.vn)**.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

🐱 **[Browse the upstream Visual Catalog](https://ui.maneki.tech)**

---

## Toolchain

- [proto](https://moonrepo.dev/proto) — version pinning (Node 22.16.0, Moon 2.2.1)
- [Moon](https://moonrepo.dev/moon) — task runner and build orchestration
- npm workspaces — package linking

---

## Structure

```
monorepo/
├── .prototools              # node 22.16.0, moon 2.2.1
├── .moon/                   # Moon workspace + toolchain config
├── docs/                    # ADRs + lessons learned
├── shared/                  # Dev aliases for cross-package HMR
├── package.json             # npm workspaces root
├── packages/
│   ├── foundation/          # Design tokens (@maneki/foundation)
│   ├── ui-components/       # 78 Web Components (@maneki/ui-components)
│   ├── charts/              # 11 SVG chart components (@maneki/charts)
│   ├── grid-layout/         # Drag/resize grid layout (@maneki/grid-layout)
│   └── flex-layout/         # Panel-based flex layout (@maneki/flex-layout)
├── apps/
│   ├── catalog/             # Visual catalog + Playwright tests (@maneki/catalog)
│   └── blog/                # Full-stack blog + portfolio (@maneki/blog)
```

---

## Packages

| Package         | npm name                | Description                                                                                                                                                                           |
| --------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `foundation`    | `@maneki/foundation`    | Design tokens: 131 colors, semantic tokens, typography, spacing, elevation, breakpoints, dark theme, shape, token constants                                                           |
| `ui-components` | `@maneki/ui-components` | 78 Web Components: primitives, form controls, data display, navigation, disclosure, menus, overlays, tabs, calendar, datetime picker, list, tree, steps, progress, carousel, and more |
| `charts`        | `@maneki/charts`        | 11 SVG chart Web Components: bar, line, pie, radar, scatter, polar, stacked bar, horizontal bar, stacked horizontal bar, multi-line, multitype                                        |
| `grid-layout`   | `@maneki/grid-layout`   | Zero-dep drag/resize grid layout (3 components, 220 tests)                                                                                                                            |
| `flex-layout`   | `@maneki/flex-layout`   | Panel-based flex layout for dashboard-style interfaces (3 components, 50 tests)                                                                                                       |

### Apps

| App       | Description                                                                                                                                                                                                                                                                      |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `catalog` | Visual catalog for all design system packages. 56 pages, 242 Playwright cases across desktop and mobile Chromium. Lazy-loaded pages, History API routing, PWA, theme switcher.                                                                                                   |
| `blog`    | Full-stack blog + portfolio. Hono API + Turso DB, CF Pages Functions, static prerendering, admin system (`/admin` hub, editor, gallery, pages editor), AI review/brainstorm panels (Claude via CF AI Gateway), photography management, deploy trigger, History API routing, PWA. |

Blog signature transitions capture rendered typography and animate to the final page layout without delayed scale or width changes. The 26 Playwright signature tests cover both directions, header sizing, stroke scaling, reduced motion, and interrupted navigation (`cd apps/blog && npx playwright test`). They anchor on `/portfolio`, never on a content-dependent route, so an empty database still runs them.

CI builds and tests packages without database credentials. The blog browser job uses a read-only Turso token to build and prerender the site, then runs Playwright against the production preview server. Both blog workflows fail in the first minute with an explicit message if `TURSO_URL` or the read-only token is missing, because every blog build reads Turso — an empty table is fine, an unreachable database is fatal.

Tooling security updates are locked in `package-lock.json`; PWA 2 supports Vite 8. Keep the Playwright container image in `.github/workflows/blog-test.yml` aligned with the locked `@playwright/test` version.

This fork deploys only the blog. The catalog's deploy and visual-regression workflows were removed rather than left failing: every push touching `packages/ui-components|foundation|grid-layout|flex-layout|charts` triggered a catalog deploy that needs secrets this repository does not have, so those runs were red by construction and burned runner minutes on an app that is not shipped here. The catalog still builds and tests locally (`moon run catalog:build`, `moon run catalog:test-visual`).

The remaining development-only audit exception is `braces@3.0.3` ([GHSA-vfj7-8cjw-p6xm](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm)), for which no patched release is published. It enters through Stylelint and lint-staged and produces six audit entries (`braces`, `micromatch`, `fast-glob`, `globby`, `stylelint`, `lint-staged`). These tools process repository-controlled glob patterns, rather than production requests. Updating Stylelint still retains the affected chain; the replacement in lint-staged 17 requires a newer Node version than the repository pins. Do not apply audit's suggested downgrade to Stylelint 7.

`moon run blog:build` runs the same prerendered build as `npm run build` and never uses Moon's artifact cache, since published content is loaded from Turso during the build.

---

## Getting Started

```bash
# Install toolchain
proto use

# Install dependencies
npm install

# Build all packages
moon check --all

# Run tests for a specific package
moon run foundation:test
moon run ui-components:test
moon run grid-layout:test
moon run flex-layout:test
moon run charts:test

# Visual catalog (dev)
moon run catalog:dev

# Blog (dev)
moon run blog:dev
```

---

## Running the portfolio (`apps/blog`)

Build-time requirements — the blog's Vite plugins read Turso during `vite build`, so a build with no reachable database dies halfway:

| Secret                                          | Used by                                                              |
| ----------------------------------------------- | -------------------------------------------------------------------- |
| `TURSO_URL`                                     | build + Functions + prerender                                        |
| `TURSO_READ_ONLY_AUTH_TOKEN`                    | `deploy-blog.yml`, `blog-test.yml` (build)                           |
| `TURSO_AUTH_TOKEN` (read-write)                 | `record-deploy.ts` (writes the deploy row)                           |
| `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` | Pages deploy                                                         |
| `GH_DEPLOY_TOKEN`                               | Pages env — `repository_dispatch` for publishing + the deploy button |

Pages environment must be set for **Production and Preview** both: a deploy with `--branch=<name>` produces a Preview deployment, and a Preview without these env vars serves a 500 on `/api`.

Never set `DEV_AUTH_BYPASS` in the cloud — it disables JWT verification outright (`src/api/middleware/auth.ts`).

Local work without a database:

```bash
cd apps/blog
TURSO_URL="file:./.dev.db" npm run migrate
TURSO_URL="file:./.dev.db" npm run seed    # pages + projects from the CV, idempotent
TURSO_URL="file:./.dev.db" npm run build
```

**Editing content in `/admin` saves to Turso immediately, but the public site changes only on the next build.** Posts, projects and pages are baked into the bundle and into `dist/*.html` at build time. Publishing, unpublishing, deleting and reordering call the deploy workflow for you; a plain autosave does not (it would queue a build per keystroke pause), so use the deploy FAB after editing a published post, uploading photos, or pushing to `main`. Also note that `<title>` and `og:description` come from route metadata in source, not from the `pages.description` column — the Description field in `/admin/pages` does not change social previews.

`/photography` and `/map` stay reachable in code but have no nav link and no sitemap entry while the photo tables are empty; the first published photo re-adds both.

The signature font is a subset of Dancing Script 700 (SIL Open Font License 1.1, text in `apps/blog/public/fonts/OFL.txt`). After changing `SITE_TITLE`, regenerate it or the hero renders tofu:

```bash
python apps/blog/public/fonts/subset-signature-font.py "Bùi Đức Hùng"
```

The script fetches only the glyphs it needs, writes `Signature-subset.woff2`, and exits non-zero listing any character the typeface cannot draw.

---

## Conventions

- Web Components with Shadow DOM, CSS custom properties
- CSS prefixes per package: `--fd-*`, `--ui-*`, `--grid-*`, `--flex-*`, `--chart-*`
- TypeScript strict mode, ES2022 target
- Tests co-located: `foo.ts` → `foo.test.ts`
- Moon tasks in kebab-case: `build`, `test`, `test-watch`, `dev`, `test-visual`
- Dark theme via `[data-theme]` attribute on `:root`
- Architectural Decision Records in `docs/adr/`

---

## License

MIT — see [LICENSE](LICENSE). The design-system packages and visual catalog remain the upstream author's work; the fork's content and pipeline are licensed alongside them with both notices preserved.

The signature font is separately licensed: `apps/blog/public/fonts/Signature-subset.woff2` is a subset of Dancing Script under the SIL Open Font License 1.1 ([OFL.txt](apps/blog/public/fonts/OFL.txt)), and is **not** MIT. See [apps/blog/public/fonts/README.md](apps/blog/public/fonts/README.md).
