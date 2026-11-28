# Gurbani Interiors operating rules

- Phase 0 and Phase 1A reviewed and approved. Current scope: Phase 1B local frontend prototype, authorised 28 November 2026; stop for design review before production backend. No production admin, authentication, business APIs or deployment.
- Read relevant files only. Avoid unnecessary context. Never read original binary media, production secrets, authentication files or client documents; never print secrets.
- Do not rewrite unrelated work or install unnecessary packages. Prefer small, testable changes and existing components.
- Use strict TypeScript, static crawlable HTML, native browser features and portable interfaces.
- Preserve docs/SEO.md, docs/SECURITY.md and accessibility/performance budgets in docs/DESIGN_SYSTEM.md.
- Originals and client records belong outside this repository and Codex context. Public derivatives use URLs, never Base64.
- Never activate paid infrastructure, create accounts, publish externally or perform destructive actions without explicit approval.
- Use npm.cmd and codex.cmd on this Windows host; do not change PowerShell execution policy.
- Run targeted checks; document actual results and blockers truthfully. Update docs/PROGRESS.md and docs/DECISIONS.md when decisions change.
- Keep command output and responses concise. Headroom is development-only and must never receive sensitive material.
