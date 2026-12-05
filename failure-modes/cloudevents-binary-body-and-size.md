---
id: cloudevents-binary-body-and-size
title: A CloudEvent body had no id, or a broker dropped it as too large
kind: knowledge
tags: [cloudevents, events, http, webhooks]
status: active
updated: 2026-12-04
when_to_use: An HTTP body parsed as a CloudEvent had no id or type, a duplicate was processed twice, or a large event was dropped
---

## Summary

On HTTP, binary mode puts the CloudEvent identity in `ce-*` headers and leaves the body as raw `data`. A client that parses `Content-Type: application/json` as the envelope will not find `id`, `source`, or `type`. The same `source` and `id` mean a consumer may treat the event as a duplicate; they do not mean the broker deleted the second delivery. Intermediaries are required to forward only up to 64 KB on the wire ([`cloudevents`](../practices/cloudevents.md)).

## Notes

- **The body is not the event.** Structured mode uses a `Content-Type` prefixed with `application/cloudevents` (JSON is `application/cloudevents+json`) and puts attributes and data in one body. Anything else, including `application/json`, is binary mode. `ce-id`, `ce-source`, `ce-type`, and `ce-specversion` are the required context. In binary mode the HTTP `Content-Type` is `datacontenttype`, and a second `ce-datacontenttype` header is forbidden. Batched mode (`application/cloudevents-batch`) must not be used unless the receiver asked for it. A batch must share one `specversion`, and it may be empty.
- **`1.0.2` is not a legal specversion.** The 5 February 2022 release is compatible with 1.0. Producers must set `specversion` to `1.0`. Patch releases do not change that value. A missing `id`, `source`, `specversion`, or `type` is not a CloudEvent. `source` must be a non-empty URI reference. An absolute URI is recommended; a relative path is still valid.
- **Dedup is a hint.** A resent event may reuse `id`. Consumers may assume that an identical `source` and `id` are duplicates. The spec does not require SQS, Pub/Sub, or a webhook sender to suppress the copy. Pub/Sub exactly-once is a separate subscription setting and is off by default ([`pubsub-redelivery-and-mcp-publish`](../failure-modes/pubsub-redelivery-and-mcp-publish.md)). A JSON event that omits `datacontenttype` is defined to be `application/json`. Translating it to another binding should write that type explicitly, or the next hop can treat the payload as opaque.
- **64 KB is the portable ceiling.** Wire size includes framing, metadata, and data, and it must be judged against the least efficient encoding on the path. Intermediaries must forward 64 KB or less. They may drop a larger event. Pub/Sub will accept a 10 MB `data` field that a later CloudEvents hop is not required to forward. Prefer a link to the payload.

## Sources

- [CloudEvents 1.0.2](https://github.com/cloudevents/spec/blob/v1.0.2/cloudevents/spec.md) — accessed 2026-12-04
- [HTTP protocol binding 1.0.2](https://github.com/cloudevents/spec/blob/v1.0.2/cloudevents/bindings/http-protocol-binding.md) — accessed 2026-12-04
- [CloudEvents releases](https://github.com/cloudevents/spec/blob/main/docs/RELEASES.md) — accessed 2026-12-04
- [CloudEvents](https://cloudevents.io/) — accessed 2026-12-04
