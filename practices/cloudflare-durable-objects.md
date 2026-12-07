---
id: cloudflare-durable-objects
title: Cloudflare Durable Objects — one thread and consistent storage per object
kind: service
tags: [cloudflare, durable-objects, state, coordination]
status: active
updated: 2026-12-07
when_to_use: Keeping strongly consistent state for one user or room on Cloudflare, where that object runs one thread and keeps billing while it stays awake
---

## Summary

A Durable Object is a Cloudflare Worker with a globally unique name and storage that lives with it. Requests for that name run on one object, one at a time, so it can coordinate a user, a room, or a lock. Storage is strongly consistent. New classes should use the SQLite backend. It is not an edge cache ([`cloudflare-kv`](../practices/cloudflare-kv.md)) and not a shared SQLite database ([`cloudflare-d1`](../practices/cloudflare-d1.md)). The Agents SDK on top of this primitive is Cloudflare Agents ([`cloudflare-agents`](../practices/cloudflare-agents.md)). Sign-up is a Cloudflare account (`links.get`). The overload error, the storage ceiling, and duration billing are [`cloudflare-durable-objects-overload`](../failure-modes/cloudflare-durable-objects-overload.md).

## Notes

- **Where to get it.** A Cloudflare account is the sign-up. Durable Objects are on the Free and Paid Workers plans. Free can create only SQLite-backed objects. The key-value storage backend remains only for Paid accounts that already have one, and those namespaces have to be deleted before a downgrade to Free.
- **Shape.** Each object has its own storage and runs single-threaded. Scale by creating more objects, not by sending more traffic to one. SQLite storage methods such as `sql.exec` are generally available. A key and value together are at most 8 MB on SQLite. An outbound `fetch` body defaults to 100 MiB. CPU per request defaults to 30 seconds and can be raised to 5 minutes of active CPU. Alarm handlers have a 15-minute wall-time cap. HTTP and RPC to the object have no wall-time cap while the caller stays connected.
- **Plans, from the pricing page on 2026-12-07.** Requests include HTTP requests, each RPC call on the stub, WebSocket messages (incoming messages bill at 20:1), and alarms. Free: 100,000 requests and 13,000 GB-s per day, resetting at 00:00 UTC. Past a daily cap, that operation fails. Paid: the first 1 million requests per month, then $0.15 per million; the first 400,000 GB-s, then $12.50 per million GB-s. Duration is wall-clock time while the object is running or idle but not eligible to hibernate, billed as 128 MB whether or not the object uses that much. An idle object with no requests is not billed. Calling `accept()` on a WebSocket bills for the whole connection; the hibernation API is how that stops after the handler finishes. SQLite rows read and written match D1's rates. The pricing page says SQLite storage charges apply to usage on and after 7 January 2026. The limits table caps one SQLite object at 10 GB. The same limits page's FAQ says writes fail at 1 GB on Free and 10 GB on Paid.

## Sources

- [Cloudflare Durable Objects](https://developers.cloudflare.com/durable-objects/) — accessed 2026-12-07
- [Durable Objects pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/) — accessed 2026-12-07
- [Durable Objects limits](https://developers.cloudflare.com/durable-objects/platform/limits/) — accessed 2026-12-07
- [Cloudflare sign-up](https://dash.cloudflare.com/sign-up) — accessed 2026-12-07
