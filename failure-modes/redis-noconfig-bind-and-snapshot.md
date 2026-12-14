---
id: redis-noconfig-bind-and-snapshot
title: Redis listened on every interface, or a crash dropped writes
tags: [redis, auth, network, persistence]
kind: knowledge
status: active
updated: 2026-12-14
when_to_use: A Redis port answered off the loopback, or keys written since the last snapshot were gone after a restart
---

## Summary

Redis Open Source ([`redis`](../practices/redis.md)) does not mean the same thing with and without `redis.conf`. The 8.10 file binds loopback. A start that omits `bind` listens on every interface. Protected mode, on by default, still refuses non-loopback clients while the default user has no password. Turning that mode off, or commenting out `bind` and not setting a password, is how a local cache becomes a public one. Append-only mode is off, so a crash drops writes since the last snapshot.

## Notes

- **No config file is every interface.** The 8.10 `redis.conf` says that if no `bind` directive is set, Redis listens on all available interfaces. The file that ships does set `bind 127.0.0.1 -::1`. The hyphen means a missing address does not stop startup. An address already in use still does.
- **Protected mode is not a password.** `protected-mode yes` accepts only loopback and Unix sockets while the default user has no password. The file’s own warning says that listening on every interface also needs a password unless protected mode is disabled. A local client still connects with no password and can run every command the default user allows, including a flush.
- **The last snapshot is the recovery point.** `appendonly no`. The default save points are one change in an hour, 100 changes in five minutes, or 10000 changes in a minute. Anything newer is memory only. If a background save fails, Redis stops accepting writes until a later save succeeds.

## Sources

- [redis.conf (8.10)](https://github.com/redis/redis/blob/8.10/redis.conf) — accessed 2026-12-14
- [Download Redis](https://redis.io/downloads/) — accessed 2026-12-14
