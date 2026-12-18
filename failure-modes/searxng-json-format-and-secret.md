---
id: searxng-json-format-and-secret
title: A SearXNG JSON search returned 403, or the instance still used the sample secret
kind: knowledge
tags: [searxng, search, json, secret]
status: active
updated: 2026-12-18
when_to_use: A SearXNG format=json request returned 403, or a new instance still had the documented sample secret key
---

## Summary

SearXNG ([`searxng`](../practices/searxng.md)) returns JSON only when `json` is listed under `search.formats`. The documented default list is `html` alone. Asking for a format that is not enabled returns 403. The server settings example also ships a placeholder `secret_key` that the docs mark for change, and the Compose example publishes the UI on every interface on port 8080.

## Notes

- **JSON is opt-in.** The Search API page says to set `format` for JSON, CSV, or RSS, and that requesting an unset format returns 403. The search settings example lists only `html`. An agent that assumes JSON works against a fresh or public instance gets 403 rather than an empty result list.
- **The sample secret is not a secret.** The `server` settings example uses a placeholder key and tells the operator to change it. `SEARXNG_SECRET` can override it. Leaving the example value in place leaves the instance on a published string.
- **Bind and limiter.** The Python web-app example binds `127.0.0.1:8888`. The Compose management example shows the core container published as `0.0.0.0:8080`. The server example sets `limiter` to false. The limiter needs Valkey. A public instance without a limiter has no request cap from SearXNG itself.
- **Public instances.** The Search API page says many public instances disable the machine formats. A URL copied from a public directory is not a JSON API until that instance enables the format.

## Sources

- [SearXNG Search API](https://docs.searxng.org/dev/search_api.html) — accessed 2026-12-18
- [SearXNG search settings](https://docs.searxng.org/admin/settings/settings_search.html) — accessed 2026-12-18
- [SearXNG server settings](https://docs.searxng.org/admin/settings/settings_server.html) — accessed 2026-12-18
- [SearXNG container installation](https://docs.searxng.org/admin/installation-docker.html) — accessed 2026-12-18
