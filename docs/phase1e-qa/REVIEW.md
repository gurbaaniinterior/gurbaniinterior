# Phase 1E — visual review and verification

29 November 2026. Local frontend only; stop for owner visual review.

Method: structured single-context visual critique, not independent-agent approval. The user previously declined critique sub-agents. Impeccable’s previously unavailable engine was not retried; its critique/audit/craft guidance and Awwwards composition guidance informed the manual review. Headroom is not exposed. No repeated reference research, installations, media acquisition or paid/external service was used.

## Direction and critique

Rooms of possibility: architectural images mounted as dimensional planes, moving through coloured light. Amber, chocolate and cream form the base; violet, sky and rose identify different chapters. Existing licensed Manrope takes a stronger editorial hierarchy. Source/content truth and native mobile navigation remain intact.

The initial implementation was inspected as real Edge screenshots at 390, 768 and 1440px. One focused refinement pass corrected inherited white headline contrast, narrow-grid caption length, footer word spacing and mobile image/type overlap. Subsequent technical checks fixed undersized disclosure targets, the root scroll-timeline source, legacy service-row numbering that collapsed secondary-page headings, and a tablet saved-link treatment. These issues were visible in rendered evidence, despite automated overflow and axe checks passing.

| Criterion        | Before                   | After                                         | Assessment                                                             |
| ---------------- | ------------------------ | --------------------------------------------- | ---------------------------------------------------------------------- |
| Visual impact    | Quiet                    | Expressive                                    | Offset photographic installation and large typographic inversion       |
| Originality      | Conservative portfolio   | Spatial exhibition                            | Stock repetition still limits authorship                               |
| Colour harmony   | Restrained               | Coherent chapter colours                      | Photograph colour remains untouched                                    |
| Typography       | Uniform                  | Strong display/UI/prose roles                 | One licensed file; synthetic semibold retained                         |
| Composition      | Repeated vertical plates | Layered opening, uneven horizontal collection | Mobile keeps a dedicated feed layout                                   |
| Motion           | Small reveals            | Input/scroll-driven depth                     | Actual perspective matrices change with scroll                         |
| Feedback         | Functional               | Tactile                                       | Save/tap animation, magnetic CTA, selected navigation                  |
| Mobile usability | Familiar                 | More polished                                 | 44px disclosure height; narrow Explore actions still compact           |
| Forms            | Basic preview            | Consistent labelled surfaces                  | Disabled; no real validation or submission claimed                     |
| Accessibility    | Existing foundation      | Retained and checked                          | Native dialogs, focus, noindex and reduced motion survive              |
| Consistency      | Homepage-led             | Shared across 12 screen types                 | Profile, reviews, services, forms, dialogs, saves, preferences and 404 |
| Premium feel     | Conservative             | More deliberate and expressive                | Owner approval, authentic content and real-device checks remain gates  |

No award readiness or WCAG certification is claimed. The content is still a stock-image prototype, and the review is not independent.

## Actual checks

- Production build: 29 pages. Full npm check: zero errors/warnings/hints; worker TypeScript passed. Lint and all four existing tests passed.
- Existing frontend suite passed across 320–1920px: no overflow/broken images, save persistence and story focus restoration. Existing route suite: 87 assertions passed.
- Phase 1E captures: 12 page types at 390/768/1440px, plus story/comment/share/gallery/reel states and desktop scroll positions. Axe: zero violations on all 12 page types at 390 and 1440px; gallery dialog also passed. Page-error collection is empty.
- Final Services verification: headings retain usable width at 320/390/768/1440px; no overflow or axe violations. The 200% browser zoom and physical-device/screen-reader matrix remains unverified.
- Desktop pointer depth measured 4px/2px, magnetic CTA -4px/-2px with reset. Scroll perspective matrices changed after native wheel scrolling. Exhibition advanced 893px. Synthesised Chromium touch swipe moved the mobile gallery 356px. Story tap/next/close, focus restoration, save persistence, search/reset/category and saved collection passed.
- Reduced motion: hero animation and transform are none. Without JS: all four Work studies and permanent links remain crawlable; noindex preserved; 320px reflow passed.
- Isolated cold mobile Lighthouse: performance **98 / 99 / 100**, accessibility **100 / 100 / 100**, best practices **100 / 100 / 100**, SEO **69 / 69 / 69**. LCP 2339.9 / 2192.8 / 1657.7ms; CLS 0.00203 / 0.00141 / 0.00160; TBT 63 / 1 / 0ms; transfer 339,828 bytes. Median performance 99; median LCP 2192.8ms. SEO retains the intentional development noindex. Lab TBT is not field INP.
- Earlier concurrent browser QA produced performance 83/93/99; those reports are preserved as lighthouse-concurrent-_.json. Earlier accessibility 96 exposed insufficient disclosure targets; the 44px fix is reflected in the final 100 scores. Final reports: lighthouse-mobile-_.json. The later tablet-link CSS-only correction does not change motion or media delivery.

## Evidence and limits

Before: before/. First implementation: initial/. Reviewed result: after/. Desktop and mobile WebM walkthroughs: walkthrough/desktop.webm and walkthrough/mobile.webm. Video contact sheets were extracted and inspected as well as recorded browser interactions. Temporary failed recording attempts may leave additional generated WebM files; the two named files are the completed walkthroughs.

The implementation uses existing public derivatives; no new dependencies or remote fonts. Native CSS handles masking, perspective, scroll timelines, colour fields and finite transitions; small TypeScript adds pointer depth, bounded magnetic CTAs and horizontal controls. No idle loop, scroll hijacking, WebGL, backend, account, billing or public deployment. Existing legal drafts, security, Cloudflare architecture and privacy restrictions remain intact. Multi-step enquiry/validation would add misleading complexity while submissions are disabled.

Remaining: authentic owner imagery/reviews/team information; repeated category thumbnails; poster-only reels; real iOS/Android/browser zoom/assistive technology and field performance tests; compact Explore targets below the preferred 44px width. No external reference interaction was re-tested in this phase. Preview retained at http://localhost:4321/ for local visual review.
