# Proposed layouts for Phase 1B

Specification only, no production frontend implemented. Shared Astro semantic content, permanent project URLs and optional isolated interactions. Every project field below is an input slot, never an invented project name/location. Ordering follows owner-approved editorial priority, not fabricated popularity.

## Mobile, 360–767 CSS pixels

| Region              | Proposed layout and behaviour                                                                                                                                                                                                                                                                                                                                           |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header              | 72px minimum; approved logo tile at left (current low-resolution reference only in design review), visible Gurbani Interiors name, 44px message/enquiry control at right. Route to contact until verified WhatsApp number exists. Do not insert a fake number.                                                                                                          |
| Category stories    | 64px media circles with 2px deep-green border and an 8px gap; 13px visible label below; horizontal native scrolling, no drag-only access. Show only categories supported by actual media; 3D visualisations clearly labelled. Each circle links to a real collection page; optional story dialog is progressive enhancement. No animated 'unread' or engagement claims. |
| Feed project header | Approved title or honest review placeholder, status chip (render/completed/progress/unknown) and category; location appears only with approval. Permanent project link remains crawlable.                                                                                                                                                                               |
| Image carousel      | Native scroll snap, one frame at a time, natural aspect ratio with reserved dimensions; buttons, slide position and keyboard support accompany swipe. No auto-advance. Caption sits outside image; no costly blur/backdrop overlay.                                                                                                                                     |
| Actions             | Like, comment, project enquiry, share and save use separate 44px controls with labels/tooltips and visible state. Do not show counts without real data. Like/save may be device-local with a clear 'on this device' notice. Comments remain unavailable until moderation/API/privacy gates are met; explain state instead of a fake posting flow.                       |
| Caption             | Short approved overview plus real service/status links; expandable long caption retains static indexable text on the project page. Never copy an Instagram hashtag block as SEO text.                                                                                                                                                                                   |
| Reels               | Explicit play action opens native dialog in the later interactive scope; portrait content uses contain within viewport, landscape stays landscape with letterboxing. No stretching/automatic reframing. Caption/transcript, mute, pause/play, close, share and enquiry controls; one video at a time. Restore focus and scroll on close.                                |
| Pagination          | Load-more enhancement with ordinary paginated links; restore position after project navigation. No infinite-scroll-only archive.                                                                                                                                                                                                                                        |
| Bottom navigation   | Home, Work, Services, Reviews, About, five equal items; >=56px bar plus `env(safe-area-inset-bottom)`; icon + label, active indicator and aria-current. Body bottom padding equals bar + safe area + 16px. Focus must never be obscured. Reviews page has an honest empty state until genuine reviews exist.                                                            |

Touch: preserve native vertical page scrolling and pinch zoom; swipes are supplementary. Horizontal galleries use `touch-action: pan-y pinch-zoom` only where a tested gesture implementation needs it, not blanket suppression. Native scroll containers normally keep browser defaults. Reels use `100dvh` with safe-area padding and a sensible fallback; controls remain visible under browser chrome. No autoplay sound or automatic next video.

First mobile viewport budget proposal: 25 KB HTML, 25 KB CSS, 35 KB JS, 60 KB fonts (at most one necessary file preloaded), 220 KB hero/feed image, 25 KB category thumbnails, 10 KB logo/icons = 400 KB; leaves ~200 KB below the 600 KB ceiling. These are allocations, not measured production transfer. Prefer no React hydration for the initial feed.

## Tablet, 768–1023 CSS pixels

Two-column editorial overview where available space permits; shared header and accessible compact navigation. Keep bottom navigation until the full desktop header genuinely fits. Project detail can use a single wide image with a side caption at >=960px, but DOM reading order remains title/summary/media/details. Do not ship mobile and desktop trees with competing focusable controls.

## Desktop, >=1024 CSS pixels

| Sequence            | Proposed editorial composition                                                                                                                                                                                                                                               |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header              | 88px minimum; full approved lockup left, Work/Services/Online consultation/About/Contact and one consultation CTA; current source insufficient for a large crisp lockup. No menu animation blocking navigation.                                                              |
| Hero                | Best approved project still, 16:10 or carefully approved wide crop; compact honest heading and consultation CTA alongside/below, not over a busy image. No invented slogan is treated as final copy. Optional video only after playback/size/Safari tests and approval.      |
| Featured work       | 12-column grid: one 7-column landscape frame with a 4-column companion and 1-column breathing gap; next row reverses emphasis, not DOM order. Approved title/status/caption always visible. Max content width 1440px.                                                        |
| Services            | Residential and commercial only if confirmed; plain useful descriptions, related projects and clear enquiries. Additional categories require evidence.                                                                                                                       |
| Online consultation | Dedicated landing-page link and short process/scope section; no invented prices, turnaround or booking availability.                                                                                                                                                         |
| About / process     | Factual studio introduction and owner-approved process; no fabricated credentials, headcount, awards or experience figures.                                                                                                                                                  |
| Testimonials        | Genuine permitted testimonials only. Omit homepage section if empty; do not create anonymous sample praise.                                                                                                                                                                  |
| Enquiry             | Verified contact/WhatsApp route initially; forms wait for secure API/Turnstile/privacy work. Preserve context using approved project URL/title only.                                                                                                                         |
| Footer              | Contact, sitemap, privacy/rights/grievance, cookies/preferences, terms, disclaimer, copyright, consultation, accessibility and comment guidelines; payment/refund/cancellation only when applicable and reviewed. Unreviewed policies are not public placeholder legal text. |

Desktop transfer allocation: 35 KB HTML, 35 KB CSS, 50 KB JS, 80 KB fonts, 500 KB hero, 40 KB logo/icons/immediately visible secondary media = 740 KB; below-fold media lazy. Total remains under 1 MB. Initial client JS budget remains <100 KB compressed across both layouts; allocations do not authorise filling the budget unnecessarily.

## Shared failure and accessibility contract

Skeletons reserve exact aspect ratios and reading order; they do not animate under reduced motion. Image failure displays stable neutral frame, descriptive text and retry; no broken-height collapse. Empty categories are omitted, unknown project status is explicit, empty saves explain device-local storage. Offline share/enquiry failures offer a copy-link fallback with an announced result. Never emit a false 'sent' confirmation.

Gallery dialogs: focus enters close/title, traps only while open, Escape closes, returns to trigger; preserve captions and full-size download/access options where appropriate. Use live announcements only on user action, not every scroll event. At 200–400% zoom layouts reflow; visible focus and semantic buttons/links work without gestures. Reduced motion removes spatial transitions and disables smooth scrolling. Visual mockups await representative media; these specifications are not a claim of visual QA.

Phase 1B scope recommendation: local static home/work/project/service/online-consultation prototypes, responsive shared components and native gallery proof using approved media. Reel playback can be a local proof only after a rights-cleared sample. No admin/auth/production APIs or cloud/publishing work.

## Phase 1B implemented layouts - 28 November 2026

The approved local-only scope supersedes the proposal's empty-library rule for this prototype: four explicitly fictional stock-image studies are allowed. No sample is represented as completed studio work.

- Compact (<768px): sticky 70px logo/name/message header; configurable category circles first; compact headline and still image; single-column edge-to-edge feed; five-item bottom navigation with safe-area padding. Scroll margins protect keyboard focus from fixed bars.
- Intermediate (768-1023px): shared hero and two-column journal with tighter gutters; consultation header action omitted to preserve navigation fit.
- Expanded (>=1024px): asymmetric hero, 6vw section grid, staggered project plates, ruled services, split process and consultation compositions; desktop navigation and Book consultation action.
- Each sample project and proposed service has a permanent route. Project details pair separately identified stock references; they are not multiple documented rooms of one real project.
- Stories/reels use a modal dialog with focus restoration, previous/next/close/pause, keyboard and pointer navigation. Reel previews contain still posters until licensed source/caption URLs are configured.
- Contact and consultation forms are disabled, including all text fields. Reviews use an honest empty state. Legal routes are explicitly unapproved local review templates. Payments/refunds/cancellations have no active route or assumed terms.

Responsive evidence covers all eight requested home widths, plus 320/768/1440 on the complete route set. Screenshots and reports live under docs/phase1b-qa/.
