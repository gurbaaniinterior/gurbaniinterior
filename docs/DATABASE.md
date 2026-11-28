# Data design

Design only; `0001_foundation.sql` contains synthetic proof data, not a business schema.

| Entity           | Minimal fields / constraints                                                                                                                                       |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| projects         | opaque id, unique permanent slug, title, approved description, service/category, genuine location granularity, draft/published/archived, revision, published_at    |
| media            | project FK, content hash unique, public object key, type, width/height, duration, alt text, sort index, source reference, rights review, visual review, poster key |
| media_variants   | media FK, profile, format, width/height, bytes, hash, unique object key                                                                                            |
| comments         | project FK, display name, plain text bounded body, pending/approved/rejected, created_at, moderator identity, moderated_at, retention deadline                     |
| enquiries        | project FK optional, minimum contact data, purpose/notice version, created_at, status, deletion deadline; no client plans/files here                               |
| releases         | revision, snapshot hash, requested_by, queued/building/failed/published, deployment id, error code, timestamps, idempotency key unique                             |
| audit_events     | actor subject, action, record id, revision, timestamp, outcome; redact content/contact values                                                                      |
| privacy_requests | request id, request type, verification status, received/due/completed dates; minimise identity proof                                                               |

Foreign keys on; CHECK constraints on states, length limits in schema and API. Index `(status,published_at,id)` for feed, `(project_id,status,created_at,id)` for comments, and enquiry retention deadline. Cursor pagination <=20 records/page; no unbounded SELECT or expensive LIKE scans. Counters must be reconciled and write budgets include indexes. Visitor IP is not a permanent unique identity; anonymous likes cannot be fraud-proof without accounts. Local saves are device-local and user-clearable.

No secret, binary media or private documents in D1. Public build export allowlists fields; never export enquiries, pending comments or raw audit events. D1 role boundaries must be enforced by API because database bindings are privileged. Audit entries and record mutation should be atomic where supported. Plan schema version/rollback compatibility and export before migration; never blindly run a down migration against production.

Backup objective proposed: daily encrypted export, 24-hour RPO / 4-hour RTO, 7 daily + 4 weekly copies, owner-controlled external storage subject to India log/privacy constraints. Measure actual export/restore, access and quota costs before launch. Quarterly restore to a separate local database, verify row counts, foreign keys and representative project URLs. Keep a restore evidence log. Free Time Travel alone is insufficient.
