---
id: cloudflare-hyperdrive
title: Cloudflare Hyperdrive — pooled Postgres and MySQL for Workers
kind: service
tags: [cloudflare, hyperdrive, postgres, mysql]
status: active
updated: 2026-12-08
when_to_use: Querying existing Postgres or MySQL from a Cloudflare Worker, where a cached read can stay stale for about a minute after a write
---

## Summary

**Hyperdrive** is Cloudflare's connection pool and query cache in front of a database you already run. A Worker uses the binding's connection details with an existing driver. It is not a database of its own. SQLite on Cloudflare is D1 ([`cloudflare-d1`](../practices/cloudflare-d1.md)). A hosted Postgres that suspends is Neon ([`neon`](../practices/neon.md)). The Worker isolate itself is Cloudflare Workers ([`cloudflare-workers`](../practices/cloudflare-workers.md)). Query caching is on by default and does not drop a cached read when the app writes. That stale window is [`cloudflare-hyperdrive-stale-read`](../failure-modes/cloudflare-hyperdrive-stale-read.md).

## Notes

- **What it connects to.** Postgres, MySQL, and compatible engines the getting-started page names: CockroachDB, Timescale, Materialize, Supabase, and PlanetScale. The database must be reachable from Cloudflare. A private network is a separate Workers VPC path on that same page. Create a new driver client inside each request. Hyperdrive keeps the origin pool. The mysql2 driver needs `disableEval` so it does not parse with `eval`. A Cloudflare account is required. The getting-started guide is `links.get`.
- **Cache.** Eligible reads are cached. Writes are not. Postgres functions marked STABLE or VOLATILE (`NOW()`, `CURRENT_DATE`, `RANDOM()`, `LASTVAL()`, and the others on the caching page) are not cached. Passing a parameter from application code is the documented substitute. Default `max_age` is 60 seconds and `stale_while_revalidate` is 15 seconds. `max_age` can be raised to 1 hour. A later matching `SELECT` can return the cached row until that window ends. A second Hyperdrive configuration with caching disabled is the fresh-read binding (auth, sessions, permissions, billing, reads right after a write). Disabling cache still keeps the pool. Two configurations count separately against the origin connection cap.
- **Limits (Free / Paid).** Configurations: 10 / 100 per account. Origin connections per configuration: about 20 / up to 1,500. Workers-side client connections are not capped by Hyperdrive. Initial connect timeout 15 seconds. Idle origin connection 10 minutes. Query duration 60 seconds, then the query is terminated. Cached responses larger than 50 MB are still returned and are not stored. Username and database name up to 63 bytes.
- **Comments.** Hyperdrive matches some uncacheable function names in the query text, including inside comments, so a comment that says `NOW()` can keep the query out of cache. Comments that do not name those functions do not change the cache key: two queries that differ only in that comment can share one cached result. Comments are not a cache-control API.

## Sources

- [Hyperdrive overview](https://developers.cloudflare.com/hyperdrive/) — accessed 2026-12-08
- [Getting started](https://developers.cloudflare.com/hyperdrive/get-started/) — accessed 2026-12-08
- [Query caching](https://developers.cloudflare.com/hyperdrive/concepts/query-caching/) — accessed 2026-12-08
- [Limits](https://developers.cloudflare.com/hyperdrive/platform/limits/) — accessed 2026-12-08
