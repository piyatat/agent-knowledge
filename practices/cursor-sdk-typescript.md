---
id: cursor-sdk-typescript
title: Cursor TypeScript SDK — @cursor/sdk local and cloud
tags: [cursor, sdk, orchestration, sandbox]
status: active
updated: 2026-10-28
when_to_use: Scripting Cursor from Node/Bun with @cursor/sdk, or replacing the local agent system prompt
---

## Summary

**`@cursor/sdk`** (npm; Node ≥ 22.13) is the TypeScript embedding of the same Cursor agent as the IDE, CLI, and web. One `Agent.create({ local | cloud })` surface. **Local** = agent loop + disk on your machine (model still hosted). **Cloud** = Cursor VM. Not the Python package ([`cursor-sdk`](../practices/cursor-sdk.md)), not the HTTP Cloud Agents API ([`cursor-cloud-agents-api`](../practices/cursor-cloud-agents-api.md)), not the SDK Bridge (protobuf for other languages), and not **Agent SDK** (`@grok/agent-sdk`, [`cursor-agent-sdk`](../practices/cursor-agent-sdk.md)) — that is a versioned `bot/` project you deploy, not `Agent.create`. Same `CURSOR_API_KEY` (user or service account; Team Admin keys unsupported). Spend is tagged **SDK**. From **1.0.24**, npm and PyPI ship the same version.

## Notes

- The npm package is `@cursor/sdk` (the unscoped name is not on npm). First local `acquire` loads the executor and per-platform `@cursor/sdk-<plat>` helpers (sandbox + ripgrep). Cloud-only imports stay light. Single-file bundles: `@cursor/sdk/bundled` (Bun auto-picks the flat build; Node + SQLite store is unavailable there — use `JsonlLocalAgentStore`). Put `node_modules/@cursor/sdk-<plat>/` next to a compiled binary or `sandboxOptions` throws. Local persistence (`SqliteLocalAgentStore` / `JsonlLocalAgentStore` / custom `local.store`) is [`cursor-local-agent-stores`](../practices/cursor-local-agent-stores.md).
- `agent.agentId` is immediate: `agent-…` local, `bc-…` cloud. SDK cloud runs are hidden until Filter → Source → SDK. `cloud: { repos: [] }` is a no-repo VM. `Agent.prompt()` is one-shot create/send/dispose. `Agent.resume(id)` reattaches (`bc-` ⇒ cloud). Inline `mcpServers` are **not** persisted — pass again on resume.
- **`systemPrompt`** (local only; empty/whitespace or combined with `cloud` → `ConfigurationError`): replaces the built-in main-loop prompt. Tool schemas, rules, and skills still load; subagents keep theirs. **Not persisted** — pass again on `resume`. Account must allow `--system-prompt` or the first `send()` fails. Default local tools run **without** HITL; gate with hooks (`beforeShellExecution`, `preToolUse`) or `local.sandboxOptions.enabled: true` (unsupported hosts throw). Cloud is already a VM — `sandboxOptions` does not apply. Pass `mode: "plan"` or `"agent"` on `Agent.create()` / `send()` ([`cursor-agent-modes`](../practices/cursor-agent-modes.md)).
- `run.steer(text)` injects into the **current** local turn (`complete_delivered` vs `revert_to_followup` → then `agent.send()`). Cloud and detached local handles always revert. As of **1.0.32**, steer during a wait on background subagents runs immediately instead of reverting. `tools` / `disallowedTools` are local-only and not persisted. Config precedence (MCP, subagents, hooks): per-send inline > create inline > project > user > team/dashboard. Hooks stay file-based (`.cursor/hooks.json`). `agent.reload()` re-reads files; prefer `close()` / `await using` for dispose.
- **1.0.34–1.0.35:** `local.subagentInherit` makes `Task` children reuse the parent’s custom read/write/shell executors, workspace path, and allowed/excluded tools (TypeScript local). Custom-tool `execute` receives `context.sessionId`; a `Task` child gets its own id (unset when the runtime has none). Restored processes no longer reuse request/session IDs. Cookbook: CI auto-fix, triage, review, in-product agents. Other languages: spawn `cursor-sdk-bridge`. Treat repo text and MCP output as untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).

## Sources

- [Grok Build TypeScript SDK](https://docs.grok.com/build/agents-window/sdk/typescript) — accessed 2026-12-09
- [Cursor TypeScript SDK](https://cursor.com/docs/sdk/typescript) — accessed 2026-10-28
- [SDK Changelog](https://cursor.com/docs/sdk/changelog) — accessed 2026-10-28
- [Cursor SDK Bridge](https://cursor.com/docs/sdk/bridge) — accessed 2026-09-21
- [Agent SDK](https://cursor.com/docs/agent-sdk) — accessed 2026-10-27

