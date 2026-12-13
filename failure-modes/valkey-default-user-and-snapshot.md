---
id: valkey-default-user-and-snapshot
title: Valkey accepted commands with no password, or writes vanished after a crash
tags: [valkey, redis, acl, persistence]
kind: knowledge
status: active
updated: 2026-12-13
when_to_use: A Valkey port accepted every command with no password, or keys written moments earlier were gone after a crash
---

## Summary

Valkey ([`valkey`](../practices/valkey.md)) ships with a passwordless default user that can run every command, and with snapshot persistence that does not capture the last few minutes of writes. An agent that treats a fresh server as authenticated and durable will be wrong on both.

## Notes

- **No password.** The ACL page's fresh configuration is `user default on nopass ~* &* +@all`. `nopass` on that user means new connections are already authenticated. The installation guide says the default is no authentication and a bind to every interface, and that port 6379 should be firewalled before anything else. Setting a password, or an ACL user that is not `nopass`, is a separate step from installing the package.
- **Lost writes.** The persistence page says snapshotting is not very durable: if the process stops without a clean shutdown, data written since the last RDB save is gone. The installation guide's example of the default cadence is five minutes and 100 changes. AOF, which logs each write, stays off until it is enabled. A client that received a successful write response has not been promised that the write is on disk.
- **Clean shutdown is the exception.** `SHUTDOWN` saves first. A crash, a power loss, or a kill does not. Turning `save` off makes the server a cache with nothing to reload.

## Sources

- [ACL](https://valkey.io/topics/acl/) — accessed 2026-12-13
- [Installation](https://valkey.io/topics/installation/) — accessed 2026-12-13
- [Persistence](https://valkey.io/topics/persistence/) — accessed 2026-12-13
