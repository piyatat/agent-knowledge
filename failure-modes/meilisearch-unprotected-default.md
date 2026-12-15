---
id: meilisearch-unprotected-default
title: Meilisearch answered with no key, or a dump filled /tmp
tags: [meilisearch, search, auth, dumps]
kind: knowledge
status: active
updated: 2026-12-15
when_to_use: A Meilisearch process answered a search or a write with no key, or a dump filled the temporary directory
---

## Summary

A self-hosted Meilisearch ([`meilisearch`](../practices/meilisearch.md)) starts in development with no master key, and that start accepts every API route. Publishing the port, or binding something other than localhost, makes the index writable by anyone who can reach it. Meilisearch Cloud ([`meilisearch-cloud`](../practices/meilisearch-cloud.md)) does not start in that state.

## Notes

- **Unprotected means every route.** The protected-projects page says a self-hosted instance is unprotected by default, and an unprotected instance allows any caller on any endpoint. The configuration reference defaults the environment to development and the master key to none. In that combination it says all routes are publicly accessible. `GET /health` stays open even after a master key of at least 16 bytes is set.
- **Production is not a single sentence.** The same reference says a production start with a missing or short key both refuses to launch and suggests a key for the next start. A process that is up and answering without a key is the development behavior, whatever the operator meant to select.
- **The sample key is the master key.** The quick start searches with `aSampleMasterKey`. That value is a master key, so it can also create and list API keys. The page says not to use the master key for ordinary search on a public instance.
- **Dumps and the temporary directory.** The dump file is written under `dumps/`. The uncompressed staging copy uses `TMPDIR`, default `/tmp`. A large index can fill that partition while the dump directory still has space. Import refuses to start when a database is already present, unless the ignore option is set.

## Sources

- [Protected and unprotected projects](https://www.meilisearch.com/docs/resources/self_hosting/security/protected_unprotected) — accessed 2026-12-15
- [Configuration reference](https://www.meilisearch.com/docs/resources/self_hosting/configuration/reference) — accessed 2026-12-15
- [Getting started with self-hosted Meilisearch](https://www.meilisearch.com/docs/resources/self_hosting/getting_started/quick_start) — accessed 2026-12-15
