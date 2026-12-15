---
id: qdrant
title: Qdrant — a vector database you run, with no API key by default
tags: [qdrant, vectors, search, auth]
kind: tool
category: vector-retrieval
status: active
updated: 2026-12-15
when_to_use: Running Qdrant yourself, where it listens on every interface with no API key and CORS on, instead of Qdrant Cloud which requires a key
---

## Summary

**Qdrant** is a vector database you run. The releases page lists **v1.20.3** (1 December 2026). The shipped config binds **0.0.0.0**, HTTP **6333**, gRPC **6334**, with TLS off, the API key commented out, and CORS on ([`qdrant-no-api-key`](../failure-modes/qdrant-no-api-key.md)). Qdrant Cloud ([`qdrant-cloud`](../practices/qdrant-cloud.md)) turns API keys on. The Mem0 library ([`mem0`](../practices/mem0.md)) stores vectors in a local Qdrant.

## Notes

- **Where to get it.** The installation page is `links.get`. It covers a container image, a Helm chart, and a binary you compile. The local quick start also publishes the Web UI at port 6333 `/dashboard` and says a default start has no encryption or authentication. This note does not repeat those run commands.
- **What the default config opens.** `service.host` is `0.0.0.0`. `http_port` is 6333 and `grpc_port` is 6334. `enable_tls` is false. `api_key` and `read_only_api_key` are commented out, so a request needs no `api-key` header. `enable_cors` defaults to true. Distributed mode uses port 6335. Without an API key, that internal channel is not authenticated. With a key set, `enforce_internal_auth` defaults to true as of v1.20.0. Details: [`qdrant-no-api-key`](../failure-modes/qdrant-no-api-key.md).
- **v1.20.3 and storage.** The release limits the size of unauthenticated gRPC health checks. The installation page says Qdrant needs a POSIX block filesystem: NFS and object storage such as S3 are not supported. It also says Docker or WSL mounts on Windows are a known data-loss case. The Helm chart comparison on that page marks "production ready out of the box" for Cloud only.
- **Alternatives.** Qdrant Cloud when the cluster should ship with a key and the free shared node is enough. Zilliz or Pinecone when the vectors should live in another hosted product. This Qdrant process when the data stays on a machine you operate and you accept the open default.

## Sources

- [Qdrant installation](https://qdrant.tech/documentation/installation/) — accessed 2026-12-15
- [Qdrant security](https://qdrant.tech/documentation/security/) — accessed 2026-12-15
- [Local quickstart](https://qdrant.tech/documentation/quickstart/) — accessed 2026-12-15
- [Qdrant config.yaml](https://github.com/qdrant/qdrant/blob/master/config/config.yaml) — accessed 2026-12-15
- [Qdrant v1.20.3](https://github.com/qdrant/qdrant/releases/tag/v1.20.3) — accessed 2026-12-15
