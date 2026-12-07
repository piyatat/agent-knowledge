---
id: cloudflare-kv
title: Cloudflare Workers KV — edge key-value cache
kind: service
tags: [cloudflare, kv, cache, consistency]
status: active
updated: 2026-12-07
when_to_use: Caching config, preferences, or allow-lists on Cloudflare's edge, where a read can stay stale for about a minute and one key accepts one write per second
---

## Summary

Workers KV is Cloudflare's global key-value store for reads that can tolerate a short delay. Writes land in central stores and reach other locations through cache, so a read elsewhere can still see the previous value. It is not SQLite ([`cloudflare-d1`](../practices/cloudflare-d1.md)), not object storage ([`cloudflare-r2`](../practices/cloudflare-r2.md)), and not a single-threaded source of truth ([`cloudflare-durable-objects`](../practices/cloudflare-durable-objects.md)). A hosted Redis with a token is Upstash ([`upstash-redis`](../practices/upstash-redis.md)). Sign-up is a Cloudflare account (`links.get`). The stale read, the one-write-per-second cap, and the Free daily stop are [`cloudflare-kv-stale-read`](../failure-modes/cloudflare-kv-stale-read.md).

## Notes

- **Where to get it.** A Cloudflare account is the sign-up. KV is on the Free and Paid Workers plans. The KV docs are where a namespace is created and bound to a Worker. The same docs cover the REST API for callers outside Workers.
- **What it is for.** The how-it-works page points KV at config, preferences, allow-lists, deny-lists, and caches: write infrequently, read often. It is not a place for atomic read-and-write or for updating one key tens of times a second. Workers KV Instant is a separate private beta with a 1 MB namespace; the account team enrolls it.
- **Plans, from the pricing page on 2026-12-07.** Free, resetting at 00:00 UTC: 100,000 reads, 1,000 writes, 1,000 deletes, and 1,000 list requests per day, plus 1 GB stored. Past a daily cap, that operation fails until the reset. Paid: the first 10 million reads per month, then $0.50 per million; the first 1 million writes, deletes, and list requests, then $5.00 per million each; the first 1 GB stored, then $0.50 per GB-month. The first 1,000 namespaces are included; each extra namespace is $0.10 per month. There is no egress charge. A read of a missing key is still billed. Dashboard, the Cloudflare CLI, and Wrangler count. A bulk read is billed per key.
- **Sizes.** A key is at most 512 bytes, metadata 1,024 bytes, and a value 25 MiB. One Worker invocation may make 1,000 KV operations. The same key accepts one write per second on both plans.

## Sources

- [Cloudflare Workers KV](https://developers.cloudflare.com/kv/) — accessed 2026-12-07
- [How KV works](https://developers.cloudflare.com/kv/concepts/how-kv-works/) — accessed 2026-12-07
- [KV pricing](https://developers.cloudflare.com/kv/platform/pricing/) — accessed 2026-12-07
- [KV limits](https://developers.cloudflare.com/kv/platform/limits/) — accessed 2026-12-07
- [Cloudflare sign-up](https://dash.cloudflare.com/sign-up) — accessed 2026-12-07
