---
id: skyvern
title: Skyvern — cloud browser agent billed per action and per open minute
kind: service
tags: [skyvern, browser, mcp, credits]
status: active
updated: 2026-12-08
when_to_use: Describing a website task for Skyvern's cloud browser, where a trial needs a card and each action and open browser spends credits
---

## Summary

**Skyvern** opens a real browser and carries out a task you describe: log in, fill a form, download a file, or return structured data. In the app, Ember builds an agent in Studio. Code uses the REST API or the Python package `skyvern` and the JavaScript package `@skyvern/client`. Coding agents can attach the hosted MCP server. The docs also describe a self-host path with your own model keys. This is not a Puppeteer or Playwright socket (Browserless ([`browserless`](../practices/browserless.md))), not a hosted browser you drive yourself (Browserbase ([`browserbase`](../practices/browserbase.md))), and not the Python browser-use library (browser-use ([`browser-use`](../practices/browser-use.md))). The card gate, idle-session billing, and per-action credits are [`skyvern-trial-card-and-credits`](../failure-modes/skyvern-trial-card-and-credits.md).

## Notes

- **Account.** Sign-up at `app.skyvern.com/sign-up` starts a 14-day trial. The account page says nothing is charged during the trial or when it ends unless you pick a plan. Without a plan, runs stop on day 14. Agents, history, and saved logins stay. Trial is 30,000 credits and Hobby limits (10 concurrent agents). Hobby is $29 per month for 30,000 credits and 10 concurrent agents. Pro is $149 per month for 150,000 credits and 25 concurrent agents. A prepaid card does not start the trial. Trial credits do not reset.
- **Key and MCP.** There is no API key until a card starts the trial or a plan. Until then, creating a key, CLI sign-in, and MCP sign-in are refused with HTTP 402. The organization key is the credential for API, SDK, CLI, and MCP, and it can call everything the organization can reach. There is no read-only key. A key issued after 00:45 UTC on 3 December 2026 works for 730 days, then requests get HTTP 403. Rotating the key kills the old one immediately. The hosted MCP URL on the MCP page is `https://api.skyvern.com/mcp/`, with 126 tools. OAuth sign-in needs no key for Claude Code, Cursor, Codex CLI, Grok Build, and ChatGPT. A Billing Admin cannot sign in. An Admin or Member's OAuth token acts as that person and cannot read or rotate the organization key. The Grok Build plugin connects the browser scope only, so task, extract, and credential tools are absent until the URL is the unscoped server. Scopes on that page: `operate` 37 tools, `build` 69, `browser` 55, `lean` 34, `all` 126.
- **What a credit buys.** One credit is $0.001. An action (click, keystroke, extraction) is 30 credits. A cached replay is 15. Browser uptime is 200 credits per hour. A one-time code from email or text is 10. An agent-block tool call, including reads of the run's data other than `finish`, is 30. A job-application recipe is 200 credits, or 400 when it signs in, charged when the run starts, including when it stops early. Extracting a job posting is 50 per attempt.
- **Sessions.** A browser session stays open from 5 minutes to 4 hours, extendable to 6, and is billed while open even when idle. The create drawer sets the timeout from 5 to 240 minutes, default 60. A browser profile stores cookies and sign-in and is not billed while it is only stored.

## Sources

- [Create a Skyvern account](https://app.skyvern.com/sign-up) — accessed 2026-12-08
- [Skyvern documentation](https://www.skyvern.com/docs) — accessed 2026-12-08
- [Account, API keys, and billing](https://www.skyvern.com/docs/cloud/account) — accessed 2026-12-08
- [MCP and coding agents](https://www.skyvern.com/docs/developers/getting-started/mcp) — accessed 2026-12-08
- [Browsers: sessions and profiles](https://www.skyvern.com/docs/browsers) — accessed 2026-12-08
