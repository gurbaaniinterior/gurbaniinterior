# Phase 0 foundation report

Prepared 27 November 2026 for Gurbani Interiors, Sirsa, Haryana, India. **Local foundation delivered for review; blocked integrations and launch requirements remain explicit. Stop here before Phase 1.** No site/admin/business functionality has been built beyond a technical fixture, no accounts connected and nothing provisioned or published.

## 1. Tools

Existing: Node 24.20.0 LTS, npm 11.19.0, Git 2.52.0.windows.1, Python 3.14.4 and Codex CLI 0.160.0. Installed locally: Wrangler 4.168.0, Sharp 0.35.5, Headroom 0.45.0, Instaloader 4.16, portable FFmpeg/FFprobe 9.1, Gitleaks 8.30.1. pnpm, uv and GitHub CLI remain intentionally absent because existing package managers/venv and no remote-account work suffice. See ENVIRONMENT.md for paths, compatibility and installation issues.

## 2. Headroom

CLI/help and a cached-tokenizer offline library experiment work. Synthetic repetitive tool output: 5,623 -> 2,233 tokens, 3,390 removed (60.29%), approximately 1.4 seconds; synthetic error retained. This is not Codex usage or guaranteed savings. Local Codex CLI is not logged in, so the requested authenticated task comparison and retrieval overhead are unmeasured. Default wrapper MCP registration can modify durable config, so no global registration or proxy was activated. Native Codex is the safe fallback. See HEADROOM.md and headroom-benchmark.json.

## 3. Selected stack

Astro static-first, strict TypeScript and Hono APIs on Workers; native D1 statements and optional approved R2 media. React islands and Tailwind are Phase 1 choices installed only when used. Access + IdP MFA for administrators, Turnstile for appropriate anonymous writes, Sharp/FFmpeg locally. No custom password system. One domain, shared content/logic, responsive mobile/desktop presentations.

## 4. Dependency decisions

All 24 requested official repositories reviewed without cloning; licence/maintenance evidence in research.json and decisions in DEPENDENCIES.md. Native browser/CSS features first. Embla/PhotoSwipe/Lucide conditional; Playwright/axe/Lighthouse CI selected for later QA. Drizzle/shadcn/Motion/Vitest/gallery-dl deferred; GSAP/Lenis unnecessary initially. Next.js/Supabase remain alternatives, not justified now. No Vercel Hobby hosting.

## 5. Free-tier feasibility

Static serving and bounded indexed APIs plausibly fit expected 1–2k and target 20k monthly visitors under documented assumptions. Workers' 10ms CPU/request and daily quotas require deployed load/abuse testing. R2 is usage-billed beyond free allowances; **8 GB is a proposed guard, not an enforceable provider spending cap**. No R2 activation. Domain has annual cost. India-resident required log retention and owner-specific quota sharing remain unresolved. See official-source quota/cost table in ARCHITECTURE.md; zero monthly infrastructure charges are a target, not guaranteed.

## 6. Architecture proof

Local static build and Hono/D1/R2 integration passed. Admin denied, unknown API returns 404. Worker no-upload dry run: 62.90 KiB raw / 16.25 KiB gzip. No deployed CPU, auth or production failover claims. Publishing design uses immutable public snapshots, serialized builds, explicit release status and previous-release retention/reconciliation.

## 7. Instagram readiness

Instaloader installed, explicit-owner-authorisation/no-login workflow prepared. No profile URL supplied and no Instagram content downloaded. Access errors stop processing; owner export/originals is the fallback. Captions/dates/source/hash manifest preserved where available, dimensions enriched locally, project/rights review mandatory.

## 8. Media readiness

Sharp/FFmpeg scripts generate responsive AVIF/WebP/JPEG, H.264 MP4, posters, hashes and manifests; reject over-budget output/unapproved rights and malformed storage inventory. Synthetic image/video smoke tests passed. No uploader exists. Real-media visual/metadata/music review still required; outputs default unapproved. Proposed storage ceiling 8 decimal GB account-wide, plus independent operation monitoring.

## 9. Security and compliance

Ignored secret placeholders, native bindings, parameterised fixture SQL, strict headers/admin denial and secret scan established. Production requirements include Access JWT verification/roles, MFA, alternate-host protection, CSRF/XSS/input/abuse controls, moderation, private documents, redacted logging, audit/backup/incident procedures. They are plans, not implemented business features.

COMPLIANCE.md distinguishes obligations/conditional requirements/recommendations using government sources: DPDP staged commencement, 2025 corrigendum, October 2026 correction, IT/SPDI transition, consumer/e-commerce, copyright, amended intermediary rules and CERT-In. Indian legal review and an applicable India-resident log strategy are required before launch; no unreviewed policies published or business facts invented.

## 10. Repository structure

`src/pages` static fixture; `worker` Hono proof; `migrations` synthetic schema; `scripts` media/acquisition/proof/security helpers; `tests` Node guard tests; `public` static headers; `.github/workflows` quality-only CI; `docs` requirements/evidence. Local Git only, no remote, no public source. `.env.local`, `.dev.vars`, `.tools`, `.venv-dev`, generated media/build state ignored. Originals/rights records must live outside workspace/context.

## 11. Documentation

README.md, AGENTS.md and all requested docs: ARCHITECTURE, ROADMAP, DESIGN_SYSTEM, DATABASE, SECURITY, SEO, COMPLIANCE, DEPENDENCIES, MEDIA_PIPELINE, MAINTENANCE, DECISIONS, PROGRESS, OWNER_REQUIREMENTS. Additional ENVIRONMENT.md, HEADROOM.md, research.json, headroom-benchmark.json and this report. Exact dependency lockfiles and formatter/linter/TS/test/CI configuration included.

## 12. Tests and limits

Four Node tests pass; lint, Python syntax/integrity, initial type/build and local integration/media proofs pass; npm audit 0 known advisories and Gitleaks no leaks. Final repeat outcomes are recorded at the end of this report. PROGRESS.md preserves corrected failures. GitHub CI config has not run remotely. No production browser/Lighthouse/a11y/CPU/load/backup/auth tests are claimed.

## 13. Blockers

Authenticated Headroom task/retrieval comparison; owner Instagram/media/rights; final business/brand/contact facts; legal applicability/policy review and log-location/retention solution; approved cloud/account connection and billing-risk choices; later staging validation. Missing optional global CLIs are not blockers. No production launch is authorised.

## 14. Owner information

Confirm legal business identity/constitution, approved public contact/address/hours, genuine services/areas/projects/testimonials, domain choice, logo/fonts, Instagram URL and reuse/music/client permissions, consultation/payment/refund terms, moderation/privacy/incident contacts and retention choices. Owner must control production GitHub/Cloudflare/IdP accounts and recovery. Full checklist: OWNER_REQUIREMENTS.md.

## 15. Next phase

Review this foundation first. Recommended Phase 1: approve authentic content/brand and prototype the accessible shared static mobile/desktop experience with a small rights-cleared content set, project URLs and online consultation page. Keep accounts, business APIs, cloud provisioning and publishing behind their later authorisation/testing gates.

## Final verification

Final corrected commands passed: `npm run check` (0 errors/warnings/hints and Worker TypeScript success), `npm run build` (one static page), `npm run lint`, `npm test` (4/4), `npm run format:check`, Python syntax compilation, and `pip check`. Local HTTP proof passed health 200, D1/R2 fixture 200, admin 403, missing API 404 and static page 200 with noindex/CSP headers and zero scripts. Synthetic image/video smoke test passed after the empty-output guard change. npm registry audit returned 0 known vulnerabilities; redacted Gitleaks directory scan found no leaks. No browser/device or production tests were run. Pinned Linux CI scanner installation and GitHub workflow remain unexecuted remotely. No Git remote is configured and no cloud resources exist from this phase.
