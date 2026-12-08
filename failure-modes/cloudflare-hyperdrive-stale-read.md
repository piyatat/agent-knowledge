---
id: cloudflare-hyperdrive-stale-read
title: A Hyperdrive read is stale after a write, or the origin pool is exhausted
tags: [cloudflare, hyperdrive, cache, postgres]
kind: knowledge
status: active
updated: 2026-12-08
when_to_use: A Worker read through Hyperdrive missed a write just made, or the origin database refused another connection
---

## Summary

Hyperdrive ([`cloudflare-hyperdrive`](../practices/cloudflare-hyperdrive.md)) caches eligible reads and does not invalidate them when the application writes. The default window is 60 seconds, plus up to 15 more seconds while a refresh runs. A pool that cannot get an origin connection fails the query instead of opening another one.

## Notes

- **Stale read.** A matching `SELECT` can return the cached response until `max_age` expires, and again during `stale_while_revalidate` (default 15 seconds) while Hyperdrive refreshes in the background. Writes still reach the database. Auth, sessions, permissions, billing, and reads immediately after a write need a second configuration with caching disabled. Lowering both timers keeps caching on with a shorter stale window. The longest `max_age` the caching page allows is 1 hour.
- **Cache key surprises.** A SQL comment that names an uncacheable function such as `NOW()` or `RANDOM()` can make the query uncacheable. A comment that does not name one does not change the key, so two statements that differ only in that comment share a cached result.
- **Pool.** Free is about 20 origin connections per configuration. Paid is up to 1,500. Client connections from Workers are not the limit that trips. `Failed to acquire a connection from the pool.` means connections are held too long, often by a long query or transaction. `connection_refused` means the origin rejected the connection (firewall, or the database's own connection cap). Queries longer than 60 seconds are terminated. Two Hyperdrive configurations on the same database add their origin connections together.

## Sources

- [Query caching](https://developers.cloudflare.com/hyperdrive/concepts/query-caching/) — accessed 2026-12-08
- [Limits](https://developers.cloudflare.com/hyperdrive/platform/limits/) — accessed 2026-12-08
