# Phase 1A media inventory

Acquisition date: 27 November 2026. Sources: [project account](https://www.instagram.com/gurbani_interior/) and designated [logo reference](https://www.instagram.com/gurbani_3d/). Owner instruction authorises preparation, not publication. Raw content is outside Git/context in a new external temporary session directory; ignored `.tmp/phase1a-local.json` locates it. Back up/move it to owner-controlled durable storage before relying on it.

## Actual acquisition

| Measure                                                | Observed result                                                        |
| ------------------------------------------------------ | ---------------------------------------------------------------------- |
| Project photographs / carousel images                  | **0**                                                                  |
| Project reels/videos                                   | **0**                                                                  |
| Logo-reference images                                  | **1** JPEG, 150 × 150, opaque                                          |
| Captions / hashtags / verified publication dates       | None acquired for projects; not applicable/unknown for profile logo    |
| Original media bytes                                   | **2,739** (logo only; excludes small acquisition JSON diagnostics)     |
| Selected web logo bytes                                | **1,760**, quality-85 WebP                                             |
| All 12 logo/icon/treatment derivative bytes            | **95,483**                                                             |
| Original + all derivative media bytes                  | **98,222**                                                             |
| Project responsive variants / thumbnails / video bytes | **0 / 0 / 0**                                                          |
| Exact source duplicates                                | **0** across the single acquired source; no project library to compare |
| Approved public assets                                 | **0**, all are pending owner/quality/brand review                      |

Project attempt: `BadResponseException: Fetching Post metadata failed.` Installed Instaloader raises this when a returned post metadata response contains no usable `items`. No HTTP denial status, CAPTCHA, specific rate-limit reason or login requirement was exposed by that exception; do not invent one. Access/authentication success and library completeness are unproven. Stopped the project attempt immediately; no proxy, login, retry, gallery-dl or alternate scraping route used. The separate designated logo profile permitted its public profile picture to be retrieved.

Each request used `max_connection_attempts=1`; that is not a claim that an acquisition makes only one HTTP request. Project run was bounded to 50 posts if accessible; it failed before saving any. No download of private stories, comments or unrelated gurbani_3d projects. The timestamp in the profile-picture filename is retained privately but not promoted to a verified publication date.

## Classification and project grouping

The single asset is classified **brand-reference**, not a residential/commercial project. No room, service, location, project title, budget or client is inferred. Suggested project grouping is null. No renders/completed/progress classifications have been made without evidence.

Prepared taxonomy (inactive until actual evidence): residential, living room, bedroom, modular kitchen, bathroom, commercial, shop/showroom, hospitality, office, exterior, 3D visualisation, completed work and work in progress. Model **room/use category** independently from **work status** (`render`, `completed`, `progress`, `unknown`) and from project id. Multiple carousel media from one post may share a collection; different posts require caption/owner evidence before merging. Publication date is not completion date. Never label a polished render as built work based only on appearance.

`phase1a-media-manifest.json` provides all required nullable fields: media id, source URL, caption, date, type, dimensions/duration, source/selected bytes, hash, category/grouping, alt draft, rights and brand-review state, plus derivative hashes/sizes. No Base64/binary content or external absolute filesystem paths in tracked manifest. Rights are pending; an empty project inventory is explicit rather than fabricated placeholder rows.

## Quality and storage

Selected web logo reduction: **35.74%** from 2,739 to 1,760 bytes. The whole derivative set is larger because it includes alternative formats, padded canvases, ICO and treatment drafts; a single compression percentage for the whole library would be misleading and is null in the report. No project image/video compression or visual fidelity result exists. Sharp decode/dimension/hash/EXIF/XMP checks passed for raster outputs; ICO directory/header and underlying PNG sources were checked. Stripped contact-sheet inspection found no obvious new visual artefact at native size; low source resolution and tiny lettering remain. This is not owner approval or a real-device/favicon browser test.

Budget checks: selected logo is 1.76 KB; ordinary room-image/story budgets do not justify padding this logo to their lower bounds. Native images were not upscaled; 180/192/512 icons are padded drafts, not a newly high-resolution logo. No transparent or SVG asset could be produced faithfully from this source; see BRAND_IDENTITY.md.

## Request model, not measured traffic

Assume per visit: 18 requested project images, 8 story thumbnails, 1 logo, 1 video poster = **28 image requests**; 25% of visitors start one reel averaging 3 byte-range requests = **0.75 video requests/visit**. Responsive AVIF/WebP/size choices load one variant, not every file. Actual scrolling, revisit cache and video player behaviour may change counts; this is a planning scenario for a future library, not traffic served by the current logo-only inventory.

| Monthly visitors | Image requests | Video requests | Total media requests |
| ---------------- | -------------- | -------------- | -------------------- |
| 2,000            | 56,000         | 1,500          | **57,500**           |
| 20,000           | 560,000        | 15,000         | **575,000**          |

Static media requests should bypass Worker execution. These figures exclude API calls, bots, cache revalidation, failed requests and attack traffic; add independent abuse/quota monitoring. R2 cache misses/HEAD/LIST operations are different from visitor request count; do not treat this estimate as a billing guarantee.

## Static Assets versus R2

Official docs rechecked for this phase: [Workers limits](https://developers.cloudflare.com/workers/platform/limits/), [static asset billing/limitations](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/), [build quotas](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/). Workers Free: 20,000 asset files/version, 25 MiB each; asset requests free/unlimited without Worker execution. Builds Free: 3,000 minutes/month, one concurrent build, 20-minute timeout. Count all HTML/CSS/JS/fonts/variants at deployment, not just source photos. Cloudflare Pages' separate limits must not be substituted for the selected Workers Assets architecture.

Current 12 small drafts trivially fit file count/size, but none is publication-approved. A future still-image starter library can likely use static assets: e.g. 100 source images ×11 derivatives =1,100 media files plus application files; actual source count/bytes are unknown. Do not claim a full approved media library is already feasible on measured data.

Static Assets currently return full `200` bodies without byte-range support; iPhone/Safari video seeking/playback is therefore a separate blocker even when a 3–8 MB reel fits the 25 MiB cap. Phase 1B should begin with approved stills and posters; defer public reel delivery until a tested range-serving choice is approved. Do not activate R2 to solve a speculative need. If R2 is later required, preserve 8 decimal GB account-wide ceiling, fresh inventory/hash checks, upload lock and independent A/B-operation monitoring; no account/billing activated here.

## Owner-export fallback

Use Instagram Accounts Center's owner-controlled export workflow, or preferably provide original media from the business library in its highest available quality. Do not send passwords, cookies or tokens. Include media files plus captions/dates/source post references where available; explain omissions rather than reconstructing invented URLs. Keep a source ledger mapping files to real projects and render/completed/progress status. Provide rights/client/photographer permission and independent music review. See MEDIA_PIPELINE.md for the offline preparation contract and OWNER_REQUIREMENTS.md for the focused request.
