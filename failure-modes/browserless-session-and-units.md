---
id: browserless-session-and-units
title: A Browserless session hits the plan clock, or requests stop when units run out
kind: knowledge
tags: [browserless, billing, sessions, limits]
status: active
updated: 2026-12-07
when_to_use: A Browserless session runs past its plan limit, or new requests stop because the account has no units left to spend
---

## Summary

Browserless ([`browserless`](../practices/browserless.md)) bills browser time, proxy bytes, and CAPTCHA solves from one monthly unit balance, and it also cuts a session off at a plan-specific maximum. A free account that spends the balance does not keep going at an overage rate. New requests stop.

## Notes

- **Time is the meter.** One unit is 30 seconds of an open browser, rounded up. A session open for 31 seconds costs 2 units even if the page is idle. The unit page says the default connection timeout is 30 seconds. Extra tabs in the same session do not multiply the rate; they only cost more if they keep the browser open longer.
- **The same balance pays for extras.** Residential proxy traffic is 6 units per MB and datacenter is 2, on top of time. A successful CAPTCHA solve is 10 units. A failed solve is not charged. A request rejected before it runs (a full queue’s 429, or a validation error) costs nothing. A request that fails mid-run still costs the time, proxy bytes, and successful solves already used.
- **Free stops.** Free is 1,000 units a month, 2 concurrent browsers, and a 2-minute session. The pricing page says requests pause until next month. The unit page says a free plan with nothing left to spend, a paid plan at its overage spend limit, or a paid plan out of credits, all return `401 Unauthorized` whose message names the cause. That 401 is not only a bad token. A `429` means you are at the concurrency limit.
- **Paid pauses at the cap you set.** Overage is billed per unit until the max overage on the billing page. At that cap, new sessions pause and ones already running finish. The limit resets with the billing cycle.
- **An agent session can sit open.** MCP `browserless_agent` is one-shot unless `keepSessionAlive` is set. A kept session keeps spending units until you close it. The unit page’s idle backstop is 15 minutes, which is longer than a Free BaaS session (2 minutes) and can be longer than the plan’s session cap.

## Sources

- [Unit consumption](https://docs.browserless.io/overview/unit-consumption) — accessed 2026-12-07
- [Browsers as a Service](https://docs.browserless.io/baas/start) — accessed 2026-12-07
- [Browserless pricing](https://www.browserless.io/pricing) — accessed 2026-12-07
