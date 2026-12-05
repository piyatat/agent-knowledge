---
id: pubsub-redelivery-and-mcp-publish
title: A Pub/Sub message came back, or MCP published or deleted the backlog
kind: knowledge
tags: [gcp, pubsub, messaging, mcp, billing]
status: active
updated: 2026-12-04
when_to_use: A Pub/Sub consumer saw the same message twice, a small-message bill spiked, or an agent deleted a subscription
---

## Summary

Pub/Sub redelivers a message when the acknowledgment deadline expires, and the default deadline is 10 seconds. Exactly-once delivery does not apply to push or export subscriptions, and it does not hold across regions. The remote MCP server can publish and can delete a subscription, which drops that subscription’s retained messages immediately ([`google-cloud-pubsub`](../practices/google-cloud-pubsub.md)).

## Notes

- **Ten seconds is the default lease.** The deadline must sit between 10 and 600 seconds. Client libraries extend it, by default up to an hour, using the recent acknowledgment latency, and they can redeliver before the deadline you set. A message that is not acknowledged is delivered again. That redelivery is intended. Exactly-once, which defaults off, suppresses a second delivery only after a successful ack and only while the message is still outstanding, for pull and StreamingPull subscribers in a single region. Push, BigQuery, and Cloud Storage subscriptions do not offer it. Subscribers spread across regions, or a client outside Google Cloud that does not use a locational endpoint, can still observe duplicates. Push processing is limited to 10 minutes.
- **The free 10 GiB is one SKU.** Message Delivery Basic includes the first 10 GiB per billing account each month, then $40 per TiB. The product page prints “10 GB” and says that allowance is not charged against the $300 of new-customer credits. BigQuery subscriptions, Cloud Storage subscriptions, and import topics do not include a free 10 GiB; they are $50 or $80 per TiB depending on the connector. Every request is at least 1 KB on the bill. Quota rounds a separately published message up to 1,000 bytes, so ten 500-byte publishes can consume 10,000 bytes of publisher quota. Unacknowledged messages older than 24 hours are stored at $0.27 per GiB-month unless the topic is already retaining them. Keeping acknowledged messages for replay bills that storage to the subscription’s project.
- **Idle subscriptions disappear.** Retention defaults to 7 days from publish and can be set from 10 minutes to 31 days. After the retention window, Pub/Sub may discard the message whether or not it was acknowledged. A subscription that subscribers do not use expires after 31 days by default. The expiration period has to be longer than the retention duration.
- **MCP writes are the manage scope.** `https://www.googleapis.com/auth/pubsub` is view and manage, and the server does not accept an API key. `publish` sends bytes to a topic. `delete_subscription` drops the retained backlog immediately. `delete_snapshot` drops the snapshot’s messages. `delete_topic` leaves subscriptions in place and points them at `_deleted-topic_`. Enabling the Pub/Sub API enables this server. A user credential in `gcloud`, rather than a service account, is held to a manual rate and then returns `RESOURCE_EXHAUSTED`.

## Sources

- [Pub/Sub pricing](https://cloud.google.com/pubsub/pricing) — accessed 2026-12-04
- [Pub/Sub](https://cloud.google.com/pubsub) — accessed 2026-12-04
- [Subscription properties](https://docs.cloud.google.com/pubsub/docs/subscription-properties) — accessed 2026-12-04
- [Exactly-once delivery](https://docs.cloud.google.com/pubsub/docs/exactly-once-delivery) — accessed 2026-12-04
- [Lease management](https://docs.cloud.google.com/pubsub/docs/lease-management) — accessed 2026-12-04
- [Pub/Sub quotas](https://docs.cloud.google.com/pubsub/quotas) — accessed 2026-12-04
- [Subscription message retention](https://docs.cloud.google.com/pubsub/docs/subscription-message-retention) — accessed 2026-12-04
- [Choose Pub/Sub or Cloud Tasks](https://docs.cloud.google.com/pubsub/docs/choosing-pubsub-or-cloud-tasks) — accessed 2026-12-04
- [Use the Pub/Sub remote MCP server](https://docs.cloud.google.com/pubsub/docs/use-pubsub-mcp) — accessed 2026-12-04
- [Pub/Sub MCP reference](https://docs.cloud.google.com/pubsub/docs/reference/mcp) — accessed 2026-12-04
