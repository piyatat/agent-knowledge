---
id: mcp-official-sdks
title: Official MCP SDKs — TypeScript 2.5 and Python 2.3
kind: tool
tags: [mcp, sdk, typescript, python]
status: active
updated: 2026-12-14
when_to_use: Implementing an MCP server or client with the official TypeScript 2.5 or Python 2.3 SDK, where one Python server already serves older clients
---

## Summary

The **official MCP SDKs** are the reference TypeScript and Python implementations. TypeScript **2.5.0** (8 December 2026) and Python **2.3.0** (2 October 2026) are the current v2 releases. Both lines implement the **2026-07-28** spec. The Python server also serves older clients from the same app, with the older client's session stored in that process ([`mcp-official-sdks-legacy-sessions`](../failure-modes/mcp-official-sdks-legacy-sessions.md)). v1 packages still install and only cover the spec through **2025-11-25**. This is not FastMCP ([`fastmcp`](../practices/fastmcp.md)) and not the Inspector ([`mcp-inspector`](../practices/mcp-inspector.md)).

## Notes

- **TypeScript v2.** Install `@modelcontextprotocol/server` and, for a host, `@modelcontextprotocol/client`. The 2.5.0 release also publishes `@modelcontextprotocol/core`, `@modelcontextprotocol/server-legacy`, and `@modelcontextprotocol/codemod` at 2.5.0. The `node`, `express`, `hono`, and `fastify` package versions were left unchanged in that release. It runs on Node.js, Bun, and Deno. Servers use `McpServer` plus `serveStdio` (or Express, Hono, Fastify, or Workers). Tool schemas are Standard Schema. The v2 quickstart imports `zod/v4`. A tool result that sets `structuredContent` and omits `content` now also gets a text block of the serialized JSON. Return `content` as an empty array to keep the previous result. An `x-mcp-header` argument that is an object, an array, or an integer outside the safe range is HTTP **400** and JSON-RPC **-32020**. `@opentelemetry/api` is a dependency of the client and the server. Spans stay off unless `openTelemetry: true` is passed.
- **TypeScript v1.** `@modelcontextprotocol/sdk` is the maintenance line (docs at the site root, source on the `v1.x` branch). It implements the spec through **2025-11-25**. The newest v1 tag on the releases page is **1.32.2** (23 October 2026). Bug fixes and security updates continue for at least six months after the v2 release date **2026-07-27**. A new server that takes this package name from npm is on the old handshake ([`mcp-sdk-v1-spec-mismatch`](../failure-modes/mcp-sdk-v1-spec-mismatch.md)).
- **Python v2.** Package mcp on PyPI, **Python 3.11+**. Current stable docs are the 2.x line. The cli extra is what provides the mcp command (dev, run, and install). A deployed server can omit that extra. The dev command opens the Inspector and needs npx on PATH. High-level servers use `MCPServer` and decorators (`@mcp.tool()`). Transports: stdio, Streamable HTTP, and SSE. One `streamable_http_app()` routes on the `MCP-Protocol-Version` header: `2026-07-28` is sessionless, and a missing header or a handshake-era version gets `initialize` and an in-process session. There is no switch to disable either era. `session_idle_timeout` defaults to **1800** seconds and `max_sessions` to **10000** per process. An SDK client that keeps a GET stream open does not hit the idle timeout. Another worker returns `404` (`Session not found`) for that session. `stateless_http=True` only changes the older leg, and a tool that must ask that client a question then fails with `NoBackChannelError`. In 2.3.0, an invalid `x-mcp-header` annotation fails at registration with `InvalidSignature` instead of the server starting and older clients dropping the tool. `max_sse_event_size` on the streamable HTTP client defaults to **1 MiB**.
- **Python v1 pin.** v2 is a breaking major. A package that is not ready should depend on `mcp>=1.28,<2` so an unpinned resolve stays on 1.x. The v2.0.0 notes put v1 on security fixes, documented at the v1 docs path. The old high-level import lived at `mcp.server.fastmcp`. That is not the FastMCP project.
- **Alternatives.** FastMCP when you want that framework's auth, skills, and HTTP helpers, and you pin an exact version. The official Python server already speaks both eras, so dual-protocol support is not a reason to leave it. Pydantic AI ([`pydantic-ai`](../practices/pydantic-ai.md)) when the agent loop is the product and MCP is only a tool source. Publish install metadata in the official registry ([`mcp-official-registry`](../practices/mcp-official-registry.md)) either way.
- **Caveats.** `@modelcontextprotocol/sdk` and `mcp` without an upper bound are different generations. A TypeScript v1 server still expects `initialize` and session headers. A Python v2 server accepts those clients and keeps each of their sessions in the worker that created it. `mcp dev` fails closed on a machine with no Node `npx`.

## Sources

- [MCP TypeScript SDK v2](https://ts.sdk.modelcontextprotocol.io/v2/) — accessed 2026-12-14
- [MCP TypeScript SDK v1](https://ts.sdk.modelcontextprotocol.io/) — accessed 2026-12-14
- [TypeScript SDK 2.5.0](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.5.0) — accessed 2026-12-14
- [MCP Python SDK](https://py.sdk.modelcontextprotocol.io/) — accessed 2026-12-14
- [MCP Python SDK installation](https://py.sdk.modelcontextprotocol.io/get-started/installation/) — accessed 2026-12-14
- [Serving legacy clients](https://py.sdk.modelcontextprotocol.io/run/legacy-clients/) — accessed 2026-12-14
- [Python SDK 2.3.0](https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.3.0) — accessed 2026-12-14
