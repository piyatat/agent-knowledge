---
id: mcp-stdio-transport
title: MCP stdio transport — stdout is protocol, stderr is logs
tags: [mcp, transport, stdio, reliability]
status: active
updated: 2026-12-05
when_to_use: Implementing or debugging a local MCP subprocess (npx/python/docker) whose stdout must stay JSON-RPC
---

## Summary

On **stdio**, the host launches the server as a subprocess: newline-delimited JSON-RPC on **stdin/stdout**. **stdout is protocol-only** — banners, `print()`, or library logs there are parse errors. Log to **stderr**. The current specification is still **2026-07-28**. The stdio page does not define a ping method; health is process lifetime plus a restart.

## Notes

- Framing: one JSON-RPC message per line, **no embedded newlines**. The client writes requests and notifications only (never responses). The server writes responses, request-scoped notifications (`notifications/progress`, `notifications/message`), and `subscriptions/listen` events on the **same** stdout. Correlate listen events with `io.modelcontextprotocol/subscriptionId` in `_meta`. The server **MUST NOT** write JSON-RPC requests; server-to-client questions use an `InputRequiredResult`.
- A custom transport over a reliable byte stream (Unix socket, TCP) should reuse this framing. Only launch, stderr, and process shutdown are specific to a subprocess.
- stderr MAY carry UTF-8 logs; clients MAY ignore it and **SHOULD NOT** treat stderr as failure. The logging feature is deprecated as of 2026-07-28 and stays in the spec for at least twelve months before it can be removed. New servers should not adopt it. Prefer stderr here, or OpenTelemetry for structured logs. A server must not emit `notifications/message` unless that request set `io.modelcontextprotocol/logLevel`, and those notices stay on that request’s response stream, not on `subscriptions/listen`. An unrecognized level should be JSON-RPC `-32602`.
- No HTTP headers: protocol version, capabilities, and client identity live in `_meta.io.modelcontextprotocol/*`. Cancellation is `notifications/cancelled` (there is no per-request stream to close). The server should stop work and send nothing further for that id.
- Shutdown: the client closes stdin, waits, then SIGTERM/SIGKILL (POSIX) or TerminateProcess (Windows). Servers should exit on stdin EOF. Unexpected exit: the client should restart; in-flight requests are lost; open `subscriptions/listen` streams must be opened again.
- Mixed-era clients should probe `server/discover` before any other call, with the preferred modern version in `_meta`. `DiscoverResult` means modern (pick from `supportedVersions`). `UnsupportedProtocolVersionError` means modern but the version was refused — the versioning page’s example is code `-32022` with `data.supported` and `data.requested`. Retry one of those versions. Do **not** fall back to `initialize` on that error. Any other error, or a timeout, means a legacy server. Do not key the fallback on one code. Cache the era for the life of the server process.

## Sources

- [MCP stdio (2026-07-28)](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio) — accessed 2026-12-05
- [MCP versioning (2026-07-28)](https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning) — accessed 2026-12-05
- [MCP Logging (deprecated)](https://modelcontextprotocol.io/specification/2026-07-28/server/utilities/logging) — accessed 2026-12-05
- [MCP transports overview](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports) — accessed 2026-12-05
