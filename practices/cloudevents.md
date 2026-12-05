---
id: cloudevents
title: CloudEvents — a common envelope for events
kind: protocol
tags: [cloudevents, events, cncf, http]
status: active
updated: 2026-12-04
when_to_use: Describing an event so a broker, webhook, or another protocol can carry the same envelope
---

## Summary

**CloudEvents** 1.0.2 is the CNCF envelope for an event that different brokers and webhooks can carry. The release is dated 5 February 2022 and stays compatible with 1.0, so the `specversion` attribute is still the string `1.0`. Every event must include `id`, `source`, `specversion`, and `type`. On HTTP, a body whose `Content-Type` is not a CloudEvents media type is only the payload; `id` and `type` are `ce-*` headers. Use it when two systems must share that envelope. Delivery, retry, and signatures stay with the broker or with Standard Webhooks ([`standard-webhooks`](../practices/standard-webhooks.md)).

## Notes

- **Required context.** `id` and `source` together identify one distinct event. A producer that resends after a network error may reuse the same `id`. A consumer may treat an identical `source` and `id` as a duplicate. The spec does not require the transport to drop the second copy. `source` is a URI reference; an absolute URI is recommended, and a path such as `/mycontext/subcontext` is allowed. `type` should be prefixed with a reverse-DNS name. `specversion` carries only the major and minor numbers, so a 1.0.2 event still says `1.0`. Optional attributes include `time`, `datacontenttype`, `dataschema`, and `subject`. All implementations must support the JSON format.
- **HTTP modes.** The sender chooses. If `Content-Type` is prefixed with `application/cloudevents`, the mode is structured and the body holds both metadata and data. The JSON format uses `application/cloudevents+json`. If it is prefixed with `application/cloudevents-batch`, the body is a batch, which must not be sent unless the receiver solicited it, and every event in the batch must share `specversion`. Any other `Content-Type` is binary mode. The body is the `data` bytes, `Content-Type` is `datacontenttype`, and a `ce-datacontenttype` header must not also be present. The other attributes are headers: `ce-id`, `ce-source`, `ce-type`, `ce-specversion`. An unrecognized CloudEvents media type, such as `application/cloudevents+avro`, may still be forwarded as opaque bytes.
- **JSON and size.** A JSON-format event with no `datacontenttype` means `data` is JSON (`application/json`). When that event is translated to another binding, the target should set `datacontenttype` explicitly. Intermediaries must forward an event whose wire size is 64 KB or less, counting protocol framing, metadata, and data. Consumers should accept at least that size. Producers should put large payloads behind a link. A broker can allow more — Pub/Sub ([`google-cloud-pubsub`](../practices/google-cloud-pubsub.md)) allows a 10 MB `data` field — and that message can still be too large for a generic CloudEvents intermediary. Details: [`cloudevents-binary-body-and-size`](../failure-modes/cloudevents-binary-body-and-size.md).
- **What it is not.** CloudEvents does not authenticate the publisher, sign the body, or retry. Standard Webhooks ([`standard-webhooks`](../practices/standard-webhooks.md)) covers the signature. Amazon SQS ([`amazon-sqs`](../practices/amazon-sqs.md)) and Pub/Sub cover delivery. The HTTP binding is one of several in the 1.0.2 set, including Kafka, MQTT, AMQP, and NATS.

## Sources

- [CloudEvents](https://cloudevents.io/) — accessed 2026-12-04
- [CloudEvents 1.0.2](https://github.com/cloudevents/spec/blob/v1.0.2/cloudevents/spec.md) — accessed 2026-12-04
- [HTTP protocol binding 1.0.2](https://github.com/cloudevents/spec/blob/v1.0.2/cloudevents/bindings/http-protocol-binding.md) — accessed 2026-12-04
- [CloudEvents releases](https://github.com/cloudevents/spec/blob/main/docs/RELEASES.md) — accessed 2026-12-04
