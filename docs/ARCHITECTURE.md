# Architecture

Status: locally validated foundation; production design requires owner review. Research date: 2026-11-27.

One domain and one content model. Astro emits static crawlable pages. The same project URLs and semantic content serve both layouts; responsive CSS provides an original social feed on mobile and editorial portfolio on desktop. React islands are reserved for interactions that justify hydration. Never render two complete interactive trees or fetch both device media sets. Use `<picture>`, `srcset`, media queries and lazy video sources.

```mermaid
flowchart LR
  Browser --> Static[Astro static HTML / Workers Assets]
  Browser --> API[Hono API / Worker]
  API --> D1[(D1 content and enquiries)]
  Browser --> Media[Public optimised media on R2 custom domain]
  Admin --> Access[Access and MFA identity provider]
  Access --> API
  Originals[External owner originals] --> Local[Sharp and FFmpeg locally]
  Local --> Review[Rights / quality / budget review]
  Review --> Media
  D1 --> Export[Versioned sanitised content snapshot]
  Export --> Build[Astro build / validation]
  Build --> Static
```

Use Workers Static Assets with `run_worker_first` limited to `/api/*` and `/admin/*`. Static traffic should avoid Worker invocation quotas. Static project pages are generated from a public-only versioned content snapshot, never from live browser SQL. No Astro Cloudflare SSR adapter is required initially. Native D1 prepared statements precede adopting an ORM. R2 remains inactive until explicit billing-risk review; a small approved image set can initially fit static assets. Private documents never share a public bucket.

## Publishing design (not implemented)

Admin saves a draft revision in D1 with audit identity; a release captures an immutable public content snapshot. A server-only, narrowly scoped build trigger queues one build (debounced; one active release). CI validates schema, rights, asset references, SEO and links, then builds the snapshot. Deployment success records release/deployment IDs and the published revision. Public interactions check published project IDs, not drafts.

On build failure keep previous public release live; mark failed status and retry idempotently with the same snapshot. Avoid claiming success before deployment finishes. Never expose a deploy hook in the browser. Serialize releases to prevent an older build overtaking a newer one. Roll back Worker/assets and published content pointer together; expand/contract DB migrations remain backward compatible. Record job/revision status and reconciliation for a deployment succeeded but callback failed case. No live admin, release queue or cloud integration exists in Phase 0.

## Capacity model and verified limits

Visitor totals alone do not predict cost. At 20,000/month, assume 10 API calls/visitor = 200,000/month (~6,667/day average), 20 indexed rows/API = 4 million rows/month, 2 writes/visitor = 40,000/month. Test at 10x average daily traffic and bound abuse; one burst may exhaust a daily quota even when monthly averages fit. Feed assets must remain static/cacheable. Likes/comments can change this model materially.

| Product                          | Current free allowance / constraint                                                                                                      | Response                                                                                                                                                          |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Workers                          | 100,000 requests/day, 10 ms CPU/request, 128 MB; current documented script-size limit 64 MiB; 1-second startup                           | No SSR/media transforms; measure deployed JWT + D1 CPU before launch                                                                                              |
| Static Assets                    | Free/unlimited asset requests; 20,000 files/version, 25 MiB/file                                                                         | Count files in CI; preserve immutable hashed assets across releases; R2 for larger/ranged video                                                                   |
| D1                               | 10 DB/account; 500 MB/DB, 5 GB/account; 5 million rows read/day; 100,000 written/day                                                     | Indexed queries, pagination, small text records; writes to indexes count too                                                                                      |
| D1 recovery                      | 7-day Time Travel on Free                                                                                                                | Encrypted independent exports plus restoration drills                                                                                                             |
| R2 Standard                      | 10 GB-month; 1 million Class A and 10 million Class B/month; free egress                                                                 | Proposed total account ceiling 8 decimal GB including private files/backups; cache and monitor operations                                                         |
| R2 overage                       | $0.015/GB-month, $4.50/million A, $0.36/million B; units rounded up                                                                      | Billable usage service, not a guaranteed zero-bill service; never activate in Phase 0                                                                             |
| Access                           | Free plan up to 50 users                                                                                                                 | Owner + named admins, MFA at IdP; export audit events because short free retention is insufficient                                                                |
| Workers Builds                   | 3,000 minutes/month, 1 concurrent build, 20-minute timeout                                                                               | Prefer one build provider; e.g. 100 x 2-min releases = 200 minutes                                                                                                |
| GitHub Actions Free private repo | $12/month included shared compute (about 2,000 standard Linux 2-core minutes at $0.006/min), 500 MB artifacts; separate 10 GB cache/repo | This is now a shared monetary allowance, not a fixed minute grant; Linux runners, no media artifacts, verify owner plan and zero-spend settings before connection |

R2 cannot be made cost-proof by an 8 GB local guard: operations, account-wide usage and concurrent uploads can still incur costs. Future uploader must reconcile fresh account inventory, hold a single upload lock, reserve bytes/operations, check actual file hashes and sizes, and refuse stale/unknown inventory. Alert at 6 GB, freeze at 7 GB, hard reject projected >8 GB. Monitor A/B at 50/75/90%; disable nonessential media/requests at risk. Avoid repeated LIST/HEAD per view. No uploads exist in Phase 0. If absolute zero billing exposure is required, defer R2 activation and use bounded static images; reduced video scope is necessary.

Static Assets currently do not serve byte ranges directly; verify Safari video via an R2 custom domain with Range support before launch. Do not use a request-heavy Worker range workaround without quota modelling.

## Sources checked

- [Workers limits](https://developers.cloudflare.com/workers/platform/limits/)
- [Static asset billing and Range limitation](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)
- [D1 limits](https://developers.cloudflare.com/d1/platform/limits/) and [pricing](https://developers.cloudflare.com/d1/platform/pricing/)
- [R2 pricing, rounding and storage classes](https://developers.cloudflare.com/r2/pricing/)
- [Access plan](https://www.cloudflare.com/plans/zero-trust-services/) and [SME security guide](https://cf-assets.www.cloudflare.com/slt3lc6tev37/7oEleWnoR1ggS7GfMUb3oO/bc05cd36279b0e4bc5fcc942f2a3264e/Cloudflare-security-guide-for-small-and-medium-enterprises.pdf)
- [Workers Builds quotas](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/)
- [GitHub Actions billing](https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions)

Recheck quotas/prices immediately before activation. Domain registration/renewal is an annual owner cost; the zero subscription target does not include it or professional/legal services. No Next.js/Supabase limitation has justified migration; revisit only if authenticated real-time/customer workflows exceed this simple design.
