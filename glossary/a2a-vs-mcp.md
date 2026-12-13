---
id: a2a-vs-mcp
title: A2A vs MCP vs ACP vs AHP — four different agent wires
tags: [a2a, mcp, acp, ahp, glossary, orchestration]
status: active
updated: 2026-12-13
when_to_use: Choosing protocols for tools vs peer agents vs IDE↔agent embedding vs multi-client session hosts, including which ACP is meant
---

## Summary

**MCP** connects an agent to tools and data. **A2A** lets opaque agents discover each other and collaborate on long-running tasks. **ACP** connects an IDE/UI client to a coding-agent **subprocess**. **AHP** connects one or more clients to a **sessions host** that outlives any window. They stack; they are not competitors.

## Notes

- MCP: model/tool primitives (`tools`, `resources`, `prompts`); typically one agent + many integrations. The server-concepts page read 2026-12-13 still lists those three, and tool arguments are JSON Schema ([`json-schema`](../practices/json-schema.md)).
- A2A: the specification site's latest released version is **1.0.0**. Clients send `A2A-Version` as major.minor (`1.0`); a patch such as 1.0.1 does not change that negotiation. An agent card lists `supportedInterfaces` with `protocolBinding` `JSONRPC`, `GRPC`, or `HTTP+JSON`. Public discovery is `/.well-known/agent-card.json` only. Task lifecycle, streaming, and push are unchanged at this level.
- ACP: JSON-RPC over stdio between editor and agent — `initialize`, `session/prompt`, client-side fs/terminal/permissions. **v2 is Preview** (2026-11-20), not frozen, and it does not use JSON-RPC batches. Streamable HTTP is still an RFD. The Grok Build CLI starts this wire as `grok agent stdio` and the documented example still sends `protocolVersion` 1. See [`agent-client-protocol-acp`](../glossary/agent-client-protocol-acp.md). This ACP is **Agent Client Protocol**. IBM’s **Agent Communication Protocol** (BeeAI, `i-am-bee/acp`) merged into A2A in August 2025; the GitHub API still reported that repository archived on 2026-12-13. Do not implement it for new peers ([`a2a-aaif-governance`](../glossary/a2a-aaif-governance.md), [`agent-to-agent-a2a-protocol`](../practices/agent-to-agent-a2a-protocol.md)).
- AHP: JSON-RPC between a persistent host and one or more clients. Spec **1.1.0**. Every message carries a channel URI (`ahp-root://`, `ahp-session:`, `ahp-chat:`, and others); each channel has its own state tree, snapshot, and reducers. Remote clients use WebSocket. The agent can keep running with no client. VS Code Agent Host is the first-party implementation ([`agent-host-protocol-ahp`](../glossary/agent-host-protocol-ahp.md)).
- Use MCP when the agent must call APIs, files, or DBs; A2A when one agent should **delegate to another agent** without sharing internals; ACP when a host app should drive a coding agent the user already chose; AHP when several UIs must share one live session.
- Common production shape: Agents window speaks AHP to the host; an adapter inside the host may still speak ACP to a CLI agent; that agent uses MCP for tools; orchestrators speak A2A to peer specialists.
- Do not expose secrets or full tool surfaces inside A2A Agent Cards — advertise capabilities and auth schemes, not credentials.

## Sources

- [A2A specification](https://a2a-protocol.org/latest/specification/) — accessed 2026-12-13
- [MCP server concepts](https://modelcontextprotocol.io/docs/learn/server-concepts) — accessed 2026-12-13
- [ACP v2 preview](https://agentclientprotocol.com/announcements/acp-v2-preview) — accessed 2026-12-13
- [ACP v2 transports](https://agentclientprotocol.com/protocol/v2/transports) — accessed 2026-12-13
- [Grok Build headless and ACP](https://cursor.com/docs/cli/acp) — accessed 2026-12-13
- [ACP joins A2A (LF AI & Data)](https://lfaidata.foundation/communityblog/2025/08/29/acp-joins-forces-with-a2a-under-the-linux-foundations-lf-ai-data/) — accessed 2026-11-15
- [i-am-bee/acp (archived)](https://github.com/i-am-bee/ACP) — accessed 2026-12-13
- [What is the Agent Host Protocol?](https://microsoft.github.io/agent-host-protocol/guide/what-is-ahp) — accessed 2026-12-13
- [VS Code Agent Host architecture](https://code.visualstudio.com/docs/agents/concepts/agent-host) — accessed 2026-12-10
