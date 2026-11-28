# Phase 1A — content preparation and design research

27 November 2026. Phase 0 approval acknowledged. **Design/content preparation delivered for review; real project-content acquisition is blocked. Stop before Phase 1B.** No production frontend/admin/auth/business APIs, cloud connection, billing activation or publication performed. Existing architecture, security, legal/SEO requirements, dependency versions and lockfiles preserved.

## 1. Headroom integration

Existing Headroom 0.45.0 and Codex CLI 0.160.0 verified. Codex CLI still reports **Not logged in**. No global setup, proxy or credential access. Native Codex used; no new token-savings claim. Prior synthetic Phase 0 measurements do not establish real development-task savings; retrieval overhead remains unmeasured. See HEADROOM.md.

## 2. Project Instagram acquisition

Attempted the supplied `gurbani_interior` account through existing Instaloader 4.16 without authentication, cookies, iPhone API, retries or bypass. Stopped on **`BadResponseException: Fetching Post metadata failed.`** Installed library raises this for missing usable post-metadata items. The error does not establish a particular HTTP status, CAPTCHA, login or rate-limit cause; none is invented. No project media, captions, hashtags or dates saved. Owner export/originals is the next step; no alternate scraping attempt.

## 3. Logo acquisition

Separate designated `gurbani_3d` public profile-picture retrieval succeeded: **one JPEG, 150×150 px, 2,739 bytes**. No gurbani_3d project feed downloaded. Original unchanged outside repository, temporary acquisition location recorded in ignored `.tmp/phase1a-local.json`. Tracked manifest contains source URL/hash, not raw image content. Move originals/derivatives to owner-controlled durable storage before temporary files expire.

## 4. Logo quality and variants

12 external draft variants: PNG, lossless WebP, quality-85 WebP, 16/32/48 PNG favicons, multi-size ICO, 180/192/512 padded app-icon canvases, light/dark treatments. No upscaling, redrawing, invented details, transparent cutout or SVG. White matte retained to protect pale fine linework. The 150px source and small lettering are inadequate for professional large lockups/app icons; small full-lockup favicons are not legible. Request vector/high-resolution transparent master and approved simplified icon; confirm connection to Gurbani Interiors before publication.

## 5. Downloaded counts

**0 project photographs, 0 project videos, 1 logo-reference image.** Prepared 12 derivatives of the one source, not 12 new source photographs. There is no complete accessible account inventory to claim. All publication/brand/visual approvals pending.

## 6. Categorisation

One `brand-reference`; project/category/grouping fields remain null. Taxonomy separates room/use from `render`, `completed`, `progress`, `unknown` status. No fictional project names, locations, budgets, clients or completion claims. Alt draft describes observed logo, not a project. See MEDIA_INVENTORY.md and phase1a-media-manifest.json.

## 7. Duplicates

**0 exact source duplicates** among the one acquired source. Hashes retained for every derivative. No claim of perceptual duplicate analysis or cross-project grouping without project media.

## 8. Storage

Original media **2,739 bytes**; selected web logo **1,760 bytes**; all alternative logo/icon/treatment drafts **95,483 bytes**; original plus derivatives **98,222 bytes**. Project responsive variants, story/project thumbnails and MP4s: **0 bytes**, because there is no source project media. JSON diagnostics/manifests are excluded from media totals. All file sizes/hashes in phase1a-optimisation-report.json; no media placed under public/ or source.

Planning scenario, not observed traffic: 28 image requests/visit plus 0.75 expected video range requests/visit gives **57,500 requests/month at 2,000 visitors** and **575,000 at 20,000**. See MEDIA_INVENTORY.md for assumptions, caching/bot/abuse exclusions and separate R2-operation accounting.

## 9. Compression and visual quality

Selected web logo is **35.74% smaller** than the downloaded JPEG. Multiple alternative output formats/canvases increase total storage, so whole-library compression is undefined here. Raster decode/hash/dimension/EXIF/XMP checks and ICO structure checks passed; stripped comparison sheet inspected at native size. No obvious new artefact observed, but resolution/legibility remains a blocker. No project image/video quality, architectural texture/crop fidelity or music approval is claimed. Existing Sharp/FFmpeg project pipeline remains ready for rights-cleared input; not run against fictional or substitute imagery.

## 10. Static Assets versus R2

Current drafts fit static file-count/size limits but are not publication-approved. Rechecked official [Workers limits](https://developers.cloudflare.com/workers/platform/limits/), [asset serving limitations](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) and [build quotas](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/). Prefer static approved stills; real-library totals await content. Direct static byte-range support is absent, so public reel delivery needs iPhone/Safari testing and an approved approach. R2 inactive; 8GB account-wide internal ceiling and independent operation monitoring retained. No billing guarantee inferred from visitor averages.

## 11. Brand colours and typography

Logo-derived proposal: deep green **#0e3430**, pale stone **#cfc8b8**, warm canvas **#f6f3ed**, ink **#172b28**, muted text **#58645f**. Measured core text-pair contrast >=5.57:1; stone/white only 1.67:1, decorative use only. Palette remains provisional without real project imagery/master logo. Proposed Newsreader display + Manrope body/UI, official SIL OFL 1.1 sources checked, self-hosted optimised subsets planned; no font downloaded and no claim they reproduce the logo font. See BRAND_IDENTITY.md / DESIGN_SYSTEM.md.

## 12. Mobile and desktop direction

Mobile: original branded social journal, category circles, status-labelled crawlable project feed, accessible carousels/reel dialog plan, local like/save, share/enquiry and Home/Work/Services/Reviews/About safe-area navigation. Real comments/engagement counts wait for appropriate backend/moderation scope. Desktop: architectural folio, still-image hero, restrained serif/sans hierarchy, asymmetric grid, real service/project links, online consultation, genuine reviews only and complete approved footer. No copied reference layout/assets or heavy motion. Detailed specifications in LAYOUT_SPECIFICATIONS.md; no website built.

## 13. Libraries

No new application packages installed. Native CSS/HTML/browser APIs recommended. Isolated archive audit measured Embla 8.6.0 core **7,619 gzip bytes**, PhotoSwipe 5.4.4 core/lightbox/CSS combined **24,210 gzip bytes** (no app/React wrappers). 12 static Lucide SVGs **4,637 raw bytes / 975 combined gzip bytes**, licence retained externally; fixed commit recorded. Embla/PhotoSwipe remain conditional; Motion/GSAP/shadcn not justified. Raw icon concatenation is not a final sprite/HTTP bundle. DEPENDENCIES.md documents methods/licences and omitted overhead.

## 14. Copyright and approvals

Preparation authorisation does not resolve logo trademark ownership, photographer/client/property consent, music rights or public claims. No policy published, no photos assumed to be owned merely because on Instagram, no render labelled completed. Confirm logo identity and obtain proper source masters, project/media permissions and music clearance/removal before publishing. Existing Indian legal review and security/log-retention requirements remain unchanged.

## 15. Unresolved requirements

Owner export/original project media with real grouping/status evidence; logo vector/high-resolution/transparent and isolated icon master; explicit Gurbani Interiors brand approval; verified contacts/legal entity/services/areas/testimonials/consultation terms; eventual legal/policy/privacy/log-location review; Codex CLI auth if Headroom testing is desired. No credentials needed in chat. Hero selection, image-led colour harmony, real crops/media quality and full library storage cannot be finalised now.

## 16. Recommended Phase 1B

After review, implement local responsive static prototypes and shared components for home/work/project/services/online consultation, native gallery proof and accessibility/performance checks using a small approved real-media set. Optional local reel proof requires one cleared sample and explicit range-serving test. Do not proceed automatically; no admin/auth/production APIs, cloud/billing or publishing implied.

## Deliverables and validation

Created this report, MEDIA_INVENTORY.md, BRAND_IDENTITY.md, DESIGN_REFERENCES.md, LAYOUT_SPECIFICATIONS.md and five structured evidence JSON files (media manifest, optimisation, library sizes, icon sizes, colour checks). Updated DESIGN_SYSTEM.md, MEDIA_PIPELINE.md, DEPENDENCIES.md, OWNER_REQUIREMENTS.md, DECISIONS.md, HEADROOM.md, AGENTS.md and PROGRESS.md. Expanded the existing acquisition helper and added offline logo/preparation/verification helpers; no lockfile/dependency changes.

Checks: initial new-script lint caught an unused import; removed it and subsequent lint passed. Offline variant verifier passed 12 derivatives and four proposed text-colour pairs; Python syntax checks passed. Relevant existing type/build/test/format/secret checks are recorded in PROGRESS.md after the final verification run. No real-browser, phone, production-cloud, logo-owner or legal approval test claimed.

Final checks: `npm run check` passed (0 errors/warnings/hints; strict Worker TypeScript passed), `npm run build` passed (existing one-page noindex fixture only), `npm run lint` passed, all **4 existing tests passed**, `npm run format:check` passed, Python compilation passed and redacted Gitleaks directory scan found no leaks. Existing Worker/D1/R2 HTTP proof was not repeated because no runtime configuration/Worker/API code changed; its Phase 0 evidence remains historical. No fresh vulnerability registry audit or Headroom benchmark was run because packages did not change. Phase 1A stops for review.
