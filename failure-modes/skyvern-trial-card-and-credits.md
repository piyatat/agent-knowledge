---
id: skyvern-trial-card-and-credits
title: Skyvern refused the key, or an idle browser kept spending credits
kind: knowledge
tags: [skyvern, browser, credits, trial]
status: active
updated: 2026-12-08
when_to_use: Skyvern MCP or CLI sign-in returned 402, or a short browser task cost more than the actions you counted
---

## Summary

Skyvern ([`skyvern`](../practices/skyvern.md)) does not issue an API key until a card starts the 14-day trial. MCP and CLI sign-in fail the same way. After the key exists, a browser session is billed for the whole time it stays open, including idle time, and a described "read" inside an agent block is still a billed tool call.

## Notes

- **402 until a card.** The account page says that until the organization adds a card, the app shows the trial start instead of API keys or billing. Rotating a key, CLI sign-in, and MCP sign-in are refused with HTTP 402. The message tells you to add a card. A prepaid card does not start the trial. When the trial ends, or the trial credits are used up, the same 402 returns and points at Billing. Trial credits do not reset. Runs stop on day 14 unless a plan is selected. Nothing is charged for the trial itself unless a plan is picked, except a scheduled plan the billing page already shows.
- **Idle time and reads.** Browser uptime is 200 credits per hour ($0.20) while the session is open, including when it is idle. The sessions page lists a lifetime of 5 minutes to 4 hours, extendable to 6. The create control defaults to 60 minutes and allows 5 to 240. Closing the session is what stops that meter. An action is 30 credits. An agent-block tool call is also 30, and the account page includes reads of the run's data in that charge, other than `finish`. A job-application recipe charges 200 credits (400 if it signs in) when the run starts, and a run that stops early keeps the charge.
- **Key lifetime and who can sign in.** A key issued after 00:45 UTC on 3 December 2026 lasts 730 days, then calls get HTTP 403. Older keys keep the longer lifetime they were issued with. Rotate replaces the key immediately. A Billing Admin cannot complete MCP sign-in. The organization key can do everything the organization can do; there is no read-only key. The Grok Build plugin's default URL is the browser scope, so tools for running tasks, extracting, and credentials are missing until the client uses the unscoped MCP URL.

## Sources

- [Account, API keys, and billing](https://www.skyvern.com/docs/cloud/account) — accessed 2026-12-08
- [Browsers: sessions and profiles](https://www.skyvern.com/docs/browsers) — accessed 2026-12-08
- [MCP and coding agents](https://www.skyvern.com/docs/developers/getting-started/mcp) — accessed 2026-12-08
