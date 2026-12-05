---
id: amazon-sqs-request-and-redelivery
title: An SQS bill grew from polls or payload size, or a message came back
kind: knowledge
tags: [aws, sqs, queues, billing]
status: active
updated: 2026-12-04
when_to_use: An SQS bill grew from empty receives or large payloads, a message came back, or a FIFO send failed
---

## Summary

Amazon SQS bills every API action, splits a payload into 64 KB requests, and can charge a fair-queue call twice. A message that is not deleted before the visibility timeout returns to the queue, and a standard queue can deliver it more than once even during that timeout. The features page still describes a 256 KB body; the quotas page and the FAQ allow 1 MiB ([`amazon-sqs`](../practices/amazon-sqs.md)).

## Notes

- **Empty polls are requests.** Short polling returns immediately, including when the queue is empty, and that receive still counts. Long polling waits until a message arrives or the wait ends, and the FAQ says there is no extra charge for it. The FAQ also says the AWS SDKs use a 20-second long poll unless you shorten the client timeout. A loop that short-polls “just to check” spends the 1 million monthly free requests, which are totaled across regions except GovCloud and do not roll over.
- **Size and fair queues multiply the request.** Each 64 KB of a payload is one request, so the pricing page bills a 1 MiB action as 16 requests. A batch of up to 10 messages is one action before that split. FIFO send, receive, delete, and change-visibility use FIFO rates. On a standard queue, a message group id enables fair queues, and those same four actions are charged both the fair-queue rate and the standard rate. The pricing page lists tiers and does not print a single per-million price; rates match across regions except China (Beijing).
- **The body limit pages disagree.** Message quotas and the FAQ set the maximum at 1,048,576 bytes (1 MiB), and `MaximumMessageSize` must sit between 1 KiB and that ceiling. The features page still says a payload holds up to 256 KB and that a 256 KB call is four requests. Plan the ceiling against the quotas page. Above 1 MiB, the extended client libraries store the body in S3 (up to 2 GiB) and the SQS message only holds a pointer, which adds S3 charges.
- **Not deleted means delivered again.** The visibility timeout starts when the message is received and defaults to 30 seconds. If the consumer has not deleted it, it becomes visible again. Extending the timeout does not reset the 12-hour cap measured from the first receive. Setting the timeout to 0 makes the message visible immediately. Standard queues remain at-least-once during the timeout. A FIFO group stays blocked on its in-flight message until that message is deleted or the timeout ends. About 120,000 in-flight messages on a standard queue make a short poll return `OverLimit`; a long poll returns no new messages instead of that error. After the retention period, which defaults to 4 days, SQS deletes the message. A dead-letter queue only receives it when a redrive policy’s `maxReceiveCount` is exceeded.

## Sources

- [Amazon SQS pricing](https://aws.amazon.com/sqs/pricing/) — accessed 2026-12-04
- [Amazon SQS FAQs](https://aws.amazon.com/sqs/faqs/) — accessed 2026-12-04
- [Amazon SQS features](https://aws.amazon.com/sqs/features/) — accessed 2026-12-04
- [Amazon SQS message quotas](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html) — accessed 2026-12-04
- [Amazon SQS visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) — accessed 2026-12-04
