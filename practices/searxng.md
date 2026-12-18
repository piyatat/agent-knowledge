---
id: searxng
title: SearXNG — a metasearch engine you run
kind: tool
tags: [searxng, search, metasearch, self-hosted]
status: active
updated: 2026-12-18
when_to_use: Running SearXNG yourself for agent search, where JSON stays off until formats include json and a request for a disabled format returns 403, instead of a Brave key
---

## Summary

**SearXNG** is a metasearch engine you run. It queries other search services and returns the combined results. An agent can call `/search` with a query. JSON, CSV, and RSS work only when that format is listed in `settings.yml`; a format that is not enabled returns **403**. The documented default formats list is `html` only ([`searxng-json-format-and-secret`](../failure-modes/searxng-json-format-and-secret.md)). Brave Search ([`brave-search-api`](../practices/brave-search-api.md)) is the hosted index with its own key. n8n agents can use a self-hosted SearXNG instance as a web-search fallback ([`n8n`](../practices/n8n.md)).

## Notes

- **Where to get it.** The installation page is `links.get`. The docs recommend the container or the install script. The Compose example publishes the core service on `0.0.0.0:8080` and keeps Valkey on the internal network. A manual container example maps host port 8888 to container port 8080. Configuration lives in `/etc/searxng`, or at `SEARXNG_SETTINGS_PATH`. This note does not repeat the download commands.
- **Search API.** `/` and `/search` accept GET query parameters or POST form data. `q` is required. `format` can be `json`, `csv`, or `rss` when that format is enabled. The search settings example lists only `html`. Many public instances leave the machine formats disabled.
- **Server defaults in the settings example.** The `server` example binds `127.0.0.1` on port 8888 when you run the Python web app directly. That bind does not apply behind a proxy that uses a socket. The same example sets `secret_key` to a placeholder the docs mark for change, and sets `limiter` to false. The limiter needs a Valkey database. `public_instance` turns on link-token bot detection and the image proxy.
- **Alternatives.** Brave Search, Exa ([`exa`](../practices/exa.md)), or Tavily ([`tavily`](../practices/tavily.md)) when the agent should call a hosted search API. Firecrawl ([`firecrawl`](../practices/firecrawl.md)) when the job is page markdown rather than a result list.

## Sources

- [SearXNG installation](https://docs.searxng.org/admin/installation.html) — accessed 2026-12-18
- [SearXNG container installation](https://docs.searxng.org/admin/installation-docker.html) — accessed 2026-12-18
- [SearXNG server settings](https://docs.searxng.org/admin/settings/settings_server.html) — accessed 2026-12-18
- [SearXNG search settings](https://docs.searxng.org/admin/settings/settings_search.html) — accessed 2026-12-18
- [SearXNG settings.yml](https://docs.searxng.org/admin/settings/settings.html) — accessed 2026-12-18
- [SearXNG Search API](https://docs.searxng.org/dev/search_api.html) — accessed 2026-12-18
