---
id: prometheus
title: Prometheus — metrics server you run
tags: [prometheus, metrics, observability, monitoring]
kind: tool
status: active
updated: 2026-12-13
when_to_use: Scraping metrics on a Prometheus server you run, where anyone who can reach the HTTP port can read every series and samples older than 15 days are dropped
---

## Summary

**Prometheus** is the metrics server and its local time-series database. The download page's latest release is **3.17.0** (10 December 2026). The LTS line on that page is **3.13.7** (9 December 2026). The HTTP API has no login until you add one, and the default retention is 15 days ([`prometheus-open-http-and-retention`](../failure-modes/prometheus-open-http-and-retention.md)). Grafana Cloud ([`grafana-cloud`](../practices/grafana-cloud.md)) hosts a Prometheus-compatible store with logs and traces. This entry is the server you run.

## Notes

- **Where to get it.** The download page is `links.get`. It lists precompiled archives per operating system and a machine-readable `download.json`. The getting-started guide stores the database under `./data` and serves the status page on port **9090**.
- **Who can read it.** The security model presumes that anyone who can reach the HTTP endpoint can read every time series in the database, plus operational detail. It says those endpoints, including `/metrics` on instrumented binaries, should not be placed on a public network. TLS and HTTP basic authentication exist and are off until configured. Basic authentication without TLS sends the password in clear text. The admin API, which can delete series, stays off unless `--web.enable-admin-api` is set. HTTP reload and quit stay off unless `--web.enable-lifecycle` is set.
- **What it keeps.** If neither a retention time nor a retention size is set, samples are kept for **15 days**. Local storage is one node: it is not replicated, and the storage page says a disk or node failure is not something the database itself survives. NFS, including Amazon EFS, is not a supported filesystem. A backup that is not a snapshot can miss samples since the last block, which the page describes as typically every two hours and covering the last three hours. Leaving out the write-ahead log makes the backup coherent and drops that recent window. Expired blocks can take up to two hours to disappear.
- **Alternatives.** Grafana Cloud when metrics, logs, and traces should live in one hosted stack. Datadog ([`datadog`](../practices/datadog.md)) or New Relic ([`new-relic`](../practices/new-relic.md)) when the org already pays that vendor for application monitoring. Alertmanager ([`alertmanager`](../practices/alertmanager.md)) when the job is grouping and silencing alerts this server already sends. Prometheus when the scrape targets and the disk should stay on a host you operate.

## Sources

- [Download Prometheus](https://prometheus.io/download/) — accessed 2026-12-13
- [Getting started](https://prometheus.io/docs/prometheus/latest/getting_started/) — accessed 2026-12-13
- [Security model](https://prometheus.io/docs/operating/security/) — accessed 2026-12-13
- [Storage](https://prometheus.io/docs/prometheus/latest/storage/) — accessed 2026-12-13
