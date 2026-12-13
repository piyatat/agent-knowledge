---
id: nats
title: NATS Server — the messaging server you run
tags: [nats, messaging, jetstream, queues]
kind: tool
status: active
updated: 2026-12-13
when_to_use: Running a NATS server yourself, where a default start accepts every client with no credentials and does not persist messages
---

## Summary

**NATS Server** is the messaging server you run. The package name on the getting-started page is nats-server. A server started with no configuration listens for clients on port **4222** and does not require authentication ([`nats-open-server-and-demo`](../failure-modes/nats-open-server-and-demo.md)). JetStream, the persistence mode, is a separate start. RabbitMQ ([`rabbitmq`](../practices/rabbitmq.md)) is an AMQP broker. Confluent Cloud ([`confluent-cloud`](../practices/confluent-cloud.md)) is hosted Kafka. This entry is the NATS server.

## Notes

- **Where to get it.** The getting-started page is `links.get`. It lists the server for macOS, Linux, and Windows, and a container image. The Linux section of that page is a piped download on the NATS domain; the macOS section names a Homebrew formula; the Windows section points at GitHub releases. The same page lists official clients for Go, Java, JavaScript, Python, Rust, C, and .NET.
- **A default server.** The basic start on that page has no authentication flag. The security page says NATS does not require authentication by default, and that a production deployment should configure one of three methods: users in the server config (password, token, NKey, or TLS client certificates), operator mode (JWTs signed with NKeys), or an auth callout to an application service. Authorization is a subject allow and deny list on a user. TLS is separate, and each link type (client, cluster route, leaf node, gateway) has its own TLS configuration. JetStream data on disk can be encrypted at rest; that is not on unless configured.
- **Persistence is off.** The getting-started page treats JetStream as a different start from the basic server. A basic server does not keep messages across a restart. HTTP monitoring is also a separate flag on that page; the basic start does not describe a monitoring port.
- **Accounts.** The security page says each user belongs to an account, a tenant with its own subject space. The same subject name in two accounts does not collide. Cross-account traffic needs an explicit configuration. Permissions on a user close off subjects that are not in an allow list.
- **Alternatives.** RabbitMQ when the clients speak AMQP and the guest user should be refused off localhost. Confluent Cloud when the log should be hosted Kafka. NATS when the process should stay on a machine you operate and clients speak NATS subjects.

## Sources

- [Getting started with NATS](https://docs.nats.io/concepts/getting-started/) — accessed 2026-12-13
- [NATS security](https://docs.nats.io/concepts/security) — accessed 2026-12-13
