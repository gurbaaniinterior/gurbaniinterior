# Environment audit

Date 2026-11-27. Initially empty workspace, no Git repository or prior work. Windows NT build 10.0.26300.0, PowerShell host; use Windows-compatible `.cmd` launchers. No administrator privileges or global PATH/execution-policy changes used.

| Tool             | Audit / result                                                                                                                                            |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Node.js          | Existing v24.20.0 LTS; compatible with installed Astro >=22.23.4 and Wrangler >=22.12 engines                                                             |
| npm              | Existing 11.19.0, use npm.cmd; `.ps1` launcher blocked by execution policy                                                                                |
| pnpm             | Missing; not essential, npm chosen to avoid duplicate package managers                                                                                    |
| Git              | Existing 2.52.0.windows.1; local repository initialised, no remote or commit published                                                                    |
| GitHub CLI       | Missing; deferred, no remote account work needed                                                                                                          |
| Python           | Existing 3.14.4; isolated venv successful, no second Python installed                                                                                     |
| uv               | Missing; deferred, existing Python venv/pip sufficient                                                                                                    |
| FFmpeg / FFprobe | Initially missing; portable upstream-listed Gyan 9.1 essentials build installed in ignored .tools; publisher SHA-256 verified                             |
| Codex CLI        | Existing 0.160.0; codex.cmd works, login status Not logged in                                                                                             |
| Headroom         | Initially missing; headroom-ai 0.45.0 lean extra installed wheels-only in .venv-dev; CLI/help/offline compression work; authenticated integration blocked |
| Wrangler         | Initially missing; 4.168.0 project-local npm dev package, no global install; local emulator and no-upload bundle dry run work                             |
| Instaloader      | 4.16 in isolated venv; CLI works, no Instagram acquisition attempted                                                                                      |
| Gitleaks         | Portable 8.30.1 in .tools, official release archive checksum verified                                                                                     |
| Sharp            | 0.35.5 project-local dev package; native Windows image processing smoke test passes                                                                       |

Direct npm versions are exact in package.json/lock. Python installed environment pinned in requirements-dev.lock.txt for this Windows/Python version; it is an environment snapshot, not a hash-locked cross-platform resolver. No full dependency source/security audit is implied. Installers: official npm/PyPI package managers and inspected local portable-download scripts, no fetched shell script execution. Node postinstall sources inspected; no explicit blanket lifecycle-script approval added. No paid services/accounts activated.

Sandbox network initially blocked npm reads (EACCES); approved execution allowed official registry installs. Wrangler tried default logs outside workspace; scripts now direct logs into `.tmp/wrangler-logs`. The local emulator required approved loopback/network execution for its standard development metadata fetch. Actual bindings stayed local. No Cloudflare login was needed. First FFmpeg checksum request hit a PowerShell parser exception; basic parsing fixed it and verified retry succeeded. No failed check was hidden; see PROGRESS.md.

Astro's telemetry configuration attempted a global profile write on a later run. `scripts/astro.mjs` now disables telemetry in the child process for every build/check, without editing global settings; final checks/build passed. Package scripts use the installed Astro 7 `bin/astro.mjs` entry point.

Outstanding: local Codex CLI login, real media/rights and owner information, legal/log-location review, authorised staging verification of CPU/Access/deployment/quota behaviour. GitHub CLI/uv/pnpm are intentional omissions, not Phase 0 blockers.
