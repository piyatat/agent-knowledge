---
id: redis-cloud
title: Redis Cloud — Essentials, Flex, and Pro databases
tags: [redis, cache, database, eviction]
kind: service
status: active
updated: 2026-12-11
when_to_use: Hosting Redis on Redis Cloud, where free Essentials is 30 MB and the default policy evicts only keys that have an expiration
---

## Summary

**Redis Cloud** is Redis Ltd’s hosted Redis. The try-free page, read 2026-12-11, is the sign-up form for a free database. The quickstart then creates that database on Amazon Web Services, Google Cloud, or Microsoft Azure after an activation email. The subscriptions page still labels its plan table “as of April 2024”: free Essentials is 30 MB and 30 concurrent connections, with no REST API; paid Essentials is 250 MB to 12 GB; Flex is 1 GB to 100 GB; Pro is listed at 50 TB with private connectivity and encryption at rest. The default eviction policy removes expiring keys first ([`redis-cloud-eviction`](../failure-modes/redis-cloud-eviction.md)). Request-priced Redis with an account MCP server is Upstash ([`upstash-redis`](../practices/upstash-redis.md)). The server you run yourself is Valkey ([`valkey`](../practices/valkey.md)).

## Notes

- **Plans.** Free Essentials is described as training and prototyping, and the subscriptions page says it upgrades to another Essentials plan without data loss. Paid Essentials adds replication and auto-failover. Flex keeps a hot set in RAM and the rest on SSD. Pro is dedicated, pay as you go, and adds Active-Active. The free plan has no REST API, so an automation that calls that API needs a paid plan.
- **Eviction.** Each database has a data eviction policy. The default is `volatile-lru`: least recently used keys that have an expire field. `no eviction` means new values are not saved once the memory limit is reached. On a replica, that refusal applies to the primary. Active-Active starts evicting when any instance reaches 80% of its memory limit. Active-Passive runs eviction and expiration only on the source. The page says not to write to the target while replication is on, because the target will not evict those local writes and the sync can break.
- **Connecting.** The quickstart’s database has a default user named `default` and a password you reveal from the security section. The connection wizard offers Redis Insight, a language client, or `redis-cli`. Redis Insight in the browser is only for Essentials databases.
- **Sizing.** Auto Tiering on Pro, and Redis Flex on Essentials, are the documented ways to grow past RAM without evicting. A database that is smaller than the working set will hit the policy above.

## Sources

- [Try Redis Cloud free](https://redis.io/try-free/) — accessed 2026-12-11
- [Redis Cloud quick start](https://redis.io/docs/latest/operate/rc/rc-quickstart/) — accessed 2026-12-11
- [Manage subscriptions](https://redis.io/docs/latest/operate/rc/subscriptions/) — accessed 2026-12-11
- [Data eviction](https://redis.io/docs/latest/operate/rc/databases/configuration/data-eviction-policies/) — accessed 2026-12-11
