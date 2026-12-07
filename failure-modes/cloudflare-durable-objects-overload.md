---
id: cloudflare-durable-objects-overload
title: One Durable Object overloads, fills its disk, or keeps billing while awake
kind: knowledge
tags: [cloudflare, durable-objects, limits, billing]
status: active
updated: 2026-12-07
when_to_use: Sending more traffic than one Durable Object can run, or leaving a WebSocket open so duration keeps billing
---

## Summary

A Durable Object ([`cloudflare-durable-objects`](../practices/cloudflare-durable-objects.md)) handles one name on one thread. Extra requests queue, then the caller gets an overloaded error. Writes past the storage cap fail while reads and deletes still work. Duration billing continues while the object is awake and cannot hibernate, including a WebSocket accepted without the hibernation API.

## Notes

- **Soft 1,000 requests per second.** The limits page calls 1,000 requests per second a soft limit, not guaranteed throughput. A small storage read can go higher. Large JSON or repeated `list` calls go lower. Past what the object can queue, the caller receives an overloaded error. The fix is another object, not a retry against the same name. Free accounts also stop at 100,000 requests or 13,000 GB-s per day until 00:00 UTC.
- **Storage full.** The limits FAQ says a SQLite object returns `SQLITE_FULL` ("database or disk is full") on writes at 1 GB on Free and 10 GB on Paid. The limits table lists 10 GB per SQLite object, and 5 GB of SQLite storage for the whole Free account. Reads, including `get` and `list`, and deletes still succeed after `SQLITE_FULL`, so data can be removed. An empty SQLite database is about 12 KB and still counts.
- **Duration while awake.** Paid duration above 400,000 GB-s is $12.50 per million GB-s, charged as if the object holds 128 MB. `accept()` on a WebSocket bills for the entire connection. Pending I/O can keep the object in memory for up to 15 minutes. Hibernation is what stops the meter between messages. A spending limit can pause requests, duration, and storage operations after the included amount; stored-data charges are excluded and can continue during a pause.
- **RPC billing.** Each method call on the object's stub is its own billed request. A call on a stub returned from that method stays in the same session and is not billed again. Input cache hits are billed the same as a storage read.

## Sources

- [Durable Objects limits](https://developers.cloudflare.com/durable-objects/platform/limits/) — accessed 2026-12-07
- [Durable Objects pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/) — accessed 2026-12-07
