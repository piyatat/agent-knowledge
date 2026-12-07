---
id: browserless
title: Browserless — hosted browsers for Puppeteer, Playwright, and agents
tags: [browserless, browser, playwright, puppeteer]
kind: service
status: active
updated: 2026-12-07
when_to_use: Connecting Puppeteer or Playwright to Browserless, where free sessions last two minutes and a spent unit balance pauses requests
---

## Summary

**Browserless** is hosted Chrome, Chromium, Firefox, WebKit, and Edge for automation. Browsers as a Service connects Puppeteer or Playwright over a WebSocket. BrowserQL is a separate GraphQL API. REST covers one-off screenshots, PDFs, and scrapes. There is also an MCP server for agents. This is a hosted browser with a unit meter, not a local Playwright MCP server ([`playwright-mcp`](../practices/playwright-mcp.md)) and not Stagehand’s act/extract loop ([`stagehand`](../practices/stagehand.md)). Browserbase is the other hosted browser in this directory ([`browserbase`](../practices/browserbase.md)).

## Notes

- **Account.** The free sign-up page is on browserless.io and asks for an API key. The BaaS guide says you put that token on the WebSocket URL. Regions in the docs include a `production-sfo` host you replace with the region you want. Selenium and WebDriver are not part of BaaS v2; that path speaks CDP or Playwright’s native protocol, and mixing them fails.
- **Session length.** BaaS caps a session at 2 minutes on Free, 15 on Prototyping, 30 on Starter, and 60 on Scale. A session that needs longer than the plan allows will not get it by retrying the same connection.
- **Units.** One unit is up to 30 seconds of browser time, rounded up, shared with proxy bytes and successful CAPTCHA solves (10 units each). Residential proxy traffic is 6 units per MB and datacenter is 2. Free includes 1,000 units and 2 concurrent browsers. Past that, Free pauses until the next month. Paid plans bill an overage until the spend cap you set, then new sessions pause while ones already running finish ([`browserless-session-and-units`](../failure-modes/browserless-session-and-units.md)).
- **MCP.** The unit page says `browserless_agent` closes after a successful batch unless you set `keepSessionAlive` and pass the session id on later calls. A kept session keeps spending browser-time units until you close it. The idle backstop on that page is 15 minutes.
- **Self-host.** The pricing page says an open-source image exists, and a licensed or private deployment is a sales conversation. That path is not the free cloud plan.

## Sources

- [Browserless documentation](https://docs.browserless.io/) — accessed 2026-12-07
- [Browsers as a Service](https://docs.browserless.io/baas/start) — accessed 2026-12-07
- [Unit consumption](https://docs.browserless.io/overview/unit-consumption) — accessed 2026-12-07
- [Browserless pricing](https://www.browserless.io/pricing) — accessed 2026-12-07
- [Browserless sign-up](https://www.browserless.io/signup/email/?plan=free) — accessed 2026-12-07
