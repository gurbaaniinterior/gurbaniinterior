# Static Cloudflare review deployment

The default `wrangler.jsonc` deploys only Astro's `dist/` assets as
`gurbaniinterior`. No application Worker entry point, D1/R2 bindings,
placeholder database ID or environment variables. Existing optimised media stays
in `public/` and is copied by Astro. No new storage service or billing is required
by this configuration. `wrangler.preview.jsonc` remains a compatibility alias.

Cloudflare Workers Builds settings (repository root):

- Worker name: `gurbaniinterior`
- Build command: `npm run build`
- Deploy command, only after approval: `npx wrangler deploy`
- Validation command: `npx wrangler deploy --dry-run`
- Remove older deploy-command overrides selecting the local configuration.
- Leave automatic deployments disabled until owner approval.

Windows verification:

```powershell
npm.cmd run build
npx.cmd wrangler deploy --dry-run
```

`auto-trailing-slash` preserves canonical HTML routing; `404-page` serves the
custom `404.html` with HTTP 404. Shared CSP/security/noindex headers are copied
unchanged from `public/_headers`; HTML noindex remains enabled.

## Review access gate

Both deployment configs keep `workers_dev: false`, `preview_urls: false` and
`routes: []`. No review URL is activated. Noindex is not access control.
Before any approved deployment, inspect account-side existing routes, custom
domains and version/deployment URLs; repository configuration alone cannot
verify those settings. Configure Cloudflare Access for the entire chosen review
hostname with an explicit reviewer allowlist and no bypass policy, then separately
approve enabling that hostname. Verify unsigned requests cannot retrieve HTML or
media, an allowed reviewer can sign in, an unlisted reviewer is denied, and
alternate hostnames do not expose assets. Access setup, live bypass checks and
publication remain pending approval/account access. No cloud settings changed.

## Local fixtures and future backend

`wrangler.local.jsonc` preserves the existing local-only D1/R2 proof. Never
deploy it. `npm run dev:worker`, `node scripts/seed-poc.mjs` and `npm run poc`
select it explicitly and use local emulation. No cloud database or bucket is
created. CI seeds only local fixtures; its dry run uses the default static
configuration. Ignored docs, AI skills and environment files are not CI build inputs.

Supabase Free is the preferred future database and authentication provider,
superseding earlier proposed production D1/R2 backend choices. Planning only:
no SDK, account, credentials, connection, schema or authentication implementation.
Reassess free-tier limits and security requirements when backend work is
separately authorised; no paid service is approved.

References: [static routing and custom 404](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/),
[review URL access controls](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/).
