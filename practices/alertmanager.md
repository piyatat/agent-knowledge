---
id: alertmanager
title: Alertmanager — grouping and silencing for alerts you already collect
tags: [alertmanager, prometheus, alerts, observability]
kind: tool
category: app-observability
status: active
updated: 2026-12-15
when_to_use: Routing Prometheus alerts through Alertmanager you run, where basic auth stays off until configured and cluster gossip listens on every interface
---

## Summary

**Alertmanager** groups, deduplicates, inhibits, and silences alerts from Prometheus ([`prometheus`](../practices/prometheus.md)) and sends them to a receiver. The download page lists **0.35.1** (24 November 2026). Basic authentication is off until the web config names users. Cluster gossip defaults to every interface on port 9094 with no TLS ([`alertmanager-open-http-and-gossip`](../failure-modes/alertmanager-open-http-and-gossip.md)). Grafana Cloud ([`grafana-cloud`](../practices/grafana-cloud.md)) and PagerDuty ([`pagerduty`](../practices/pagerduty.md)) are hosted places alerts can land instead.

## Notes

- **Where to get it.** The download page is `links.get`. It lists precompiled archives next to Prometheus. The project license on that site is Apache 2.0.
- **What the HTTP server allows.** The HTTPS page says basic authentication is required only when `basic_auth_users` is non-empty. An empty map means no basic auth. TLS for that HTTP server is a separate web config and is described as experimental. The configuration page reloads the file on `SIGHUP` or on a POST to `/-/reload`. The high-availability page's status check is an HTTP GET to port 9093, with no credential in the example, at `/api/v2/status`.
- **Cluster.** `--cluster.listen-address` defaults to `0.0.0.0:9094`. The high-availability page says that traffic is unencrypted unless `--cluster.tls-config` is set, and that both TCP and UDP are used until TLS is on. A partition prefers a duplicate notification over a missed one. Silences are replicated. Alerts themselves are not stored across a restart; Prometheus sends the firing ones again.
- **What it does not do.** It does not scrape metrics. Silences are matchers that mute notifications for a time. Inhibition mutes one alert while another is firing. Both are configuration, not a default login.
- **Alternatives.** Prometheus when the job is the metric store. PagerDuty or Grafana Cloud when the on-call product should host the route. Alertmanager when the route should stay on a process you run.

## Sources

- [Download Prometheus](https://prometheus.io/download/) — accessed 2026-12-15
- [Alertmanager](https://prometheus.io/docs/alerting/latest/alertmanager/) — accessed 2026-12-15
- [HTTPS and authentication](https://prometheus.io/docs/alerting/latest/https/) — accessed 2026-12-15
- [High availability](https://prometheus.io/docs/alerting/latest/high_availability/) — accessed 2026-12-15
- [Configuration](https://prometheus.io/docs/alerting/latest/configuration/) — accessed 2026-12-15
