---
id: amazon-sqs
title: Amazon SQS — pull queues for AWS workers
kind: service
tags: [aws, sqs, queues, messaging]
status: active
updated: 2026-12-05
when_to_use: Pulling AWS worker jobs from SQS, where a Standard receive can arrive twice and an empty poll still bills a request, instead of a QStash callback
---

## Summary

**Amazon SQS** is AWS’s managed message queue. A producer sends a message; a consumer receives it, does the work, and deletes it. Standard queues scale with nearly unlimited throughput and deliver at least once. FIFO queues keep order inside a message group and drop producer retries inside a five-minute window. There is no minimum fee. Every customer gets 1 million requests a month free, counted across commercial regions except GovCloud, with no rollover. Sign-up is an AWS account (`links.get`). Use SQS when the workers already run on AWS and can pull. Use QStash ([`qstash`](../practices/qstash.md)) when the job is to call a public URL later and retry it.

## Notes

- **Access.** Create the account at `links.get`. Callers use IAM (a user, a role, or temporary credentials). A queue policy can grant more. There is no separate hosted SQS MCP server. The developer guide is `links.docs`.
- **Two queue types.** Standard queues attempt to keep send order and can deliver a copy more than once, including while a message is still in its visibility timeout, so the consumer has to be idempotent. FIFO queues are meant not to introduce duplicates. A producer that retries because it missed the response can still send twice; SQS removes that duplicate for five minutes. A FIFO send without `MessageGroupId` fails. Putting `MessageGroupId` on a standard queue turns on fair queues. Messages do not move between regions.
- **Price.** You pay per request, plus data transfer when it applies. The pricing page lists tiered rates and says they are the same in every region except China (Beijing). It does not print one flat price. Every API action counts, including an empty receive. A batch of up to 10 messages is still one request, and each 64 KB of payload is another request: the pricing page’s example bills a 1 MiB payload as 16 requests. FIFO send, receive, delete, and visibility changes use FIFO rates; other FIFO API calls use standard rates. A fair-queue request that sends, receives, deletes, or changes visibility is charged the fair-queue rate and the standard rate. Same-region transfer into or out of SQS is not charged. SSE-KMS adds KMS calls, and the FAQ’s default KMS quota is 100 transactions per second. Details: [`amazon-sqs-request-and-redelivery`](../failure-modes/amazon-sqs-request-and-redelivery.md).
- **Limits that surprise agents.** Retention defaults to 4 days (minimum 60 seconds, maximum 14 days); past that, SQS deletes the message. Visibility timeout defaults to 30 seconds and cannot extend past 12 hours from the first receive. The maximum body is 1 MiB. The features page still says 256 KB. In-flight messages on a standard queue are about 120,000; a short poll then returns `OverLimit`, and a long poll returns no messages. Non-high-throughput FIFO is 300 transactions per second per action, or 3,000 messages per second with batches of 10. High-throughput mode is much higher and depends on the region (70,000 transactions per second in us-east-1, us-west-2, and eu-west-1).
- **Alternatives.** Lambda ([`aws-lambda`](../practices/aws-lambda.md)) when the consumer should be a short AWS function rather than a process you run. Google Cloud Pub/Sub ([`google-cloud-pubsub`](../practices/google-cloud-pubsub.md)) when publishers and subscribers already run on Google Cloud and each subscription needs its own copy. Confluent Cloud ([`confluent-cloud`](../practices/confluent-cloud.md)) when consumers need a retained Kafka log rather than a queue. QStash ([`qstash`](../practices/qstash.md)) when a public HTTP endpoint should be called, retried, and scheduled without a consumer process. Inngest ([`inngest`](../practices/inngest.md)), Trigger.dev ([`trigger-dev`](../practices/trigger-dev.md)), or Temporal ([`temporal`](../practices/temporal.md)) when the agent loop itself must pause and resume. Svix ([`svix`](../practices/svix.md)) when the messages are customer webhooks. RabbitMQ ([`rabbitmq`](../practices/rabbitmq.md)) when the broker should run on a machine you operate rather than in AWS.

## Sources

- [What is Amazon SQS?](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html) — accessed 2026-12-04
- [Amazon SQS pricing](https://aws.amazon.com/sqs/pricing/) — accessed 2026-12-04
- [Amazon SQS FAQs](https://aws.amazon.com/sqs/faqs/) — accessed 2026-12-04
- [Amazon SQS features](https://aws.amazon.com/sqs/features/) — accessed 2026-12-04
- [Amazon SQS message quotas](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html) — accessed 2026-12-04
- [Amazon SQS visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) — accessed 2026-12-04
- [Amazon SQS](https://aws.amazon.com/sqs/) — accessed 2026-12-04
- [AWS account sign-up](https://signup.aws.amazon.com/billing/signup) — accessed 2026-12-04
