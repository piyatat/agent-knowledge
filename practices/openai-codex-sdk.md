---
id: openai-codex-sdk
title: OpenAI Codex SDK — coding threads vs Agents SDK
tags: [sdk, openai, orchestration, sandbox]
status: active
updated: 2026-12-05
when_to_use: Driving Codex CLI/app-server from TypeScript or Python instead of openai-agents or a raw Responses loop
---

## Summary

The **Codex SDK** controls the Codex coding agent (CLI / IDE / cloud) as **threads**: start, run, resume. It is not the Agents SDK (generic Agent + Runner on the Responses API) and not Cursor/Claude Code’s loop. The install page is the Codex SDK guide. Use this SDK for coding-focused automation; if Codex is one specialist in a larger graph, orchestrate elsewhere. The `codex mcp-server` command and the standalone `codex-mcp-server` binary have been **removed**; existing integrations use the app server.

## Notes

- TypeScript package: `@openai/codex-sdk` (Node 18+, server-side). `new Codex()` → `startThread()` → `thread.run(prompt)`. Call `run` again on the same thread, or `resumeThread(threadId)` for a past one. Custom IDE/product clients that own auth, history, approvals, and streamed events should speak **app-server JSON-RPC** ([`openai-codex-app-server`](../practices/openai-codex-app-server.md)), not this SDK.
- Python package: `openai-codex` (3.10+). The install page says a plain install is the latest stable release; a prerelease is a separate opt-in. Talks to the local Codex **app-server** over JSON-RPC. Published wheels pin a Codex CLI runtime — override only with `CodexConfig(codex_bin=...)`. `with Codex() as codex:` then `thread_start(...)` / `thread.run(...)`. Resume with `thread_resume`. `AsyncCodex` for async apps. Pass another system’s text as an `ExternalMessage` so Codex treats it as tool output, below user and developer instructions.
- Sandbox presets on `thread_start` / later `run`/`turn`: `Sandbox.read_only`, `Sandbox.workspace_write` (workspace + configured writable roots), `Sandbox.full_access`. Omitting `sandbox=` uses app-server default. A sandbox passed to `run`/`turn` sticks for later turns on that thread.
- Do not start integrations on the removed MCP server command. Security scans with structured findings are a separate Codex Security TypeScript SDK (beta access).
- Pair with [`openai-agents-sdk`](../practices/openai-agents-sdk.md) when you need handoffs/guardrails around a coding specialist; pair with [`claude-agent-sdk`](../practices/claude-agent-sdk.md) / [`cursor-sdk`](../practices/cursor-sdk.md) when the host should be those products instead.

## Sources

- [Codex SDK](https://learn.chatgpt.com/docs/codex-sdk) — accessed 2026-12-05
- [Codex SDK (developers.openai.com)](https://developers.openai.com/codex/sdk) — accessed 2026-12-05
- [Codex App Server](https://learn.chatgpt.com/docs/app-server) — accessed 2026-09-02

