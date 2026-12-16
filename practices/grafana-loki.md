---
id: grafana-loki
title: Grafana Loki — the log store you run
tags: [loki, grafana, logs, observability]
kind: tool
category: app-observability
status: active
updated: 2026-12-14
when_to_use: Storing logs on a Loki process you run, where the local config turns tenant checks off and usage reports stay on, instead of Grafana Cloud
---

## Summary

**Grafana Loki** is the log store you run. The releases page on 2026-12-14 shows stable **3.7.11** (27 November 2026). **4.0.0** is still a release candidate (rc.7 the same day). The local install page starts from a config file that sets `auth_enabled` to **false**. The configuration reference default is the opposite: `auth_enabled` **true**, which only requires the `X-Scope-OrgID` header and is not a username and password ([`grafana-loki-local-auth-off`](../failure-modes/grafana-loki-local-auth-off.md)). Usage reporting defaults to on. Grafana ([`grafana`](../practices/grafana.md)) is the dashboard. Prometheus ([`prometheus`](../practices/prometheus.md)) stores metrics. Grafana Cloud ([`grafana-cloud`](../practices/grafana-cloud.md)) hosts the logs.

## Notes

- **Where to get it.** The local install page is `links.get`. It points at the GitHub releases for the archive and at the local config in the repository. The 3.7.11 copy of that file listens on HTTP port **3100**, does not set a listen address (the reference default for that field is empty), and sets `auth_enabled: false`.
- **Tenant header versus a login.** With `auth_enabled` true, every request needs `X-Scope-OrgID` or Loki answers **401** with `no org id`. That value is a tenant id. The authentication page says Loki has no username and password layer and expects a reverse proxy in front; HAProxy ([`haproxy`](../practices/haproxy.md)) is one of the proxies it names. With `auth_enabled` false, the tenant is always `no_auth_tenant`, default `fake`, and the header is not required. The file the local install uses turns that check off. Mutual TLS can require a client certificate and still does not set the tenant header.
- **Reporting.** `reporting_enabled` defaults to **true**. The reference default destination is `https://stats.grafana.org/loki-usage-report`. The local config leaves reporting on unless that block is uncommented.
- **Alternatives.** Grafana Cloud when the logs should be hosted. VictoriaLogs ([`victorialogs`](../practices/victorialogs.md)) when the store you run should keep seven days and listen with no password, instead of this local config's tenant switch. Prometheus when the data is scraped metrics. Loki when the log index should stay on a host you run, after the local file's `auth_enabled: false` is replaced and a proxy sits in front.

## Sources

- [Install Grafana Loki locally](https://grafana.com/docs/loki/latest/setup/install/local/) — accessed 2026-12-14
- [Manage authentication](https://grafana.com/docs/loki/latest/operations/authentication/) — accessed 2026-12-14
- [Loki configuration parameters](https://grafana.com/docs/loki/latest/reference/loki-config-ref/) — accessed 2026-12-14
- [Loki releases](https://github.com/grafana/loki/releases) — accessed 2026-12-14
- [loki-local-config.yaml (v3.7.11)](https://github.com/grafana/loki/blob/v3.7.11/cmd/loki/loki-local-config.yaml) — accessed 2026-12-14
