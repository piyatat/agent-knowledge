---
id: victoriametrics
title: VictoriaMetrics — a metrics server you run, with no password by default
tags: [victoriametrics, metrics, prometheus, observability]
kind: tool
category: app-observability
status: active
updated: 2026-12-15
when_to_use: Storing metrics on single-node VictoriaMetrics, where the process listens on every interface with no password and keeps samples for a month, instead of Prometheus dropping them at 15 days
---

## Summary

**VictoriaMetrics** stores and queries metrics with a Prometheus-compatible API. Single-node and cluster builds are Apache-2.0. The releases page lists **v1.158.0** (4 December 2026). A fresh process listens on **0.0.0.0:8428** with HTTP basic auth off, and the default retention is one month ([`victoriametrics-open-http-and-delete`](../failure-modes/victoriametrics-open-http-and-delete.md)). Prometheus ([`prometheus`](../practices/prometheus.md)) drops samples after 15 days and is also open on its HTTP port. Grafana Cloud ([`grafana-cloud`](../practices/grafana-cloud.md)) is the hosted stack.

## Notes

- **Where to get it.** The quick start is `links.get`. It points at the GitHub release archive, whose binary is `victoria-metrics-prod`. The same page's start log line is `http://0.0.0.0:8428/`. vmui is `http://<host>:8428/vmui`. This note does not repeat the page's download commands.
- **Auth and deletes.** Basic auth is off while `-httpAuth.username` is empty. The delete-series handler checks `-deleteAuthKey` only when that flag is set, and it accepts POST. Snapshot create and delete, and forced merges, sit on the same port. Details: [`victoriametrics-open-http-and-delete`](../failure-modes/victoriametrics-open-http-and-delete.md).
- **Retention and the v1.158.0 index.** `-retentionPeriod` defaults to one month (31 days). The minimum is 24h or 1d. v1.158.0 writes one index type: the per-day index, or the global index when `-disablePerDayIndex=true`. The release note says to set that flag once and leave it. Changing it makes some or all data unsearchable. Data written by v1.158.0 is not searchable after a downgrade.
- **What stays Enterprise.** The single-server security page says automatic TLS certificates and mTLS on the HTTP listener are Enterprise features. The basic-auth flags are on every component.
- **Alternatives.** Prometheus when the rest of the stack already scrapes it and a 15-day local retention is enough. Grafana Cloud when the metrics should live in a hosted stack. VictoriaLogs ([`victorialogs`](../practices/victorialogs.md)) when the same vendor's process should store logs for seven days rather than metrics for a month. VictoriaMetrics when this process's open port and month-long retention are the ones you are reading.

## Sources

- [VictoriaMetrics quick start](https://docs.victoriametrics.com/victoriametrics/quick-start/) — accessed 2026-12-15
- [Single-node VictoriaMetrics](https://docs.victoriametrics.com/victoriametrics/single-server-victoriametrics/) — accessed 2026-12-15
- [VictoriaMetrics v1.158.0](https://github.com/VictoriaMetrics/VictoriaMetrics/releases) — accessed 2026-12-15
- [Common HTTP flags](https://github.com/VictoriaMetrics/VictoriaMetrics/blob/master/docs/victoriametrics/victoria_metrics_common_flags.md) — accessed 2026-12-15
