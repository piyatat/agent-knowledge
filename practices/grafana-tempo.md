---
id: grafana-tempo
title: Grafana Tempo — a trace store you run, with no login
tags: [tempo, grafana, tracing, observability]
kind: tool
category: app-observability
status: active
updated: 2026-12-15
when_to_use: Storing traces on Tempo you run, where nothing checks a login and multitenancy stays off until set, instead of Jaeger which also serves an MCP endpoint
---

## Summary

**Grafana Tempo** stores traces. The releases page lists **v3.1.2** (10 December 2026). The process has no authentication layer. Multitenancy defaults off, so a query does not need an `X-Scope-OrgID` header ([`grafana-tempo-no-auth`](../failure-modes/grafana-tempo-no-auth.md)). Jaeger ([`jaeger`](../practices/jaeger.md)) is the other trace store you run, and its query port also serves MCP. Grafana Cloud ([`grafana-cloud`](../practices/grafana-cloud.md)) hosts Tempo.

## Notes

- **Where to get it.** The Linux deploy page is `links.get`. It is a single-binary test install. The version placeholder on that page is still **3.0.0**. The releases page's latest tag is **v3.1.2**. That release is dependency security fixes, and it says the Tempo Operator moved to the `grafana-community` GitHub org and is community maintained. This note does not repeat the page's download commands.
- **No login.** The authentication page says Tempo includes no authentication layer and that an authenticating reverse proxy should sit in front. The configuration manifest sets `multitenancy_enabled` false, HTTP port **3200**, and gRPC port **9095**, and leaves `http_listen_address` empty. OTLP receivers default to localhost. The Linux sample sets them to `0.0.0.0:4317` and `0.0.0.0:4318` and says that is a risk if the host is on the public internet. Details: [`grafana-tempo-no-auth`](../failure-modes/grafana-tempo-no-auth.md).
- **Tenants, reports, and retention.** When multitenancy is on, Tempo trusts `X-Scope-OrgID` and expects the proxy to set it. The configuration manifest defaults `usage_report.reporting_enabled` to true. The configure page says those reports are anonymous and include no private information. The Linux sample turns reporting off. That page also says local trace blocks stay for **14 days** (336h) unless `block_retention` is shorter.
- **Alternatives.** Jaeger when the query UI and its MCP endpoint are the ones you are running. Grafana Cloud when Tempo should be hosted. This process when the traces stay on a machine you operate and you add a proxy yourself.

## Sources

- [Deploy Tempo on Linux](https://grafana.com/docs/tempo/latest/set-up-for-tracing/setup-tempo/deploy/locally/linux/) — accessed 2026-12-15
- [Manage authentication](https://grafana.com/docs/tempo/latest/operations/authentication/) — accessed 2026-12-15
- [Configure Tempo](https://grafana.com/docs/tempo/latest/configuration/) — accessed 2026-12-15
- [Tempo configuration manifest](https://grafana.com/docs/tempo/latest/configuration/manifest/) — accessed 2026-12-15
- [Tempo v3.1.2](https://github.com/grafana/tempo/releases/latest) — accessed 2026-12-15
