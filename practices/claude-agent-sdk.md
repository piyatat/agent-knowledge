---
id: claude-agent-sdk
title: Claude Agent SDK — Claude Code loop as a library
tags: [sdk, orchestration, permissions, mcp]
status: active
updated: 2026-12-18
when_to_use: Embedding Claude Code’s tool loop in a Python or TypeScript app you run, instead of the CLI, the Messages API, or hosted Managed Agents
---

## Summary

The **Claude Agent SDK** (`query()` / `ClaudeSDKClient`) is Claude Code’s tool loop, harness, and context management as a Python or TypeScript library. It runs the Claude Code binary. It is not the Anthropic Client SDK (you own the tool loop) and not Managed Agents (hosted REST and a sandbox). Other languages should subprocess the CLI with `-p` and `--output-format json`. On 2026-12-18 the TypeScript releases page listed **v0.3.352** (parity with Claude Code **2.1.352**, published 2026-12-17). The Python releases page listed **v0.2.199** the same day.

## Notes

- Built-ins include file read, write, and edit, Bash, Glob, Grep, WebSearch, WebFetch, and AskUserQuestion. Also hooks, subagents, MCP, sessions (resume/fork), and filesystem skills, commands, and memory from `.claude/` and `~/.claude/`. Disable project settings with `settingSources` / `setting_sources` when the checkout must not load.
- Custom tools: `@tool` / `tool()` plus `create_sdk_mcp_server` / `createSdkMcpServer` (in-process). Names become `mcp__{server}__{tool}` and must be listed in `allowedTools` to skip prompts. External MCP still works. TypeScript **0.3.327** ignores a `createSdkMcpServer()` entry nested in an agent’s `mcpServers` ([`claude-agent-sdk-rejected-options`](../failure-modes/claude-agent-sdk-rejected-options.md)).
- Permissions, from the permissions page on 2026-12-18: hooks, then deny, then ask, then mode, then allow, then `canUseTool`. Bare `disallowed_tools=["Bash"]` hides Bash. `Bash(rm *)` leaves it visible but blocks matches. `bypassPermissions` still honors deny, ask, and hooks, and does **not** get constrained by `allowed_tools`. Pair `allowedTools` with `dontAsk` for a hard surface. `plan` sends file-tool edits to `canUseTool` even when an allow rule matches. The current page says `acceptEdits` auto-approves file edits and filesystem operations such as `mkdir`, `rm`, and `mv` inside the working directories. With Claude Code **2.1.302** or later, a session starts in `default` unless a mode is set.
- Subagents inherit `plan`, `acceptEdits`, `auto`, or `bypassPermissions` from the parent. A child cannot loosen the parent. Do not ship third-party products on claude.ai login; use API keys. Brand as “Claude Agent,” not “Claude Code.”
- `PreToolUse` is the gate that still runs when a later step would auto-approve. A `canUseTool` callback is skipped for auto-approved tools. The SDK warns `CLAUDE_SDK_CAN_USE_TOOL_SHADOWED` when that is likely.
- **Hook `onFailure`:** the matcher default is `"continue"` (fail-open). Set `onFailure: "block"` (Python `on_failure="block"`) so a failed callback blocks. Requires TypeScript **v0.3.317+** or Python **v0.2.177+**. Returning nothing also counts as failure under `"block"`. `Stop`, `SubagentStop`, `TaskCompleted`, and `TeammateIdle` ignore the option. Details: [`claude-code-hooks`](../practices/claude-code-hooks.md).
- **SDK plugins:** `options.plugins` takes `{ type: "local", path }` only. The path is the plugin root. Missing paths are skipped silently. Authoring stays in [`claude-code-plugins`](../practices/claude-code-plugins.md).
- **TypeScript v0.3.328** (2026-11-19): `resume` and `continue` still run a hook-deferred tool unless `CLAUDE_CODE_DISABLE_DEFERRED_TOOL_RESUME` is set in the SDK `env` option. Settings cannot set that variable ([`claude-agent-sdk-deferred-resume`](../failure-modes/claude-agent-sdk-deferred-resume.md)).
- **TypeScript v0.3.347** (2026-12-14, breaking): a read-only or `acceptEdits` Bash command that contains `$`, brackets, comments, assignments, newlines, or non-ASCII letters goes to `canUseTool`. `dontAsk`, or no callback, denies it ([`claude-agent-sdk-bash-permission`](../failure-modes/claude-agent-sdk-bash-permission.md)).
- **TypeScript v0.3.349** (2026-12-16): `query()`, `startup()`, and `prewarm()` copy the options a session is sent. Later changes to those objects are not sent. A `PreToolUse` deferral is refused when a non-streamed response also holds other tool calls.
- **TypeScript v0.3.352** (2026-12-17): `result` previously could hold only the last text block, or nothing when the reply ended in thinking; this release fixes that. Resumed sessions could lose earlier conversation. `setMcpServers()` now refuses a server whose `type` is empty or null. Fast mode is available for Claude models on Google Cloud when the session passes `fastMode` in settings.
- **Python v0.2.194** (changelog): `wait_for_background_agents` keeps `receive_response()` reading after a result while background subagents are still running. Without it, that background work can be lost on disconnect. `ask_when_auto_mode_cannot_check` is off by default.

## Sources

- [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview) — accessed 2026-12-18
- [Give Claude custom tools](https://code.claude.com/docs/en/agent-sdk/custom-tools) — accessed 2026-12-18
- [Configure permissions (Agent SDK)](https://code.claude.com/docs/en/agent-sdk/permissions) — accessed 2026-12-18
- [Agent SDK hooks](https://code.claude.com/docs/en/agent-sdk/hooks) — accessed 2026-12-18
- [claude-agent-sdk-typescript releases](https://github.com/anthropics/claude-agent-sdk-typescript/releases) — accessed 2026-12-18
- [claude-agent-sdk-typescript v0.3.352](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.352) — accessed 2026-12-18
- [claude-agent-sdk-typescript v0.3.349](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.349) — accessed 2026-12-18
- [claude-agent-sdk-typescript v0.3.347](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.347) — accessed 2026-12-18
- [claude-agent-sdk-typescript v0.3.328](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.328) — accessed 2026-12-18
- [claude-agent-sdk-python releases](https://github.com/anthropics/claude-agent-sdk-python/releases) — accessed 2026-12-18
- [Python SDK changelog](https://github.com/anthropics/claude-agent-sdk-python/blob/main/CHANGELOG.md) — accessed 2026-12-18
