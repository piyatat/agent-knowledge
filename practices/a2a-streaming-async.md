---
id: a2a-streaming-async
title: A2A streaming SSE vs push-notification webhooks
tags: [a2a, streaming, webhooks, security]
status: active
updated: 2026-12-05
when_to_use: Choosing A2A message/stream vs webhook push for long tasks, or threat-modeling Agent Card pushNotifications
---

## Summary

A2A long work is a **Task**, not a one-shot HTTP body. The specification page still labels the latest release **1.0.0**. If the Agent Card has `capabilities.streaming`, use SSE (`SendStreamingMessage`, then `SubscribeToTask`). If `capabilities.pushNotifications`, register a webhook. Negotiate from the card — do not assume every peer streams. Plan the stream’s end against the specification, not only the streaming topic page.

## Notes

- SSE: HTTP 200 + `text/event-stream`. Events carry JSON-RPC-shaped results: a `Task` snapshot, `TaskStatusUpdateEvent`, and `TaskArtifactUpdateEvent` (`append` / `lastChunk` for chunked artifacts). Wire state values in the specification are `TASK_STATE_*` (for example `TASK_STATE_COMPLETED`), not the short names the topic page still prints.
- `SubscribeToTask` is only for a task that is not already terminal. A terminal task returns `UnsupportedOperationError`. The specification says the stream **must** end when the task reaches a terminal state (`TASK_STATE_COMPLETED`, `TASK_STATE_FAILED`, `TASK_STATE_CANCELED`, `TASK_STATE_REJECTED`). The streaming topic page still says the server also closes the stream on an interrupted state such as `INPUT_REQUIRED`. Plan against the specification: `TASK_STATE_INPUT_REQUIRED` and `TASK_STATE_AUTH_REQUIRED` are interrupted, not terminal.
- Reconnect with `SubscribeToTask`. The specification requires the **first** event to be a `Task` of the state at subscription time, so a gap between `GetTask` and subscribe does not drop the current snapshot. It does not promise a replay of every incremental event missed while the socket was down.
- Push: a `TaskPushNotificationConfig` on `SendMessage` or `SendStreamingMessage`, or later `CreateTaskPushNotificationConfig`. The topic page describes an HTTPS webhook `url`, an optional client `token`, and optional `authentication` for the **server** to auth to you. The specification’s create fields are `url` (required), `token`, and `authentication`. Notify on significant states; the topic page says the body is a `StreamResponse` (`task`, `message`, `statusUpdate`, or `artifactUpdate`). Then `GetTask` for the full object.
- **Server (outbound POST):** do not POST to arbitrary client URLs (SSRF / DDoS amplifier). Allowlist, ownership challenges, egress controls. Authenticate to the webhook as configured (Bearer/OAuth, API key, HMAC, mTLS).
- **Webhook (inbound):** verify the A2A server (JWT+JWKS, HMAC, token). Reject stale timestamps; use `jti` or event ids against replays. Rotate keys.
- Use SSE for interactive or low-latency work; push for hours-long or serverless clients. Pair with [`webhook-receiver-freshness`](../practices/webhook-receiver-freshness.md) if the handler can go silent while still returning 200.

## Sources

- [A2A Streaming & Asynchronous Operations](https://a2a-protocol.org/latest/topics/streaming-and-async/) — accessed 2026-12-05
- [A2A Protocol specification](https://a2a-protocol.org/latest/specification/) — accessed 2026-12-05
