---
id: redpanda-protected-mode-off
title: Redpanda accepted a remote client, or the sample password was still in use
tags: [redpanda, kafka, auth, protected-mode]
kind: knowledge
status: active
updated: 2026-12-15
when_to_use: A Redpanda port accepted a remote client with no login, or a copied quickstart still used the sample superuser password
---

## Summary

Redpanda ([`redpanda`](../practices/redpanda.md)) 26.3 can refuse remote clients on an unauthenticated listener, and several common installs turn that off. The Docker image sets protected mode false. Production mode does too, while `protected_mode` is unset. The quick start then publishes Kafka and logs in as `superuser` with the password `secretpassword`.

## Notes

- **What off means.** With protected mode off, any client that can reach a listener with no authentication connects. On the Admin API that client is a superuser. Kafka, Schema Registry, and HTTP Proxy are in the same rule. Broker-to-broker RPC is never covered.
- **What on does not cover.** Loopback clients still connect with no credentials, and an unauthenticated Admin listener still treats them as superuser. `/metrics` and `/public_metrics` answer from other hosts. A Kafka connection that was open before the switch stays open. Schema Registry and HTTP Proxy talk to the advertised Kafka address. If that address is not loopback and the Kafka listener has no authentication, those internal clients fail even when the human’s call came from localhost.
- **Installs that start unprotected.** The official image exports `REDPANDA_PROTECTED_MODE=false`. A published port arrives from the bridge network, not from loopback, so the container is reachable. The variable applies only on first start. A later `rpk cluster config import` that omits `protected_mode` sets it back to unset, and a dev-container broker becomes protected again. Clusters created on 26.2 or earlier stay off after the upgrade. Switching a package install to production mode drops the loopback limit and adds no login.
- **The sample password.** The quick start compose sets `RP_BOOTSTRAP_USER` to `superuser:secretpassword` and enables Admin authentication in its bootstrap file. Copying that file without changing the password leaves a known superuser on the published ports. The protected-mode page says to configure authentication before turning protected mode off.

## Sources

- [Protected mode](https://docs.redpanda.com/current/manage/security/protected-mode/) — accessed 2026-12-15
- [Quickstart for Redpanda Self-Managed](https://docs.redpanda.com/current/get-started/quick-start) — accessed 2026-12-15
- [Configure authentication](https://docs.redpanda.com/current/manage/security/authentication/) — accessed 2026-12-15
- [Broker configuration properties](https://docs.redpanda.com/current/reference/properties/broker-properties/) — accessed 2026-12-15
