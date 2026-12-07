---
id: cloudflare-d1-size-and-queue
title: D1 queries stop on the daily row cap, the 10 GB ceiling, or a full queue
kind: knowledge
tags: [cloudflare, d1, sqlite, limits]
status: active
updated: 2026-12-07
when_to_use: Planning D1 queries that scan a table, run many statements in one Worker, or expect one database to grow past 10 GB
---

## Summary

Cloudflare D1 ([`cloudflare-d1`](../practices/cloudflare-d1.md)) stops or sheds load in three different ways. A Free account that spends its daily rows cannot query until 00:00 UTC. A Paid database that reaches 10 GB cannot be enlarged. A single database that receives more queries than it can run one at a time queues them, then returns overloaded.

## Notes

- **Free daily rows and storage.** On the pricing page checked 2026-12-07, Free allows 5 million rows read and 100,000 rows written per day, resetting at 00:00 UTC. Past either daily cap, D1 returns an error and queries do not run. Account storage is 5 GB. Once that is full, inserts, new tables, alters, indexes, and triggers wait until data or databases are deleted. Upgrading to Workers Paid removes those daily stops, typically within minutes. Paid overage for rows and storage is billed. It is not the same hard stop.
- **10 GB is the per-database ceiling.** Paid databases are capped at 10 GB. The limits page says that cap cannot be increased. The product is shaped as many smaller databases, not one larger one. Account storage on Paid is 1 TB, which is a different counter from the per-database cap. An empty database still uses about 12 KB, and a database past the included 100,000 still costs $0.10 per month with no traffic.
- **One database, one thread.** Each database processes queries one at a time. Throughput is about the inverse of query duration, minus per-request overhead, so many tiny queries hit the ceiling sooner than the SQL duration alone suggests. Extra work queues. A full queue returns an overloaded error. `batch()` sends many statements in one request so that overhead is paid once. Against the per-invocation query cap (50 on Free, 1,000 on Paid), a batch counts as one query. Each statement inside it still has the per-statement limits, including 100 KB of SQL. Issuing those statements as separate queries in one invocation fails with "Too many API requests by single Worker invocation" once the cap is passed. One invocation may hold six D1 connections at once. A query that runs longer than 30 seconds hits the duration limit.
- **A scan is a bill, not just a result.** Rows read count rows the engine scans. A filter on a column without an index can return a short result and still read most of the table. A large `UPDATE` or `DELETE` has to be chunked. The limits page says a single statement that changes hundreds of thousands of rows, or hundreds of megabytes, exceeds execution limits. Dashboard and Wrangler queries count toward the same read and write totals.
- **Replicas.** Read replication does not add a replica charge. Each replica is a separate Durable Object, so the single-thread and queue behavior applies to that replica on its own.

## Sources

- [D1 limits](https://developers.cloudflare.com/d1/platform/limits/) — accessed 2026-12-07
- [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/) — accessed 2026-12-07
