# Headroom and native Codex

Installed isolated `headroom-ai[lean]` 0.45.0 from PyPI wheels under `.venv-dev` on Python 3.14.4. CLI/help works with Codex CLI 0.160.0 installed. No global Python/npm/auth configuration was changed. The lean extra still resolved a substantial dependency environment; exclude it from application runtime/build CI. uv is unnecessary because an existing Python venv provides isolation.

Official sources: [repository](https://github.com/headroomlabs-ai/headroom), [installation](https://docs.headroomlabs.ai/docs/installation), [security model](https://docs.headroomlabs.ai/docs/security-model), [Codex recovery](https://docs.headroomlabs.ai/docs/codex-recovery). Read the current installed source rather than assuming README support means this particular host/auth is validated.

## Compatibility findings

`headroom wrap codex --help` succeeds and advertises Codex support. Source in `headroom/cli/wrap.py` shows current normal routing uses process-local `--config` overrides and preserves provider identity, while default MCP registration can still write the durable Codex config. `--no-mcp` avoids registration but removes retrieval support; cleanup of prior Headroom-managed MCP entries can still occur. `--prepare-only`, persistent init/deploy/recovery are not appropriate for an unapproved global setup. No wrapper, service or global MCP registration was activated.

`codex.cmd login status` reports **Not logged in**. This chat's agent access does not establish a separately authenticated local Codex CLI. No API key/token was read, printed or copied. Therefore a small authenticated development-task A/B comparison cannot run in this environment. Current ChatGPT OAuth vs API-key routing support is an upstream claim; neither auth flow was exercised here. Full integration remains blocked, not proven unsupported in all environments.

Safe native fallback: continue this agent and use the installed `codex.cmd` directly for locally authorised tasks after the owner establishes its intended supported login outside proxy logs. Keep AGENTS.md context rules and targeted file reads. No global auth edits required by this repository.

Future evaluation procedure (not automatically enabled): use a disposable non-sensitive test project, review exact release/source and global MCP side effects, confirm intended authentication/provider, then evaluate `headroom wrap codex` with a session proxy. Keep message/request logging off, memory/indexing/learning off, no client data/secrets, loopback only, isolated ignored workspace, in-memory CCR and telemetry disabled. If durable config writes are needed, obtain approval first. Do not run `--no-mcp` as an effectiveness benchmark: compressed originals may be unretrievable. Do not create a persistent service just to test.

## Actual observation

`scripts/headroom-benchmark.py` processes a synthetic repetitive 200-row tool result with one error marker, entirely locally. Initial run could not fetch tokenizer data under sandbox network rules and used estimation; that result was discarded. Cached official OpenAI o200k_base data in `.tmp/tiktoken-cache`, then reran offline. See `headroom-benchmark.json` for actual reported before/after counts and elapsed time. The error marker survived. This is library compression on an artificial fixture, **not** measured Codex token savings, provider billing savings, answer equivalence or a development-task integration test.

Headroom uses a pure-Python content detector on Windows by default, warning that its native Magika/ONNX detector is unsafe there. Do not override to Rust/ONNX to hide that warning. Compression adds local elapsed time (roughly 1.4 seconds in the cached synthetic run); no LLM request or retrieval was performed. Retrieval token/latency overhead, extra MCP calls, cache effects and end-to-end accuracy are **unmeasured** and must be included in a future comparison. No guaranteed savings claim is made.

Privacy: the proxy sees plaintext agent traffic and credentials; optional request logging and default CCR persistence can retain sensitive data. Operational logs remain separate from request logging. It is not an isolation boundary. Offline library benchmark uses in-memory CCR, no message logs, no provider credentials and no personal data. Never proxy production secrets or private documents; do not use dashboard header maps as secret storage. Review Windows ACLs before any proxy test.

Phase 1A verification, 27 November 2026: existing Headroom 0.45.0 and Codex CLI 0.160.0 launch successfully; `codex.cmd login status` still returns Not logged in. No reinstall, proxy startup, global configuration change or credential inspection. Continue native Codex. No new token-savings measurement is claimed; Phase 0's synthetic library experiment is historical evidence only, not an authenticated development-task comparison. Retrieval overhead remains unmeasured.
