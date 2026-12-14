---
id: redis
title: Redis Open Source — the cache and data structure server you run
tags: [redis, cache, database, persistence]
kind: tool
category: databases
status: active
updated: 2026-12-14
when_to_use: Running Redis Open Source yourself, where the shipped config binds only loopback and a crash drops writes since the last snapshot
---

## Summary

**Redis Open Source** is the in-memory data store from Redis. The downloads page read 2026-12-14 lists Open Source **8.10**, plus Redis Software **8.2.6**, a Docker image, a source archive, and Memurai for Windows. The shipped `redis.conf` for 8.10 binds loopback and turns protected mode on. A start with no config file is a different default: every interface, still held to loopback by protected mode while the default user has no password ([`redis-noconfig-bind-and-snapshot`](../failure-modes/redis-noconfig-bind-and-snapshot.md)). Valkey ([`valkey`](../practices/valkey.md)) is the separate Redis-compatible server. Redis Cloud ([`redis-cloud`](../practices/redis-cloud.md)) and Upstash Redis ([`upstash-redis`](../practices/upstash-redis.md)) are hosted.

## Notes

- **Where to get it.** The downloads page is `links.get`. It points at install instructions for Docker, Linux, macOS, and Windows, and at the stable source archive `https://download.redis.io/redis-stable.tar.gz`. The Windows path on that page is Memurai, not a Redis build. The server port in `redis.conf` is **6379**.
- **What the file binds.** In the 8.10 `redis.conf`, `bind` is `127.0.0.1 -::1`. A leading `-` means Redis still starts if that address is missing; an address already in use still fails. The same file says that with **no** `bind` directive, Redis listens on every interface. Protected mode is `yes`. While it is on and the default user has no password, the server accepts only loopback and Unix sockets. Commenting out `bind` is how the file tells you to listen on every interface, and it says you also need a password unless you turn protected mode off.
- **Writes.** Append-only mode is `no`. Unless you set `save` otherwise, Redis writes a snapshot after 3600 seconds if at least one key changed, after 300 seconds if at least 100 changed, and after 60 seconds if at least 10000 changed. A crash loses writes since the last successful snapshot. If a background save fails and a save point is configured, Redis stops accepting writes until a later save works.
- **Alternatives.** Valkey when the process should be the Redis-compatible server whose install guide describes a default bind of every interface. Redis Cloud when the database should be hosted. Redis Open Source when the 8.10 server should stay on a machine you operate and the client is on that machine, or you have set a password before opening the bind.

## Sources

- [Download Redis](https://redis.io/downloads/) — accessed 2026-12-14
- [redis.conf (8.10)](https://github.com/redis/redis/blob/8.10/redis.conf) — accessed 2026-12-14
