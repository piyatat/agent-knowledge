---
id: mcp-stateless-core
title: MCP 2026 stateless core migration
tags: [mcp, stateless, transport, migration]
status: active
updated: 2026-12-05
when_to_use: Upgrading MCP servers or clients to the 2026-07-28 revision, or debugging a missing session handshake
---

## Summary

The current MCP specification is still **2026-07-28**. It removes protocol sessions, the initialize handshake, and SSE resumability. Each HTTP request is self-contained. Cross-call state belongs in tool arguments or a handle the server minted. The next dated revision is **2027-03-30**, not a December 2026 spec ([`mcp-release-cycle`](../practices/mcp-release-cycle.md)).

## Notes

- Removed from the core, per the changelog: `Mcp-Session-Id`, the `initialize` / `notifications/initialized` handshake, `Last-Event-ID` resume, and the standalone GET stream. A broken response stream drops the in-flight request. The client re-issues it with a new request id.
- Every request carries its protocol version and client capabilities in `_meta`. Servers **must** implement `server/discover`. Clients **may** call it first. A version the server does not support is HTTP 400 and `UnsupportedProtocolVersionError`, and the error lists the versions the server does support. There is no silent fallback to the old handshake.
- Streamable HTTP requires `MCP-Protocol-Version` on every POST, and that header must match `io.modelcontextprotocol/protocolVersion` in `_meta`. `Mcp-Method` is required on every request. `Mcp-Name` is required for `tools/call`, `resources/read`, and `prompts/get`, not for every method. A mismatch or a missing required header is HTTP 400 and JSON-RPC `-32020` (`HeaderMismatch`).
- Results include `resultType`. `"complete"` is an ordinary result. `"input_required"` is a multi-round-trip pause. A client that speaks 2026-07-28 treats a result from an older server that omits the field as `"complete"`.
- Change notifications move to `subscriptions/listen`, a long-lived POST the client opts into. `notifications/progress` and `notifications/message` stay on the response stream of the request they belong to.
- Roots, Sampling, and Logging are deprecated, with at least a twelve-month window. New implementations should not add them. Tasks live in the `io.modelcontextprotocol/tasks` extension, not in the core.

## Sources

- [MCP 2026-07-28 changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog) — accessed 2026-12-05
- [Streamable HTTP](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) — accessed 2026-12-05
- [The 2026-07-28 specification (blog)](https://blog.modelcontextprotocol.io/posts/2026-07-28/) — accessed 2026-12-05
- [MCP roadmap](https://modelcontextprotocol.io/development/roadmap) — accessed 2026-12-05
