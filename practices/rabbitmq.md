---
id: rabbitmq
title: RabbitMQ — AMQP broker you run
tags: [rabbitmq, amqp, queues, messaging]
kind: tool
status: active
updated: 2026-12-13
when_to_use: Running an AMQP broker yourself, where the guest user is refused off localhost and a quorum-queue acknowledgement older than 30 minutes is requeued
---

## Summary

**RabbitMQ** is the open AMQP broker. The download page lists release **4.4.1** and points at packages, installers, and a community container image. A fresh node creates a user named guest, with that same word as the password, and refuses that user from anywhere but the loopback interface ([`rabbitmq-guest-and-ack-timeout`](../failure-modes/rabbitmq-guest-and-ack-timeout.md)). Amazon SQS ([`amazon-sqs`](../practices/amazon-sqs.md)), Google Cloud Pub/Sub ([`google-cloud-pubsub`](../practices/google-cloud-pubsub.md)), and Confluent Cloud ([`confluent-cloud`](../practices/confluent-cloud.md)) are hosted queues. This entry is the broker you run. VMware Tanzu RabbitMQ is the commercial edition named on the same download page.

## Notes

- **Where to get it.** The download page is `links.get`. It lists Linux packages, a Windows installer, Homebrew on macOS, generic binaries, and a community container image. The example on that page publishes broker port **5672** and, for the management-tagged image, port **15672**.
- **Default user.** The access-control page says every connection authenticates as a user and targets a virtual host. A fresh node has one user, `guest`, password `guest`, with full access to the `/` virtual host. That user can connect only over a loopback interface. A remote connection is refused, and the log line the page quotes says the user can only connect via localhost. Other users are not limited that way. Setting `loopback_users` to `none` allows remote guest logins; the same page says that dramatically reduces the security of the cluster and tells you to delete the default user or replace the password. A node that imports definitions on boot does not create this user.
- **Acknowledgements.** Consumers can use automatic acknowledgement (no ack) or manual acknowledgement. From RabbitMQ **4.3**, a delivery-acknowledgement timeout applies only to quorum queues. The default is **30 minutes** (`consumer_timeout` of 1800000 milliseconds). When it expires, the messages go back to the queue. On AMQP 0-9-1 the consumer is cancelled if the client supports cancel notifications; otherwise the channel closes with `PRECONDITION_FAILED`. A manual consumer can also cap how many deliveries are in flight. A disconnect that never acks leaves those deliveries to be sent again, with the redelivered flag set.
- **Alternatives.** Amazon SQS when the workers already run on AWS and can pull. Google Cloud Pub/Sub when each subscription needs its own copy. Confluent Cloud when the log should be retained Kafka. Cloudflare Queues ([`cloudflare-queues`](../practices/cloudflare-queues.md)) when the producer is a Worker. RabbitMQ when the broker should stay on a machine you operate.

## Sources

- [Installing RabbitMQ](https://www.rabbitmq.com/docs/download) — accessed 2026-12-13
- [Access control](https://www.rabbitmq.com/docs/access-control) — accessed 2026-12-13
- [Consumers](https://www.rabbitmq.com/docs/consumers) — accessed 2026-12-13
