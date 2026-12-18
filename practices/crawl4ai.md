---
id: crawl4ai
title: Crawl4AI — a crawler you run that returns markdown
kind: tool
tags: [crawl4ai, crawl, markdown, self-hosted]
status: active
updated: 2026-12-18
when_to_use: Crawling a page to markdown with Crawl4AI you run, where a Docker server with no API token binds loopback and the published port resets, instead of hosted Firecrawl
---

## Summary

**Crawl4AI** is an open-source crawler that turns a page into markdown for an agent. You can run the Python library in your own process, or run the Docker server on port **11235**. Since 0.9.0 the server is secure by default: without `CRAWL4AI_API_TOKEN` it binds loopback inside the container, and the published port answers with a connection reset even though the container looks healthy ([`crawl4ai-token-loopback`](../failure-modes/crawl4ai-token-loopback.md)). Firecrawl ([`firecrawl`](../practices/firecrawl.md)) is the hosted markdown API. The docs homepage also describes a hosted Crawl4AI API with a monthly free credit.

## Notes

- **Where to get it.** The installation page is `links.get`. The library path is the `crawl4ai` package, followed by the vendor setup command that installs the browser. The Docker image is `unclecode/crawl4ai`. The self-hosting guide on 2026-12-18 names **0.9.6** as the latest release. The installation page still calls Docker experimental. This note does not repeat install commands.
- **Library.** The crawler drives a headless browser and returns markdown. Optional extras pull in larger model dependencies. The library does not need an API token.
- **Docker server.** The server listens on 11235. Every endpoint except `GET /health` needs `Authorization: Bearer` with the token. The dashboard is `/dashboard` and the playground is `/playground`. MCP endpoints on the self-hosted server are SSE at `/mcp/sse` and WebSocket at `/mcp/ws`. Tools listed there include markdown, HTML, screenshot, PDF, JavaScript execution, multi-URL crawl, and a library-context ask.
- **Hosted API.** The docs homepage describes a cloud API with scrape, extract, search, and answer endpoints, 1,000 free credits a month, and an MCP host at `https://api.crawl4ai.com/mcp`. That path is a different credential from the self-hosted token.
- **Alternatives.** Firecrawl when the crawl should be hosted and billed in credits. Jina ([`jina`](../practices/jina.md)) when a reader URL is enough. A browser tool such as Browserbase when the agent must click through the page.

## Sources

- [Crawl4AI docs](https://docs.crawl4ai.com/) — accessed 2026-12-18
- [Crawl4AI installation](https://docs.crawl4ai.com/core/installation/) — accessed 2026-12-18
- [Crawl4AI self-hosting](https://docs.crawl4ai.com/core/self-hosting/) — accessed 2026-12-18
