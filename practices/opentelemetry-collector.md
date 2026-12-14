---
id: opentelemetry-collector
title: OpenTelemetry Collector — the telemetry process you run
tags: [opentelemetry, collector, traces, metrics]
kind: tool
category: app-observability
status: active
updated: 2026-12-14
when_to_use: Receiving traces and metrics with the OpenTelemetry Collector you run, where the documented examples listen on every interface and set no authenticator
---

## Summary

The **OpenTelemetry Collector** receives, processes, and exports telemetry. The releases page lists **v0.167.0** (11 December 2026) for both the core `otelcol` archives and the contrib archives. Core 0.167.0 removes the attributes, resource, and span processors, and removes the Jaeger receiver plus the Zipkin receiver and exporter; those stay in contrib, and the transform processor is the replacement named for the three processors. A receiver does nothing until a pipeline lists it. The configuration examples bind `0.0.0.0` and show no authenticator, while the Collector's own default endpoint is localhost ([`opentelemetry-collector-example-bind`](../failure-modes/opentelemetry-collector-example-bind.md)). Prometheus ([`prometheus`](../practices/prometheus.md)) scrapes metrics on a server you run. Grafana ([`grafana`](../practices/grafana.md)) is the UI.

## Notes

- **Where to get it.** The installation page is `links.get`. It lists Docker, Kubernetes, a binary install, and a source build. The v0.167.0 release publishes the core and contrib archives.
- **What 0.167.0 removed from core.** The attributes, resource, and span processors are gone from the core distribution. The release says to use the transform processor, and that those three remain in contrib and in custom builds. The Jaeger receiver, the Zipkin receiver, and the Zipkin exporter are also removed from core and remain in contrib.
- **Bind and auth.** The configuration page says example configs use `0.0.0.0` as a convenience and that the Collector defaults to localhost. The example OTLP receiver sets gRPC to `0.0.0.0:4317` and HTTP to `0.0.0.0:4318`, and the same example enables health check, pprof, and zpages on `0.0.0.0` ports **13133**, **1777**, and **55679**. Authentication is a separate extension. The page's authenticated example names the extension under the receiver. A receiver block that omits `auth` does not add one. Listing a receiver in the file does not enable it until a pipeline includes it.
- **Alternatives.** Prometheus when the job is scraping metrics and the HTTP port is the query API. A hosted backend such as Grafana Cloud when the collector should not run on a machine you operate. The Collector when traces, metrics, and logs should be received locally and the example's `0.0.0.0` addresses have been changed before the process is reachable.

## Sources

- [Install the Collector](https://opentelemetry.io/docs/collector/installation/) — accessed 2026-12-14
- [Collector configuration](https://opentelemetry.io/docs/collector/configuration/) — accessed 2026-12-14
- [Collector v0.167.0](https://github.com/open-telemetry/opentelemetry-collector-releases/releases/tag/v0.167.0) — accessed 2026-12-14
