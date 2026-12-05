---
id: a2a-task-lifecycle
title: A2A Task vs Message, contextId, and artifacts
tags: [a2a, orchestration, durability, ux]
status: active
updated: 2026-12-05
when_to_use: Implementing A2A SendMessage results (Message vs Task) or continuing work after a terminal task
---

## Summary

A2A replies are a stateless **Message** or a stateful **Task**. The specification page still labels the latest release **1.0.0**. Tasks move through interrupted states (`TASK_STATE_INPUT_REQUIRED`, `TASK_STATE_AUTH_REQUIRED`) and terminal states (`TASK_STATE_COMPLETED`, `TASK_STATE_CANCELED`, `TASK_STATE_REJECTED`, `TASK_STATE_FAILED`). A terminal task cannot restart. A refinement is a **new** task in the same `contextId`.

## Notes

- **Message:** one turn. The specification’s role values are `ROLE_USER` and `ROLE_AGENT`. The life-of-a-task example still sends `"role": "user"` next to `TASK_STATE_COMPLETED`; plan the wire against the specification. Parts hold exactly one of `text`, `raw` (base64 in JSON), `url`, or `data`, plus optional `filename` and `mediaType`. **Task:** id, `status.state`, optional `history`, and **artifacts** (`artifactId` plus parts).
- A server message must include `contextId`, and `taskId` only if a task exists. On a client message both are optional. If both are set they must match. `taskId` alone lets the server infer `contextId`.
- First reply mints `contextId` (and `taskId` if a task). Later messages reuse `contextId`. Attach `taskId` only to continue a **non-terminal** task. After a terminal state, send a new task and hint with `referenceTaskIds`. `SubscribeToTask` on an already-terminal task is `UnsupportedOperationError` ([`a2a-streaming-async`](../practices/a2a-streaming-async.md)).
- Message-only agents always return messages. Task-generating agents always return tasks, and once a task is complete no further message is sent to it. Hybrid agents use messages to scope work; once a task exists they return only tasks, and a completed task accepts no more messages.
- `contextId` groups concurrent tasks (flight, hotel, activity). Artifact version history is **not** part of the specification: the client keeps it. Servers should reuse the artifact `name` on a refinement and mint a new `artifactId`. If the target artifact is ambiguous, return `TASK_STATE_INPUT_REQUIRED`.
- Do not restart a completed task. That mapping of inputs to artifacts is the audit unit.

## Sources

- [A2A Life of a Task](https://a2a-protocol.org/latest/topics/life-of-a-task/) — accessed 2026-12-05
- [A2A Protocol specification](https://a2a-protocol.org/latest/specification/) — accessed 2026-12-05
