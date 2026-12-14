---
id: confluent-cloud
title: Confluent Cloud — managed Kafka, a trial credit, and MCP
kind: service
tags: [confluent, kafka, streaming, mcp]
status: active
updated: 2026-12-05
when_to_use: Streaming events on managed Kafka, or letting an agent inspect topics and change a connector or Flink statement
---

## Summary

**Confluent Cloud** is managed Apache Kafka plus connectors, Schema Registry, and Flink, on AWS, Azure, or Google Cloud. Basic clusters list the first eCKU as free, then $0.14 per eCKU-hour, with ingress and egress at $0.05 per GB and storage at $0.08 per GB-month. The product page says new developers get $400 in credits for the first 30 days. The trial docs describe that credit’s expiry and a suspension that hides the data, and they do not print the dollar amount. Sign-up is `links.get`. Use Confluent when many consumers need the same ordered log. The broker you run is Kafka ([`kafka`](../practices/kafka.md)). Use Amazon SQS ([`amazon-sqs`](../practices/amazon-sqs.md)) or Pub/Sub ([`google-cloud-pubsub`](../practices/google-cloud-pubsub.md)) for a single work queue.

## Notes

- **Access.** Create the organization at `links.get` (the page title is Confluent Cloud). The quick start signs in at `https://confluent.cloud` and says a cluster launch still needs a payment method or a promotional code. Managed MCP is two servers. The global one is `https://api.confluent.cloud/mcp/v1` (environments, clusters, connectors, metrics). The regional one is `https://mcp.<region>.<cloud>.confluent.cloud/mcp/v1/organizations/<org_id>` (topics, schemas, messages, Flink). OAuth uses a Confluent-registered client id: Cursor is `cursor-desktop`, Claude Code is `claude-cli`, Codex is `codex`, and VS Code is `vscode-desktop`. A client that is not on that list uses an API key. Keys are HTTP Basic. A global key works on both servers. A Cloud key is global only. A Flink key is regional only. Signing out of the console ends MCP sessions. Tools follow the caller’s RBAC.
- **Price.** The pricing table, in United States dollars, is Basic first eCKU free then $0.14 per eCKU-hour, Standard $0.75, Enterprise $1.75 to $2.25, and Freight $2.25 with a minimum of two eCKUs. Data in and out is $0.05 per GB on Basic, $0.035 to $0.050 on Standard, $0.020 to $0.050 on Enterprise, and $0.014 to $0.030 on Freight. Storage is $0.08 per GB-month on Basic, Standard, and Enterprise, and $0.03 on Freight (pre-replication). The FAQ says cluster storage is also computed per GB-hour, and that a Confluent GB is 2^30 bytes. Prices vary by cloud region. The estimated starting costs ($0, $385, $895, and $2,300 a month) assume 70 percent utilization and that a cluster scales to zero when no dimensions are in use. Stored bytes are still a dimension, so a Basic cluster with data is not a $0 bill ([`confluent-trial-suspend-and-mcp-write`](../failure-modes/confluent-trial-suspend-and-mcp-write.md)).
- **Limits.** Basic is a 5 TB storage cap, 1,500 partitions, 250 MBps in and 750 MBps out, a 99.5 percent SLA, public endpoints, and no audit logs. Standard raises the partition cap to 2,500, drops the storage cap, adds audit logs, and lists a 99.9 percent SLA at one eCKU and 99.99 percent at two or more. Enterprise is private networking only, up to 1,920 / 5,760 MBps and 96,000 partitions. Freight is also private networking only, with latency that can reach about 1 to 2 seconds. The pricing page says features can differ by cloud provider.
- **Trial.** The product page prints $400 for a new developer’s first 30 days. The trial docs say the organization receives a credit at sign-up, the credit expires 30 days after you receive it, and the trial ends when the credit is used or it expires. The organization is then suspended: features stop and the data is inaccessible until a payment method or a promo code. Thirty days after suspension, Confluent deletes the resources and keeps the organization and users. Remaining credit is spent before card billing. Only an OrganizationAdmin can add a card or claim a code. A promo code without a card suspends the organization again when that code runs out.
- **What an agent can change.** Most MCP tools are read-only. `consume_kafka_messages` returns one to ten messages. Connector logs look back at most 72 hours. `restart_connector`, `update_connector_config`, `create_flink_statement`, and `delete_flink_statement` change the organization. The servers ask the client to confirm. A client that auto-approves can accept that prompt. `delete_flink_statement` cannot be undone. `create_flink_statement` starts in `PENDING`, consumes compute, and may write data. `validate_flink_sql` does not start a statement.
- **Alternatives.** SQS ([`amazon-sqs`](../practices/amazon-sqs.md)) for a pull queue on AWS. Pub/Sub ([`google-cloud-pubsub`](../practices/google-cloud-pubsub.md)) for a topic fan-out on Google Cloud. CloudEvents ([`cloudevents`](../practices/cloudevents.md)) is an envelope, not a cluster.

## Sources

- [Confluent Cloud](https://www.confluent.io/confluent-cloud/) — accessed 2026-12-05
- [Confluent pricing](https://www.confluent.io/pricing/) — accessed 2026-12-05
- [Confluent Cloud free trial](https://docs.confluent.io/cloud/current/get-started/free-trial.html) — accessed 2026-12-05
- [Quick start for Confluent Cloud](https://docs.confluent.io/cloud/current/get-started/index.html) — accessed 2026-12-05
- [Managed MCP servers](https://docs.confluent.io/cloud/current/ai/ai-tools/managed-mcp-server.html) — accessed 2026-12-05
- [Confluent Cloud sign-up](https://confluent.cloud/signup) — accessed 2026-12-05
