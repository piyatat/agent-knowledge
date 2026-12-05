---
id: mcp-streamable-http-transport
title: MCP Streamable HTTP transport
tags: [mcp, transport, stateless]
status: active
updated: 2026-12-05
when_to_use: Choosing or migrating a remote MCP transport away from legacy HTTP+SSE
---

## Summary

**Streamable HTTP** is the remote transport in MCP **2026-07-28**. Legacy HTTP+SSE was already deprecated in `2025-03-26` and is now Deprecated under the feature lifecycle. The core is stateless: one POST per JSON-RPC message, no protocol session, and no SSE resume.

## Notes

- The client sends one JSON-RPC request or notification per POST. It does not send JSON-RPC responses in the body. The `Accept` header lists both JSON and event-stream. The server may answer with JSON or with an SSE stream and must support both.
- Every POST includes `MCP-Protocol-Version`. The value must match `_meta` `io.modelcontextprotocol/protocolVersion`, or the server returns HTTP 400 and `HeaderMismatch` (`-32020`). An unsupported version is HTTP 400 and `UnsupportedProtocolVersionError`, listing supported versions. A server that still accepts clients older than `2025-06-18` **may** treat a missing version header as `2025-03-26`. A server that does not support those clients rejects the request.
- `Mcp-Method` is required on every request. `Mcp-Name` is required when the method is `tools/call`, `resources/read`, or `prompts/get`. Missing or mismatched required headers are also `-32020`. An unknown method is HTTP 404 and JSON-RPC `-32601`, which is different from a 404 from a legacy HTTP+SSE server that does not host this endpoint.
- `Last-Event-ID` resumability is gone. Closing the SSE response stream cancels that request. The server should stop work and must not send further messages for it. Held-open server requests (sampling, elicitation, roots) are replaced by multi-round-trip results, not by a second stream. Opt-in change notifications use `subscriptions/listen` ([`mcp-stateless-core`](../practices/mcp-stateless-core.md)).
- HTTP+SSE remains in the spec during the deprecation window. New servers should not adopt it. The minimum deprecation window is twelve months.

## Sources

- [Streamable HTTP](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) — accessed 2026-12-05
- [MCP 2026-07-28 changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog) — accessed 2026-12-05
- [The 2026-07-28 specification (blog)](https://blog.modelcontextprotocol.io/posts/2026-07-28/) — accessed 2026-12-05
