---
id: mastra
title: Mastra — TypeScript agents and workflows
kind: tool
tags: [mastra, sdk, orchestration, mcp]
status: active
updated: 2026-12-13
when_to_use: Building a TypeScript agent in Mastra that can suspend a tool call for approval, where production RBAC, FGA, and Agent Builder need an enterprise license
---

## Summary

**Mastra** is a TypeScript framework for agents and workflows. The installation page is `links.get`. Pass models as `provider/model` strings; the process needs that provider's key (`OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GOOGLE_API_KEY`). Code outside `ee/` directories is Apache-2.0. Production RBAC, fine-grained authorization, Agent Builder, and a Studio sign-in screen that uses a third-party provider need an enterprise license. Authentication on API routes does not. It is not LangGraph ([`langgraph`](../practices/langgraph.md)) and not Google ADK ([`google-adk`](../practices/google-adk.md)).

## Notes

- **Tools and approval.** Define tools with `createTool()`. `requireApproval: true` on a tool, or `requireToolApproval: true` on `stream()` / `generate()`, pauses **before** `execute`. Boolean flags combine with OR. A tool-level `requireApproval` function replaces that combined result for that tool. The stream emits `tool-call-approval`; call `approveToolCall` or `declineToolCall` with the `runId`. `generate()` returns `finishReason: 'suspended'` and continues with `approveToolCallGenerate` or `declineToolCallGenerate`, not the stream methods. If a `requireToolApproval` function throws, Mastra requires approval. A function cannot be stored, so durable and stored agents accept only a boolean and treat a function as "approve every tool call." `suspend()` inside `execute` is a second pause: code after `await suspend(...)` still runs, so return immediately. `requireApproval` does not gate a direct `execute()`, the HTTP execute routes, the client SDK, Studio's tool runner, or the built-in MCP server.
- **MCP.** `@mastra/mcp` speaks revision **2026-07-28** and the 2025 revisions current clients use, over stdio and Streamable HTTP. `MCPClient` can set `requireToolApproval` per server; treat server `annotations` as untrusted. The dev server's built-in endpoint is `/api/mcp` and answers **501** until you install `@mastra/mcp`. It is stateless and accepts only `Authorization: Bearer` (not session cookies or an `apiKey` query). Callers need `mcp:read` to connect and `mcp:execute` to see tools; the default `viewer` role has read and not execute. Each tool also needs the backing HTTP route's permission. Setting `server.mcp.oauth.resource` checks the token `aud` against that exact string, with no trailing-slash alias. Without `resource`, any token the auth provider accepts still works on `/api/mcp`.
- **License.** The license page lists `ee/` paths including `@mastra/core/auth/ee`, `@mastra/core/agent-builder/ee`, and `@mastra/editor/ee`. The Mastra Enterprise License (version 2.0, effective 2026-09-22) allows development and testing; production needs a written agreement and a license key. The key is `MASTRA_LICENSE_KEY` (the older name `MASTRA_EE_LICENSE` is still read). Without a valid key in production, RBAC, FGA, or Agent Builder keeps the server from starting. A Studio sign-in screen backed by a third-party provider is hidden instead, and API-route authentication keeps working.
- **Alternatives.** LangGraph when you want an explicit checkpointed graph in Python or TypeScript. Pydantic AI ([`pydantic-ai`](../practices/pydantic-ai.md)) for a typed Python loop. Strands ([`strands-agents`](../practices/strands-agents.md)) when the loop should sit on Bedrock.
- **Caveats.** An approval flag does nothing until something calls approve or decline, and it does nothing for callers that hit the tool's execute route directly. A browser session cannot call `/api/mcp`. Shipping RBAC, FGA, or Agent Builder into production without a license stops the server.

## Sources

- [Get started](https://mastra.ai/docs/getting-started/installation) — accessed 2026-12-13
- [License](https://mastra.ai/docs/license) — accessed 2026-12-13
- [Human-in-the-loop](https://mastra.ai/docs/agents/human-in-the-loop) — accessed 2026-12-13
- [MCP](https://mastra.ai/docs/connections/mcp) — accessed 2026-12-13
- [Built-in MCP server](https://mastra.ai/docs/server/mcp) — accessed 2026-12-13
- [Mastra Enterprise Edition license](https://github.com/mastra-ai/mastra/blob/HEAD/ee/LICENSE) — accessed 2026-12-13
