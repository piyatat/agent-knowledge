---
id: jaeger
title: Jaeger — the trace store you run
tags: [jaeger, tracing, observability, mcp]
kind: tool
category: app-observability
status: active
updated: 2026-12-15
when_to_use: Querying traces on Jaeger you run, where the query port has no login and also serves an MCP endpoint, instead of a hosted trace product
---

## Summary

**Jaeger** stores and queries traces. The download page lists **2.23.0** as the current release and says v1 reached end of life on **31 December 2025**. v2 is one binary built on the OpenTelemetry Collector. The security page says the query HTTP listener defaults to every interface, with no TLS and no authenticator, and that the MCP and AI chat endpoints share that listener ([`jaeger-query-open`](../failure-modes/jaeger-query-open.md)). The Collector ([`opentelemetry-collector`](../practices/opentelemetry-collector.md)) is the process that receives OTLP before a backend. Prometheus ([`prometheus`](../practices/prometheus.md)) and Grafana ([`grafana`](../practices/grafana.md)) are the metrics and dashboard neighbours.

## Notes

- **Where to get it.** The download page is `links.get`. It lists binaries for 2.23.0 and the image `cr.jaegertracing.io/jaegertracing/jaeger` at that tag. v1 images on the same page are marked deprecated. The page also publishes checksums and detached signatures. This note does not repeat the run lines or the signing key.
- **Query and MCP.** The 2.23 security page says the query HTTP listener defaults to all interfaces, with no TLS and no authenticator. The documented HTTP port in that page's example is **16686**, and the query gRPC listener is **16685**. MCP and the assistant chat are served on the query HTTP port. The tools return span attributes, events, and errors. `read_skill` also returns installation-specific skills. Read-only access is still access to the trace data. `ai.auth` (2.23 and later) covers MCP, chat, and the chat panel only. It does not log the rest of the UI in. A rejected MCP or chat call is **401** with no `WWW-Authenticate` challenge. An MCP session keeps the tenant and identity of the request that created it, expires after **five minutes** idle, and the session id is not a credential.
- **Alternatives.** The OpenTelemetry Collector when the job is to receive and forward telemetry. Prometheus when the data is metrics. Grafana when the job is dashboards on top of a store. Jaeger when the store and the query UI, including its MCP endpoint, are what you run.

## Sources

- [Download Jaeger](https://www.jaegertracing.io/download/) — accessed 2026-12-15
- [Securing Jaeger 2.23](https://www.jaegertracing.io/docs/2.23/deployment/security/) — accessed 2026-12-15
