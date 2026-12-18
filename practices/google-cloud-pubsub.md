---
id: google-cloud-pubsub
title: Google Cloud Pub/Sub — topics, subscriptions, and a remote MCP
kind: service
tags: [gcp, pubsub, messaging, mcp]
status: active
updated: 2026-12-05
when_to_use: Giving every Google Cloud subscription its own copy of a message, where the remote MCP can publish and drop retained messages, instead of an SQS pull
---

## Summary

**Google Cloud Pub/Sub** is a managed topic-and-subscription bus. Each subscription gets its own copy of a message, and delivery is at least once unless exactly-once is turned on for a pull subscriber in one region. The pricing page includes the first 10 GiB of Message Delivery Basic throughput per billing account each month, then $40 per TiB. The product page’s “Try Pub/Sub free” button is the Google Cloud free trial (`links.get`). Use Pub/Sub when publishers and workers already run on Google Cloud. Use Amazon SQS ([`amazon-sqs`](../practices/amazon-sqs.md)) for a pull queue on AWS, and QStash ([`qstash`](../practices/qstash.md)) to call a public URL later.

## Notes

- **Access.** The product-page button is `links.get`. A request to that URL redirects to the Google Cloud sign-up form with `continueUrl` set to the same free-trial address and no one-time token; the form returned HTTP 200. Callers use IAM. API keys are not accepted by the MCP server. The remote MCP server is generally available as of the 17 April 2026 release note. The reference lists the global endpoint `https://pubsub.googleapis.com/mcp`. Locational endpoints are generally available; regional endpoints are Preview. The server turns on with the Pub/Sub API. The OAuth scope `https://www.googleapis.com/auth/pubsub` is view and manage. Tool calls need `roles/mcp.toolUser`. Creating, updating, and deleting resources needs `roles/pubsub.editor`. Tools include `publish`, plus create, update, and delete for topics, subscriptions, and snapshots. `delete_subscription` drops retained messages immediately, and a later pull returns `NOT_FOUND`. `delete_topic` does not delete subscriptions; their topic field becomes `_deleted-topic_`. The guide is `links.docs`.
- **Price.** Message Delivery Basic is $40 per TiB after the first 10 GiB each calendar month, in every region, per billing account. The product page instead prints “10 GB” and “$40” per TB, and says new customers get $300 of credits that this monthly allowance is not charged against. Plan the free amount against the pricing page. BigQuery subscriptions and Cloud Storage subscriptions are $50 per TiB, and their first 10 GiB is not free. Import topics are $50 per TiB from Kinesis and $80 per TiB from Cloud Storage, Azure Event Hubs, AWS MSK, or Confluent Cloud, also with no free 10 GiB. Each request is billed at least 1 KB, so a stream of tiny messages costs less when batched. Storage is $0.27 per GiB-month when a topic retains messages, when a subscription retains acknowledged messages, or when an unacknowledged backlog is older than one day and the topic is not already retaining those messages. A default subscription that acknowledges within a day, on a topic that does not retain, has no storage charge.
- **Delivery.** The acknowledgment deadline defaults to 10 seconds, with a minimum of 10 and a maximum of 600. A high-level client library extends the lease, by default up to an hour, and can redeliver before the deadline configured on the subscription. Exactly-once is off by default. It applies to pull and StreamingPull only, not to push or to export subscriptions, and only while subscribers stay in one region. A locational endpoint is how a client outside Google Cloud pins that region. A deadline expiry or a negative acknowledgment is still a valid redelivery. Publishers may use any region. Push handlers are limited to 10 minutes. Details: [`pubsub-redelivery-and-mcp-publish`](../failure-modes/pubsub-redelivery-and-mcp-publish.md).
- **Limits.** The `data` field is at most 10 MB. One publish request is at most 10 MB and 1,000 messages. A message has at most 100 attributes, a 256-byte key, and a 1,024-byte value. An ordering key is capped at 1 MB/s. Subscription retention defaults to 7 days (minimum 10 minutes, maximum 31 days). A subscription that is not used expires after 31 days by default. A project allows 10,000 topics and 10,000 subscriptions. Throughput quotas are measured in units of 1,000 bytes, and a message published alone is rounded up to that unit, so quota and the 1 KB bill can diverge. In large regions, publisher and pull throughput default to 4 GB/s; push defaults to 440 MB/s. The `gcloud` CLI with a user account, rather than a service account, returns `RESOURCE_EXHAUSTED` above a manual rate.
- **Alternatives.** Cloud Run ([`google-cloud-run`](../practices/google-cloud-run.md)) when the subscriber is an HTTP service that should scale to zero. Amazon SQS ([`amazon-sqs`](../practices/amazon-sqs.md)) when consumers pull on AWS. Confluent Cloud ([`confluent-cloud`](../practices/confluent-cloud.md)) when the log should stay readable for many consumers. QStash ([`qstash`](../practices/qstash.md)) for an HTTP callback with retries. Cloud Tasks when each unit of work is one HTTP task: the comparison page caps a task at 1 MB and a queue at 500 requests per second, against Pub/Sub’s 10 MB message. Inngest ([`inngest`](../practices/inngest.md)) or Temporal ([`temporal`](../practices/temporal.md)) when the agent loop itself must pause. CloudEvents ([`cloudevents`](../practices/cloudevents.md)) is an envelope, not a bus.

## Sources

- [Pub/Sub](https://cloud.google.com/pubsub) — accessed 2026-12-04
- [Pub/Sub pricing](https://cloud.google.com/pubsub/pricing) — accessed 2026-12-04
- [Subscription properties](https://docs.cloud.google.com/pubsub/docs/subscription-properties) — accessed 2026-12-04
- [Exactly-once delivery](https://docs.cloud.google.com/pubsub/docs/exactly-once-delivery) — accessed 2026-12-04
- [Lease management](https://docs.cloud.google.com/pubsub/docs/lease-management) — accessed 2026-12-04
- [Pub/Sub quotas](https://docs.cloud.google.com/pubsub/quotas) — accessed 2026-12-04
- [Subscription message retention](https://docs.cloud.google.com/pubsub/docs/subscription-message-retention) — accessed 2026-12-04
- [Choose Pub/Sub or Cloud Tasks](https://docs.cloud.google.com/pubsub/docs/choosing-pubsub-or-cloud-tasks) — accessed 2026-12-04
- [Use the Pub/Sub remote MCP server](https://docs.cloud.google.com/pubsub/docs/use-pubsub-mcp) — accessed 2026-12-04
- [Pub/Sub MCP reference](https://docs.cloud.google.com/pubsub/docs/reference/mcp) — accessed 2026-12-04
- [Pub/Sub release notes](https://docs.cloud.google.com/pubsub/docs/release-notes) — accessed 2026-12-04
- [Google Cloud free trial](https://console.cloud.google.com/freetrial) — accessed 2026-12-04
