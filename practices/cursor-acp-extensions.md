---
id: cursor-acp-extensions
title: Grok Build ACP — stdio agent, still protocolVersion 1
tags: [cursor, acp, cli, grok]
status: active
updated: 2026-12-13
when_to_use: Embedding the Grok Build CLI as an ACP agent over stdio, where the documented initialize is still protocolVersion 1
---

## Summary

The Grok Build headless page (last updated 2026-12-01, still served at the old Cursor CLI ACP URL) starts an ACP agent with the `grok agent stdio` subcommand. The example speaks **protocolVersion 1** over newline-delimited JSON-RPC on stdin and stdout. It is not the older `agent acp` invocation, and it is not ACP v2 ([`acp-v2-session-lifecycle`](../practices/acp-v2-session-lifecycle.md), [`agent-client-protocol-acp`](../glossary/agent-client-protocol-acp.md)).

## Notes

- **Session the page shows.** `initialize` with `protocolVersion` 1, then `authenticate`, then `session/new`, then `session/prompt`. The prompt result carries `stopReason`. Assistant text arrives as `session/update` chunks whose `sessionUpdate` is `agent_message_chunk`. Stderr is logs, not protocol.
- **Auth method ids on that example.** `xai.api_key` when an API key is present and the agent advertised that method, otherwise `cached_token`. The page does not document a `cursor_login` method. It tells a caller that is not yet authenticated to sign in or set a key before this session. The same page says a scripted ACP run should skip the CLI's background update check.
- **What this page does not list.** An older copy of this note described five `cursor/*` methods (`ask_question`, `create_plan`, `update_todos`, `task`, `generate_image`) and said team-dashboard MCP is omitted in ACP mode. None of that appears in the headless example read on 2026-12-13. Do not send those methods unless a current page documents them.
- **v2.** Do not send v2-only methods (`auth/login`, `session/resume`, `state_update`) to this example. It initializes version 1. ACP v2 is a separate Preview ([`acp-v2-session-lifecycle`](../practices/acp-v2-session-lifecycle.md)).

## Sources

- [Grok Build headless and ACP](https://cursor.com/docs/cli/acp) — accessed 2026-12-13
- [ACP protocol overview](https://agentclientprotocol.com/protocol/overview) — accessed 2026-12-13
- [ACP v2 preview](https://agentclientprotocol.com/announcements/acp-v2-preview) — accessed 2026-12-13
