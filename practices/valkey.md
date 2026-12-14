---
id: valkey
title: Valkey — Redis-compatible server you run
tags: [valkey, redis, cache, database]
kind: tool
status: active
updated: 2026-12-14
when_to_use: Running Valkey yourself, where a fresh server binds every interface with no password, instead of Redis Open Source which ships a loopback bind
---

## Summary

**Valkey** is the open Redis-compatible server. Release **9.2.2** (9 December 2026) is the current line on the download page, which also lists install paths and older supported lines back to 7.2. The default user needs no password, and the default save policy can drop the latest writes after a crash ([`valkey-default-user-and-snapshot`](../failure-modes/valkey-default-user-and-snapshot.md)). Redis Cloud ([`redis-cloud`](../practices/redis-cloud.md)) and Upstash Redis ([`upstash-redis`](../practices/upstash-redis.md)) are hosted Redis. This entry is the server you run.

## Notes

- **Where to get it.** The download page is `links.get`. The installation guide points at source releases, container images, and distro packages. It says Windows is not officially supported; the guide's path there is WSL. The server port in that guide is **6379**, plus **16379** in cluster mode and **26379** for Sentinel.
- **Default access.** The installation guide says a default server binds every interface and has no authentication, and that an exposed instance is a security concern. It tells you to firewall those ports, set `bind` to the interfaces you mean (loopback if the client is local), and require ACL or `requirepass`. The ACL reference's fresh server has one user, `default`, reported as `on nopass ~* &* +@all`: active, no password, every key, every pub/sub channel, every command. New connections are that user without `AUTH`. A one-argument `AUTH` still means the default user.
- **Persistence.** RDB snapshots are on by default, in `dump.rdb`. The installation guide says a default server saves only from time to time, for example after at least five minutes and 100 changes, and that a restart reloads what was last saved. The persistence page says a crash, a power loss, or a kill loses writes since the last snapshot. AOF is off until `appendonly` is turned on; the default fsync policy once it is on is every second. `save` set to an empty string turns snapshots off. `SHUTDOWN` from the CLI saves before exit.
- **Alternatives.** Redis Cloud when the database should be hosted and the free tier's 30 MB cap fits. Upstash when the caller is a Worker that needs a REST API. Valkey when the process should stay on a machine you operate and the data is a cache you can rebuild.

## Sources

- [Download Valkey](https://valkey.io/download/) — accessed 2026-12-13
- [Installation](https://valkey.io/topics/installation/) — accessed 2026-12-13
- [ACL](https://valkey.io/topics/acl/) — accessed 2026-12-13
- [Persistence](https://valkey.io/topics/persistence/) — accessed 2026-12-13
