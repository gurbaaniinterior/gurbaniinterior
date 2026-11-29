# Progress and evidence

Phase 0, 2026-11-27. No production resources, external repository/account connection, deployment, real customer content or complete frontend/admin built. Worktree files are uncommitted local work for review.

## Completed

- Audited empty Windows workspace; reused existing Node/npm/Git/Python/Codex; local Git initialisation.
- Exact npm lockfile, isolated Python tooling snapshot, portable checksum-verified FFmpeg/FFprobe and Gitleaks. No administrator/global PATH/auth changes.
- Official Cloudflare quota/pricing research and metadata/licence review of all 24 requested repositories; seven ADRs.
- Astro static/noindex fixture; strict TS Hono health and local-only D1/R2 proof, admin denied; no business APIs.
- Media acquisition preparation, rights ledger/manifest, local Sharp/FFmpeg derivatives, byte budget guards, fail-closed inventory validation, synthetic smoke test.
- Environment, Headroom, architecture/database, security, Indian law/transition, SEO/design, maintenance/roadmap and owner-requirements documents. Quality-only pinned CI configuration, not executed remotely.

## Actual verification

| Check            | Result / scope                                                                                                                                                                                                                                                                                             |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Type checks      | Astro strict fixture and Worker `tsc --noEmit`; initial run 0 errors/warnings/hints. Final repeat after wrapper correction recorded in phase report.                                                                                                                                                       |
| Build            | Initial Astro static build passed, one page, zero client scripts. No production UX/performance claim.                                                                                                                                                                                                      |
| Lint             | ESLint worker/scripts/tests passed. Python compile checks passed for acquisition/research/benchmark/installer.                                                                                                                                                                                             |
| Node tests       | 4 passed / 0 failed: storage ceiling/invalid measurements, duplicate hashing, outside-checkout protection, stale/invalid inventory and upload approval rejection.                                                                                                                                          |
| Emulator         | Hono health 200; local D1/R2 read fixture passed; admin 403; unknown API 404. All bindings local, no Cloudflare login. Static HTTP/header test added for final run.                                                                                                                                        |
| Bundle           | `wrangler deploy --dry-run`: 62.90 KiB raw / 16.25 KiB gzip; no upload. This is fixture size, not production bundle/CPU capacity.                                                                                                                                                                          |
| Media            | Synthetic 1600x1200 JPEG -> 10 AVIF/WebP variants + social JPEG; synthetic 2s video -> mobile/desktop H.264 MP4 + WebP poster; size/dimension/metadata/decode checks passed. Final manifest remains pending visual review/unapproved. Two retained synthetic temp fixture directories, no owner originals. |
| npm audit        | Registry audit reports 0 known vulnerabilities, including dev dependencies, at audit time. Not a general security certification.                                                                                                                                                                           |
| Gitleaks         | Redacted directory scan: no leaks found. Generated tooling/large archive excluded; no commit history exists yet. Full-history CI scan prepared.                                                                                                                                                            |
| Python integrity | `pip check`: no broken requirements. Python advisory audit not performed.                                                                                                                                                                                                                                  |
| Git ignore       | `.env.local`, `.dev.vars`, .venv and tool binary verified ignored; no secrets inserted.                                                                                                                                                                                                                    |
| Headroom         | CLI/help and offline synthetic compression work: 5623 -> 2233 tokens, 3390 removed (60.29%), ~1.4s; error marker retained. Authenticated Codex task/retrieval comparison blocked.                                                                                                                          |
| Formatter        | Prettier check passed before final documentation additions; final repeat in phase report.                                                                                                                                                                                                                  |

## Failures and corrections

1. PowerShell `.ps1` npm/Codex launchers denied by execution policy -> use `.cmd`, no policy changes.
2. Sandbox registry network denied -> approved network execution allowed official installs.
3. FFmpeg checksum HTTP parser exception -> `-UseBasicParsing`; verified retry passed.
4. Wrangler attempted user-profile log directory and metadata fetch was sandbox-blocked -> workspace log path and approved emulator run. Fixture setup stayed local.
5. Initial PoC used default example host -> local route correctly returned 404. Corrected test URL to loopback. Explicit persistTo initially pointed one level too deep -> missing table 500; corrected `.wrangler/state`, final reads passed.
6. Initial Headroom tokenizer fetch denied -> cached official public tokenizer data, discarded estimated result, reran offline with real counts. Native Windows detector warning retained; no unsafe override.
7. Later Astro check/build lacked telemetry-disable environment and hit a forbidden global config write. Added process-local launcher; first launcher used obsolete Astro binary path -> corrected to installed package's `bin/astro.mjs`. Final checks must pass before phase handoff.

## Not tested / pending

No authenticated Headroom task, Instagram access/completeness, real-media quality/licensing, production Access/Turnstile/JWT, deployment failure recovery, backup restore, remote CPU/load/quota limits, real browser/device/a11y/Lighthouse, Search Console/GBP or legal-policy approval. These are explicit future gates, not completed tests.

## Final handoff verification

Corrected Astro process-local launcher passed type check (0 errors/warnings/hints) and one-page build. Final lint/formatter/Python compilation passed. Local HTTP proof also passed static page 200 with noindex/CSP headers, health 200, D1/R2 200, admin 403 and unknown API 404. Four Node tests pass. The Linux Gitleaks installer branch and GitHub Actions workflow were prepared but not run remotely. Phase 0 stops here; review PHASE_0_REPORT.md before further development.

## Phase 1A — owner-authorised preparation, 27 November 2026

Owner approved Phase 0 and requested content/design preparation only. AGENTS.md scope updated accordingly; no frontend/admin/auth/business API/cloud changes. No installations repeated or lockfiles changed.

- Existing Headroom 0.45.0/Codex CLI 0.160.0 verified, login status still Not logged in. Native Codex continued; no new savings or auth compatibility claim.
- Instaloader unauthenticated gurbani_interior attempt stopped with `BadResponseException: Fetching Post metadata failed.` 0 project photos/videos; exact diagnosis limited to missing usable metadata, no invented HTTP/login cause. No retries/bypass. gurbani_3d used only for designated logo profile picture; one 150px/2,739-byte JPEG acquired.
- Original unchanged externally in a temporary acquisition session; stripped preview inspected for brand analysis. 12 raster/icon/treatment drafts prepared with existing Sharp, 95,483 derivative bytes; selected WebP 1,760 bytes (35.74% smaller). No transparent/SVG reconstruction, upscaling or production asset approval. Request master logo/isolated icon and owner-export project media.
- Offline hash/decode/dimension/metadata checks passed 12 derivatives; ICO structure checked. Native-size contact sheet inspected, source resolution/tiny lettering remains inadequate. Four text-colour pair calculations >=4.5:1; decorative stone/white 1.67:1 clearly restricted.
- Official practice sites inspected for project/taxonomy/content principles; no copied code/media, rendered-motion or accessibility claims. Shared mobile/desktop specifications and logo-informed provisional green/stone/serif-sans system prepared.
- Optional gallery archives only (not installed): Embla gzip 7,619 bytes; PhotoSwipe total isolated core/lightbox/CSS 24,210; 12 Lucide SVGs 975 combined gzip. Native-first recommendation, no new package/dependency.
- Static asset/build constraints rechecked; logo drafts fit, real library unmeasured, byte-range/Safari delivery remains a video decision. No R2 activation. Source and derivatives in OS temp must be transferred to durable owner storage before cleanup.

Initial helper lint found an unused readdir import, corrected; subsequent lint/Python syntax passed. Requested documents and structured manifests/reports written. Final existing-check outcomes follow; Phase 1B awaits review, not automatically authorised.

Phase 1A final results: Astro check 0 errors/warnings/hints plus Worker TypeScript pass; static build pass (one unchanged technical fixture); lint pass; Node tests 4 passed/0 failed; formatter pass; Python acquire/icon-audit syntax pass; redacted Gitleaks directory scan no leaks; git diff whitespace check pass. Offline 12-variant verifier and colour-pair checks passed. No production frontend/browser/API/cloud/auth tests added or claimed. No runtime Worker/storage configuration changed, so Phase 0 emulator proof was not unnecessarily repeated. No reinstall, remote account connection, publication, R2 or billing activation. Review PHASE_1A_REPORT.md before Phase 1B.

## Phase 1B - 28 November 2026

User explicitly approved Phase 0/1A and authorised the local Phase 1B frontend. Implemented 29 static HTML pages plus XML sitemap with Astro, strict TypeScript, lightweight CSS and shared content/media configuration. Original-identity logo derivative preserved; four licensed Unsplash sample studies are explicitly fictional. All 44 photographic derivatives passed the existing external rights-ledger pipeline (4,932,309 bytes). No Instagram retries, production APIs/admin/authentication, cloud connection, R2 activation, paid services or public deployment.

Mobile journal/categories/feed/bottom navigation and desktop architectural folio share routes/content. Stories, carousels, local likes/saves, share fallbacks, disabled comment preview and poster-based reels work locally. Enquiry/contact fields remain disabled; real reviews and business details are not fabricated. Policy routes are unapproved local review templates.

Final source verification: Astro + Worker TypeScript passed (0 errors/warnings/hints), build passed (29 HTML pages and sitemap), lint passed, Node tests 4/4 passed. Playwright/Edge assertions passed all eight home widths and 87 route/viewport combinations; no overflow, wrong HTTP status, heading count or axe violations. Storage persistence, saved list, story focus restoration, carousel image 2, comment modal and WhatsApp fallback were exercised. No browser console/CSP errors in representative QA. Redacted Gitleaks source/scripts/docs/public scans found no leaks; no production secret or client-record surface scanned. Formatting results follow after final documentation write.

Final three mobile Lighthouse runs: 99/97/99 performance (median 99), accessibility 100, best practices 100, intentional noindex/local SEO 69; LCP 2.255/2.257/2.256 seconds, CLS 0.000798, TBT 28/149/17ms. No field INP claim. Emitted JS 10,486 raw / 4,123 gzip bytes; CSS 20,964 raw / 5,257 gzip bytes; fonts 36,588 bytes. Cold viewport browser sums 242,651 bytes at 390 DPR2 and 1440 DPR1; Lighthouse mobile transfer 350,138 bytes. Full media library size is separate from initial transfer.

Screenshots and raw QA evidence: docs/phase1b-qa/. Visual review corrected headline spacing, previous arrows, category claims, initial contrast, gallery headings and viewer actions. Remaining visual limits include repeated stock imagery, generic proposed category thumbnails and contained landscape posters in portrait viewers. No award-quality score or WCAG certification is claimed. Real-device Safari/video, assistive-technology and owner content/legal/brand/service approval remain gates. See PHASE_1B_REPORT.md for full scope, sources, limitations and commands.

Stop at Phase 1B design review. Production backend/admin/auth/live submissions require a separately authorised next phase.

Final documentation closeout: repository formatting check passed after formatting the generated media manifest; all four Node tests passed again. Complete build inventory and media licence/source references are recorded in PHASE_1B_REPORT.md. Local verification server stopped for handoff.

## Phase 1C - visual redesign, 28 November 2026

Phase 1B visuals rejected; user authorised frontend redesign only. Replaced the visual layer with White Design/Artifice surfaces, an immersive desktop architectural hero, all-sans typography, a tighter mobile journal, Lucide SVG controls, new studio/review panels and split consultation layouts. Existing Astro/strict TypeScript, URLs, content/media configuration, stories/reels/carousels, local likes/saves, sharing, disabled forms/comments, legal drafts, noindex and infrastructure are preserved. No Instagram retry, downloads, package installation, cloud change, paid service or backend work. Headroom unavailable: existing Codex CLI reported Not logged in; native session continued with limited relevant files. No attached visual images were accessible; supplied hex palette and written requirements guided the redesign.

Screenshots inspected and mobile heading spacing/feed rhythm corrected. Evidence: docs/phase1c-qa/screenshots/ (mobile home/feed/story/reels; desktop home/gallery; project; consultation; additional About/Reviews/contact views). All eight requested homepage widths and 87 route/viewport combinations passed overflow/status/H1/axe assertions. Storage persistence, focus restoration, carousel navigation, comment preview and sharing fallback passed; representative browser console/CSP errors: zero. TypeScript/build/lint passed and existing Node tests passed 4/4. Lighthouse mobile measured 99/98/99 performance, accessibility/best practices 100, intentional noindex SEO 69; LCP 2.11-2.19s, CLS 0.000339, transfer 328,940 bytes. No field INP or physical-device result claimed. JS about 4.2KB gzip, font transfer 14.1KB; exact bundle inventory in evidence. Final closeout below records any refreshed measurements and formatting result.

Remaining: owner design approval, authentic media/business details, real-device/assistive-technology checks and licensed playable video. Stop for design review; production backend remains unauthorised. Existing loopback preview was already running and reused; no unrelated process was stopped. Preview: http://localhost:4321/ ; restart with npm.cmd run build then npm.cmd run preview.

Phase 1C closeout: final source check/build/lint/format passed; eight-width responsive/interaction/screenshot QA passed after the last spacing fixes. Final single mobile Lighthouse confirmation: performance 99, accessibility/best practices 100, LCP 2.184s, CLS 0.000390, transfer 329,008 bytes; three-run set immediately before final cosmetic adjustments was 99/99/99. Latest client bundle 4,213 gzip bytes, CSS 6,687 gzip bytes. Redacted source secret scan passed. No WCAG certification or field INP claim. Preview remains available on the pre-existing local server. Await design review.

## Phase 1D — 29 November 2026

Implemented local creative redesign: photographic desktop sequence, compact mobile journal/Explore, filters/search, full-screen project galleries, related studies and consultation FAQs. Shared static routes, security/noindex and disabled business endpoints preserved. Evidence: phase1d-qa/REVIEW.md and before/after screenshot folders. Three cold mobile Lighthouse performance scores 98/100/100; axe zero violations on ten representative route/viewport combinations. Stop for owner design review.

## Phase 1E — 29 November 2026

Implemented Rooms of possibility: new amber/violet/chocolate/sky visual system, dimensional photographic hero, horizontal desktop exhibition, native input/scroll motion and a complete shared secondary-page/dialog/form treatment. Captured before/initial/after at 390, 768 and 1440px and desktop/mobile local walkthroughs. Four tests, full check/lint and the existing 87 route assertions passed. Disabled submissions, static routes, noindex and Cloudflare architecture preserved. Full results: phase1e-qa/REVIEW.md. Stop for visual review.
