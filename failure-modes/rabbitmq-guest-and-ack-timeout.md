---
id: rabbitmq-guest-and-ack-timeout
title: RabbitMQ refused guest from another host, or a long task lost its message
tags: [rabbitmq, amqp, auth, queues]
kind: knowledge
status: active
updated: 2026-12-13
when_to_use: A RabbitMQ client using guest was refused from outside the broker, or a quorum-queue message came back after the handler held it
---

## Summary

RabbitMQ ([`rabbitmq`](../practices/rabbitmq.md)) ships a password that the whole internet knows, and it will not accept that user except on the loopback interface. A quorum-queue consumer that holds a delivery past 30 minutes also loses it: the broker sends the message again.

## Notes

- **Guest is local only.** The access-control page's default user is `guest` with password `guest`, granted full access to the `/` virtual host. Remote connections that use it are refused. The log line on that page says the user can only connect via localhost. A client on another machine, or a client that reaches a published port from outside the broker's own network namespace, is remote. Creating a different user is a separate step from installing the package. Clearing `loopback_users` so guest works remotely is the configuration the same page says not to use.
- **The ack timer is not the handler's timer.** From RabbitMQ 4.3 the delivery-acknowledgement timeout applies to quorum queues only, and the consumers page sets the default at 30 minutes. When it fires, the messages return to the queue for another delivery. On AMQP 0-9-1 the consumer is cancelled, or the channel closes with `PRECONDITION_FAILED` if the client does not support cancel notifications. A successful receive is not a promise that the message stays with that consumer until the work finishes.
- **No ack means another copy.** Manual acknowledgement is what lets a consumer limit in-flight deliveries. If the process dies before it acks, the broker can deliver the same message again and set the redelivered flag. Automatic acknowledgement does not wait for the handler at all.

## Sources

- [Access control](https://www.rabbitmq.com/docs/access-control) — accessed 2026-12-13
- [Consumers](https://www.rabbitmq.com/docs/consumers) — accessed 2026-12-13
