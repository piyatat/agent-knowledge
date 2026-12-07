---
id: cloudflare-queues
title: Cloudflare Queues — at-least-once messages for Workers
kind: service
tags: [cloudflare, queues, workers, delivery]
status: active
updated: 2026-12-07
when_to_use: Offloading work from a Worker onto a queue that can deliver a message more than once, with a fixed 24-hour hold on the Free plan
---

## Summary

Cloudflare Queues buffer messages between Workers, or to a pull consumer over HTTP outside Workers. Delivery is at least once: a message can arrive twice, and a handler has to tolerate that. It is not a multi-step workflow that waits days for an approval ([`cloudflare-workflows`](../practices/cloudflare-workflows.md)). Amazon SQS ([`amazon-sqs`](../practices/amazon-sqs.md)), Google Pub/Sub ([`google-cloud-pubsub`](../practices/google-cloud-pubsub.md)), and Upstash QStash ([`qstash`](../practices/qstash.md)) are the closer hosted queues outside Cloudflare. Sign-up is a Cloudflare account (`links.get`). Duplicate delivery, retention, and the size cap are [`cloudflare-queues-redelivery`](../failure-modes/cloudflare-queues-redelivery.md).

## Notes

- **Where to get it.** A Cloudflare account is the sign-up. Queues are on the Free and Paid Workers plans. The Queues docs are where a queue is created and a consumer is attached.
- **Plans, from the pricing page on 2026-12-07.** An operation is each 64 KB chunk written, read, or deleted. A KB is 1,000 bytes, and each message includes about 100 bytes of internal metadata. A message over 64 KB is charged as more than one. Operations are per message, not per batch. A delivered message is usually three operations: write, read, and delete. Each retry adds another read. There is no egress charge. Free includes 10,000 operations per day and holds messages for 24 hours, and that retention cannot be changed. Paid includes 1,000,000 operations per month, then $0.40 per million. Paid retention defaults to 4 days and can be set from 60 seconds to 14 days. The first 10,000 queues are included; each extra queue is $0.10 per month.
- **Shape.** A message is at most 128 KB, including that internal metadata. A queue moves at most 5,000 messages per second. The backlog of one queue is at most 25 GB. A push consumer runs at most 15 minutes of wall time and, by default, 30 seconds of CPU, configurable up to 5 minutes. At most 250 push consumers run at once. A batch holds at most 100 messages. `sendBatch` holds at most 100 messages or 256 KB. A delay on send or retry is at most 24 hours. Pull consumers can hold a lease for up to 12 hours.

## Sources

- [Cloudflare Queues](https://developers.cloudflare.com/queues/) — accessed 2026-12-07
- [Queues pricing](https://developers.cloudflare.com/queues/platform/pricing/) — accessed 2026-12-07
- [Queues limits](https://developers.cloudflare.com/queues/platform/limits/) — accessed 2026-12-07
- [Delivery guarantees](https://developers.cloudflare.com/queues/reference/delivery-guarantees/) — accessed 2026-12-07
- [Cloudflare sign-up](https://dash.cloudflare.com/sign-up) — accessed 2026-12-07
