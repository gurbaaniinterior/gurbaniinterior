# Phase 1D — visual critique and technical audit

⚠️ DEGRADED: single-context (sub-agents declined by user).

29 November 2026. Targets: home, Work, About, Reviews, project detail and native media viewers. Assessment A uses before/after Edge screenshots; B uses source inspection, Playwright, axe and Lighthouse. Impeccable critique/audit playbooks were applied manually. The installed skill launcher and detector could not run: engine 0.1.31 is absent and its cache/network setup is unavailable. No overlay or independent assessment is claimed. No ignore list was loaded. Questions skipped: the detailed redesign brief already specifies direction; the user chose single-context assessment.

## Before critique

Specificity: the architectural imagery is appropriate, but the huge tightly tracked headline, repeated text-led sections and repeated stock category images dilute the studio identity. Mobile has familiar actions but too much explanatory copy and little distinction between discovery and feed.

Priority findings:

- P1: Work has no search or category filtering and repeats the journal instead of offering visual exploration.
- P1: Desktop header occupies its own solid band; photography, captions and repetitive section structure lack a clear editorial sequence.
- P2: Display tracking reaches -0.065em, captions reach 8–10px, and mobile gutters/controls vary by component.
- P2: Carousels lack a project-specific full-screen view; image navigation uses separate space below photography.
- P2: Ten category circles reuse four images, including unverified room categories. Preserve explicit placeholder disclosure; owner media is required.

## After critique and polish

Specificity: an original photographic journal with floating navigation, a restrained opening headline, unequal project plates, a full-width material feature and category discovery. Mobile feed and Explore now have different jobs; the five persistent tabs remain. No new business facts were authored.

| Nielsen heuristic    | Before /4 | After /4 | Evidence or remaining issue                                              |
| -------------------- | --------- | -------- | ------------------------------------------------------------------------ |
| System status        | 3         | 3        | Pressed save/like, gallery position, live filter count                   |
| Real-world match     | 3         | 3        | Clear sample labels; category imagery still generic                      |
| Control and freedom  | 3         | 3        | Native Escape/close, reversible saves, empty-result reset                |
| Consistency          | 2         | 3        | Shared controls, type and gutters; narrow Explore actions remain compact |
| Error prevention     | 3         | 3        | Data collection remains disabled, no invented booking success            |
| Recognition          | 2         | 3        | Visible tabs, category filters and search                                |
| Efficiency           | 2         | 3        | Search, related designs and direct project enquiries                     |
| Aesthetic minimalism | 2         | 3        | Distilled hero/captions, less repeated metadata                          |
| Error recovery       | 3         | 3        | Storage fallback, honest empty state and filter reset                    |
| Help                 | 2         | 3        | Consultation FAQs and dedicated crawlable detail pages                   |
| Total                | 25/40     | 30/40    | Subjective review, not a certification                                   |

Cognitive load: before, 3 checklist failures (hierarchy, chunking, minimal choices); after, 1 (minimal choices). Five fixed tabs are deliberate; ten story choices still exceed the rubric's four-option heuristic and remain horizontally browsable. The empty review state and disabled enquiry remain emotional valleys, but are honest and direct. A first-time homeowner can browse by category; a returning visitor can retrieve local saves; a keyboard/reduced-motion visitor retains native links and dialogs. Real screen-reader and touch-device tests remain outstanding.

Strengths: photography leads; shared URLs/content survive across sizes; no motion library or additional font download. Remaining P2 issues: repeated stock photography, category mismatches, poster-only reels and a relatively long home journal. Avoid further visual invention until the owner reviews the composition.

## Technical audit, before → after

Accessibility 3→3/4; performance 3→4/4; theming 2→3/4; responsive 2→3/4; interaction quality 2→3/4. Scores are review judgements. Axe passes do not establish full WCAG conformance.

After: no horizontal overflow on home, Work, About, Reviews or project at 390, 768 and 1440px. Axe: zero violations on those five routes at 390 and 1440px. No page errors observed. Search empty/reset and category filtering exercised. Reduced-motion hero animation is none. Native story and full-screen gallery inspected. Mobile Explore retains 30px action widths above the WCAG 24px floor, below the preferred 44px target; this is a documented compact-layout compromise.

Cold mobile Lighthouse runs: performance 98/100/100; accessibility 100/100/100; best practices 100/100/100; SEO 69/69/69. LCP 2279.8/1662.4/1512.9ms; CLS approximately 0.00075; TBT 3/0/9ms; transfer 332,625 bytes. Development noindex is deliberately preserved. Raw reports are beside this file. These are lab results, not field INP or real-device evidence.

## Reference and tool limitations

Accessible reference content studied: [Studio McGee](https://www.studio-mcgee.com/) for image-led storytelling and editorial sequencing; [LPAS](https://lpas.com/) for category discovery and architectural immersion. Direct Edge navigation to reference sites was blocked by network policy; external screenshot/motion inspection cannot be claimed. Instagram/Houzz patterns are interpreted as familiar navigation, visual discovery and local saving, without copying assets or layouts.

Authoritative guidance consulted: [NN/g hierarchy](https://www.nngroup.com/articles/principles-visual-design/), [minimalism](https://www.nngroup.com/articles/aesthetic-minimalist-design/), [Apple materials](https://developer.apple.com/design/human-interface-guidelines/materials), [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [web.dev animation](https://web.dev/articles/animations-guide), [Google SEO](https://developers.google.com/search/docs/fundamentals/seo-starter-guide). Apple’s initial page requires JavaScript. Applied principles: clear scale/alignment; useful translucent overlays only; native keyboard controls; reserved image geometry; transform-led motion; crawlable content. Headroom is not exposed in this session.

Before screenshots: before/. After screenshots: after/. Full-page before captures include some unrequested lazy images; visible viewport imagery and separately captured feed/route screens provide the baseline. No original media, credentials or client records were read. Temporary development scripts are confined to .tmp/. No live-server overlay was started. Preview is loopback only and retained for requested owner review.

## Final verification closeout

Final Astro build: 29 pages passed. Astro check: zero errors, warnings or hints; earlier full npm check also passed worker TypeScript. Existing four automated tests, lint, frontend responsive/local-save/focus checks and 87 route assertions passed. Targeted Prettier checks passed for edited CSS, TypeScript, JSON and documentation. Repository-wide format check fails on bundled Impeccable files and raw QA JSON; these were not rewritten. Direct Astro formatting is unavailable because this repository has no Astro Prettier parser.

Additional final assertions pass for category URL selection, search empty/reset, project gallery next/Escape, skip-link focus, and no-JavaScript permanent project links/noindex. The skip link now explicitly focuses main. Discovery controls are JS-enhanced and remain hidden without JS; all studies remain visible.

Browser motion inspection exposed a minifier compatibility issue: timeline was combined into a shorthand that this Edge rejected. Keeping the timeline through a CSS custom-property fallback preserves an actual ViewTimeline. Scroll inspection now records the aperture moving from 4.22% to 1.67% inset; reduced motion remains none. Raw interaction evidence: interaction-checks.json. Final screenshot set refreshed after the fixes.

Stop for owner design review. No backend, publication, billing or Instagram acquisition was performed.
