---
id: mongodb-authorization-off-and-localhost
title: MongoDB accepted every local client, or a shard stayed open after the first user
tags: [mongodb, auth, network]
kind: knowledge
status: active
updated: 2026-12-13
when_to_use: A self-managed MongoDB accepted any client on localhost with no user, or a shard still allowed a localhost bypass after an admin was created through mongos
---

## Summary

MongoDB Community Server ([`mongodb`](../practices/mongodb.md)) ships with authorization disabled and with the localhost authentication bypass enabled. An agent that treats a fresh server as authenticated, or that treats one cluster user as protection for every shard, will be wrong on both.

## Notes

- **No authorization.** The configuration page's default for `security.authorization` is `disabled`. In that state a client can access any database and perform any action. Enabling it is a separate setting from installing the package. Since 9.0.0 the value must be exactly `enabled` or `disabled`. A differently cased word is rejected at startup on current servers; on older servers the wrong case was ignored and authorization stayed off.
- **Localhost only, until the bind changes.** `net.bindIp` defaults to localhost, and a standalone listens on port 27017. Other machines cannot connect until the bind changes. `bindIpAll`, `0.0.0.0`, or `"*"` opens the port. Doing that while authorization is still disabled means any client that can open the port has full access.
- **The first user does not cover every process.** After authorization is enabled, `enableLocalhostAuthBypass` still defaults to true until a user or a role exists. That localhost connection can create the first user or the first role, and that creation ends the exception on that process. The localhost-exception page says a sharded cluster applies the exception to each shard as well as to `mongos`. An administrator created only through `mongos` leaves each shard's exception in place until that shard has its own user administrator or the bypass is turned off at that shard's startup.

## Sources

- [Configuration file options](https://www.mongodb.com/docs/manual/reference/configuration-options/) — accessed 2026-12-13
- [Server parameters](https://www.mongodb.com/docs/manual/reference/parameters/) — accessed 2026-12-13
- [Localhost exception](https://www.mongodb.com/docs/manual/core/localhost-exception) — accessed 2026-12-13
