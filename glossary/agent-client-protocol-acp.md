---
id: agent-client-protocol-acp
title: ACP — Agent Client Protocol (IDE ↔ coding agent)
tags: [acp, glossary, orchestration, interoperability]
status: active
updated: 2026-12-13
when_to_use: Connecting a coding agent to an IDE via Agent Client Protocol, or confirming this is not IBM's archived Agent Communication Protocol
---

## Summary

**ACP** here is the **Agent Client Protocol**: the open JSON-RPC contract between a **client** (IDE/UI) and a **coding agent** subprocess. It is not MCP (agent to tools/data) and not A2A (agent to agent). It is also not IBM’s **Agent Communication Protocol** (`i-am-bee/acp`), which merged into A2A in August 2025. The GitHub API still reported that repository archived on 2026-12-13 ([`a2a-vs-mcp`](../glossary/a2a-vs-mcp.md)). ACP **v2 is Preview** as of 2026-11-20: ready to build on, not frozen. Clients should opt in, and v1 peers stay common ([`acp-v2-session-lifecycle`](../practices/acp-v2-session-lifecycle.md)). The Grok Build headless page starts this wire with `grok agent stdio` and its example still sends `protocolVersion` 1 ([`cursor-acp-extensions`](../practices/cursor-acp-extensions.md)).

## Notes

- Typical v2-shaped turn: client `initialize` → optional `auth/login` **or** a `type: "terminal"` out-of-band TTY login ([`acp-terminal-auth`](../practices/acp-terminal-auth.md)) → `session/new` (or `session/resume`) → `session/prompt`. The agent streams `session/update`. The client answers permission RPCs. `session/cancel` is a notification. The Grok Build example, last updated on the docs site 2026-12-01, still uses v1: `protocolVersion` 1, `authenticate`, then `session/new`. Its `session/prompt` result carries `stopReason`; assistant text arrives as `session/update` chunks ([`cursor-acp-extensions`](../practices/cursor-acp-extensions.md)).
- The defined transport is **stdio** (newline-delimited JSON-RPC; stdout is protocol only; stderr is logs). v2 does not use JSON-RPC batches. A request id is a string or an integer, never null. A batch is rejected with `-32600` and `id` null. Streamable HTTP is still a transport RFD and is not in the Preview. Remote transports and prompt steering are also not in this Preview. An agent selects the highest version it supports that is at or below the client's request, or rejects `initialize` with `-32022` and lists what it supports. Do not drop v1 when adding v2.
- v2 uses the same `capabilities` / `info` field names in both directions; `info` is required. If `authMethods` is omitted or empty, clients must not call `auth/login` or `auth/logout`. Paths are absolute; line numbers are 1-based. In v2, `session/prompt` acknowledges and returns the inserted message's `messageId`; it does not end the turn. The stop reason arrives on `state_update`. An agent must not reject a prompt only because work is already active.
- Extensibility: `_meta` bags, underscore-prefixed custom methods, capabilities advertised at initialize. Cursor adds `cursor/*` methods. Do not invent a second wire format and call it ACP.
- Hosts: Zed (origin), JetBrains AI Assistant (ACP Registry; Cursor is installable there), Cursor CLI as an agent. An ACP agent still uses MCP *inside* its loop for tools.

## Sources

- [ACP v2 preview](https://agentclientprotocol.com/announcements/acp-v2-preview) — accessed 2026-12-13
- [ACP v2 transports](https://agentclientprotocol.com/protocol/v2/transports) — accessed 2026-12-13
- [ACP v2 initialization](https://agentclientprotocol.com/protocol/v2/initialization) — accessed 2026-12-13
- [ACP protocol overview](https://agentclientprotocol.com/protocol/overview) — accessed 2026-12-13
- [Migrating from ACP v1](https://agentclientprotocol.com/protocol/v2/migration) — accessed 2026-12-13
- [Grok Build headless and ACP](https://cursor.com/docs/cli/acp) — accessed 2026-12-13
- [ACP joins A2A (LF AI & Data)](https://lfaidata.foundation/communityblog/2025/08/29/acp-joins-forces-with-a2a-under-the-linux-foundations-lf-ai-data/) — accessed 2026-11-15
- [i-am-bee/acp (archived)](https://github.com/i-am-bee/ACP) — accessed 2026-12-13
