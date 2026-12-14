---
id: kafka
title: Apache Kafka — the event log you run
tags: [kafka, streaming, kraft, queues]
kind: tool
status: active
updated: 2026-12-14
when_to_use: Running Apache Kafka yourself, where the default listener is unauthenticated PLAINTEXT and a topic that does not exist yet is created on first use
---

## Summary

**Apache Kafka** is the event log you run. The downloads page read 2026-12-14 lists three supported lines: **4.4.0** (22 October 2026), **4.3.2** (23 October 2026), and **4.2.2** (29 September 2026). The 4.4 quickstart binary is `kafka_2.13-4.4.0` and needs Java 17 or newer. Since 4.0 the broker is KRaft only; ZooKeeper mode is gone. The default client listener is `PLAINTEXT://:9092`, which does not authenticate, and a missing topic is created on first use ([`kafka-plaintext-and-autocreate`](../failure-modes/kafka-plaintext-and-autocreate.md)). Confluent Cloud ([`confluent-cloud`](../practices/confluent-cloud.md)) is managed Kafka. NATS ([`nats`](../practices/nats.md)) and RabbitMQ ([`rabbitmq`](../practices/rabbitmq.md)) are the other brokers you run.

## Notes

- **Where to get it.** The downloads page is `links.get`. It lists source and binary archives, checksums, and the `apache/kafka` container tags for each supported release. The 4.4 quickstart formats a standalone log directory before the first start. A directory that has not been formatted does not start. The quickstart’s container publishes port 9092.
- **Who can connect.** The 4.4 broker-config page sets `listeners` to `PLAINTEXT://:9092`. An empty hostname binds the default interface; `0.0.0.0` is the separate value that binds every interface. `advertised.listeners` defaults to unset, so clients are given the `listeners` value, and advertising `0.0.0.0` is not valid. `security.inter.broker.protocol` defaults to `PLAINTEXT`. The listener page says PLAINTEXT provides no security. `authorizer.class.name` defaults to empty, so no authorizer is installed. In KRaft, a controller listener name with no explicit security mapping is also assumed to be PLAINTEXT when no other security protocol is in use.
- **Topics.** `auto.create.topics.enable` defaults to true. A name that does not exist yet is created when a client uses it. The quickstart still creates a topic on purpose before the first produce. Turning auto-create off means that client has to use a topic that already exists.
- **Alternatives.** Confluent Cloud when the log should be hosted and an agent may change connectors or Flink. Amazon SQS ([`amazon-sqs`](../practices/amazon-sqs.md)) or Pub/Sub ([`google-cloud-pubsub`](../practices/google-cloud-pubsub.md)) for a single work queue. Kafka when the ordered log should stay on hosts you operate.

## Sources

- [Apache Kafka downloads](https://kafka.apache.org/community/downloads/) — accessed 2026-12-14
- [Quickstart (4.4)](https://kafka.apache.org/44/getting-started/quickstart/) — accessed 2026-12-14
- [Broker configs (4.4)](https://kafka.apache.org/44/configuration/broker-configs/) — accessed 2026-12-14
- [Listener configuration (4.4)](https://kafka.apache.org/44/security/listener-configuration/) — accessed 2026-12-14
- [Upgrading (4.4)](https://kafka.apache.org/44/getting-started/upgrade/) — accessed 2026-12-14
