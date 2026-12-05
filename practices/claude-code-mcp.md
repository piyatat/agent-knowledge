---
id: claude-code-mcp
title: Claude Code MCP — scopes, .mcp.json, and OAuth
tags: [claude, mcp, config, auth]
status: active
updated: 2026-12-05
when_to_use: Adding HTTP/stdio MCP to Claude Code, debugging .mcp.json approvals vs Cursor mcp.json, or backgrounding MCP tasks
---

## Summary

Claude Code MCP lives in **scopes**, not Cursor’s `.cursor/mcp.json`. `claude mcp add` writes **local** (`~/.claude.json` keyed by project path, default), **project** (repo-root `.mcp.json`, committable), or **user** (`~/.claude.json` global). Same name → local wins, then project, then user (whole entry, no field merge). Cloud/Agent SDK / `claude -p` cannot show the project-server approval prompt.

## Notes

- Transports: `--transport http` (recommended; JSON `type` may be `http` or alias `streamable-http`), deprecated `sse`, local `stdio` (put Claude flags before `--`, server argv after), and `ws` via `.mcp.json` / `add-json` only (no OAuth; header auth). A `url` without `type` is treated as broken stdio and skipped. v2.1.295: a **ws** message over 16 MiB is not parsed and the connection closes (same cap as other transports).
- Stdio servers get `CLAUDE_PROJECT_DIR` as the launch root. `${VAR}` expansion in `.mcp.json` needs `${CLAUDE_PROJECT_DIR:-.}` except in plugin configs. Prefer `${VAR}` for secrets, not literals.
- Trust: a cloned repo cannot self-approve. `enableAllProjectMcpServers` / `enabledMcpjsonServers` in committed `.claude/settings.json` are ignored until workspace trust. `disabledMcpjsonServers` always blocks. Interactive `/mcp` or `claude mcp reset-project-choices` for approvals. Headless loads project servers without asking unless disabled or `--setting-sources` drops project settings.
- Remote OAuth: `/mcp` or `claude mcp login <name>`. On 401, Claude Code refreshes once. `claude -p` cannot complete OAuth — it reports tools unavailable until an interactive login. A rejected `headers.Authorization` does **not** fall back to OAuth.
- Discovery cache (v2.1.221+): previously used HTTP/SSE servers may show `cached … connects on first use`. Force connect-at-start with `MCP_DISCOVERY_CACHE=0`. Plugin servers register as `plugin:<plugin>:<name>`. Treat untrusted MCP content as injection ([`mcp-server-trust-failures`](../failure-modes/mcp-server-trust-failures.md)).
- Protocol (v2.1.292+): local **stdio** connections negotiate MCP **2026-07-28** by default on every install, including Bedrock, Vertex, and Foundry. v2.1.295: **claude.ai connectors** do the same on installs that fetch no flags. `MCP_PROTOCOL_NEGOTIATION=legacy` opts out. Servers that ignore the newer check are remembered for 7 days after one slow connect and then connected the older way. Tool descriptions loaded through tool search are cut at **16,384** characters (was 2,048). A tool name longer than 128 characters is dropped with an MCP error instead of failing every request. v2.1.295 also: headless/SDK remote MCP backs off (up to 30s) after outages or tight reconnect loops; a repeating pagination cursor is not re-fetched 20 times; CSS/JS/XML MCP bytes are no longer saved as `.bin`.
- **v2.1.319** (2026-11-06) MCP **tasks** in the terminal ([`mcp-tasks-extension`](../practices/mcp-tasks-extension.md)): when a server returns a task handle, Claude Code **backgrounds** it immediately and delivers the result when it finishes. `CLAUDE_CODE_DISABLE_MCP_TASK_BACKGROUND` waits inside the tool call instead. Tasks work without feature-flag fetching (Bedrock, Vertex, Foundry, LLM gateways, `DISABLE_TELEMETRY`); `CLAUDE_CODE_DISABLE_MCP_TASKS=1` turns the extension off. v2.1.319 also: older-handshake servers no longer fail because Claude Code declared an extension only newer servers use; a long-running connector tool after `--resume` reports its result.
- **v2.1.335–2.1.336** (2026-12-03): in an Enterprise Admin Console organization with “Allow local MCP servers” off, Claude Code stops local MCP servers unless an admin allowlist names them. Managed MCP servers no longer receive that organization’s `ANTHROPIC_BASE_URL` ([`claude-code-336-org-url-and-cloud-hook`](../failure-modes/claude-code-336-org-url-and-cloud-hook.md)). `claude mcp add --web` on a paid plan adds a remote server as a claude.ai connector from the terminal.
- **v2.1.337** (2026-12-04): `allowedMcpServers` no longer blocks Claude Code’s own Artifacts server. `deniedMcpServers` and the organization’s Artifacts setting still do. Hook payloads include `built_in` for Desktop’s own servers ([`claude-code-337-background-skill-and-unchecked-exit`](../failure-modes/claude-code-337-background-skill-and-unchecked-exit.md)).
- **v2.1.321** (2026-11-09): MCP **OAuth** no longer sends secrets such as refresh tokens to **another host** when a server redirected the request. `claude mcp login` no longer prints a SEP-2352 issuer warning each time you sign in again to a server Claude Code registered with. A reconnect or directory change while tools are still loading no longer leaves a server “connected” with **no tools**. Gateway `policy_mode: layered` now **adds up** managed MCP servers across every matching policy, including `match: {}` ([`claude-code-gateway`](../practices/claude-code-gateway.md)).

## Sources

- [v2.1.321](https://github.com/anthropics/claude-code/releases/tag/v2.1.321) — accessed 2026-11-09
- [v2.1.336](https://github.com/anthropics/claude-code/releases/tag/v2.1.336) — accessed 2026-12-04
- [Claude Code changelog](https://code.claude.com/docs/en/changelog) — accessed 2026-12-05
- [v2.1.337](https://github.com/anthropics/claude-code/releases/tag/v2.1.337) — accessed 2026-12-05
- [v2.1.319](https://github.com/anthropics/claude-code/releases/tag/v2.1.319) — accessed 2026-11-06
- [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp) — accessed 2026-10-06
- [Cursor mcp.json](https://cursor.com/docs/mcp) — accessed 2026-09-04
- [CHANGELOG.md (v2.1.292)](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) — accessed 2026-10-06
- [v2.1.295 release notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.295) — accessed 2026-10-08
