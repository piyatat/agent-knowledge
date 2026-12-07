---
id: cloudflare-kv-stale-read
title: A KV read stays stale, or the same key is written twice in one second
kind: knowledge
tags: [cloudflare, kv, consistency, limits]
status: active
updated: 2026-12-07
when_to_use: Reading a KV key right after a write from another location, or writing the same key more than once a second
---

## Summary

Workers KV ([`cloudflare-kv`](../practices/cloudflare-kv.md)) caches values at the edge. A write is usually visible where it happened, and that is not a guarantee. Other locations can keep the old value until the cache expires. A second write to the same key inside one second is over the limit. A Free account that spends its daily reads or writes cannot do that operation until 00:00 UTC.

## Notes

- **Eventual consistency.** The how-it-works page says changes may take up to 60 seconds or more to show up elsewhere, because cached copies time out. The default cache TTL is 60 seconds. The minimum `cacheTtl` on a read is 30 seconds (lowered from 60 on 30 January 2026). A location that recently read the key, including a read that found no key, keeps that result until the cache expires. A newly created key can therefore look missing. KV does not fit when the next request must see the write. Durable Objects ([`cloudflare-durable-objects`](../practices/cloudflare-durable-objects.md)) are the strongly consistent alternative on the same platform.
- **One write per second per key.** Both Free and Paid allow one write per second to the same key. Writes to different keys are not under that cap. A counter, a lock, or a session blob updated on every request will hit it. Spread the writes across keys, or put that key on a Durable Object.
- **Free daily stop.** On the pricing page checked 2026-12-07, Free allows 100,000 reads and 1,000 writes, deletes, and list requests per day, resetting at 00:00 UTC. Past any one of those, further operations of that type fail. Paid overage is billed. It is not the same hard stop. A read that returns null, or a REST 404 for a missing key, still counts.
- **Not a transaction.** KV does not offer an atomic read-modify-write. Two Workers can each read a value, change it, and write it back, and one write wins without an error.

## Sources

- [How KV works](https://developers.cloudflare.com/kv/concepts/how-kv-works/) — accessed 2026-12-07
- [KV limits](https://developers.cloudflare.com/kv/platform/limits/) — accessed 2026-12-07
- [KV pricing](https://developers.cloudflare.com/kv/platform/pricing/) — accessed 2026-12-07
- [Reduced minimum cache TTL](https://developers.cloudflare.com/changelog/post/2026-01-30-kv-reduced-minimum-cachettl/) — accessed 2026-12-07
