---
id: a2a-protocol-bindings
title: A2A protocol bindings — JSON-RPC, gRPC, HTTP+JSON, A2A-Version
tags: [a2a, transport, versioning, interoperability]
status: active
updated: 2026-12-06
when_to_use: Choosing JSON-RPC vs gRPC vs REST for an A2A agent, or implementing A2A-Version / supportedInterfaces
---

## Summary

A2A v1.0 treats **JSON-RPC**, **gRPC**, and **HTTP+JSON/REST** as equivalent bindings of one proto model (`a2a.proto` is normative). The Agent Card lists `supportedInterfaces[]` with `url`, `protocolBinding` (`JSONRPC` / `GRPC` / `HTTP+JSON`), `protocolVersion`, optional `tenant`. Clients send **`A2A-Version`** on every request (except 0.3, which is assumed if the header is empty).

## Notes

- Pick the first `supportedInterfaces` entry the client implements; list the agent’s preference first. HTTP URLs MUST be absolute HTTPS in production; gRPC is `hostname:port`. When `tenant` is set, every request MUST echo it.
- Same operations, three shapes. Send message is JSON-RPC method `SendMessage`, gRPC `SendMessage`, and REST `POST /message:send`. HTTP+JSON requests should use `Content-Type: application/a2a+json`. Custom bindings (WebSocket, MQTT) use a URI `protocolBinding`. Official binding identifiers use `https://a2a-protocol.org/bindings/{name}/v1` and are identifiers, not documents. Official repos are `cpb-{name}`; experimental repos are `experimental-cpb-{name}`. A custom binding must cover every core operation.
- Versioning: `Major.Minor` only (patch is not negotiated). The agent must process the requested minor or return `VersionNotSupportedError` (JSON-RPC `-32009`, gRPC `FAILED_PRECONDITION`, HTTP 400). An empty `A2A-Version` is 0.3, including against an interface that only speaks 1.0. Clients may pass `A2A-Version` as a query parameter instead of a header. One agent may expose several versions on the same or different URLs. The specification page still says the latest release is 1.0.0.
- Errors: HTTP+JSON uses the `google.rpc.Status` JSON shape. A2A-specific errors must include `google.rpc.ErrorInfo` with `@type` `type.googleapis.com/google.rpc.ErrorInfo`, `domain` `a2a-protocol.org`, and `reason` in UPPER_SNAKE without the `Error` suffix (for example `TASK_NOT_FOUND`). Map tables live in the spec.
- Bindings are not extensions ([`a2a-extensions`](../practices/a2a-extensions.md)). Extensions add methods/data on an existing transport; bindings change the transport.

## Sources

- [A2A Protocol specification](https://a2a-protocol.org/latest/specification/) — accessed 2026-12-06
- [Custom Protocol Bindings](https://a2a-protocol.org/latest/topics/custom-protocol-bindings/) — accessed 2026-12-06
- [Extension and Protocol Binding Governance](https://a2a-protocol.org/latest/topics/extension-and-binding-governance/) — accessed 2026-12-06
