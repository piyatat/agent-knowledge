---
id: questdb-open-console-and-pg-password
title: QuestDB's console had no login, and Postgres accepted admin with password quest
kind: knowledge
tags: [questdb, time-series, auth, postgres]
status: active
updated: 2026-12-16
when_to_use: A QuestDB console or write on port 9000 needed no login, or a Postgres client signed in as admin with password quest
---

## Summary

QuestDB ([`questdb`](../practices/questdb.md)) binds HTTP, including the Web Console and line-protocol writes, to every interface with no login. The Postgres wire port uses a documented username and password and does not offer TLS. A client that uses a DNS name while HTTP auth is off can also get **403** even though the port is open.

## Notes

- **Port 9000 is the console and the write path.** The default bind is `0.0.0.0:9000`. Open source does not require a user or password until both `http.user` and `http.password` are set. Influx line protocol over HTTP is on that same port. Enterprise **4.0.0** and later refuses to start if those open-source settings are still present, because they never enforced them.
- **Port 8812 is not anonymous, and the password is public.** Postgres wire is enabled, bound to `0.0.0.0:8812`, user `admin`, password `quest`. SSL is not supported, so that password travels in the clear. The database name in the URL is ignored. A read-only account is off unless you enable it; its default password is also `quest`.
- **Port 9003 answers health and metrics.** The minimal listener defaults to `0.0.0.0:9003`. While HTTP authentication is off, status, metrics, and lifecycle do not require a login.
- **A 403 can mean the host name, not a password.** From **10.3.0**, unauthenticated HTTP checks the `Host` header. A name with a dot that is not on the built-in suffix list is rejected until it is added to `http.allowed.hosts`. That includes scrapes and line-protocol clients, not only browsers. Enabling HTTP authentication skips the list. Setting the list to `*` turns the check off.
- **A timeout number without a unit is tiny.** A session duration with no suffix is microseconds. `30m` is the default. A bare integer copied from a millisecond example expires almost immediately.

## Sources

- [QuestDB HTTP server](https://questdb.com/docs/configuration/http-server/) — accessed 2026-12-16
- [QuestDB Postgres wire protocol](https://questdb.com/docs/configuration/postgres-wire-protocol/) — accessed 2026-12-16
- [PostgreSQL wire protocol overview](https://questdb.com/docs/connect/compatibility/pgwire/overview/) — accessed 2026-12-16
- [QuestDB minimal HTTP server](https://questdb.com/docs/configuration/http-min-server/) — accessed 2026-12-16
