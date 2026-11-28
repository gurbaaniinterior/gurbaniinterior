# Phase 1B - local frontend prototype

28 November 2026. Phase 0 and Phase 1A approval acknowledged. Local prototype delivered for design review; production backend, admin, authentication, billing, external accounts and publication remain out of scope. The prior AGENTS.md scope line was updated to reflect the user's explicit authorisation. Instagram acquisition was not retried.

## 1. Implemented pages and components

29 HTML pages plus a static XML sitemap: home; Work; four permanent sample project details; Services; four proposed service details; About; Reviews; Contact; Online Consultation; Saved Designs; Interior Designer in Sirsa, Haryana; HTML Sitemap; custom HTTP 404; and ten unapproved legal/accessibility/preferences templates.

Policy routes: Privacy Policy, Cookie Policy, Cookie Preferences, Terms and Conditions, Disclaimer, Copyright and Intellectual Property, Consultation Policy, Comment Guidelines, Privacy Rights and Grievances, Accessibility Statement. These are review outlines, not purportedly operative policies. Payment/refund/cancellation terms remain conditional and are not published as active policies.

Shared components: Layout with metadata/header/footer/navigation/dialogs, Media responsive picture, ProjectCard with native gallery/actions/disclosure, locally authored geometric Icon SVGs. Content: src/data/site.ts; central public media URLs and dimensions: src/data/media.ts. Replacing a project image index or public variant URL updates shared mobile/desktop views. Replace the sample collection with verified owner content before release.

Astro remains static-first with strict TypeScript. Plain CSS and native browser APIs need no React hydration, Tailwind or animation runtime. Hono/Worker/D1 architecture was preserved; no business endpoint was enabled.

## 2. Mobile and desktop decisions

Material journal concept: small tactile categories and an edge-to-edge personal design feed on mobile; a generous architectural folio on desktop. Mobile category row appears first under a compact sticky logo/name/message header; Home/Work/Services/Reviews/About navigation uses visible labels, active states and safe-area spacing. Tablet retains a two-column journal with narrower gutters. Desktop uses a split image/type hero, staggered project plates, dark-green manifesto, editorial pairing, ruled services, ordered process, consultation and honest review empty state.

Approved proposed colours retained: #0E3430, #CFC8B8, #F6F3ED, #172B28, #58645F. Newsreader display and Manrope UI complement rather than recreate the source logo. No artificial ratings, achievements, testimonials, team history or business statistics are included. Proposed services/categories and process need owner confirmation.

## 3. Working interactions

- Configurable circular categories open a fullscreen native story dialog with progress, pause/resume, tap/pointer swipe, previous/next, keyboard arrows/space/Escape, close, category preview information, share/save and project-specific enquiry links. Opening focus and focus restoration are tested. Story timing pauses on tab hide and only runs while open; reduced motion starts paused.
- Feed uses native scroll snap, swipe, buttons, keyboard arrows, slide position, disabled edge controls, expandable crawlable descriptions and permanent project links.
- Likes/saves are private browser storage with aria-pressed state, reload persistence, saved-design filtering, clear-local-data control and storage-failure messaging. No public engagement counts.
- Comments open a disabled, labelled prototype explanation. Contact/consultation fields are disabled, no form endpoint exists, and no real personal information is collected, stored or transmitted.
- Sharing prefers Web Share, then a modal containing the link, clipboard action and encoded WhatsApp URL. The fallback was tested with native share disabled; an OS share sheet was not certified. Loopback links only work locally until an approved domain is configured.
- Reels use a fullscreen vertical-swipe poster preview with project information, preview pause state, share/save/enquiry and keyboard controls. No playable video is supplied. Optional approved source/caption URLs are prepared in reelMedia, with muted playsinline playback, play/pause, mute and offscreen/tab-hide/other-player guards. Actual video playback, audio, captions, autoplay and Safari range delivery remain untested.
- Small CSS entrance/hover/press/story transitions respect reduced motion. There is no scroll hijacking, persistent animation loop or invisible hydrated island.

## 4. Placeholder media sources and licences

Four stock architectural interiors were downloaded under the commercially permitted [Unsplash licence](https://unsplash.com/license), checked during this phase. Exact source URLs/hashes are recorded in phase1b-media.json. Unsplash image IDs:

1. photo-1600210492486-724fe5c67fb0
2. photo-1600607687920-4e2a09cf159d
3. photo-1600566753086-00f18fb6b3ea
4. photo-1600210491892-03d54c0aaf87

These are fictional inspiration studies, not Gurbani Interiors projects or evidence of photographer/client endorsement. Additional stock images on a project page are explicitly separate material references. Category thumbnails are illustrative placeholders and do not establish actual room-specific work. No licensed video was acquired; posters avoid an unlicensed reel.

The existing gurbani_3d logo-web.webp derivative is copied unchanged at native resolution with its white tile. No tracing, recolouring or upscaling. Publication still requires confirmation of brand relationship/rights and a vector/high-resolution master plus an approved small icon.

Newsreader and Manrope Latin 400 WOFF2 assets are from @fontsource 5.2.8 distribution on jsDelivr. Official Google Fonts SIL OFL notices are retained in public/fonts. Total initial fonts: 36,588 bytes. Heavier UI states use browser synthesis, rather than more downloads. Static icon paths are locally authored; no Lucide runtime or extracted icon package is shipped.

Temporary imagery is covered by the [Unsplash licence](https://unsplash.com/license), which permits commercial use under its terms. Download references, hashes, dimensions and all derivative bytes are retained in [phase1b-media.json](phase1b-media.json). Image source identifiers:

| Sample | Download source                                              |
| ------ | ------------------------------------------------------------ |
| 0      | https://images.unsplash.com/photo-1600210492486-724fe5c67fb0 |
| 1      | https://images.unsplash.com/photo-1600607687920-4e2a09cf159d |
| 2      | https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea |
| 3      | https://images.unsplash.com/photo-1600210491892-03d54c0aaf87 |

These stock interiors are neither studio work nor endorsements. Public release still requires the overall content and rights review.

## 5. Media optimisation

Existing scripts/media.mjs processed all four temporary sources outside the repository through a source-hash rights ledger. Only metadata-stripped public derivatives were copied in. Each source has story 160px, thumbnail 480px, mobile 900px, desktop 1600px and hero 1800px width profiles in WebP and AVIF, plus 1200x630 social JPEG: 44 derivatives, 4,932,309 bytes total. All pipeline decode/metadata/dimension/profile-budget checks passed. Logo adds 1,760 bytes.

WebP is actually smaller than AVIF for these samples and is the delivered picture source. Alternative AVIF derivatives remain available for later review. Responsive sizes select one image variant; LCP is eager/high-priority, remaining images lazy, all dimensions reserved. Fullscreen posters preserve source composition; feed/hero crops are intentional. Screenshots force-load lazy images for complete visual review, which is separate from initial network measurements. No source originals or Base64 assets are committed. Whole-library compression is not claimed because multiple alternative profiles increase storage.

## 6. Build and bundles

Complete dist output: 5,315,391 bytes across 83 files, including all alternative photographic derivatives. This is a build-directory inventory, not an initial page download.

Final static build: 29 HTML pages plus /sitemap.xml; latest recorded build 1.22 seconds. Exact emitted client files are listed in phase1b-qa/bundles.json. Current gzip JS total: 4,123 bytes; CSS: 5,257 bytes. No application library was added. Dev-only QA additions: Playwright 1.65.1, axe-core 4.14.1, Lighthouse 13.6.0. npm installation reported zero known vulnerabilities; this is not a security certification.

The custom loopback preview serves gzip for text, cache headers for media/fonts and restrictive CSP/noindex headers. Cold browser-resource sums at 390px DPR2 and 1440px DPR1 were both 242,651 bytes in the recorded run; browser lazy-loading proximity can request further below-fold assets. Lighthouse's separate mobile run measured about 350 KB. Both are below the 600KB mobile / 1MB desktop budgets. The full derivative library size is not the initial transfer size.

## 7. Responsive and functional verification

Playwright used installed headless Microsoft Edge, no additional browser download. Homepage: 320, 360, 390, 430, 768, 1024, 1440 and 1920px, no horizontal overflow, one H1, no completed-but-broken images. All internal navigation URLs checked successfully.

Broader route suite: 87 page/viewport combinations at 320/768/1440px across the full HTML route set and a missing route returning HTTP 404. No overflow, wrong status, extra/missing H1 or axe violations in the final recorded route pass. Story focus restoration, keyboard navigation, save/like persistence, saved list, carousel advancement to image 2, comment modal and WhatsApp fallback link were checked. Reduced-motion reflow passed. Assertion-based QA commands fail on these regressions.

No claim of physical-phone, iPhone Safari, Firefox, VoiceOver/NVDA/TalkBack or touchscreen hardware testing. Zoom/reflow, OS share/clipboard permissions and browser-storage failures deserve further manual release testing. Browser tests do not establish WCAG conformance.

## 8. Lighthouse and accessibility

Three cold local Lighthouse mobile runs, default simulated mobile throttling, headless Edge, gzip preview. Raw reports retained; these are lab observations, not field Core Web Vitals or an infrastructure guarantee.

| Run | Performance | LCP    | CLS      | TBT   | Transfer  |
| --- | ----------- | ------ | -------- | ----- | --------- |
| 1   | 99          | 2.255s | 0.000798 | 28ms  | 350,138 B |
| 2   | 97          | 2.257s | 0.000798 | 149ms | 350,138 B |
| 3   | 99          | 2.256s | 0.000798 | 17ms  | 350,138 B |

Accessibility 100; best practices 100; SEO 69 in these runs. SEO is intentionally constrained by noindex/blocked crawling and local canonical origin; do not remove protection to improve a development score. No fabricated LocalBusiness, ratings or VideoObject schema is emitted. INP is not established by Lighthouse TBT and no field INP result is claimed.

Axe found no violations in the final 87 route/viewport pass, the five representative screenshot page/viewport checks or the open story dialog. Earlier heading-order/entrance-contrast findings were fixed. Native dialog keyboard focus and reduced-motion paths were exercised; real assistive technology and full manual contrast/reflow review remain gates.

## 9. Screenshots and visual review

All under docs/phase1b-qa/screenshots/:

- mobile-home.png (actual viewport capture; avoids the misleading position of fixed UI in a tall stitched screenshot)
- mobile-story.png
- mobile-feed.png
- mobile-reels.png
- desktop-home.png
- desktop-gallery.png
- project.png
- consultation.png

Desktop/full-page captures force-load below-fold media. Visual review corrected mobile headline spacing, previous-arrow direction, project category mismatches, gallery heading hierarchy and viewer control layout. Independent screenshot criticism scored the early pass 6.6/10 weighted; it was not an Awwwards award or launch certification. Later feedback identified repeated imagery, category placeholders, letterboxing and a long homepage. Relevant fixes were made; no fabricated >=8 score is claimed. Genuine case studies and more specific imagery are the biggest remaining visual improvements.

## 10. Limitations and remaining issues

- Stock repetition limits authenticity and category discovery. Four sample studies are enough to exercise routes and shared content, not a completed portfolio.
- Story categories are proposed and use generic sample thumbnails. They do not claim an actual bedroom/bathroom/commercial library.
- No playable reel; poster controls demonstrate interface state only until cleared source media is supplied. Real video delivery and range behaviour remain unverified.
- Legal pages are unapproved review outlines. Consultation/payment/refund/cancellation decisions are unresolved.
- Development noindex, loopback canonicals and social URLs must remain until explicit publication review. XML sitemap is readiness only, not submitted anywhere.
- Automated checks are not a security audit, accessibility certification or real-device performance result. No field INP/traffic/cost promise is made.
- Source originals and prior logo master stay outside this repository in temporary storage. Owner-controlled durable storage is still required before temporary cleanup.

## 11. Business information required

Verified entity/name/brand relationship and master logo; public phone/email/address/opening hours; actual services/coverage/qualifications/team story; real project grouping/status/scope/credits and photographer/client/property permissions; genuine permissioned reviews; approved consultation scope/fees/availability/contract responsibilities; domain; privacy/grievance contact, processors/retention/legal review and moderation rules. No real personal records or secrets should be supplied in Codex context.

## 12. Preview and repeat checks

From C:/Users/HP/Downloads/gurbani_interior_website:

```text
npm.cmd run build
npm.cmd run preview
```

Open http://localhost:4321/ . Loopback only; Ctrl+C stops the server. No cloud account, public deployment or paid infrastructure is needed. The development server used for verification is stopped after handoff.

With preview running:

```text
npm.cmd run qa:frontend
npm.cmd run qa:lighthouse
```

Standard checks: npm.cmd run check; npm.cmd run build; npm.cmd run lint; npm.cmd run format:check; npm.cmd test. Secret scan is redacted and restricted to public/source/documentation surfaces rather than reading production secrets or client records.

## 13. Recommended next phase

Stop for owner design review now. Approve mobile/desktop direction, taxonomy, services and genuine content replacement first. Then separately authorise the next scoped implementation phase: data/rights/moderation contracts, reviewed privacy/legal requirements and a bounded backend plan. Admin, authentication, business APIs, live enquiries/comments, cloud connection, R2 billing and public publication are not included or automatically authorised.

## Verification closeout

Final check/build/lint/format commands passed; all four existing automated tests passed, along with the assertion-based frontend suites described above. Formatting initially flagged the generated media manifest; it was formatted and the subsequent repository check passed. Browser/runtime checks report no representative console or CSP errors. All requested documentation was updated. The loopback verification server was stopped at handoff.
