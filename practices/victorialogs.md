---
id: victorialogs
title: VictoriaLogs — a log store you run, open on port 9428 for seven days
tags: [victorialogs, logs, observability, auth]
kind: tool
category: app-observability
status: active
updated: 2026-12-16
when_to_use: Storing logs on VictoriaLogs you run, where the process listens on every interface with no password and drops lines older than seven days, instead of Loki
---

## Summary

**VictoriaLogs** is VictoriaMetrics' log database that you run as one binary. The quick start's download example is **v1.56.0**. Starting that binary with no arguments listens on `0.0.0.0:9428` and stores lines whose timestamps fall in the last seven days ([`victorialogs-open-listen-and-seven-days`](../failure-modes/victorialogs-open-listen-and-seven-days.md)). Grafana Loki ([`grafana-loki`](../practices/grafana-loki.md)) is the other log process in this directory. VictoriaMetrics ([`victoriametrics`](../practices/victoriametrics.md)) is the same vendor's metrics process, with a one-month retention.

## Notes

- **Where to get it.** The quick start is `links.get`. It links the release archives, a container image, Helm charts, and the VictoriaMetrics operator. The binary name in the archive is `victoria-logs-prod`. This note does not repeat the download. There is no account to create for the single binary.
- **What a start opens.** With no flags, the process logs `started server at http://0.0.0.0:9428/`. The Web UI is `/select/vmui`. Basic authentication is off while `-httpAuth.username` is empty. The security page says components should stay on a trusted network, with `vmauth` in front if clients are not. A password passed as a flag can show up in the process list and on the debug cmdline endpoint, so the same page says to use a file instead. If `-metricsAuthKey` is set, `/metrics` ignores basic auth and expects that key as a query argument. The Docker example publishes **9428** on the host.
- **Retention.** The default window is `[now-7d, now]`. Lines outside it are dropped. Data lands in `victoria-logs-data` next to the process unless `-storageDataPath` says otherwise. The binary sizes caches from the machine's CPU and memory.
- **Health.** `-healthcheck` (since **v1.54.0**) only checks that the process accepts connections. It does not request `/health`, so a process that accepts sockets while shutting down still passes. The container image does not include a separate HTTP client.
- **Alternatives.** Grafana Loki ([`grafana-loki`](../practices/grafana-loki.md)) when the local config's tenant switch and usage reports are the constraints you already know. VictoriaMetrics ([`victoriametrics`](../practices/victoriametrics.md)) when the series are metrics rather than logs. Grafana Cloud ([`grafana-cloud`](../practices/grafana-cloud.md)) when the logs should be hosted.
- **Caveats.** The quick start's journal example sends the last 1000 systemd records to the local port. That is a local test, and the port is still the open one above. Queries use LogsQL.

## Sources

- [VictoriaLogs quick start](https://docs.victoriametrics.com/victorialogs/quickstart/) — accessed 2026-12-16
- [VictoriaLogs security and load balancing](https://docs.victoriametrics.com/victorialogs/security-and-lb/) — accessed 2026-12-16
