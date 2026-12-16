---
id: questdb
title: QuestDB — time series you run, HTTP open and a known Postgres password
kind: tool
tags: [questdb, time-series, database, auth]
status: active
updated: 2026-12-16
when_to_use: Storing time series on QuestDB you run, where HTTP port 9000 has no login and Postgres wire uses admin with password quest, instead of InfluxDB 3 Core
---

## Summary

**QuestDB** is a time-series database you run. The Web Console, the REST API, and InfluxDB line protocol over HTTP share port **9000**, which has no login until you set one. The Postgres wire interface is on by default at port **8812** with user `admin` and password `quest`, and it does not speak TLS. InfluxDB ([`influxdb`](../practices/influxdb.md)) is the time-series server that stays open until the first admin token. VictoriaMetrics ([`victoriametrics`](../practices/victoriametrics.md)) is the Prometheus-compatible store.

## Notes

- **Where to get it.** The systemd guide is the Linux install page. Its current runtime archive pin is **10.3.0**. Runtime archives bundle Java. The no-JRE archive needs Java **25**. Open source on ARM64 is only the no-JRE archive. The first start writes a default `server.conf` under the data directory.
- **HTTP.** `http.net.bind.to` defaults to `0.0.0.0:9000` (the older `http.bind.to` name is the same setting). Open source basic auth is off until both `http.user` and `http.password` are set. There is no separate auth switch. From QuestDB Enterprise **4.0.0**, setting those open-source keys, or the matching environment variables, makes the process fail to start. Enterprise expects RBAC, and access control is on by default there.
- **Host names without a login.** From **10.3.0** (Enterprise **4.2.2**), a request with no HTTP authentication is checked against the `Host` header. IP addresses, single-label names, and names under `.localhost`, `.local`, `.internal`, `.home.arpa`, and `.test` are accepted. Other names return **403** unless listed in `http.allowed.hosts`. A Kubernetes name that ends in `.local` works; a short name such as `questdb.monitoring` does not. Turning HTTP auth on skips this list. `http.allowed.hosts=*` disables the check and does not narrow it.
- **Postgres wire.** `pg.enabled` defaults to true, `pg.net.bind.to` to `0.0.0.0:8812`, `pg.user` to `admin`, and `pg.password` to `quest`. The read-only user is off; its default name would be `user` and its password `quest`. The protocol overview says SSL is unsupported. The database name in the connection string is ignored. `DELETE` is unsupported.
- **The small port.** A second HTTP listener defaults to `0.0.0.0:9003` for health, metrics, and lifecycle. It uses the same host-name rules. When main HTTP auth is off, those paths do not require a login either.
- **Sessions.** An HTTP session exists only after basic auth is on. A duration with no unit suffix is read as microseconds, so a bare `1800000` is 1.8 seconds, not 30 minutes. The default session timeout is `30m`.

## Sources

- [Launch QuestDB with systemd](https://questdb.com/docs/deployment/systemd/) — accessed 2026-12-16
- [QuestDB HTTP server](https://questdb.com/docs/configuration/http-server/) — accessed 2026-12-16
- [QuestDB Postgres wire protocol](https://questdb.com/docs/configuration/postgres-wire-protocol/) — accessed 2026-12-16
- [PostgreSQL wire protocol overview](https://questdb.com/docs/connect/compatibility/pgwire/overview/) — accessed 2026-12-16
- [QuestDB minimal HTTP server](https://questdb.com/docs/configuration/http-min-server/) — accessed 2026-12-16
