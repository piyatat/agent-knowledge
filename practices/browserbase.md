---
id: browserbase
title: Browserbase — hosted browsers for agents
kind: service
tags: [browserbase, browser, sandbox, stagehand]
status: active
updated: 2026-12-14
when_to_use: Giving an agent a hosted browser, or using Search and Fetch before opening a full session
---

## Summary

**Browserbase** hosts isolated browser sessions, plus Search, Fetch, Functions, and a model gateway. **Stagehand** ([`stagehand`](../practices/stagehand.md)) is the separate SDK Browserbase maintains. The pricing FAQ describes it as Playwright-level control plus act, extract, and observe, and it can run on local Chrome without this service. One API key covers the hosted platform. It is not Cursor Browser ([`cursor-browser`](../practices/cursor-browser.md)), not Claude in Chrome ([`claude-code-chrome`](../practices/claude-code-chrome.md)), and not `@playwright/mcp` on your machine ([`playwright-mcp-containment`](../practices/playwright-mcp-containment.md)).

## Notes

- **Access.** An account starts on the Browserbase sign-up page. Set `BROWSERBASE_API_KEY`. Create a session with `@browserbasehq/sdk` (`sessions.create`), the Python `browserbase` package, or `POST https://api.browserbase.com/v1/sessions` with header `x-bb-api-key`. The response includes a connection URL for Playwright, Puppeteer, Selenium, or Stagehand. Create calls are rate-limited by the plan’s **concurrent session** cap. Search and Fetch are the cheaper path when you only need text; open a browser when the page needs login, JavaScript, or clicks.
- **Session options.** Region (US East, US West, EU Central, UK; Asia Pacific on request for enterprise), viewport, keep-alive after disconnect, proxies, allowed domains, extensions, and a browser context for cookies across sessions. **Recording and logging default to on.** Captcha solving defaults to on in the session API; the Free plan’s feature table lists captcha solving as off. Verified Agent Identity is **Scale** only. Agent Identity and captcha solving do not override a site’s own allow decision.
- **Plans (pricing page, 2026-12-14).** **Free:** $0, 3 concurrent browsers, 1 browser hour, 3 agent runs, 1,000 Search and 1,000 Fetch calls, 15 minutes per session, 7-day retention, $5 of model tokens, Regular browsers only, no captcha solving, no stealth. **Developer:** $20/mo, 25 concurrent, 100 browser hours then $0.12/hour, 15 agent runs then model-gateway tokens, 7-day retention, 1 GB of proxies then $12/GB. **Startup:** $99/mo, 100 concurrent, 500 hours then $0.10/hour, 50 agent runs, 10,000 Fetch calls then $0.50 per 1,000, 30-day retention, 5 GB of proxies then $10/GB. **Scale:** custom, 250+ concurrent, verified agents, 30+ day retention, HIPAA BAA and SSO. The page says every plan scales past included usage and bills at the plan rate. The comparison table prints browser-hour, Search, and Fetch overage prices for Developer and Startup, and it does not print a dollar rate for extra Free browser hours. Search overage on Developer and Startup is $1 per 1,000 for Parallel Fast, $5 for Parallel Advanced, $7 for Exa Fast, and $12 for Exa Deep; the plan cards also say $5 per 1,000 by default. Developer Fetch overage is $1 per 1,000, or $4 with proxies or extract and $7 with both. Large browsers are $0.24/hour on Developer and $0.20 on Startup; X-Large is $0.48 and $0.40. Stealth is Basic on Developer and Startup and Advanced on Scale. Search is 2 requests/second per project and Fetch is 5 on Free, Developer, and Startup.
- **Stagehand and Functions.** Use `browserbase.launch` when the script should run on this service ([`stagehand`](../practices/stagehand.md)). The model gateway and server-side action caching apply to that hosted browser, not to a local Chrome window. The gateway bills models on the same Browserbase key (market price after the Free credit). Functions run your code next to the browser so you are not operating a separate worker. There is no on-prem browser product; enterprise options named on the pricing FAQ are private cloud and VPC, not a laptop install.
- **Alternatives.** Playwright MCP or a local browser when the session must stay on a machine you control. Cursor Browser or Claude in Chrome when the coding agent already has a browser tool. A sandbox VM ([`e2b-sandboxes`](../practices/e2b-sandboxes.md)) when you need a general Linux box, not a browser fleet.
- **Caveats.** Default session replay stores what the agent saw, including anything typed into a page. A Free session ends at 15 minutes. Hitting the concurrency cap fails session create — back off instead of retrying in a tight loop. Do not treat stealth or Agent Identity as permission to ignore a site’s rules.

## Sources

- [What is Browserbase?](https://docs.browserbase.com/introduction/what-is-browserbase) — accessed 2026-12-14
- [Create a browser session](https://docs.browserbase.com/fundamentals/create-browser-session) — accessed 2026-12-14
- [Browserbase pricing](https://www.browserbase.com/pricing) — accessed 2026-12-14
- [Browserbase sign-up](https://www.browserbase.com/sign-up) — accessed 2026-12-07
