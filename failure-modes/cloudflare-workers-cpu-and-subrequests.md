---
id: cloudflare-workers-cpu-and-subrequests
title: A Worker hit a 10 ms CPU cap, error 1027, or MCP execute changed the account
tags: [cloudflare, workers, billing, mcp]
kind: knowledge
status: active
updated: 2026-12-05
when_to_use: A Cloudflare Worker returned 1102 or 1027, a fetch stopped after a few dozen calls, or an agent changed the account through MCP
---

## Summary

Workers bill **CPU time**, not the time spent waiting on `fetch`. On the Free plan that CPU cap is **10 ms**, and the account shares **100,000 requests a day**. Paid raises the CPU cap but a spending limit can still reject new invocations. The API MCP server’s `execute` tool calls the Cloudflare API with whatever the connection is allowed to do.

## Notes

- Error **1102** (`Worker exceeded resource limits`) covers both CPU (`exceededCpu`) and the 128 MB isolate memory cap (`exceededMemory`). Free CPU is 10 ms. Paid defaults to 30 seconds and can be set up to 5 minutes. A cron of an hour or longer gets 15 minutes of CPU on Paid. An isolate that only sometimes runs long may be allowed through; consistent overruns are terminated.
- Error **1027** is the Free daily request cap (100,000 on the account, reset at midnight UTC). Fail open behaves as if no Worker is routed. Fail closed shows a 1027 page. Use fail closed when the Worker is a security check.
- A Free invocation allows **50** external subrequests and **1,000** to Cloudflare services. Paid defaults to **10,000** total, configurable up to 10 million. Redirect hops count. Six connections may wait for headers at once; a seventh waits. `waitUntil` extends work by at most 30 seconds after the response or the client disconnect. HTTP itself has no wall-time cap while the client stays connected.
- Static assets are free until **Workers Caching** is enabled. Cache hits then count as requests, including static assets. CPU is charged only when the Worker actually runs.
- `search` on `https://mcp.cloudflare.com/mcp` does not call the API. `execute` does, using the OAuth grant or the bearer token. OAuth begins at `user:read` and `account:read` and can return `insufficient_scope` for anything else. `whoami` does not list permissions. Verifying an OAuth session with the token-verify endpoints returns HTTP 401 even when the connection works. `?codemode=false` loads a tool per API operation.

## Sources

- [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) — accessed 2026-12-05
- [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/) — accessed 2026-12-05
- [Cloudflare's own MCP servers](https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/) — accessed 2026-12-05
