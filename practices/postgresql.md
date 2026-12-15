---
id: postgresql
title: PostgreSQL — the database server you run
tags: [postgresql, postgres, database, sql]
kind: tool
status: active
updated: 2026-12-13
when_to_use: Running a Postgres server yourself, where a fresh cluster trusts local users with no password and accepts TCP only on localhost
---

## Summary

**PostgreSQL** is the database server. The download page is where packages, installers, and source are listed. The versioning page's current major is **19.0**, first released 19 November 2026. Majors **15 through 19** are supported. **14** is not; its final release was 12 November 2026. A fresh cluster from initdb trusts local users with no password, and it listens for TCP only on localhost ([`postgresql-trust-and-localhost`](../failure-modes/postgresql-trust-and-localhost.md)). Neon ([`neon`](../practices/neon.md)), Supabase ([`supabase`](../practices/supabase.md)), and PlanetScale ([`planetscale`](../practices/planetscale.md)) host Postgres. This entry is the server you run.

## Notes

- **Where to get it.** The download page is `links.get`. It points at packages and installers per operating system, plus source. The versioning page says a major version is supported for five years. A major upgrade needs a dump and reload or pg_upgrade. A minor upgrade is a stop, a binary replace, and a start, and the page says to read that minor's release notes first.
- **Who can connect.** initdb writes `pg_hba.conf`. Its `--auth` option sets the method for local users, and the initdb page says **trust** is the default for ease of installation. Trust accepts the claimed database user with no password. The authentication-methods page describes that as simply trusting that users are who they say they are, and it says not to use trust unless you trust every local user. The bootstrap superuser name defaults to the operating-system user that ran initdb. initdb and the server both refuse to run as root.
- **Where it listens.** `listen_addresses` defaults to **localhost**, so TCP connections from other machines do not arrive until that setting changes and the server is restarted. The TCP port defaults to **5432**. `max_connections` is typically **100**, and it can be lower when the kernel cannot support that many; it is fixed at server start. Widening `listen_addresses` without replacing the trust lines means any client that can open the port authenticates as any database user, including the superuser.
- **Alternatives.** Neon when the database should branch and suspend on a host you do not operate. Supabase when the app also needs that vendor's Auth and Storage. Cloudflare Hyperdrive ([`cloudflare-hyperdrive`](../practices/cloudflare-hyperdrive.md)) when a Worker should query a Postgres that already exists. PostgREST ([`postgrest`](../practices/postgrest.md)) when the job is an HTTP API over tables you already run. PostgreSQL when the data directory should stay on a machine you operate.

## Sources

- [PostgreSQL downloads](https://www.postgresql.org/download/) — accessed 2026-12-13
- [Versioning policy](https://www.postgresql.org/support/versioning/) — accessed 2026-12-13
- [initdb](https://www.postgresql.org/docs/current/app-initdb.html) — accessed 2026-12-13
- [pg_hba.conf](https://www.postgresql.org/docs/current/auth-pg-hba-conf.html) — accessed 2026-12-13
- [Authentication methods](https://www.postgresql.org/docs/current/auth-methods.html) — accessed 2026-12-13
- [Connections and authentication](https://www.postgresql.org/docs/current/runtime-config-connection.html) — accessed 2026-12-13
