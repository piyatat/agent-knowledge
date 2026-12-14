---
id: kafka-plaintext-and-autocreate
title: A Kafka listener accepted clients with no credentials, or a typo created a topic
tags: [kafka, auth, topics, kraft]
kind: knowledge
status: active
updated: 2026-12-14
when_to_use: A Kafka port accepted a client with no credentials, or a topic appeared that nobody created
---

## Summary

Apache Kafka ([`kafka`](../practices/kafka.md)) ships with an unauthenticated PLAINTEXT listener and with automatic topic creation on. An agent that treats a fresh broker as authenticated, or that treats a new topic name as an error, is wrong until those settings change.

## Notes

- **PLAINTEXT is the default listener.** The 4.4 broker-config page sets `listeners` to `PLAINTEXT://:9092`. The hostname is empty, which binds the default interface. That is a different setting from `0.0.0.0`, which binds every interface. The listener page says the PLAINTEXT protocol provides no security and needs no extra configuration. `authorizer.class.name` defaults to an empty string. Inter-broker traffic defaults to PLAINTEXT as well. A controller listener with no explicit map is also assumed to be PLAINTEXT when no other security protocol is in use.
- **Clients are told the listener address.** `advertised.listeners` defaults to unset, so the `listeners` value is what clients receive. The same page says advertising `0.0.0.0` is not valid. A broker that binds a wildcard and then advertises that wildcard does not give clients a usable address.
- **A missing name becomes a topic.** `auto.create.topics.enable` defaults to true. The first use of a name that does not exist creates the topic. A typo is stored data, not a refusal.

## Sources

- [Broker configs (4.4)](https://kafka.apache.org/44/configuration/broker-configs/) — accessed 2026-12-14
- [Listener configuration (4.4)](https://kafka.apache.org/44/security/listener-configuration/) — accessed 2026-12-14
