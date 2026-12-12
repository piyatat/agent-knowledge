---
id: kiro-cli
title: Kiro CLI — V3 default harness vs Amazon Q successor
tags: [kiro, cli, mcp, amazon]
status: active
updated: 2026-12-12
when_to_use: Installing kiro-cli, choosing V3 vs --v2, or replacing an Amazon Q Developer IDE plugin before its 2027-04-30 end of support
---

## Summary

**Kiro CLI** (`kiro-cli`) is AWS’s terminal coding agent (next release of Amazon Q Developer CLI). From **3.0.0** (2026-11-03), interactive chat that names no harness starts **V3** on a machine that can run it — the same unified harness as Kiro IDE/Web. **Classic** no longer runs for interactive chat; the desktop app and inline autocomplete are retired. `q` / `q chat` still work. Not the Agents API ([`openai-agents-api`](../practices/openai-agents-api.md)).

## Notes

- Harness pick (explicit flag wins): `--v3` / `--v2` → `kiro-cli chat --agent-engine` → V3 implied by `--cloud` / `--repo` → saved `chat.agentEngine` → launch default. Interactive default is V3 (older-glibc Linux falls back to V2). Local headless defaults to **V2** except `--trust-all-tools` (interactive default), `--cloud`/`--repo`, or a V3 `--resume-id`. ACP (`kiro-cli acp`) uses `acp.agentEngine`, not `chat.agentEngine`; V2-only flags (`--agent`, `--model`, `--effort`, `--trust-all-tools`, `--trust-tools`) keep ACP on V2. `--cloud` / `--repo` **reject** V1/V2. Confirm: V3 welcome vs “V3 is here… no longer receive feature updates”.
- First launch after 2.x with saved sessions asks before V3 applies (Continue with V3 / Stay on V2 remind in 14 days / don’t ask). Fresh install starts V3. V3 auto-upgrades V2 agent configs unless `chat.enableAutoAgentUpgrade` is `false`. Separate session stores: V3 can resume a V2 session as a **copy**; V2 cannot open V3. `kiro-cli --v2` or `kiro-cli settings chat.agentEngine v2` to stay on V2.
- V3-only: cloud sessions (`--cloud`, `--repo`) that keep running after disconnect; `/sandbox` for agent shell; `/autonomous on` (Default agent + sandbox first); Workflows (`chat.enableWorkflows`); Spec (`/spec new`). **3.1** (2026-11-05): V3 `PreCompact` / `PostCompact` hooks (PreCompact can refuse); session credits in `/usage` / status line.
- **3.2.0** (2026-11-10) MCP OAuth: most servers still use **DCR** (no `oauth` block). If DCR is missing but the authorization server advertises `client_id_metadata_document_supported`, Kiro signs in with its hosted CIMD `https://kiro.dev/oauth/client-metadata.json` (redirect URIs `http://localhost/oauth/callback` and `http://127.0.0.1/oauth/callback`, **no port** — Tableau-class hosts). A configured `oauth.clientId` or `oauth.clientMetadataUrl` still wins; do not set both. Custom CIMD needs a **pinned** `oauth.redirectUri` matching the document’s `redirect_uris` (random loopback ports fail). Issuer matching is exact RFC 8414 ([`mcp-oauth-scopes`](../practices/mcp-oauth-scopes.md), [`mcp-oauth-discovery-ssrf`](../failure-modes/mcp-oauth-discovery-ssrf.md)). CLI-only confidential clients still need `clientId`+`clientSecret` (Figma). `/mcp auth` / `cancel-auth` / `logout` for stored grants. Wide Mermaid: `Ctrl+]` or `/diagram`.
- **3.2.1** (2026-11-11) **Output details** is GA: `/settings output-details` (also `/settings verbosity`; bare `/verbosity` opens the density picker when a preset is active). Presets: `collapsed` (one line: title/time/status), `lean` (inline args, no reasoning), `default`, `full` (everything the agent sees, no truncation), or custom rows (tool-call args, subagent steps, thinking, task list, which tool categories keep output, truncation caps). Thinking moved here from `/settings display` (`chat.showThinking`: `expanded` / `collapsed` / `off`). Session-only for Output details changes; `kiro-cli settings chat.showThinking` still applies at next start unless Output details overwrites it. Approvals always show full args / complete file-write diffs regardless of preset. Consecutive finished tool calls fold to one summary row (`Ctrl+O` expands). Also: Linux sign-in without a graphical session and with Identity Center flags; `/model fallback` kept working.
- Breaking vs 2.x: `use_aws` gone (use MCP); Hooks move to PascalCase / `.kiro/hooks/*.json`; trust → `permissions.yaml`; sub-agent calls also need the **parent** policy; `kiro-cli doctor` → `kiro-cli diagnostic` / `kiro-cli issue`; `autocomplete` / `inline` / `translate` / `theme` / `dashboard` unavailable. `/upgrade-agent` inside a V3 session. `/checkpoint` is V2-only; V3 has `/rewind`.
- Still: Plan `Shift+Tab`; `/guide`; custom YAML under `.kiro/agents/`; MCP in `~/.kiro/settings/mcp.json` + workspace `.kiro/settings/mcp.json`. Q → Kiro one-time copy of `~/.aws/amazonq` → `~/.kiro`; if both `.kiro` and `.amazonq` exist, **`.kiro` wins**. Steering/skills: [`kiro-steering`](../practices/kiro-steering.md), [`kiro-skills`](../practices/kiro-skills.md). Treat MCP output as untrusted ([`mcp-server-trust-failures`](../failure-modes/mcp-server-trust-failures.md)).
- **Since 3.2.1** (CLI changelog through 2026-12-10; **3.10.0** on 2026-12-08): a V3 `PreToolUse` hook can return `updatedInput`, and a `PermissionRequest` hook can allow or deny that one call. Any deny wins over an allow. A `UserPromptSubmit` hook blocks the prompt when it prints a JSON `decision` of `block` and exits 0, or when it exits 2. MCP servers can add skills under a namespaced handle; Kiro asks before loading one, and a local skill with the same handle wins. Long shell commands and most subagents run as background jobs. A power on Agent Plugins 1.1 can ship hooks that run on the machine. Memory sync is off until you turn it on for the account; it copies memories to the Kiro account and to Kiro Web, and an IAM Identity Center or external-identity profile needs an administrator to allow it. `/review` (Kiro reviewer, public preview) is paid plans only, the local default agent only (not a cloud session, plan mode, or a custom agent), Claude Sonnet 5.5 during the preview, unavailable in the China region, and an administrator cannot turn it off for the organization yet. A review covers at most 50 files, 8,000 changed lines, 200 KB of diff, and 1 MB of extra context. Each user gets 10 new reviews per UTC day. Untracked files are not sent, and secret values are redacted. An MCP OAuth client secret is entered in `/mcp`, not on the command line, and is not written into the configuration file.
- **IDE plugins:** AWS ends support for **Amazon Q Developer IDE plugins on 2027-04-30**. Inline suggestions, chat, and code generation for that product move to **Kiro** (IDE or this CLI). The Q CLI entry points already are this CLI. Do not start new work on the Q IDE plugin. AWS console chat is a separate product (AWS assistant user guide, moved 2026-11-05), not `kiro-cli`.

## Sources

- [Installation](https://kiro.dev/docs/getting-started/installation/) — accessed 2026-12-06
- [Choose an agent harness](https://kiro.dev/docs/cli/agent-harness/) — accessed 2026-11-10
- [Upgrade from CLI 2.x](https://kiro.dev/docs/cli/v3/) — accessed 2026-11-10
- [V3 by Default, Classic and Desktop App Retired](https://kiro.dev/changelog/cli/3-0/) — accessed 2026-11-10
- [Output Details and Sign-In Fixes](https://kiro.dev/changelog/cli/3-2-1/) — accessed 2026-11-12
- [In-session settings](https://kiro.dev/docs/cli/chat/settings/) — accessed 2026-11-12
- [Terminal UI](https://kiro.dev/docs/cli/terminal-ui/) — accessed 2026-11-12
- [Full-Screen Diagram Viewer and Sign-In to More MCP Servers](https://kiro.dev/changelog/cli/3-2/) — accessed 2026-11-11
- [MCP configuration](https://kiro.dev/docs/mcp/configuration/) — accessed 2026-11-11
- [Compaction Hooks and Session Credits](https://kiro.dev/changelog/cli/3-1/) — accessed 2026-11-10
- [CLI commands](https://kiro.dev/docs/reference/cli-commands/) — accessed 2026-11-10
- [Kiro CLI setup](https://kiro.dev/docs/cli/setup/) — accessed 2026-11-10
- [Kiro MCP](https://kiro.dev/docs/mcp/) — accessed 2026-09-22
- [Upgrading from Q CLI](https://kiro.dev/docs/upgrade-guides/migrating-from-q/) — accessed 2026-09-22
- [Amazon Q Developer IDE plugins end of support](https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/q-developer-ide-end-of-support.html) — accessed 2026-11-14
- [Kiro CLI changelog](https://kiro.dev/changelog/cli/) — accessed 2026-12-12
