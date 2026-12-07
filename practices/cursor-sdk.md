---
id: cursor-sdk
title: Cursor Python SDK — local and cloud Agent.create
tags: [cursor, sdk, cli, orchestration]
status: active
updated: 2026-12-07
when_to_use: Scripting the same Cursor agent from Python (local cwd or Cloud VM) instead of the CLI or editor
---

## Summary

The Python package is still named `cursor-sdk` (module `cursor_sdk`). The Python SDK page says it scripts the Grok Build agent, and that the package name, `CursorClient`, and `CURSOR_API_KEY` stay as published because existing code uses them. `cursor.com/docs/sdk/python` redirects to that page. It is one interface for the **local** agent (your disk) and **cloud** agents (hosted VMs). TypeScript equivalent is `@cursor/sdk` ([`cursor-sdk-typescript`](../practices/cursor-sdk-typescript.md)). Not a chat-completions API and not the HTTP Cloud Agents API ([`cursor-cloud-agents-api`](../practices/cursor-cloud-agents-api.md)). Auth is `CURSOR_API_KEY` (user or service account; Team Admin keys are not supported yet). Spend appears under the SDK tag.

## Notes

- `Agent.create(..., local=LocalAgentOptions(cwd=...))` vs `cloud=CloudAgentOptions(repos=[CloudRepository(...)])`. Omit `cloud` → local. `agent.agent_id` is immediate: `agent-…` local, `bc-…` cloud. SDK-started cloud agents are hidden from the default agents list until you filter Source → SDK.
- Cloud extras: `auto_create_pr`, `env_vars` (encrypted, deleted with the agent; names must not start with `CURSOR_`; cannot combine with a caller-supplied `agent_id`), caller `metadata` tags ([`cursor-cloud-agent-metadata`](../practices/cursor-cloud-agent-metadata.md)). Empty `repos=[]` is a no-repo VM (account must allow it; repo-scoped keys cannot create these).
- Async: `AsyncClient` / `AsyncAgent` only — no global async default; do not mix sync and async in one path. `AsyncClient.launch_bridge(workspace=...)` owns the event loop’s bridge.
- Router: model id `auto-smart` + required `optimize_for` (`cost` / `balanced` / `intelligence`). Teams/Enterprise; admins can hide it. Discover via `Cursor.models.list()` — do not hard-code availability. Product copy says “Balance”; the wire value is `balanced`.
- Same Privacy Mode and request-pool rules as IDE/Cloud Agents. For in-VM id/owner/turn, the cloud agent reads the Unix-socket metadata API — not `CloudAgentOptions.metadata`. CLI remains `agent` ([`cursor-cli-headless`](../practices/cursor-cli-headless.md)); this package is the Python embedding. Other languages: SDK Bridge ([`cursor-sdk-typescript`](../practices/cursor-sdk-typescript.md)).

## Sources

- [Grok Build Python SDK](https://docs.grok.com/build/agents-window/sdk/python) — accessed 2026-12-07
- [Cursor TypeScript SDK](https://cursor.com/docs/sdk/typescript) — accessed 2026-09-21
- [Agent metadata](https://cursor.com/docs/cloud-agent/metadata) — accessed 2026-08-29
- [Using Headless CLI](https://cursor.com/docs/cli/headless) — accessed 2026-08-29
