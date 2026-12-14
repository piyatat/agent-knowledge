---
id: mcp-official-sdks-legacy-sessions
title: An older MCP client lost its session on the next worker
tags: [mcp, python, sdk, sessions]
kind: knowledge
status: active
updated: 2026-12-14
when_to_use: A second worker told an older MCP client the session was missing, or a stateless server could not ask that client a question
---

## Summary

The official Python SDK ([`mcp-official-sdks`](../practices/mcp-official-sdks.md)) serves a 2026-07-28 client and an older client from the same `streamable_http_app()`. The older client's session lives in a dict inside that process. A second worker answers `404` with `Session not found`. `stateless_http=True` removes that dict and, with it, the channel a tool uses to ask the older client a question.

## Notes

- **The session is not shared.** A client on the handshake era, through spec `2025-11-25`, gets an `Mcp-Session-Id` stored in that process. There is no distributed store, and `event_store` only replays events for a client that reconnects to the same session. A request that lands on another worker is `404` (`Session not found`). A 2026-07-28 connection has no session id.
- **Idle and cap.** `session_idle_timeout` defaults to **1800** seconds. An open GET stream, which the SDK client keeps, means the session does not expire. After a timeout the client sees `404` and has to initialize again. `max_sessions` defaults to **10000** per process. Past that, a new session gets `503` and JSON-RPC `-32603`. The limits are per process.
- **Stateless drops the question.** `stateless_http=True` applies to the older leg only. Server-initiated requests on that leg raise `NoBackChannelError`, including `Resolve` when it has to send `elicitation/create`. The client sees a protocol error, not a tool result with `is_error`. A 2026-07-28 call still returns the question inside the tool result and retries. Change notifications also split: `ctx.notify_*` reaches the modern subscriptions stream, and `ctx.session.send_*` reaches the older session.

## Sources

- [Serving legacy clients](https://py.sdk.modelcontextprotocol.io/run/legacy-clients/) — accessed 2026-12-14
