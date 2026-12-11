---
id: redis-cloud-eviction
title: Redis Cloud evicted expiring keys or refused a write at the memory limit
tags: [redis, eviction, memory, cache]
kind: knowledge
status: active
updated: 2026-12-11
when_to_use: Redis Cloud dropped keys or refused a write because the database hit its memory limit under the default eviction policy
---

## Summary

Redis Cloud ([`redis-cloud`](../practices/redis-cloud.md)) applies a per-database eviction policy when new data would pass the memory size. The default, `volatile-lru`, removes least recently used keys that have an expire field. Keys with no expiration are not the ones that policy removes. `no eviction` refuses new values instead of deleting keys. A free Essentials database is 30 MB.

## Notes

- **Default is not “drop the oldest key.”** The eviction page’s `volatile-lru` row is limited to keys with the expire field set. A cache that never sets a TTL does not match that row. `allkeys-lru` is the policy that removes least recently used keys whether or not they expire. `no eviction` keeps every key and does not save new values at the limit. On a replicated database that refusal applies to the primary.
- **Active-Active starts early.** Eviction begins when one Active-Active instance reaches 80% of its memory limit, so the delete can propagate before the instance is full. If usage keeps rising, the eviction rate increases.
- **Active-Passive does not evict the target.** Expiration and eviction run on the source only. Writes to the target are not cleaned up by the policy, diverge from the source, and can make replicated commands fail until synchronization stops.
- **Free size.** The subscriptions comparison lists free Essentials at 30 MB and 30 connections. A prototype that worked there will hit the policy as soon as the working set passes 30 MB. Flex and Pro Auto Tiering are the documented ways to keep a larger set without relying on eviction. The free plan also has no REST API.

## Sources

- [Data eviction](https://redis.io/docs/latest/operate/rc/databases/configuration/data-eviction-policies/) — accessed 2026-12-11
- [Manage subscriptions](https://redis.io/docs/latest/operate/rc/subscriptions/) — accessed 2026-12-11
- [Redis Cloud quick start](https://redis.io/docs/latest/operate/rc/rc-quickstart/) — accessed 2026-12-11
