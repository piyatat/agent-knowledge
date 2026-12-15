---
id: grafana-tempo-no-auth
title: Tempo answered a trace query with no login
tags: [tempo, grafana, tracing, auth]
kind: knowledge
status: active
updated: 2026-12-15
when_to_use: A Tempo query port answered with no login, or an install sample left OTLP listening on every interface
---

## Summary

Grafana Tempo ([`grafana-tempo`](../practices/grafana-tempo.md)) ships with no authentication layer. Multitenancy is off until configured, so the query API does not require a tenant header. The Linux install sample publishes OTLP on every interface and warns that this is a risk on the public internet. Jaeger's open query port is the same class of mistake, and that port also serves MCP ([`jaeger-query-open`](../failure-modes/jaeger-query-open.md)).

## Notes

- **What is unauthenticated.** The authentication page says Tempo has no built-in login and that a reverse proxy should authenticate clients. The manifest sets the HTTP port to 3200 and the gRPC port to 9095, with `multitenancy_enabled` false. A caller who can reach the HTTP port can query traces without a credential.
- **The tenant header is not a password.** When multitenancy is enabled, every request needs `X-Scope-OrgID`. The authentication page says Tempo treats clients that set that header as trusted, and that the reverse proxy should fill it in. A client allowed to choose the header can ask for another tenant's traces. Cross-tenant query is a no-op while multitenancy is off.
- **The sample bind and the phone-home default.** OTLP receivers default to localhost. The Linux page's sample sets gRPC `0.0.0.0:4317` and HTTP `0.0.0.0:4318`, and it says that bind is a risk if the instance is exposed to the public internet. The configuration manifest defaults anonymous usage reporting on (`reporting_enabled: true`). The Linux sample sets it to false. The configure page says the report contains no private information.

## Sources

- [Manage authentication](https://grafana.com/docs/tempo/latest/operations/authentication/) — accessed 2026-12-15
- [Configure Tempo](https://grafana.com/docs/tempo/latest/configuration/) — accessed 2026-12-15
- [Tempo configuration manifest](https://grafana.com/docs/tempo/latest/configuration/manifest/) — accessed 2026-12-15
- [Deploy Tempo on Linux](https://grafana.com/docs/tempo/latest/set-up-for-tracing/setup-tempo/deploy/locally/linux/) — accessed 2026-12-15
