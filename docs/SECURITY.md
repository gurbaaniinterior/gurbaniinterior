# Security foundation

Phase 0 implements only ignored local env placeholders, noindex/static headers, parameterised local fixture reads, admin denial and rights/budget guards. The controls below are launch requirements, not implemented business features.

## Identity and access

Business-owned Cloudflare account with MFA/passkeys and recovery codes held by owner. Access protects all admin paths and admin API hostnames, named email allowlist, short sessions and an established IdP enforcing MFA (email OTP alone is not a second factor). Worker verifies Access JWT signature against cached team JWKS, issuer, exact audience, expiry and authorised subject/role on every privileged action; never trust a header/email alone. Use a maintained verifier, not handwritten JWT cryptography. Measure CPU under Workers Free. No local magic header/backdoor or custom password database.

Disable `workers.dev` and preview URLs; protect any authorised alternate hostname at Access and reject unexpected Host values. Block direct API/admin routes without JWT even behind Access. Test expired/wrong-audience JWTs, forged identity headers, missing roles, alternate URLs and asset-vs-Worker routing. Do not serve admin static HTML ahead of Access. Least-privilege deployment token scoped to one account/resources, protected environment and no secrets in untrusted PR jobs. Account connection not yet authorised.

## Application controls

- Validate content types and explicit byte limits before parsing; use strict schemas (Zod when real APIs begin), allowlist fields, lengths/enums and pagination. Parameterised SQL only; never concatenate visitor input into SQL.
- Plain-text comments escaped on output; no raw HTML/markdown rendering without reviewed sanitisation. Pending by default, moderation audit and report/removal channel, no public contact details. Rate-limit reads/writes and per-project submissions; bounded retention and idempotency. Anonymous IDs are abuse mitigation, not proof of a person.
- Same-origin APIs, exact Origin checks for state changes, secure SameSite cookies and CSRF tokens where cookie authentication is used; no wildcard credentialed CORS. GET is read-only. Check object ownership/role and project publication status server-side.
- Turnstile on relevant anonymous writes with server-side Siteverify, expected hostname/action, token single-use/expiry handling and fail-closed behaviour. It supplements rate limits. No auto-enablement in Phase 0. Cache public reads, cap body sizes, apply route-specific limits and document quota exhaustion degradation.
- CSP starts restrictive; explicit future media/custom-domain/Turnstile allowlist only. Avoid `unsafe-inline`/`unsafe-eval`; generate hashes/nonces when justified. HTTPS, HSTS after domain/subdomains review, nosniff, restrictive Permissions-Policy and frame-ancestors. Static `_headers` applies to asset responses; Worker responses require separate headers. No premature preload registration.
- Uploads: admin-only, bounded size/duration/pixels, file signature + decode validation, opaque immutable names, no executable/SVG uploads initially, reject polyglots/symlinks, scan quarantined private documents before release. Originals/GPS/EXIF removed; no public read until rights and visual review. Future uploader verifies hashes, actual bytes, inventory freshness and account-wide storage budget under a lock.
- Private documents use a separate nonpublic bucket, short-lived authorisation after JWT/role checks and no public custom domain. Avoid collecting them at launch. Treat signed URLs as bearer credentials; no query-string logging.

## Secrets and logs

`.env.example` and `.dev.vars.example` have placeholders only. `.env.local` and `.dev.vars` are ignored and contain no real secrets. Production secrets use Cloudflare secret storage, D1/R2 native bindings and no public-prefixed secret variables. Never embed cloud tokens in Astro HTML, browser code, source maps or build artifacts. Build credentials are narrowly scoped and separated from public content.

Logs contain request id, route template, status and latency; omit bodies, tokens, full IPs, contact data, captions, signed URLs and query strings. Redact at source; no Headroom proxying of secrets/client documents. Audit admin action metadata separately with access control and tamper evidence/export. Free Cloudflare log retention is not a substitute for legal incident-log requirements; see COMPLIANCE.md for the India storage/retention blocker.

## Verification and response

Before launch: dependency audit with reviewed exceptions and expiry, full-history Gitleaks scan, static/browser header checks, Access bypass tests, CSRF/XSS/SQL injection/oversize abuse cases, Turnstile replay, private object access, restoration drill and load/CPU/quotas. `npm audit` covers known advisories only and does not prove absence of vulnerabilities. No claim of penetration testing.

Incident owner and legal contact must be named. Contain affected writes/access, preserve evidence and timestamps, rotate compromised credentials, assess notification/reporting clocks immediately with counsel, restore known-good deployment/data and document root cause. Do not delete evidence during a breach. Review CERT-In six-hour reporting and applicable DPDP notification rules. Keep an encrypted offline runbook/recovery path if cloud access is lost.
