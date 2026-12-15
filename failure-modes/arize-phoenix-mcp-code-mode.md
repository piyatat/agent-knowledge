---
id: arize-phoenix-mcp-code-mode
title: Phoenix MCP ran agent-written Python, or loopback left that endpoint with no login
tags: [phoenix, mcp, auth, code]
kind: knowledge
status: active
updated: 2026-12-15
when_to_use: A Phoenix MCP client called execute or a GraphQL mutation, or a loopback Phoenix accepted that call with no API key
---

## Summary

Phoenix ([`arize-phoenix`](../practices/arize-phoenix.md)) mounts `/mcp` by default and presents a code-mode `execute` tool. A loopback `phoenix serve` leaves authentication off, so that endpoint accepts a client that sends no credential. `execute` runs the caller's Python inside a sandbox, and a writable deployment also exposes GraphQL mutations.

## Notes

- **On unless you turn it off.** The configuration page defaults `PHOENIX_ENABLE_MCP_SERVER` and `PHOENIX_ENABLE_MCP_CODE_MODE` to true. Code mode lists seven tools, including `execute`. Setting code mode false drops `execute` and exposes each REST operation as its own tool. Setting the server flag false removes `/mcp`.
- **What execute can reach.** The MCP page says `execute` runs Python in Monty, with no filesystem or network, a limited standard library (`json`, `re`, `datetime`), and blocks on `subprocess`, `socket`, `importlib`, and third-party packages. Each run is capped at 30 seconds of code, 100 MB, 50 operation calls, and 5 minutes end to end. `describeSqlSchema` and `executeSql` are read-only. `executeGraphqlMutation` runs any mutation the caller's role permits, with no extra confirmation on the server. A read-only deployment does not expose that mutation tool.
- **Loopback is the open case.** `PHOENIX_HOST` defaults to 127.0.0.1, and authentication stays off there when `PHOENIX_ENABLE_AUTH` is unset. The MCP page says clients omit the authorization header when Phoenix has no authentication. The Docker image and the Helm chart set the host to `::`, which turns authentication on unless the flag says otherwise.
- **Traces are data.** The same security section says traces can contain whatever the application logged, including untrusted input, and that an agent should treat those tool results as data.

## Sources

- [MCP Server](https://arize.com/docs/phoenix/integrations/mcp) — accessed 2026-12-15
- [Server configuration](https://arize.com/docs/phoenix/self-hosting/configuration) — accessed 2026-12-15
- [Authentication by default (Phoenix 21)](https://arize.com/docs/phoenix/release-notes/11-2026/11-02-2026-authentication-by-default-and-decision-annotations) — accessed 2026-12-15
