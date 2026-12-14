---
id: cloudflare-d1
title: Cloudflare D1 — serverless SQLite on Workers
kind: service
tags: [cloudflare, d1, sqlite, database]
status: active
updated: 2026-12-07
when_to_use: Giving a Worker or Pages app many small SQLite databases on Cloudflare, billed by rows read and written rather than by hours
---

## Summary

Cloudflare D1 is managed SQLite for Workers and Pages. Each database is meant to stay small and be one of many (per user, tenant, or entity). Workers Paid includes 100,000 databases; more are $0.10 each per month, including empty ones. Compute is not billed by the hour. Idle databases do not accrue a capacity charge. Queries bill as rows read and rows written, and Workers CPU is billed on its own. Sign-up is a Cloudflare account (`links.get`). A hosted Postgres that suspends is Neon ([`neon`](../practices/neon.md)). Many embedded SQLite databases with sync are Turso ([`turso`](../practices/turso.md)). The file you run yourself is SQLite ([`sqlite`](../practices/sqlite.md)). Postgres plus Auth and Storage is Supabase ([`supabase`](../practices/supabase.md)). The isolate runtime is Cloudflare Workers ([`cloudflare-workers`](../practices/cloudflare-workers.md)). The caps that stop a query are [`cloudflare-d1-size-and-queue`](../failure-modes/cloudflare-d1-size-and-queue.md).

## Notes

- **Where to get it.** A Cloudflare account is the sign-up. D1 is on the Free and Paid Workers plans. The get-started guide on the D1 docs is where a database is created and bound to a Worker or Pages project. The same docs cover the HTTP API.
- **Shape.** SQL follows SQLite. Time Travel restores a database to a minute inside the retention window: 7 days on Free, 30 days on Paid, at most 10 restores per 10 minutes per database. Read replication adds read-only copies. Replicas are not an extra D1 fee. Each replica is its own Durable Object, and the single-thread guidance applies to each one.
- **Plans, from the pricing page on 2026-12-07.** Free: 5 million rows read per day, 100,000 rows written per day, 5 GB of storage for the account, 10 databases. Paid: the first 25 billion rows read per month, then $0.001 per million; the first 50 million rows written per month, then $1.00 per million; the first 5 GB stored, then $0.75 per GB-month; 100,000 databases, then $0.10 per extra database per month. Free daily counters reset at 00:00 UTC. Paid included usage resets on the subscription anniversary. There is no egress charge. A row's size does not change the row count. An index write adds another written row. Dashboard and Wrangler queries count. A full scan of 5,000 rows reports `rows_read` 5,000 in the query `meta` object even when the Worker needed fewer.
- **What a database cannot grow past.** The limits page caps one database at 500 MB on Free and 10 GB on Paid, and says the 10 GB cap cannot be raised. Account storage is 5 GB on Free and 1 TB on Paid. A statement is at most 100 KB, a row or blob at most 2 MB, a query at most 30 seconds, and a result at most 50 MB. One Worker invocation may open six D1 connections. Details and the overloaded queue are in the failure-mode note.
- **Workers cost sits beside D1.** Serializing rows and running the Worker are Workers CPU and memory, separate from D1 row charges. A D1 call is a Workers subrequest ([`cloudflare-workers-cpu-and-subrequests`](../failure-modes/cloudflare-workers-cpu-and-subrequests.md)).

## Sources

- [Cloudflare D1](https://developers.cloudflare.com/d1/) — accessed 2026-12-07
- [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/) — accessed 2026-12-07
- [D1 limits](https://developers.cloudflare.com/d1/platform/limits/) — accessed 2026-12-07
- [Cloudflare sign-up](https://dash.cloudflare.com/sign-up) — accessed 2026-12-07
