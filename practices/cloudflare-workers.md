---
id: cloudflare-workers
title: Cloudflare Workers — edge isolates, with an API MCP that can change the account
kind: service
tags: [cloudflare, workers, serverless, edge]
status: active
updated: 2026-12-05
when_to_use: Running JavaScript, TypeScript, Python, or Rust on Cloudflare's edge, where CPU time is billed apart from wall time
---

## Summary

**Cloudflare Workers** runs code on Cloudflare’s network without a server you manage. The overview lists JavaScript, TypeScript, Python, and Rust. Waiting on the network does not count as CPU time, and HTTP requests have no wall-time cap while the client stays connected. Sign-up is a Cloudflare account (`links.get`). This is the isolate runtime. A durable agent with its own SQLite database is Cloudflare Agents ([`cloudflare-agents`](../practices/cloudflare-agents.md)). A container that scales to zero on Google Cloud is Cloud Run ([`google-cloud-run`](../practices/google-cloud-run.md)).

## Notes

- **Access.** On 2026-12-05, `links.get` rendered the Cloudflare account form (password rules, no one-time token). The Workers docs are `links.docs`. The limits and pricing pages below are the ones to plan against.
- **Free and Paid.** Free is $0. The limits page gives the account 100,000 requests a day, resetting at midnight UTC. Past it, Cloudflare returns error 1027. Fail open skips the Worker; fail closed returns a 1027 page. Paid starts at $5 a month and includes 10 million requests, then $0.30 per extra million. It includes 30 million CPU milliseconds, then $0.02 per extra million CPU milliseconds. Duration is not charged. Subrequests the Worker makes are not charged. Requests to static assets are free and unlimited, unless Workers Caching is on: cache hits are then billed as requests, including static assets, and CPU is billed only when the Worker runs.
- **CPU, memory, and duration.** Free CPU is 10 ms per HTTP request or cron. Paid CPU defaults to 30 seconds and can be raised to 5 minutes (300,000 ms). A cron whose interval is at least an hour gets 15 minutes of CPU on Paid. Exceeding CPU or the 128 MB per-isolate memory limit returns error 1102 (`Worker exceeded resource limits`); logs say `exceededCpu` or `exceededMemory`. HTTP wall time is unlimited while the client is connected. `waitUntil` can run for up to 30 seconds after the response or disconnect. Cron, queue consumers, and Durable Object alarms have a 15-minute wall limit. Startup of the top-level script must finish in 1 second or the deploy fails with error 10021.
- **Subrequests and connections.** A subrequest is `fetch` or a call to a Cloudflare service such as R2, KV, or D1. Each hop in a redirect counts. Free allows 50 subrequests per invocation and 1,000 to Cloudflare services. Paid defaults to 10,000 and can be raised, up to 10 million, in the Worker config. The account table’s single “50” and “10,000” figures are the external cap, not the internal one. Six connections may wait for response headers at once. A Workers spending limit can reject new invocations and is separate from these caps. Details: [`cloudflare-workers-cpu-and-subrequests`](../failure-modes/cloudflare-workers-cpu-and-subrequests.md).
- **Other caps.** Free accounts list 100 Workers and 5 cron triggers; Paid lists 500 Workers and 1,000 cron triggers. A script may be 64 MiB uncompressed. Environment variables are 5 KB each (64 on Free, 128 on Paid). Unbound and Bundled plans are deprecated and are not offered to new accounts. Bundled, where it still exists, keeps the 50-subrequest and 50 ms CPU caps.
- **MCP.** The Cloudflare API server at `https://mcp.cloudflare.com/mcp` is the documented server for the whole API, including Workers. Default Code Mode tools are `search` (local spec only, no network), `execute` (calls the API with the connection’s credentials), `docs`, and `whoami`. OAuth starts with `user:read` and `account:read`. A bearer token may be a user token or an account token. `https://mcp.cloudflare.com/mcp?codemode=false` exposes each API operation as its own tool. Product-specific servers on the same page are optional. The page does not list a separate Workers-only admin server.
- **Alternatives.** Cloudflare Agents ([`cloudflare-agents`](../practices/cloudflare-agents.md)) when the agent needs a named Durable Object and SQLite. Cloudflare Workflows ([`cloudflare-workflows`](../practices/cloudflare-workflows.md)) when a multi-step job must retry. Lambda ([`aws-lambda`](../practices/aws-lambda.md)) for a short AWS event handler. Azure Functions ([`azure-functions`](../practices/azure-functions.md)) for an Azure function. Vercel ([`vercel`](../practices/vercel.md)) for a framework deploy.

## Sources

- [Cloudflare Workers](https://developers.cloudflare.com/workers/) — accessed 2026-12-05
- [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) — accessed 2026-12-05
- [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/) — accessed 2026-12-05
- [Cloudflare sign-up](https://dash.cloudflare.com/sign-up) — accessed 2026-12-05
- [Cloudflare's own MCP servers](https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/) — accessed 2026-12-05
