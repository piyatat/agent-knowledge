---
id: opentelemetry-collector-example-bind
title: The Collector example listened on every interface with no authenticator
tags: [opentelemetry, collector, network, auth]
kind: knowledge
status: active
updated: 2026-12-14
when_to_use: An OpenTelemetry Collector port answered off localhost, or the example config left pprof open
---

## Summary

The OpenTelemetry Collector ([`opentelemetry-collector`](../practices/opentelemetry-collector.md)) defaults an endpoint to localhost. The configuration page's examples do not: they set `0.0.0.0` and include no authenticator. Copying that example opens OTLP, a health port, pprof, and zpages on every interface.

## Notes

- **The warning is on the same page as the example.** The configuration page says localhost is preferable when clients are local, that the examples use `0.0.0.0` as a convenience, and that the Collector defaults to localhost. The example still sets OTLP gRPC to `0.0.0.0:4317` and OTLP HTTP to `0.0.0.0:4318`.
- **pprof is in that example.** The same file enables `health_check` on `0.0.0.0:13133`, `pprof` on `0.0.0.0:1777`, and `zpages` on `0.0.0.0:55679`. Those extensions are listed under `service.extensions`, so they are turned on with the example.
- **Auth is a second step.** The authenticated sample on that page adds an extension and names it under the receiver's `auth`. The open example has no `auth` key. A receiver that is only declared, and not named in a pipeline, is not enabled. The extensions in the example are enabled through `service.extensions` on their own.

## Sources

- [Collector configuration](https://opentelemetry.io/docs/collector/configuration/) — accessed 2026-12-14
