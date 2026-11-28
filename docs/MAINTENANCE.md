# Maintenance and ownership

Owner owns registrar, DNS, Cloudflare, GitHub, IdP and recovery credentials. Assign a named technical maintainer, content moderator and privacy/incident lead before launch; no invented contacts. Schedule tasks only after authorised services exist; no external schedule is created now.

| Frequency / trigger        | Action and evidence                                                                                                                                                                  |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Each change                | Targeted type/lint/tests/build, rights/schema validation, secret scan, reviewed dependency advisories; keep CI evidence, no secret-bearing logs                                      |
| Weekly                     | Review dependency/security updates and Cloudflare/GitHub alerts; patch critical issues urgently with rollback readiness; no blind major-version merge                                |
| Daily after launch         | Review error/CPU/API and D1 row quotas, R2 bytes/A/B operations; encrypted DB backup; reconcile release/deployment state                                                             |
| 50/75/90% quota use        | Alert maintainer; investigate burst/abuse; freeze expensive functions before exhaustion; never auto-upgrade plan                                                                     |
| Storage 6/7/8 GB           | Alert / upload freeze / projected hard rejection; account-wide inventory and operation checks, no reliance on budget alerts as hard caps                                             |
| Monthly                    | Broken-link/sitemap/canonical/404 checks, Search Console indexing and queries, GBP details, perf regression and axe/keyboard checks; audit enquiry deletion jobs and backup expiry   |
| Quarterly                  | Restore backup into isolated local DB and record times/counts/integrity; review admin allowlist/MFA/recovery, access logs, incident drill and redaction; review media/music licences |
| Six monthly / major change | Legal/policy/processor/location review with counsel; privacy rights and withdrawal test; device/browser/a11y and load/CPU tests                                                      |
| Domain renewal             | Owner enables renewal and verifies payment/recovery; calendar reminders 60/30/7 days before actual expiry, never invent expiry                                                       |
| Incident                   | Preserve evidence, contain, invoke reporting clocks, revoke/rotate credentials, recover known-good revision, document cause and remediation                                          |

Dependency updates: pin direct versions, use lockfile and reviewed PRs, retain attribution, inspect changed install scripts/native downloads, audit Python tooling separately. Headroom is not required for app build and should be updated separately in the ignored venv. No auto-running code from Cloudflare skills or downloaded captions.

Backup proposal: daily encrypted SQL export, 7 daily/4 weekly, independently controlled storage, 24h RPO/4h RTO pending measured owner agreement. D1 Free Time Travel is 7 days; quarterly restore drill is required. Export privately; backups/logs consume quotas and may need India residency. Do not store backups publicly or commit them. Access free logs are short-lived; lawful 180-day India logging (and later DPDP retention obligations where applicable) needs a separate reviewed solution; cost-zero compliance is unproven.

Rollback: freeze publishing, identify last known-good release/snapshot, use retained Worker/assets version and matching content publication pointer, verify public routes/headers/media and keep DB migrations backward compatible. Do not roll DB backwards blindly. Cloudflare version retention is limited; retain reproducible source/build metadata and protected immutable assets. Test deployment failure and partial-success reconciliation in staging before launch.

Quality-only GitHub workflow is provided without deployment credentials. Before authorised remote setup, set owner budget stop controls, avoid duplicate Cloudflare/GitHub builds, pin action SHAs, choose Linux runner and short/no artifacts. Current GitHub Free compute is a shared $12 monthly allowance; other products can consume it. A scheduled job is intentionally not enabled in Phase 0 to avoid unapproved account usage.
