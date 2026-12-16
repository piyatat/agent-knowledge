---
id: influxdb
title: InfluxDB 3 Core — time series you run, open until the first token
tags: [influxdb, time-series, database, auth]
kind: tool
category: databases
status: active
updated: 2026-12-16
when_to_use: Storing time series on InfluxDB 3 Core you run, where port 8181 stays open on every interface until the first admin token exists, instead of VictoriaMetrics
---

## Summary

**InfluxDB 3 Core** is the time-series server you run. The install page's Docker pin example is **3.12.3**; the `3-core` image tag tracks the latest 3.x release. The HTTP API defaults to **0.0.0.0:8181**. Until the first admin token exists, one configure route accepts a request with no token ([`influxdb-admin-token-window`](../failure-modes/influxdb-admin-token-window.md)). VictoriaMetrics ([`victoriametrics`](../practices/victoriametrics.md)) is a metrics store that stays open after you start it. Prometheus ([`prometheus`](../practices/prometheus.md)) scrapes targets and drops samples after 15 days.

## Notes

- **Where to get it.** The install page is `links.get`. It lists a Linux and macOS quick installer, direct build artifacts, a Docker image, and DEB or RPM packages. This note does not repeat those commands. The install page says the quick installer always takes the latest release, and it recommends DEB, RPM, or Docker for production because the packages include a systemd sandbox. The `influxdb3-core` unit is enabled on install and is not started, so you can edit `/etc/influxdb3/influxdb3-core.conf` first. That file sets the object store to `file`, the node id to `primary-node`, and a plugin directory. `influxdb3 serve` does not reload; a restart is required after a config change.
- **What a start opens.** The default HTTP bind is `0.0.0.0:8181`, including quick-start mode, which is the binary with no arguments: a generated node id, a file object store, and data under the home directory. The setup page says that mode is for development and home use. Authorization is on, but it has nothing to check until an admin token exists. In that window, `/api/v3/configure/token/admin` accepts unauthenticated requests. The same page says anyone who can reach the port can claim the operator token and then use the processing engine to run code on the host. A preconfigured admin-token file closes that window at start. The token string is shown once.
- **Processing engine.** Docker images and the Linux packages set a plugin directory, which enables the engine. A binary or source start with no plugin directory leaves it off. Setting the plugin directory to an empty string does not turn it off; the setting has to be removed. The engine runs Python plugins, including plugins loaded from a `gh:` path.
- **Switches that remove the check.** `--without-auth` (and `INFLUXDB3_WITHOUT_AUTH`) accepts every CLI and API request with no token. The older name `INFLUXDB3_START_WITHOUT_AUTH` is the pre-3.11 spelling. `--disable-authz` can exempt `health`, `ping`, and `metrics`. An admin-token recovery listener, only when you enable it, defaults to `127.0.0.1:8182` and can mint a new admin token with no existing credential.
- **Alternatives.** VictoriaMetrics ([`victoriametrics`](../practices/victoriametrics.md)) or Prometheus ([`prometheus`](../practices/prometheus.md)) when the series are scraped metrics rather than line-protocol writes. ClickHouse ([`clickhouse`](../practices/clickhouse.md)) when the job is general analytical SQL on a server you run.
- **Caveats.** Publishing Docker port `8181` without a host address publishes it on every host interface. The image itself still listens on every container interface. Core is the single-node product; Enterprise is the superset with high availability.

## Sources

- [Install InfluxDB 3 Core](https://docs.influxdata.com/influxdb3/core/install/) — accessed 2026-12-16
- [Set up InfluxDB 3 Core](https://docs.influxdata.com/influxdb3/core/get-started/setup/) — accessed 2026-12-16
- [InfluxDB 3 Core configuration options](https://docs.influxdata.com/influxdb3/core/reference/config-options/) — accessed 2026-12-16
- [InfluxDB 3 Core release notes](https://docs.influxdata.com/influxdb3/core/release-notes/) — accessed 2026-12-16
