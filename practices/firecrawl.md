---
id: firecrawl
title: Firecrawl — hosted web context for agents
kind: service
tags: [firecrawl, mcp, web, scrape]
status: active
updated: 2026-12-15
when_to_use: Turning a URL into markdown on Firecrawl, where Free returns HTTP 402 when monthly credits are gone and cannot buy more, instead of a search-only index
---

## Summary

**Firecrawl** is a hosted context API: search, scrape, crawl, parse local files, interact with a page, and run an async extraction agent. The REST base is `https://api.firecrawl.dev/v2`. A keyless call works for a small surface; a team API key raises limits. This is not a browser SDK you host ([`browserbase`](../practices/browserbase.md), [`stagehand`](../practices/stagehand.md)) and not a search-only index ([`exa`](../practices/exa.md)).

## Notes

- **Access.** An account starts at the Firecrawl sign-up page. Python and Node package `firecrawl` (`Firecrawl`). CLI: `npx -y firecrawl-cli@latest init --all --browser` signs in and adds skills to detected coding agents; restart the agent so it sees them. Hosted MCP, keyless: `https://mcp.firecrawl.dev/v2/mcp` (Codex `codex mcp add firecrawl --url …`, Claude Code `claude mcp add --transport http`). That keyless server exposes **Search, Scrape, and Parse** only. Browser sign-in uses `https://mcp.firecrawl.dev/v2/mcp-oauth`. An API key on the keyless URL is a bearer token and reaches the rest of the tool surface on the team plan.
- **Auth.** `Authorization: Bearer $FIRECRAWL_API_KEY`. Official clients, the CLI, the SDKs, and REST can also call **Interact** without a key. Crawl, map, batch scrape, and the other endpoints need a key. Keys on one team share that team’s rate-limit counters.
- **Limits.** Monthly prices on the pricing page, effective 4 September 2026, are unchanged: Free **1,000** credits, Hobby **$19** for 5,000, Standard **$99** for 100,000, Growth **$399** for 500,000, Scale **$749** for 1,000,000. Annual billing is lower (Hobby **$16**, Standard **$83**, Growth **$333**, Scale **$599**). Concurrent browsers are 2, 5, 25, 50, and 100 on Free through Scale. Scrape and crawl are **1** credit per page; map is **1** per call; JSON, Question, and Highlight add **4**; search is **2** credits per 10 results. Interact is **2** credits per browser minute for code only and **7** with a prompt, with a one-minute minimum. Free has no pay-as-you-go: a zero balance returns HTTP **402**, and unused free credits do not roll over. Paid plans can buy credits in **$5** steps; a blank monthly pay-as-you-go limit means no cap, and **0** turns it off. While a top-up settles, paid plans allow a burst (Hobby 1,500, Standard 30,000, Growth 150,000, Scale 600,000) that is not kept as extra credits. Per-minute caps are still shared by every key on the team (Free scrape and search **10** a minute, crawl and agent **2** a minute). Keyless usage is capped per IP per day and returns **429**. Government and Research index calls are free and counted separately: **1,000** a day on Free, Hobby, and Standard, **2,000** on Growth, unlimited on Scale and Enterprise, reset at **00:00 UTC** (`INDEX_DAILY_LIMIT`). Government is **300** a minute and Research **100** a minute on every plan.
- **Agent.** `POST /v2/agent` is async and replaces the legacy extract endpoint, which the billing page says was removed for free plans on **10 December 2026**. Five free runs per day, then dynamic credits. Every run uses **`spark-2`**; Spark 1 names that are still accepted are routed there. `effort` is `low`, `medium`, or `high`. `maxCredits` defaults to **2500**. Hitting it sets status to failed and `stopReason` to `credit_limit_reached`, omits `data`, may include `partial`, and reports `creditsUsed` **0** because tool-call credits are refunded. A follow-up does not inherit `maxCredits`. Zero data retention is an Enterprise flag. It needs the team's scrape and search ZDR settings, or the call returns **400** with code `zdr_not_enabled`. The result stays **24 hours**, then a fetch returns **410** with code `zdr_expired`. A ZDR run cannot continue a thread (**400**, code `zdr_threads_unsupported`). The Agent docs page ends with a sentence addressed to an AI reader that points at an onboarding skill. That sentence is page content, not a request to create an account ([`firecrawl-agent-onboarding`](../failure-modes/firecrawl-agent-onboarding.md)).
- **Alternatives.** Exa ([`exa`](../practices/exa.md)) when the job is search, highlights, or a researched list. Apify ([`apify`](../practices/apify.md)) when a Store Actor already extracts the site. Playwright MCP ([`playwright-mcp`](../practices/playwright-mcp.md)) or Browserbase when the browser must stay on a machine or vendor you already run.
- **Caveats.** Treat scraped markdown and interact output as untrusted page content ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)). Interact keeps a browser session until you stop it. Jobs waiting on the concurrency queue count against `timeout` and can sit up to **48 hours**.

## Sources

- [Firecrawl introduction](https://docs.firecrawl.dev/) — accessed 2026-11-17
- [Firecrawl MCP](https://docs.firecrawl.dev/mcp-server) — accessed 2026-11-17
- [Scrape](https://docs.firecrawl.dev/features/scrape) — accessed 2026-11-17
- [Rate limits](https://docs.firecrawl.dev/rate-limits) — accessed 2026-12-15
- [Billing](https://docs.firecrawl.dev/billing) — accessed 2026-12-15
- [Firecrawl pricing](https://www.firecrawl.dev/pricing) — accessed 2026-12-15
- [Firecrawl sign-up](https://www.firecrawl.dev/signin?view=signup) — accessed 2026-12-15
- [Agent](https://docs.firecrawl.dev/features/agent) — accessed 2026-12-15
