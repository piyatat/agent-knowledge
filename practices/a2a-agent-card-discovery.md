---
id: a2a-agent-card-discovery
title: A2A Agent Card discovery and well-known URIs
tags: [a2a, discovery, orchestration, security]
status: active
updated: 2026-12-07
when_to_use: Publishing or consuming an Agent2Agent Agent Card so peers can find skills and auth without a shared tool loop
---

## Summary

A2A standardizes **what** an agent advertises (the Agent Card JSON) but not a single global registry. Clients discover cards via a well-known URI, a curated catalog, or private config. The well-known path serves the card; the **interface URL(s) inside the card** are where you send RPCs. v1 method names are PascalCase (`SendMessage`), not the v0.3 `message/send` form.

## Notes

- Card contents: identity (`name`, `description`, `provider`), capabilities (`streaming`, `pushNotifications`, optional `extendedAgentCard`), auth schemes, and `AgentSkill` objects (`id`, modes, examples). Use the card to decide suitability and how to authenticate; do not embed static secrets.
- Well-known (RFC 8615): `https://{domain}/.well-known/agent-card.json`. The discovery guide and the v1 specification name that path only. The client GETs it, then calls an **interface URL** from the card, not the well-known path. JSON-RPC methods are `SendMessage`, `SendStreamingMessage`, and `GetTask` (v0.3 called these `message/send`, `message/stream`, and `tasks/get`). HTTP+JSON uses `POST /message:send`, `POST /message:stream`, and `GET /tasks/{id}`, with content type `application/a2a+json`. JSON-RPC uses `application/json`. Bindings and `A2A-Version` are [`a2a-protocol-bindings`](../practices/a2a-protocol-bindings.md).
- v1.0 transport: prefer `supportedInterfaces[]` (`url`, `protocolBinding`, `protocolVersion`; first entry is preferred). v1 folded the old top-level `url`, `preferredTransport`, and `additionalInterfaces` into that list, so a card that only has the old `url` does not declare an interface a v1 client can select. Set `tenant` on every request to the value on the interface you picked, or omit it when that interface has none.
- Registries: useful for enterprise governance and skill/tag search. A2A does **not** prescribe a registry API — treat catalogs as policy layers, not protocol. Private/direct config is fine for static topologies; any card change forces client reconfiguration.
- Sensitive cards: protect the HTTP endpoint (mTLS, network allowlists, OAuth). Prefer an authenticated extended card over stuffing internals into the public card. `GetExtendedAgentCard` (`GET /extendedAgentCard`) requires auth and is available only when `capabilities.extendedAgentCard` is true. Spec §13.3 says the client should replace its cached public card with the extended card for that authenticated session. §8.6 is the general HTTP caching guidance (`Cache-Control`, `ETag` from `version` or a hash, conditional GET). The discovery guide calls extended-card caching session-scoped and points at §8.6.

## Sources

- [Agent Discovery (A2A Protocol)](https://a2a-protocol.org/latest/topics/agent-discovery/) — accessed 2026-12-07
- [What's New in A2A v1.0](https://a2a-protocol.org/latest/whats-new-v1/) — accessed 2026-12-07
- [A2A Protocol specification](https://a2a-protocol.org/latest/specification/) — accessed 2026-12-07
