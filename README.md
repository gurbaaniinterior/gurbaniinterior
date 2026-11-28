# Gurbani Interiors — Phase 0

Local foundation only, prepared 27 November 2026. No production website, cloud resources, accounts, deployment or external repository created. Start with [the Phase 0 report](docs/PHASE_0_REPORT.md).

## Local commands

Node 24 LTS and npm are required. On Windows use `npm.cmd`; do not change global execution policy.

```powershell
npm.cmd ci
npm.cmd run check
npm.cmd run build
npm.cmd test
npm.cmd run lint
node scripts/seed-poc.mjs
npm.cmd run poc
```

`poc` uses Wrangler local emulation, a synthetic D1 row and R2 text object. No credentials needed. Resource IDs are deliberately nonproduction. There is no deploy command. Admin always returns 403. `src/pages/index.astro` is a noindex technical fixture, not the intended design.

Copy `.env.example` to `.env.local` and `.dev.vars.example` to `.dev.vars` only when absent. Both local files are ignored. Do not put production secrets in either. Local bindings are declared in `wrangler.jsonc`.

## Repository map

| Path                 | Purpose                                                      |
| -------------------- | ------------------------------------------------------------ |
| `docs/`              | Architecture, research, risks, owner questions, phase report |
| `src/pages/`         | Static build fixture only                                    |
| `worker/`            | Hono local proof; no business API                            |
| `migrations/`        | Synthetic local proof migration                              |
| `scripts/`           | Local proof, media tools, acquisition, storage checks        |
| `tests/`             | Storage/hash/path guard tests                                |
| `.github/workflows/` | Quality checks; no deployment or account connection          |

Originals, captions, rights ledgers, exports and client records live outside this checkout. See [media instructions](docs/MEDIA_PIPELINE.md). Optimised media is external too; no binary media is tracked. The business must own production accounts. Phase 1 requires review of this foundation first.

## Phase 1B local prototype

From this checkout, run `npm.cmd run build`, then `npm.cmd run preview`.
Open http://localhost:4321/ . Preview binds loopback only and includes gzip plus the same noindex/CSP restrictions used for the prototype assets. Stop with Ctrl+C.

With preview running: `npm.cmd run qa:frontend` runs Edge/Playwright responsive, route, interaction and axe checks; `npm.cmd run qa:lighthouse` captures three mobile Lighthouse runs. These are dev-only tools. See docs/PHASE_1B_REPORT.md for screenshots, actual results and review gates. No deployment or live submissions are enabled.
