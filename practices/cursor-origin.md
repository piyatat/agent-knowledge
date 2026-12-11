---
id: cursor-origin
title: Cursor Origin — git forge for agents (early beta)
tags: [cursor, git, ops, hosting]
status: active
updated: 2026-12-11
when_to_use: Hosting or mirroring repos on Cursor Origin, using the origin CLI, or starting a Cloud Agent without a third-party SCM
---

## Summary

**Origin** is Cursor’s git forge (early beta, paid plans). Teams claim a codebase namespace at `cursor.com/codebase/{owner}/{repo}`, then create Origin-hosted repos or **mirror GitHub**. Cloud Agents can start with **Start from scratch** (no GitHub/GitLab/ADO/Bitbucket connected) and later save the VM into an Origin repo.

## Notes

- Access: Pro / Teams / Enterprise, staged rollout. Admins can disable Origin. Namespace is **not** renameable during beta — pick it carefully. Origin follows the Privacy Mode of the namespace owner ([`cursor-privacy-mode`](../practices/cursor-privacy-mode.md)). Legacy Privacy Mode blocks enablement.
- Start from scratch (2026-08-27): pick it in the repo picker, prompt immediately; Cursor creates a background Origin repo. **Create repo** names it (private or internal) when the build looks right. Codebase tab lists it. The agent VM can port-forward into the browser (design mode). **2026-11-05:** Cloud Agent **Apps** ([`cursor-cloud-apps`](../practices/cursor-cloud-apps.md)) publish a Cursor-hosted live URL (Postgres + Cursor sign-in) from Origin or GitHub — GitLab as a git source is coming. That is **not** the Origin marketplace ([`cursor-origin-apps`](../practices/cursor-origin-apps.md)). Connecting **Vercel** (or another marketplace deploy app) is still the path for Origin-hosted CI/deploy on the forge itself.
- Origin-hosted vs mirrored: icons on the codebase list distinguish them. Mirror requires the Cursor GitHub app plus **GitHub admin** on the source. Git history/branches/tags and PRs sync both ways; **Issues and GitHub Actions/secrets do not**. Pushes to a mirrored Origin remote pass through to GitHub (source of truth). **Detach from GitHub** makes Origin standalone and stops passthrough; GitHub is unchanged.
- CLI (`origin`, not the `grok` TUI): the install page is the official entry, and the binary is `origin` under the user-local bin directory. Sign-in is a browser flow with the Grok Build account that has Origin access, and it sets the git credential helper. `origin repo create`, `create-mirrored`, `clone`, `pr create/merge/review`, `origin api`. `CURSOR_API_KEY` skips the browser login. Agents can install the CLI and push as part of a task. `origin pr view --checks` / `--json mergeability` reads Origin’s merge preview ([`cursor-origin-apps`](../practices/cursor-origin-apps.md)).
- Apps install at **codebase** settings (Marketplace + Manage) and enable per repo — see [`cursor-origin-apps`](../practices/cursor-origin-apps.md). **2026-10-13:** public marketplace submissions; 20+ partner apps (CI/deploy/review/security). On a GitHub mirror, those apps can read and sync, and Origin rejects their writes, so CI stays on GitHub. Inbound IP allowlists apply to **people** (user credentials), not apps/service accounts/agents. **Cloud Agents** on the same team can still clone, push, use Origin MCP, and open raw-file / tarball / clone links they create — the exemption is **that team’s repositories only**. Concurrent allowlist edits apply one at a time. Audit log records allowlist changes. Origin API: `trustAppDeclaredIps` on the inbound allowlist (2026-11-04) admits an installation token from an egress IP range the app declared.

- Do **not** mirror just for PR review comments — that is Bugbot ([`cursor-bugbot-review`](../practices/cursor-bugbot-review.md)). Mirror when you want Origin browse, PRs, and agent workflows on that history.

## Sources

- [Apps (Cloud Agents)](https://cursor.com/docs/cloud-agent/apps) — accessed 2026-11-05
- [Build Live Apps in Cursor (changelog)](https://cursor.com/changelog) — accessed 2026-11-05
- [Origin Apps](https://cursor.com/docs/origin/apps) — accessed 2026-10-13
- [Origin App Marketplace (changelog)](https://cursor.com/changelog) — accessed 2026-10-13
- [Origin overview](https://cursor.com/docs/origin) — accessed 2026-08-28
- [Mirror a GitHub repository](https://cursor.com/docs/origin/mirror-github) — accessed 2026-08-28
- [Install the Origin CLI](https://cursor.com/docs/origin/cli) — accessed 2026-12-11
- [Origin Code Hosting changelog](https://cursor.com/changelog/origin-code-hosting) — accessed 2026-08-28
- [Start from scratch, without a repo](https://cursor.com/changelog/start-from-scratch) — accessed 2026-08-29
- [Origin repository settings](https://cursor.com/docs/origin/settings) — accessed 2026-09-02
- [Codebase settings](https://cursor.com/docs/origin/codebase-settings) — accessed 2026-09-29
- [Pull request commands](https://cursor.com/docs/origin/cli/reference/pull-requests) — accessed 2026-09-29
- [Origin release notes](https://cursor.com/docs/release-notes/origin) — accessed 2026-11-10
- [Origin API changelog](https://cursor.com/docs/api/origin/changelog) — accessed 2026-11-10

