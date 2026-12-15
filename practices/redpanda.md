---
id: redpanda
title: Redpanda — a Kafka-compatible broker you run
tags: [redpanda, kafka, streaming, auth]
kind: tool
category: workflows-queues
status: active
updated: 2026-12-15
when_to_use: Running a Kafka-compatible broker yourself, where the official image turns protected mode off and the quickstart uses a fixed sample password, instead of Apache Kafka
---

## Summary

**Redpanda** is a Kafka-compatible broker you run. From **26.3**, a new cluster in developer mode keeps unauthenticated listeners on loopback only. The official Docker image sets protected mode **off**, and the quick start pins **v26.3.1** with a fixed sample password ([`redpanda-protected-mode-off`](../failure-modes/redpanda-protected-mode-off.md)). Apache Kafka ([`kafka`](../practices/kafka.md)) is the other broker you run. Confluent Cloud ([`confluent-cloud`](../practices/confluent-cloud.md)) is hosted Kafka.

## Notes

- **Where to get it.** The self-managed quick start is `links.get`. The page says that Docker sample is for development and testing, and points production at the Linux or Kubernetes guides. The compose file on the page uses `docker.redpanda.com/redpandadata/redpanda:v26.3.1`, sets the bootstrap user to `superuser` with the password `secretpassword`, and publishes the Kafka ports on every interface. This note does not repeat the page’s download command.
- **Protected mode.** While it is on, a listener with no authentication or client-certificate TLS accepts clients only from `127.0.0.0/8` or `::1`. A remote Admin, Schema Registry, or HTTP Proxy call gets HTTP 403. A remote Kafka connection is closed as soon as it is accepted. Connections already open stay open. `/metrics` and `/public_metrics` stay reachable. Every other Admin route, including `/v1/status/ready`, is covered. TLS without client certificates does not count as authentication. An Admin listener with no authentication still grants superuser to a client that is allowed through. Details: [`redpanda-protected-mode-off`](../failure-modes/redpanda-protected-mode-off.md).
- **When it is actually on.** If `protected_mode` is unset, developer mode turns it on and production mode leaves it off. New clusters from 26.3 follow that rule. Clusters created on 26.2 or earlier stay off after an upgrade. The `.deb` and `.rpm` config sets `developer_mode: true`, so a fresh package install rejects remote clients until someone switches to production mode and restarts. Production mode removes that protection and does not add authentication. The official image sets `REDPANDA_PROTECTED_MODE=false`, including `rpk container start` and Compose, because a published container port is not loopback. The variable is read only on the broker’s first start. Kubernetes charts do not set developer mode, so protected mode stays off unless the chart sets it. Redpanda Cloud does not support the property.
- **Alternatives.** Apache Kafka when the cluster should be the Apache broker and its plaintext listener is the risk you are planning for. Confluent Cloud when the cluster should be hosted. This Redpanda process when the brokers stay on machines you operate and protected mode, or real authentication, is on before a port is published.

## Sources

- [Quickstart for Redpanda Self-Managed](https://docs.redpanda.com/current/get-started/quick-start) — accessed 2026-12-15
- [Protected mode](https://docs.redpanda.com/current/manage/security/protected-mode/) — accessed 2026-12-15
- [Configure authentication](https://docs.redpanda.com/current/manage/security/authentication/) — accessed 2026-12-15
- [Broker configuration properties](https://docs.redpanda.com/current/reference/properties/broker-properties/) — accessed 2026-12-15
