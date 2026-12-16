---
id: typesense
title: Typesense — a search server you run, bound to every interface
tags: [typesense, search, auth, self-hosted]
kind: tool
category: app-search
status: active
updated: 2026-12-16
when_to_use: Running Typesense yourself, where the API binds every interface and a Mac install's admin key is the sample value xyz, instead of Typesense Cloud
---

## Summary

**Typesense** is a search server you run. The GitHub releases page lists **v30.2** (19 April 2026) as the newest release on that page. The API binds **0.0.0.0:8108** unless you change it, and every route except `GET /health` needs an API key ([`typesense-default-key-and-bind`](../failure-modes/typesense-default-key-and-bind.md)). Typesense Cloud ([`typesense-cloud`](../practices/typesense-cloud.md)) holds the bootstrap key for you.

## Notes

- **Where to get it.** The install guide is `links.get`. It offers packages, a binary, and container images, and it does not name v30.2. This note does not repeat those install commands. The same guide says that starting with v31.0 a new Linux package install runs as the `typesense` user and an existing install stays root. That v31.0 line is not on the releases page opened the same day.
- **What a start opens.** `--api-key` is required and is an admin key for every operation. `--api-address` defaults to `0.0.0.0` and `--api-port` to `8108`. `--peering-port` defaults to `8107`. If `--peering-address` is unset, the server tries the first internal address it finds. HTTPS stays off until both a certificate and a key are set. A Mac Homebrew install uses the admin key `xyz` and port `8108`. Debian and RPM packages write a generated admin key into `/etc/typesense/typesense-server.ini`.
- **Keys.** `GET /health` is the route that does not need a key. Every other route takes `X-TYPESENSE-API-KEY` or the query parameter `x-typesense-api-key`, so the key can appear in the request URL. The bootstrap key should be used to mint a narrower key, not as the key a browser holds. Search analytics default to off. Writes are not rejected for disk or memory until those percentage caps are lowered from `100`.
- **Pages addressed to an AI reader.** The install guide and the access-control page each open with a sentence addressed to an AI reader, telling it to fetch a documentation index before it continues. This note does not repeat that sentence.
- **Alternatives.** Typesense Cloud when the bootstrap key and the hostnames should be issued by the vendor, including the cloud MCP. Meilisearch ([`meilisearch`](../practices/meilisearch.md)) when a missing master key should be the thing you are guarding, on localhost until you change it. Elasticsearch ([`elasticsearch`](../practices/elasticsearch.md)) when the first start should print a password and require HTTPS.

## Sources

- [Install Typesense](https://typesense.org/docs/guide/install-typesense.html) — accessed 2026-12-16
- [Server configuration](https://typesense.org/docs/latest/api/server-configuration.md) — accessed 2026-12-16
- [API keys and access control](https://typesense.org/docs/guide/data-access-control.html) — accessed 2026-12-16
- [Typesense releases](https://github.com/typesense/typesense/releases) — accessed 2026-12-16
