---
id: meilisearch
title: Meilisearch — a search server you run, open until a master key is set
tags: [meilisearch, search, auth, self-hosted]
kind: tool
category: app-search
status: active
updated: 2026-12-15
when_to_use: Running Meilisearch yourself, where development mode is the default and no master key leaves every route open, instead of Meilisearch Cloud
---

## Summary

**Meilisearch** is a typo-tolerant search server you run. The releases page lists **v1.60.1** (10 December 2026). The default environment is **development**, the default address is **localhost:7700**, and a start with no master key leaves every route open ([`meilisearch-unprotected-default`](../failure-modes/meilisearch-unprotected-default.md)). Meilisearch Cloud ([`meilisearch-cloud`](../practices/meilisearch-cloud.md)) is protected by default.

## Notes

- **Where to get it.** The self-hosted quick start is `links.get`. It offers a piped shell installer. This note does not repeat that installer. The page does not name v1.60.1. Its sample listens on localhost:7700 and uses a master key of `aSampleMasterKey`, then searches with that same key. The page says a master key is optional in development, mandatory in production, and that searching with the master key is a risk on a public instance.
- **What a default start opens.** The configuration reference defaults `--env` to `development` and `--http-addr` to `localhost:7700`. In development, no master key means every route is public. A key of at least 16 bytes protects every route except `GET /health`. Search preview is on in development and off in production. Details: [`meilisearch-unprotected-default`](../failure-modes/meilisearch-unprotected-default.md).
- **The production sentences disagree.** On the same configuration page, the environment section says a missing or short production key makes Meilisearch suggest a generated key. The master-key section says a missing or short production key throws and refuses to launch, and a later sentence says both environments suggest a key you can use on the next start. Do not treat the word production as proof the process refused to boot. The protected-projects page is the clear line: a self-hosted instance is unprotected until it is launched with a master key. Cloud projects are always protected.
- **Dumps.** Dump files land in `dumps/`. While a dump is built, an uncompressed copy is staged under `TMPDIR`, which is `/tmp` on most systems, not under the dump directory. Importing a dump into a directory that already has a database aborts the launch unless the ignore flag is set.
- **Outbound calls.** By default Meilisearch refuses requests to non-global addresses, so a webhook or a local embedding server does not work until an allow-list is set. The value `any` allows every address. The page says that is not for production.
- **Alternatives.** Meilisearch Cloud when the project should start with a key and the 14-day trial on the quick start (no card) is enough. Typesense Cloud ([`typesense-cloud`](../practices/typesense-cloud.md)) or Elasticsearch ([`elasticsearch`](../practices/elasticsearch.md)) when the index should live in another engine. This process when the documents stay on a machine you operate and you set a master key before the bind leaves localhost.

## Sources

- [Getting started with self-hosted Meilisearch](https://www.meilisearch.com/docs/resources/self_hosting/getting_started/quick_start) — accessed 2026-12-15
- [Protected and unprotected projects](https://www.meilisearch.com/docs/resources/self_hosting/security/protected_unprotected) — accessed 2026-12-15
- [Configuration reference](https://www.meilisearch.com/docs/resources/self_hosting/configuration/reference) — accessed 2026-12-15
- [Meilisearch v1.60.1](https://github.com/meilisearch/meilisearch/releases/latest) — accessed 2026-12-15
