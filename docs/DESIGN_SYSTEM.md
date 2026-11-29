# Current visual system: Phase 1E — pending visual review

29 November 2026. The owner authorised replacement of the Phase 1D palette and presentation. Current concept and composition contract: DESIGN.md. Existing architectural, legal, security and acceptance budgets below remain unchanged.

- Base: cream #F7EFDF / chocolate #2A1814. Chapter accents: amber #FFC15E, violet #4930A5, sky #C6DEF0 and pink #F1C7D4; functional sea green #155B52 and berry #9B275B. No colour filtering of architectural photographs.
- Recast the licensed self-hosted Manrope into oversized 600 display, compact 600 controls and readable 400 prose. No new font downloads or packages.
- Desktop: dimensional photographic installation, bounded pointer depth, native scroll-linked perspective/type, unequal horizontal exhibition and colour-specific chapters. Mobile: compact installation, colourful stories, tactile feed/Explore cards, consistent five-action rows and translucent five-tab navigation.
- Forms retain clear persistent labels and disabled prototype fields. Dialogs, saved/empty states, profile, reviews, service/project pages, preferences and 404 share the new system. No multistep form is justified while submission is disabled.
- Motion has no idle loop, smooth-scroll replacement, WebGL engine or external dependency. Reduced motion/touch use simpler states. Caption disclosures have 44px minimum height. Narrow Explore action widths remain 25–28px, meeting the 24px floor but below the preferred 44px.
- Evidence: phase1e-qa/ before, initial and after screenshots; walkthrough/ local WebM recordings; raw Lighthouse and interaction JSON. Manual single-context critique uses actual renders; Impeccable engine and Headroom remain unavailable. No backend/publication authorised. Stop for owner visual review.

---

# Current visual system: Phase 1D — pending owner review

29 November 2026. Phase 1C visuals are superseded by this local redesign; architecture and all historical acceptance budgets below remain in force.

- Canvas #F6F6F0, quiet surface #EBEDE2, ink #0C0C0C. Shadow of Night #20434F supports focus and selected discovery; Fig Cluster #704052 marks liked state; Forrester #3E4F43 supports secondary actions. Dark colours remain selective.
- Retain the self-hosted OFL Manrope alternative to commercial Neue Montreal. One 14,108-byte font; contemporary sans display, -0.035 to -0.04em tracking, 96px desktop cap, compact mobile headings and 16px base. No new fonts/packages.
- Desktop: floating translucent navigation over a near-viewport photographic opening, paired consultation/discovery CTAs, unequal editorial project plates, a full-width material moment, interactive category plates and a concise final consultation/FAQ composition.
- Mobile: 540px feed maximum, 16px gutters, compact header/stories, consistent actions (like/comment/enquire/share left, save right), glass image controls, native full-screen photo/story/reel dialogs and five-tab safe-area navigation. Work is a two-column Explore collection with accessible search, category pressed states, live counts and empty/reset paths. Narrow grid actions use 30px targets; full feed targets are 44px.
- Native CSS scroll timelines create one bounded architectural aperture moment and subtle image drift. Natural scrolling, static visible content and reduced-motion alternatives remain mandatory. Translucency is reserved for navigation and media controls.
- Shared crawlable content/permanent URLs, development noindex, legal drafts and disabled personal-data collection remain intact. Stock studies, repeated story thumbnails and poster-only reels remain explicit limitations.
- Evidence and manual Impeccable critique/audit limitations: docs/phase1d-qa/REVIEW.md. Stop for design review; no production backend or publication is authorised.

---

# Current visual system: Phase 1C

28 November 2026. Phase 1B visuals rejected; this section supersedes their palette, serif typography and compositions. Architecture, interactions, accessibility and performance budgets below remain mandatory.

- White Design `#F6F6F0`: page, navigation and reading surface. Artifice `#EBECE7`: quiet panels, process and footer. Ink `#202622`, muted `#59615A`, borders `#D5D8CE`; existing deep green appears only in restrained interaction states. No additional attached visual reference was accessible; the two supplied hex colours were used directly.
- Self-hosted SIL OFL Manrope is the licensed modern sans-serif alternative to a commercial grotesk. Only its existing 14,108-byte Latin WOFF2 is requested. Newsreader is no longer requested. Regular display type uses tight tracking and a fluid 36-132px scale; UI uses deliberate weight, not serif/sans contrast.
- Desktop: near-viewport architectural image with a functional contrast scrim, oversized white headline, staggered image plates, light editorial panels, ruled services and large typographic footer. Tablet keeps adaptive columns. Mobile: compact image introduction, horizontal stories, closely spaced edge-to-edge journal, clear icon actions and a quiet safe-area bottom bar.
- Original logo derivative is unchanged. Selected cached Lucide SVGs replace the old handmade icon set; licence is retained at public/licenses/lucide.txt. Previous/next chevrons are visually distinct. Likes/saves use filled state plus aria-pressed; no engagement counts.
- About uses a studio identity panel; Reviews uses a compact genuine-review empty state. Contact/consultation use split compositions on desktop and a readable stacked layout on mobile. Disabled data collection and draft legal routes remain intact.
- CSS-first image reveals and a 12px maximum native scroll-timeline image drift are decorative enhancements. Text/images remain visible without JS. Reduced motion disables these effects. No animation package, React hydration, backend or media acquisition added.

Phase 1C evidence: docs/phase1c-qa/ contains actual Edge/Playwright screenshots and raw responsive, route, axe, bundle and mobile Lighthouse results. Stock imagery/category thumbnails and poster-only reels remain explicit prototype limitations. Real-device and assistive-technology verification is still required before launch.

---

## Historical foundation and unchanged acceptance budgets

# Design and quality requirements

Phase 1A proposal, 27 November 2026. Phase 0 is approved; production visual identity is not. One 150px logo reference was retrieved from gurbani_3d and inspected through a stripped preview. Its deep green and pale stone linework inform the tokens below; no project photography was acquired, so colour harmony, hero selection and crops remain provisional. Brand name and Sirsa/Haryana are supplied facts; other business claims remain owner inputs. Do not imitate Instagram trademarks or copy proprietary layouts/assets. See BRAND_IDENTITY.md, DESIGN_REFERENCES.md and LAYOUT_SPECIFICATIONS.md.

## Brand and colour tokens

Concept: a material journal with direct conversation. Preserve the original G/architectural linework/wordmark rather than inventing a luxury monogram. Current reference is opaque white; keep its white tile on dark surfaces. No automatic background removal or recolouring, no traced SVG. Request transparent/vector master and approved icon mark before final logo usage. Source pixels are capped at native resolution; see BRAND_IDENTITY.md for 12 draft assets and limits.

| Token           | Proposed value | Use                                                                  |
| --------------- | -------------- | -------------------------------------------------------------------- |
| brand-primary   | `#0e3430`      | Logo-sampled deep green, primary CTA, links, focus on light surfaces |
| brand-secondary | `#cfc8b8`      | Logo-sampled pale stone, decorative panels only                      |
| canvas          | `#f6f3ed`      | Warm mineral page surface                                            |
| surface         | `#ffffff`      | Reading cards and logo tile                                          |
| ink             | `#172b28`      | Headings and body text                                               |
| muted-ink       | `#58645f`      | Supporting text                                                      |
| subtle-line     | `#d7d4cc`      | Nonessential dividers, not sole control boundary/focus cue           |
| error           | `#a33132`      | Errors with text/icon, never colour alone                            |

Measured sRGB contrast: primary/white 13.53:1; ink/canvas 13.42:1; muted/canvas 5.57:1; error/white 6.90:1. Secondary/white is only 1.67:1 and must not be used as text, focus or a meaningful UI boundary. These calculations verify static token pairs, not a complete UI audit. Evidence in phase1a-colour-checks.json. Hover uses underline/position/state as well as colour. Focus on dark surfaces uses a white inner ring and contrasting outer ring.

## Typography

Proposed display: Newsreader normal 400, optionally 500 only if used. Body/UI: Manrope normal 400 and 600. Do not assume either is the logo font. Both official Google Fonts sources carry SIL OFL 1.1; retain licences, respect reserved-name conditions when modifying/subsetting. Self-host Latin WOFF2 subset initially; add a properly licensed Devanagari family only if Hindi content is approved. Do not subset away real names/punctuation or transliterations. No remote Google Fonts CSS/API request. No font files downloaded in this phase.

Budget <=60 KB initial mobile font transfer; prefer one body file and a deferred display face, `font-display: swap`, measured metric-compatible fallback. Use system sans/Georgia until actual subset bytes and CLS are tested. A variable file is not automatically smaller: compare actual files before choosing it.

| Style            | Mobile / desktop           | Line height and weight                              |
| ---------------- | -------------------------- | --------------------------------------------------- |
| Display          | 38–48 / 64–88px with clamp | 1.05–1.12, Newsreader 400; avoid clipping ascenders |
| H1 project       | 32–40 / 48–64px            | 1.15, display 400                                   |
| H2               | 28–32 / 36–48px            | 1.2, display 400                                    |
| H3               | 20–24 / 24–28px            | 1.3, body 600                                       |
| Body             | 16 / 17px                  | 1.6, body 400; measure <=65 characters              |
| Controls         | 14–16px                    | 1.4, body 600; 44px control box                     |
| Labels / caption | 13 / 14px                  | 1.5; avoid small pale all-caps body copy            |

Use relative rem/clamp tokens and honour browser text scaling. At 400% zoom a large heading must reflow, not overflow. Tracked uppercase applies only to short optional category labels (0.06em), not long headings or supplied logo lettering.

## Geometry and components

Spacing scale in px equivalents: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Base page inset 16px mobile, 24px tablet, clamp(32px, 4vw, 80px) desktop. Max content 1440px; prose 65ch. Mobile vertical section gaps 40–64px, desktop 80–128px. Breakpoints are content-driven: compact <768px, intermediate 768–1023px, expanded >=1024px, wider editorial gutters >=1440px. Implement one shared semantic tree; no duplicate desktop/mobile media downloads.

- Radius: photography 0–4px; buttons/cards 4–8px; dialogs 12px on mobile only where clear; circles 50% for category/story/avatar controls. Avoid turning every architectural frame into a pill. Overlay shadows are subtle and functional, not decorative.
- Primary button: deep green fill/white text, 44px minimum height, 16–20px horizontal padding, 4px radius. Secondary: transparent/light surface, deep green text and visible 1px deep-green border. Text links underline; disabled controls explain why and do not masquerade as active enquiries.
- Icon style: consistent 24px viewBox, approximately 1.75–2px stroke, rounded joins, neutral/deep green. Prefer a few static SVGs (Lucide conditional, retained ISC/MIT notices) over a runtime registry. Use accessible button names; aria-pressed for local like/save state. No invented count badges.
- Story circle: 64px image within 2px green ring, 4px separation, 8px inter-item gap; label below, selected category indicated by text/aria-current as well as ring. Native horizontal overflow with visible next-item hint; no Instagram gradient.
- Project card: status/title, natural-ratio media sequence, 44px action row, approved caption and permanent project link. No artificial elevation or uniformly cropped material details. Render/completed/progress badges use explicit words; unknown remains unknown.
- Reel viewer: native dialog planned, black/very dark presentation surface, contained original frame, caption/transcript, always-reachable close and play/pause/mute, progress information, share and project enquiry. One playing video, `preload=none`; no gesture-only dismissal, auto-next or forced vertical crop.
- Mobile navigation: five fixed equal Home/Work/Services/Reviews/About items, icon+visible label, >=56px height plus safe area. Reserve body/focus space; 44px targets, aria-current, no anonymous floating unlabeled icons.
- Desktop navigation: >=88px header, verified logo/name, concise links and consultation CTA. No scroll hijacking/mandatory fullscreen menu. Collapse based on actual fit; retain keyboard/focus behaviour and content parity.

## Motion and states

CSS first. Feedback 100–160ms, disclosure 180–240ms, dialog fade <=200ms; ease `cubic-bezier(0.2, 0, 0.2, 1)`. Translate at most 8px for a purposeful reveal, no scale/parallax/image distortion. Below-fold reveal is optional and must not leave content invisible without JS. No loading intro, smooth-scroll library or heavy 3D. Under `prefers-reduced-motion: reduce`, remove spatial transforms, smooth scrolling and shimmer; use immediate state changes or a brief nonspatial fade only when helpful.

Skeletons match reserved image ratio/card height and use static neutral blocks, never false content. Empty category/story groups are omitted; Work explains no published projects rather than seeding fictional entries. Empty Reviews says no approved reviews are available; homepage testimonial section omitted. Empty saves explain device-local state. Errors preserve dimensions, show readable text/retry and announce results; no false enquiry success. Loading indicator is labelled and does not move focus. Store failures must not silently discard a user's action.

## Image and video rules

Architectural material/colour fidelity outranks a size target: inspect texture, fine edges, warm/cool light, banding and original composition. Pipeline upper-budget failure means editorial review, never an endless quality reduction loop. Use native aspect ratios, avoid cropping verticals/perspective unless explicitly reviewed, and classify renders before writing completion claims. No project hero or room category has been approved from this logo-only inventory. Video landscape content remains landscape; portrait media is contained, with any manual-reframe need flagged. Music permission is separate from platform access.

Use responsive `<picture>` with AVIF/WebP and appropriate fallback; browser selects one source. LCP still eager, rest lazy, dimensions reserved. Single video playback manager pauses offscreen/hidden/other players; captions/transcripts required. Full-screen media does not replace static crawlable project/service text. Font/gallery/CTA and noindex/security requirements continue unchanged below.

Mobile: original circular category selectors with visible labels, project feed, accessible galleries, optional full-screen video/dialog, local saves, share fallbacks and project-specific WhatsApp links. Fixed navigation Home/Work/Services/Reviews/About respects safe-area insets and does not obscure content or focus. Public comment submissions are plain text, queued for moderation. Avoid infinite-scroll-only navigation: provide crawlable pagination/project links and position restoration.

Desktop: semantic architectural portfolio with a lightweight cinematic hero (static poster first), editorial grids, shared projects/services/reviews and consultation flow. Breakpoints follow content, not user-agent sniffing. No missing mobile content/metadata. No mock testimonials, invented addresses or unsupported superlatives.

| Budget                            | Launch acceptance                                                             |
| --------------------------------- | ----------------------------------------------------------------------------- |
| Mobile Lighthouse performance     | >=95 across 3 cold runs, median; preserve raw reports/device profile          |
| LCP / INP / CLS                   | <=2.5s / <=200ms / <=0.1 at 75th percentile when field data is sufficient     |
| Initial JS                        | <100 KB compressed total                                                      |
| Initial mobile / desktop transfer | <600 KB / <1 MB excluding deliberately requested video                        |
| Video concurrency                 | <=1; pause offscreen, on tab hide and when another starts                     |
| Accessibility                     | WCAG 2.2 AA target; automated checks plus manual keyboard/screen-reader tests |

Use `<picture>`/sizes/srcset; explicit width/height; eager only LCP image; lazy below-fold images; videos `preload=none`, poster, user initiation and no sound autoplay. No eager loading of opposite-device variants. Native CSS motion first, reduced-motion disables nonessential motion. Keep captions/transcripts and pause/exit controls for video. Meaningful alt text describes real designs; decorative images use empty alt.

Controls have accessible names, >=24 CSS-pixel minimum targets subject to WCAG exceptions (aim 44), readable 16px base text, visible focus, correct landmarks and skip link. Contrast >=4.5:1 normal text, 3:1 large text/UI as applicable. Dialogs manage focus/escape; carousels expose previous/next labels, keyboard control and announcements without autoplay. Respect zoom 200–400%, reflow and forced colours.

Phase 1 test matrix: low-end Android on slow 4G/CPU throttle; real iPhone Safari for video and safe areas; Android Chrome; iPad/tablet; desktop Chromium/Firefox/Safari; portrait/landscape; keyboard, VoiceOver/NVDA/TalkBack; reduced motion and slow/offline failure. No Phase 0 Lighthouse or real-device scores are claimed for the production experience.

## Phase 1B implementation - 28 November 2026

Local prototype authorised after Phase 1A approval. The material-journal direction is implemented with Astro static HTML, lightweight CSS, Newsreader/Manrope and native dialogs/scroll snap. Tokens and acceptance budgets above are preserved. Source concepts and composition notes: DESIGN.md.

Mobile categories appear immediately below the sticky logo/name/message header, with native horizontal scrolling. The image journal uses full-width plates and fixed safe-area navigation. Desktop uses a split hero, staggered portfolio, green manifesto and ruled service list. Tablet retains a two-column adaptive portfolio with reduced gutters.

Fonts: self-hosted Latin 400 WOFF2 files, 14,108 + 22,480 = 36,588 bytes; OFL notices in public/fonts. Browser-synthesised heavier UI states are used instead of additional font downloads. Display swap remains enabled. Static icons are locally authored geometric SVG paths, not a runtime icon registry.

Stillness at rest is intentional. CSS entrances never lower text contrast; reduced-motion removes spatial motion. Story timer exists only while the viewer is open. All feed galleries reserve aspect ratios. Image dimensions use source proportions; crops are deliberate presentation windows, while fullscreen previews contain original frames.

Review status: automated accessibility checks do not certify WCAG conformance. Real assistive technology, iOS safe areas and video remain launch gates. Exact evidence and limitations are in PHASE_1B_REPORT.md.
