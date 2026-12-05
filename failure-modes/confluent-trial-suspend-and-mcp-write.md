---
id: confluent-trial-suspend-and-mcp-write
title: A Confluent trial suspended the cluster, or MCP changed Flink or a connector
kind: knowledge
tags: [confluent, kafka, billing, mcp]
status: active
updated: 2026-12-05
when_to_use: A Confluent Cloud organization stopped serving data after the trial, or an agent restarted a connector or deleted a Flink statement
---

## Summary

Confluent Cloud’s trial credit expires 30 days after you receive it, and using it up suspends the organization so the data cannot be read. Launching a cluster still asks for a payment method or a promo code. The managed MCP servers can restart a connector and create or delete a Flink statement, and the confirmation is the client’s choice ([`confluent-cloud`](../practices/confluent-cloud.md)).

## Notes

- **The credit and the card are different gates.** The product page says new developers get $400 during the first 30 days. The trial docs do not print that amount. They say the credit expires 30 days after you receive it, and the trial ends at expiry or when the credit is gone, whichever is first. Suspension turns features off and makes the data inaccessible. A payment method or a promotional code reactivates it. If neither arrives within 30 days of suspension, Confluent deletes the resources and keeps the organization and users. Adding a card before the trial ends spends any leftover credit first and stops the trial emails. A promo code without a card suspends the organization again when that code is consumed or expires. The quick start still says you add a payment method or a promotional code before a cluster will launch.
- **Basic is not a free cluster once data lands.** The pricing table makes the first eCKU free and the next ones $0.14 per eCKU-hour. Ingress and egress are $0.05 per GB, and storage is $0.08 per GB-month. The $0 estimated monthly cost assumes 70 percent utilization and scale-to-zero when no dimensions are in use. Stored bytes are a dimension. Basic also stops at 5 TB, 1,500 partitions, and 250 / 750 MBps, with a 99.5 percent SLA and no audit logs. Standard has no free eCKU, so its published starting estimate is $385 a month. The FAQ says the listed prices vary by cloud region and that Confluent’s GB is 2^30 bytes.
- **MCP writes are real, and the prompt may not be.** `restart_connector` and `update_connector_config` change a connector. Omitting a field on the update does not delete it. `create_flink_statement` starts work in the `PENDING` phase, uses compute, and may write data. `validate_flink_sql` does not. `delete_flink_statement` stops the statement permanently. The servers ask the MCP client to confirm. If the client auto-approves tool calls, it can approve that request without showing it. `consume_kafka_messages` reads one to ten messages and does not change the topic. A Cloud API key cannot call the regional server, and a Flink API key cannot call the global server. A global key can call both. An OAuth client that Confluent has not registered has to use a key. Signing out of the console ends the MCP session.

## Sources

- [Confluent Cloud](https://www.confluent.io/confluent-cloud/) — accessed 2026-12-05
- [Confluent pricing](https://www.confluent.io/pricing/) — accessed 2026-12-05
- [Confluent Cloud free trial](https://docs.confluent.io/cloud/current/get-started/free-trial.html) — accessed 2026-12-05
- [Quick start for Confluent Cloud](https://docs.confluent.io/cloud/current/get-started/index.html) — accessed 2026-12-05
- [Managed MCP servers](https://docs.confluent.io/cloud/current/ai/ai-tools/managed-mcp-server.html) — accessed 2026-12-05
