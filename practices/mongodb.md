---
id: mongodb
title: MongoDB Community Server — the database you run
tags: [mongodb, database, documents]
kind: tool
status: active
updated: 2026-12-13
when_to_use: Storing application documents in MongoDB Community Server you run, where authorization is off and the bind is localhost, instead of a consensus store
---

## Summary

**MongoDB Community Server** is the document database you run. The download page's current package is **9.0.9**, with older lines still listed back to 4.4. Authorization is off until you enable it, and the default bind is localhost, so a fresh server is open to every local client and closed to other machines ([`mongodb-authorization-off-and-localhost`](../failure-modes/mongodb-authorization-off-and-localhost.md)). MongoDB Atlas ([`mongodb-atlas`](../practices/mongodb-atlas.md)) is the hosted service. This entry is Community Server.

## Notes

- **Where to get it.** The Community Server download page is `links.get`. It lists packages per operating system. The same page points at Atlas for a hosted cluster. A self-managed deployment is not the Atlas MCP server.
- **Who can connect.** `security.authorization` defaults to **disabled**. While it is disabled, a client can use any database and run any action. The configuration page says that since 9.0.0 (and the listed patch releases of 8.3, 8.2, 8.0, and 7.0) the value is case-sensitive: only `enabled` or `disabled` is accepted, and a differently cased word is rejected at startup. Earlier servers ignored the wrong case and left authorization disabled.
- **Where it listens.** `net.bindIp` defaults to **localhost**. `net.port` defaults to **27017** for a standalone `mongod` or for `mongos`, **27018** for a shard member, and **27019** for a config server. Binding every IPv4 address is `0.0.0.0` or `net.bindIpAll`. Binding every IPv4 and IPv6 address is `::,0.0.0.0` or `"*"`, and IPv6 still needs `net.ipv6` set true. `bindIp` and `bindIpAll` cannot both be set. Widening the bind without enabling authorization exposes an unauthenticated server.
- **First user after auth is on.** `enableLocalhostAuthBypass` defaults to **true** and can be set only at startup. While no user and no role exist, a localhost connection may create the first user or the first role, and that creation ends the exception. On a sharded cluster the exception applies to each shard as well as to `mongos`. Creating the user administrator through `mongos` does not close it on the shards.
- **Alternatives.** Atlas when the cluster should be hosted and the agent should use the managed MCP server. PostgreSQL ([`postgresql`](../practices/postgresql.md)) when the data is relational and the server should stay on a machine you operate. Community Server when the data files should stay on a machine you operate.

## Sources

- [Download MongoDB Community Server](https://www.mongodb.com/try/download/community) — accessed 2026-12-13
- [Configuration file options](https://www.mongodb.com/docs/manual/reference/configuration-options/) — accessed 2026-12-13
- [Server parameters](https://www.mongodb.com/docs/manual/reference/parameters/) — accessed 2026-12-13
- [Localhost exception](https://www.mongodb.com/docs/manual/core/localhost-exception) — accessed 2026-12-13
