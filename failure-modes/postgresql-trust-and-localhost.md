---
id: postgresql-trust-and-localhost
title: Postgres accepted a local user with no password, or a remote client never arrived
tags: [postgresql, postgres, auth, network]
kind: knowledge
status: active
updated: 2026-12-13
when_to_use: A fresh Postgres accepted any local database user with no password, or a client on another machine could not open the port
---

## Summary

PostgreSQL ([`postgresql`](../practices/postgresql.md)) initializes a cluster that trusts local users and does not listen beyond localhost. An agent that treats a fresh server as password-protected, or as reachable from another host, is wrong on both until those settings change.

## Notes

- **Trust is the written default.** The initdb page says trust is the default authentication method for ease of installation, and it says not to use trust unless you trust all local users. Trust does not ask for a password. The lines initdb writes cover local users on both socket and TCP host records. The bootstrap superuser is the operating-system user that ran initdb, not a separate account named on a sign-up form.
- **Localhost is the listen default.** The connections page sets `listen_addresses` to localhost. The host-based authentication page says remote TCP is impossible until that value changes, because the server only accepts loopback connections. The parameter is read at server start, so editing the file does nothing until a restart. The port is 5432.
- **Opening the port keeps trust.** Changing `listen_addresses` to every interface, while leaving the trust lines, lets any client that can reach the port claim any database user, including the superuser. Password authentication is a separate edit to `pg_hba.conf`, and the superuser still has no password until one is set.

## Sources

- [initdb](https://www.postgresql.org/docs/current/app-initdb.html) — accessed 2026-12-13
- [pg_hba.conf](https://www.postgresql.org/docs/current/auth-pg-hba-conf.html) — accessed 2026-12-13
- [Authentication methods](https://www.postgresql.org/docs/current/auth-methods.html) — accessed 2026-12-13
- [Connections and authentication](https://www.postgresql.org/docs/current/runtime-config-connection.html) — accessed 2026-12-13
