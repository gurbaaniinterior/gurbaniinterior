# Static Cloudflare preview

Use `wrangler.preview.jsonc` for the unapproved Astro preview. The existing
`wrangler.jsonc` remains the local D1/R2 fixture configuration.

Cloudflare Workers Builds settings (repository root):

- Build command: `npm run build`
- Deploy command, only after owner approval: `npx wrangler deploy --config wrangler.preview.jsonc`
- Dry-run command: `npm run preview:dry-run`
- Worker name: `gurbaniinterior`

Replace the default `npx wrangler deploy` in Cloudflare Workers Builds with the
explicit deploy command above. The default selects the local fixture config.
If non-production branches are enabled, their deploy command must also explicitly
select `wrangler.preview.jsonc`; leave automatic deployments disabled until approved.

Windows equivalents:

```powershell
npm.cmd run build
npx.cmd wrangler deploy --config wrangler.preview.jsonc --dry-run
# Only after deployment approval:
npx.cmd wrangler deploy --config wrangler.preview.jsonc
```

Workers Static Assets serves `dist/` with canonical directory trailing slashes
and `404.html` for unknown paths. No application entry point, D1/R2 binding,
local environment variables or fixture API is deployed. `public/_headers` is
copied into `dist/` by Astro; CSP, security headers and `X-Robots-Tag` remain
in force, alongside HTML noindex metadata.

Privacy is closed by default: `workers_dev: false`, `preview_urls: false`, and
`routes: []`. No publicly accessible review URL is enabled by this configuration.
Before sharing a hostname, configure and verify Cloudflare Access protection,
then separately approve the required routing change. Noindex is not access control.
Existing account-side exposure or Access policies have not been inspected or changed.
No deployment or push was performed.

Verification: 29-page build and deployment dry run passed; Wrangler reported
116 asset files and no bindings. Actual local Wrangler CLI responses preserved
headers/noindex on normal pages and custom 404s, including excluded API/admin
paths. The temporary verification server was stopped.

An isolated source copy without docs, AI skills or environment files passed
check, lint, four tests, build, local-only fixture seed/proof and preview dry run.
Installed dependencies were reused; a fresh npm install, network audit, history
secret scan and hosted GitHub Actions run were not repeated. CI does not import
docs or AI skills. The obsolete zero-client-script proof assertion was replaced
with checks for crawlable main/heading HTML. CI now also runs the preview dry run.
Commit the new configuration together with these CI/proof changes when approved;
ignored documentation is not a build input.

References: [static routing](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/),
[asset headers](https://developers.cloudflare.com/workers/static-assets/headers/),
[workers.dev access](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/).
