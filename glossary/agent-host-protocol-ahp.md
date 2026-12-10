---
id: agent-host-protocol-ahp
title: AHP — Agent Host Protocol (sessions server ↔ clients)
tags: [ahp, glossary, orchestration, interoperability]
status: active
updated: 2026-12-10
when_to_use: Distinguishing AHP 1.1 from ACP, MCP, and A2A, or connecting a UI to a persistent agent-host process
---

## Summary

**AHP** (Agent Host Protocol) **1.1.0** (spec tag 2026-11-12) is the open JSON-RPC contract between a **sessions host** and one or more **clients** (IDE, Agents window, CLI, browser). The host owns agent sessions so they outlive any one editor. Not ACP (IDE to coding-agent subprocess), not MCP (agent to tools), not A2A (agent to agent). The project site points at specification 1.1.0. VS Code's Agent Host is the first-party implementation ([`vscode-agent-host`](../practices/vscode-agent-host.md)).

## Notes

- The guide still describes the 1.0 shape. The host can run as a local utility process (message-port IPC) or a standalone server (`code agent host`, token-gated localhost; `--tunnel` for a dev tunnel). Remote clients use AHP JSON-RPC over **WebSocket**. File edits and commands run **where the host is**. VS Code's Agent Host page, read 2026-12-10, matches that split and says the older Local harness is deprecated, with removal in February 2027.
- Channels are URI-addressed subscriptions: `ahp-root://`, `ahp-session:/…`, `ahp-chat:/…`, `ahp-terminal:/…`, `ahp-changeset:/…`. Every command and notification carries `channel`. Clients get a snapshot, then ordered **actions** through shared **reducers**. Some channels, such as telemetry, have an empty state and only stream notifications. Reconnect replays missed actions or sends a fresh snapshot. Clients may apply their own actions locally, then reconcile the server echo.
- Agent-agnostic adapters map harnesses onto the same session model. Clients may contribute tools; the host routes those calls back, so those tools need the contributing client. The agent can keep a turn going with **no client connected**.
- **1.1.0** adds optional per-chat config so a setting such as tool auto-approval in one chat does not change every chat in the session, and an optional per-chat agent provider gated by `multipleChatProviders`. It also adds experimental windowed flow control, an experimental TCP channel that does not survive a dropped AHP connection, byte-range `resourceRead`, and `authenticate.target` so a token is aimed at one MCP server rather than every consumer that shares a resource and scopes. Clients must accept a snapshot state they do not recognize. Official clients remain TypeScript, Rust, Kotlin, Swift, Go, and .NET.

## Sources

- [What is the Agent Host Protocol?](https://microsoft.github.io/agent-host-protocol/guide/what-is-ahp) — accessed 2026-12-10
- [Agent Host Protocol](https://microsoft.github.io/agent-host-protocol/) — accessed 2026-12-10
- [AHP releases (1.1.0)](https://github.com/microsoft/agent-host-protocol/releases) — accessed 2026-12-10
- [VS Code Agent Host architecture](https://code.visualstudio.com/docs/agents/concepts/agent-host) — accessed 2026-12-10
