---
id: cloudflare-queues-redelivery
title: A Cloudflare Queue message runs twice, or disappears when retention ends
kind: knowledge
tags: [cloudflare, queues, delivery, retention]
status: active
updated: 2026-12-07
when_to_use: Assuming a Cloudflare Queue message runs once, or leaving it unread until the retention window deletes it
---

## Summary

Cloudflare Queues ([`cloudflare-queues`](../practices/cloudflare-queues.md)) deliver at least once. A consumer that sends mail, charges a card, or inserts a row can do that twice unless the handler carries its own idempotency key. Messages that sit until the retention window ends are deleted. A message that is too large, or a queue that is too fast or too full, is rejected at send time.

## Notes

- **Twice is allowed.** The delivery page says a message is guaranteed at least once and, rarely, more than once. There is no exactly-once mode. Put a unique id on the message and use it as the primary key or as the idempotency key of the downstream call. A retry is another read operation on the bill. The pricing page's example treats three retries as the default before a dead-letter write; the limits page caps retries at 100. A dead-letter write is another write operation per 64 KB chunk.
- **Retention deletes the message.** On Free, retention is 24 hours and cannot be changed. On Paid it defaults to 4 days and can be set from 60 seconds to 14 days. A message that reaches that age is deleted even if other messages in the queue are newer. An expired message is billed as a write and a delete, not as a read.
- **Send-time failures.** A message over 128 KB (1,000-byte KB, including about 100 bytes of internal metadata) does not fit. Over 5,000 messages per second, `send` and `sendBatch` throw Too Many Requests until the rate drops. A backlog over 25 GB returns Storage Limit Exceeded. A consumer that runs past 15 minutes of wall time stops. Those are different from a duplicate delivery: the message never entered, or the attempt was cut off and can be retried.
- **A batch is not one operation.** The default batch is 10 messages. Processing it bills each message's write, read, and delete. Retrying the batch bills another read per message.

## Sources

- [Delivery guarantees](https://developers.cloudflare.com/queues/reference/delivery-guarantees/) — accessed 2026-12-07
- [Queues pricing](https://developers.cloudflare.com/queues/platform/pricing/) — accessed 2026-12-07
- [Queues limits](https://developers.cloudflare.com/queues/platform/limits/) — accessed 2026-12-07
