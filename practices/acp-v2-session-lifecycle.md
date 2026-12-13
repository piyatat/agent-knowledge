---
id: acp-v2-session-lifecycle
title: ACP v2 session and prompt lifecycle (preview)
tags: [acp, session, orchestration, migration]
kind: protocol
status: draft
updated: 2026-12-13
when_to_use: Implementing or migrating an ACP client/agent to protocolVersion 2 session semantics
---

## Summary

ACP **v2 has been in Preview since 2026-11-20**. The announcement says it is ready to build on and not frozen, and that clients should opt in while v1 peers remain common. `session/prompt` **acknowledges** the prompt and its response must include `messageId`. An agent must not reject a prompt only because work is already active. Foreground progress and the stop reason still arrive later as `state_update`. v1 `session/load` is gone; restore with `session/resume`, and a replay ends with `replay_complete`. The Grok Build example still sends `protocolVersion` 1 ([`cursor-acp-extensions`](../practices/cursor-acp-extensions.md)). The session bullets below were checked in detail on 2026-11-15; this pass corrected negotiation and the prompt response from the preview announcement. Client system prompts are a separate, stabilized field ([`acp-client-system-prompt`](../practices/acp-client-system-prompt.md)).

## Notes

- Negotiation: the client sends the latest version it supports. An agent that implements v2 selects the highest version it supports that is less than or equal to that request. If none qualifies, it rejects `initialize` with `-32022` and lists the versions it does support. It must not answer with a version higher than the request. One connection is one version after `initialize`. Request ids are a string or an integer, never `null`. v2 does not use JSON-RPC batches.
- **Auth:** a non-empty `authMethods` list means the agent MUST implement `auth/login` and `auth/logout`. If the list is omitted or empty, clients MUST NOT call either. Session methods may fail with `auth_required` (`-32000`) until auth finishes.
- **Capability:** `session/*` requires `capabilities.session`. An agent that advertises it MUST support `session/resume`. `session/set_config_option` is required when the agent advertises config options. `session/delete` requires `session.delete`. `session/cancel` is a notification and only cancels **foreground** work; it is ignored when the session is not active. An idle `state_update` still ends the foreground turn if background work continues.
- **Lifetime:** a session lasts until the agent discards it. On a connection it is active from a successful `session/new` or `session/resume` until `session/close` or the connection ends. Close does not discard. Resuming a session the agent no longer has fails with **`-32002`**. Resuming one that is already active replaces MCP servers and workspace roots; ongoing work continues. Two connections at once is up to the agent.
- **Replay:** omit `replayFrom` (or send null) and the agent MUST NOT replay history. It still sends a current-state snapshot, which is live sync, not history. `{ "type": "start" }` replays retained history and is inclusive. New sessions default to `idle`. Clients MUST NOT overwrite a state already reported when the `session/new` response arrives. Agents should put `configOptions` and `availableCommands` on that response rather than notifying before it.
- **Lists:** those two fields are the complete lists. Omission or `[]` means none; agents MUST NOT send `null`. The client replaces what it held, including updates that arrived before the response. Later `config_option_update` and `available_commands_update` notifications each replace the whole list.
- **Upserts and paths:** on an upsert, omitting a field leaves it unchanged and `null` clears it. Elsewhere, omit and `null` are equivalent when the schema allows null. File paths are absolute in the agent machine’s native syntax, not URIs. Line numbers are 1-based. `_`-prefixed extension values are implementation-specific.

## Sources

- [ACP v2 preview](https://agentclientprotocol.com/announcements/acp-v2-preview) — accessed 2026-12-13
- [ACP v2 initialization](https://agentclientprotocol.com/protocol/v2/initialization) — accessed 2026-12-13
- [Migrating from ACP v1](https://agentclientprotocol.com/protocol/v2/migration) — accessed 2026-12-13
- [ACP v2 session setup](https://agentclientprotocol.com/protocol/v2/session-setup) — accessed 2026-11-15
- [ACP v2 Proposal (RFD overview)](https://agentclientprotocol.com/rfds/v2/overview) — accessed 2026-10-18
