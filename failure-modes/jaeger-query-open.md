---
id: jaeger-query-open
title: Jaeger query answered with no login, and the MCP endpoint was on the same port
tags: [jaeger, tracing, mcp, auth]
kind: knowledge
status: active
updated: 2026-12-15
when_to_use: A Jaeger query port returned traces with no login, or an MCP client reached span data on that same listener
---

## Summary

Jaeger ([`jaeger`](../practices/jaeger.md)) 2.23 serves the UI, the query API, and the MCP endpoint on one HTTP listener. That listener defaults to every interface, with no TLS and no authenticator. An MCP client on that port can read span attributes, events, and errors, and `read_skill` can return skills installed with Jaeger.

## Notes

- **One open listener.** The security page says the query HTTP listener defaults to all interfaces with no TLS and no authenticator. The example HTTP port is 16686. The query gRPC port, 16685, also reads traces and is not covered by an HTTP proxy in front of 16686. Publishing the container port publishes the MCP endpoint with the UI.
- **Auth that covers only the assistant.** `ai.auth` applies to MCP, chat, and the flag that shows the chat panel. It does not require a login for the rest of the UI or the query API. `http.auth` is what covers every request on the port. A 401 from the AI authenticator carries no `WWW-Authenticate` challenge, so a browser will not prompt for basic credentials on page load. `ai.auth` requires 2.23 or later.
- **The session id is not a token.** The transport is stateful by default. A session keeps the tenant and identity of the request that created it and expires after five minutes idle. The security page says an `Mcp-Session-Id` is not a credential and should not be shared across users or tenants. A tenant header selects a tenant; it does not prove the caller may use it.

## Sources

- [Securing Jaeger 2.23](https://www.jaegertracing.io/docs/2.23/deployment/security/) — accessed 2026-12-15
- [Download Jaeger](https://www.jaegertracing.io/download/) — accessed 2026-12-15
