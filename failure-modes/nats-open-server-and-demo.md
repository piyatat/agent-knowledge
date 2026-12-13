---
id: nats-open-server-and-demo
title: A NATS server accepted every client, or a message went to the public demo
tags: [nats, messaging, auth]
kind: knowledge
status: active
updated: 2026-12-13
when_to_use: A NATS port accepted a client with no credentials, or a publish aimed at the getting-started demo server left the machine
---

## Summary

NATS Server ([`nats`](../practices/nats.md)) does not require authentication until you configure it, and the getting-started examples also publish to a public demo host. An agent that treats a fresh server as private, or that copies a demo URL into a real workload, will send messages to whoever can connect.

## Notes

- **No authentication.** The security page says NATS does not require authentication by default. The getting-started basic start listens for clients on port 4222 with no credential flag. Any client that can open that port can publish and subscribe. Config users, operator-mode JWTs, or an auth callout are a separate step from installing the server. TLS on the client port is also separate; encryption is not implied by a default start.
- **Messages are not durable.** The same getting-started page shows JetStream as a different start. A basic server does not persist messages. A restart drops what was only in core NATS. Monitoring is a separate flag too, so the absence of an HTTP port does not mean the client port is closed.
- **The demo host is shared.** Several examples on the getting-started page address `demo.nats.io` rather than a server on the machine. A subject published there is on a shared server. A subject name is not a secret, and another client of that host can subscribe to it. A private workload uses a server whose authentication you configured.

## Sources

- [Getting started with NATS](https://docs.nats.io/concepts/getting-started/) — accessed 2026-12-13
- [NATS security](https://docs.nats.io/concepts/security) — accessed 2026-12-13
