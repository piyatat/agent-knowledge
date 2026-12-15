---
id: qdrant-no-api-key
title: Qdrant accepted reads and writes with no API key
tags: [qdrant, vectors, auth, cors]
kind: knowledge
status: active
updated: 2026-12-15
when_to_use: A Qdrant HTTP or gRPC port accepted reads and writes with no API key
---

## Summary

Self-hosted Qdrant ([`qdrant`](../practices/qdrant.md)) ships with no API key, TLS off, and the service bound to every interface. The security page says that default is not production-ready. Qdrant Cloud enables API keys. A copied quick start talks to port 6333 with no key and also serves a dashboard on that port.

## Notes

- **What is open.** The config sets `host` to `0.0.0.0`, HTTP 6333, gRPC 6334, `enable_tls` false, and leaves `api_key` commented out. Until that key is set, requests do not need an `api-key` header. `enable_cors` defaults to true, so a browser on another origin can call the HTTP API. The quick start's Web UI is `localhost:6333/dashboard`, and the same page says a default start has no encryption or authentication.
- **The key does not cover every port by itself.** Distributed peers use gRPC port 6335. With no API key configured, that internal channel is not authenticated. Once a key is set, v1.20.0 and later check it on that channel by default (`enforce_internal_auth`). v1.20.3 limits how large an unauthenticated gRPC health check can be, which is a cap on a call that still does not use the API key.
- **Cloud is the other default.** The security page says Cloud deployments enable authentication, TLS, and the related controls. A self-hosted process does not pick those up by being the same product.

## Sources

- [Qdrant security](https://qdrant.tech/documentation/security/) — accessed 2026-12-15
- [Qdrant config.yaml](https://github.com/qdrant/qdrant/blob/master/config/config.yaml) — accessed 2026-12-15
- [Local quickstart](https://qdrant.tech/documentation/quickstart/) — accessed 2026-12-15
- [Qdrant v1.20.3](https://github.com/qdrant/qdrant/releases/tag/v1.20.3) — accessed 2026-12-15
