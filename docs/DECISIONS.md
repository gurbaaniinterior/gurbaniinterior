# Architecture decision records

2026-11-27 — Phase 0 reviewed/approved by owner. Phase 1A design/content decisions below await review before Phase 1B.

## ADR 001 — Static Astro plus small API Worker (accepted locally)

Context: 1–2k visitors/month, 20k capacity, strong SEO and two layouts. Decision: Astro static output, shared content, responsive CSS, optional React islands; Hono API. Benefit: zero default hydration, avoids SSR CPU costs. Tradeoff: publishing requires a build and reconciliation. Next.js deferred because its full server model adds deployment/runtime complexity here. Supabase deferred because another service/account and paid scaling path are unnecessary initially. Neither is rejected as unsuitable universally.

## ADR 002 — Native SQL before Drizzle (accepted)

Use parameterised native D1 statements, versioned migrations and typed DTOs. Drizzle Apache-2.0 is compatible but not yet needed. Add only if relations/migrations demonstrate a concrete benefit. Keep SQLite-compatible SQL and isolate storage adapters for portability.

## ADR 003 — Access for admins, visitors remain anonymous (planned)

No custom passwords or mandatory visitor accounts. Use named Access identities plus IdP MFA and backend JWT validation. Clerk is deferred until customer accounts are a real requirement. Anonymous saves/likes initially local; public counts require bounded idempotent backend design and an abuse review. No reliable cross-device identity is promised.

## ADR 004 — Local media; R2 activation gated (accepted)

Sharp and FFmpeg run locally; originals external; public derivatives separately reviewed. 8 GB proposed account-wide ceiling with operation monitoring. R2 is usage-billed, so no activation without explicit approval. Initial static assets are a fallback, not a commitment to host unbounded reels.

## ADR 005 — Native interactions and progressive enhancement (accepted)

CSS scroll snap, `<dialog>`, Web Share, IntersectionObserver, native video and CSS motion first. No GSAP/Motion/Lenis until a measured requirement warrants them. One video at a time; keyboard/reduced motion remain first-class.

## ADR 006 — No global Headroom/auth changes (accepted)

Isolated dev environment; session wrapping only after source/security review and auth compatibility checks. No persistent service or memory indexing. Native Codex remains supported. Actual observations and failures belong in HEADROOM.md; savings are not guaranteed.

## ADR 007 — No automatic external deployment in Phase 0 (accepted)

Quality-only CI; no cloud IDs, production secrets or remote Git. Owner owns domain, GitHub, Cloudflare, IdP and recovery codes. Provisioning/publishing remains a later explicit action.

## ADR 008 — Stop restricted acquisition; accept owner export (Phase 1A)

gurbani_interior failed with unavailable post metadata before any project media saved. No retry/login/bypass or alternate downloader. Separate logo-reference gurbani_3d public picture succeeded. Owner export/originals is now the project-content input; classification, project grouping and hero selection remain unknown. Nullable manifest records evidence instead of fictional project entries.

## ADR 009 — Preserve raster brand reference without reconstruction (Phase 1A proposal)

Source logo is 150px JPEG with white matte. Create native-size formats, draft favicon/app canvases and white-tile light/dark treatments; no vector tracing, font identification, cropping/recolouring or uncertain transparency. Request original master and approved isolated symbol. Sampled green/stone palette is a website proposal, pending owner and imagery review.

## ADR 010 — Native-first Phase 1B interactions (proposed)

Existing-tool measurements: Embla 7,619 gzip bytes; PhotoSwipe core/lightbox/CSS combined 24,210 gzip bytes; 12 static Lucide SVGs 975 bytes combined gzip. No app library installed. Start with scroll snap, semantic buttons, dialog and a small static SVG set; reconsider a library only for an observed functional/accessibility need, then measure actual route chunks. No Motion/GSAP/shadcn installation.

## ADR 011 — Static stills before public reels (proposed)

Current small logo drafts fit static-file quotas but have no publication approval; full project-library feasibility awaits media. Prefer approved stills/posters on Workers Assets. Direct byte-range video is not supported there; iPhone/Safari must be tested before selecting a video delivery path. R2 remains inactive; no speculative cloud/billing activation, keep 8GB proposal and independent operation monitoring.

## ADR 012 - Phase 1B local prototype authorised

28 November 2026: owner explicitly approved Phase 0/1A and authorised Phase 1B. Build a local static frontend with clearly labelled sample concepts, preserving Hono/Cloudflare and stopping before production backend or deployment. The previous Phase 1A stop instruction is superseded only for this approved scope. Instagram acquisition remains blocked and was not retried.

## ADR 013 - Native interactions and honest stock content

Adopt Astro and plain CSS with no React islands because all scoped interactions fit native browser APIs. Four fictional sample studies share one TypeScript content model; individually accessible routes remain crawlable and noindex. Likes/saves are browser-local with no counts. Comments and consultation/contact inputs remain disabled. Proposed categories/services and legal templates need owner review. No actual client/project credentials are invented.

## ADR 014 - Bounded static media and measured delivery

Temporary commercially permitted Unsplash interiors are processed outside checkout with the existing rights-ledger pipeline; only stripped derivatives enter public/media. Preserve the acquired white-tile gurbani_3d logo derivative unchanged. Two Latin WOFF2 files fit the 60KB font budget. Prefer WebP over the larger generated AVIF samples based on actual network measurement. Static assets and gzip local preview meet the observed transfer budgets; R2 remains inactive. Reels are labelled poster previews; optional source/caption configuration and playback guards are prepared, but actual video and Safari Range behaviour remain unverified.

## ADR 015 - Review gates remain explicit

Canonical origin is loopback until domain approval; robots/header/meta noindex protection stays enabled. No fabricated structured business data. Draft legal routes are local-only templates. No cloud account, live submissions, payments, authentication, admin or public publishing. Review design and real content before any next production phase. Lighthouse/axe are lab evidence, not field INP or legal accessibility certification.

## Phase 1B review evidence

The native-first decision is validated by a 4,123-byte gzip client bundle and observed median mobile Lighthouse performance 99. Public media URLs and dimensions are centralised in src/data/media.ts; project/service/category/reel configuration lives in src/data/site.ts. Three mobile lab LCP values are below 2.5s, but field INP and physical-device video/accessibility are not established. Preserve the stop-for-design-review gate and all launch approvals.

## Phase 1C visual supersession

The owner rejected Phase 1B visuals. Adopt White Design/Artifice, existing licensed Manrope as a sans-serif alternative, cached Lucide SVGs and separate compact-mobile/immersive-desktop compositions. Preserve all architecture, noindex, interactions, content rights and performance gates. No new runtime dependencies or backend scope. Await design review.

## Phase 1D — 29 November 2026

User authorised a local frontend redesign, superseding rejected Phase 1C visuals. Retain licensed Manrope, existing Lucide set, static Astro and native CSS/browser motion; no new packages. Separate mobile Explore composition from the journal using the same project data and URLs. Add device-local discovery and native project galleries; no backend activation. User declined critique sub-agents; manual single-context Impeccable review is disclosed because the bundled engine is unavailable. Scope ends at owner design review.

## Phase 1E — 29 November 2026

Owner authorised an expressive replacement of Phase 1D visual identity within local frontend scope. Use an architectural exhibition metaphor with native CSS perspective, scroll/view timelines, and finite pointer updates. Keep Astro, existing licensed Manrope/Lucide/public derivatives and all data/privacy restrictions. No GSAP/Three.js, new dependencies or remote media are needed. Keep the mobile journal and five tabs; desktop collection gains native horizontal navigation. Independent-agent critique remains declined; manual visual review is disclosed. No production/backend/publication approval is inferred.
