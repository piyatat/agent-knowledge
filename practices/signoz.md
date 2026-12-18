---
id: signoz
title: SigNoz — traces, logs, and metrics in one stack you run
kind: tool
tags: [signoz, observability, opentelemetry, self-hosted]
status: active
updated: 2026-12-18
when_to_use: Storing traces, logs, and metrics on SigNoz you run, where the UI asks the first visitor to create the admin and OTLP listens on 4317 and 4318, instead of Grafana plus separate backends
---

## Summary

**SigNoz** is an OpenTelemetry-native observability stack you can run yourself or use as SigNoz Cloud. A self-hosted install keeps traces, logs, and metrics in one UI. The Docker guide publishes the UI on port **8080** and OTLP on **4317** (gRPC) and **4318** (HTTP). On first visit the UI asks someone to create the admin account, unless a root user was provisioned at startup ([`signoz-first-admin-and-otlp`](../failure-modes/signoz-first-admin-and-otlp.md)). Grafana ([`grafana`](../practices/grafana.md)) is the dashboard you run in front of separate backends. ClickHouse ([`clickhouse`](../practices/clickhouse.md)) is the store SigNoz uses for telemetry.

## Notes

- **Where to get it.** The Docker install page is `links.get`. Since SigNoz v0.130.0 the old install script and the Compose files under `deploy/` are deprecated. The supported path is Foundry, which renders Compose or systemd units. This note does not repeat the installer. Docker needs at least 4 GB of memory. On Windows the docs say to run Docker Engine inside WSL 2, because ClickHouse Keeper has crashed under Docker Desktop.
- **Ports and retention.** The UI is 8080. OTLP/gRPC is 4317 and OTLP/HTTP is 4318. The Docker example publishes those ports on every interface. Default retention on the Docker page is 7 days for logs and traces, and 30 days for metrics. Community self-host does not use ingestion keys. The optional MCP server is off by default and, when enabled, listens on port 8000 and expects a service-account API key.
- **First admin.** The Kubernetes install guide says the UI asks you to create an admin account on the first visit. From v0.112.0 a root user can be provisioned at startup with environment variables. That root user cannot be edited or have its password changed from the UI.
- **Cloud.** SigNoz Cloud is a separate signup with a 30-day trial and no card required, on the teams page. Cloud pricing on that page is $0.30/GB for logs and traces and $0.10 per million metrics, with no per-host fee.
- **Alternatives.** Grafana plus Prometheus, Loki, and Tempo when those pieces are already the stack. Grafana Cloud ([`grafana-cloud`](../practices/grafana-cloud.md)) or Datadog ([`datadog`](../practices/datadog.md)) when the backend should be hosted. The OpenTelemetry Collector ([`opentelemetry-collector`](../practices/opentelemetry-collector.md)) when you only need a receiver in front of another store.

## Sources

- [SigNoz docs](https://signoz.io/docs/) — accessed 2026-12-18
- [Install SigNoz on Docker](https://signoz.io/docs/install/docker/) — accessed 2026-12-18
- [SigNoz root user](https://signoz.io/docs/manage/administrator-guide/configuration/root-user/) — accessed 2026-12-18
- [Deploying SigNoz with Argo CD](https://signoz.io/docs/install/argocd/) — accessed 2026-12-18
- [SigNoz Cloud teams](https://signoz.io/teams/) — accessed 2026-12-18
- [Self-hosted ingestion](https://signoz.io/docs/ingestion/self-hosted/overview/) — accessed 2026-12-18
