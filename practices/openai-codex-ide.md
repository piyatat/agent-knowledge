---
id: openai-codex-ide
title: Codex IDE extension — VS Code, Cursor, JetBrains, Xcode
tags: [openai, ux, cli, orchestration]
status: active
updated: 2026-09-28
when_to_use: Installing Codex beside the editor, choosing Agent Host vs the Codex extension, or local IDE chat vs Codex cloud handoff
---

## Summary

The **Codex IDE extension** runs the same coding agent as the CLI, with open files and selections already in context. VS Code / Cursor / Windsurf share one extension; JetBrains and Xcode have their own integrations. Agent behavior comes from `~/.codex/config.toml` (shared with CLI). Not Copilot IDE agent mode ([`github-copilot-ide-agent`](../practices/github-copilot-ide-agent.md)) and not Cursor’s built-in Agent.

## Notes

- Install from the VS Code Marketplace (or the Cursor/Windsurf builds). Sidebar: Codex icon, or Command Palette **Codex: Open Codex Sidebar**. Sign in with ChatGPT (Plus/Pro/Business/Edu/Enterprise usage) or an API key. JetBrains: AI Chat → Codex (ChatGPT, API key, or JetBrains AI). Xcode: coding assistant → choose Codex. Create Git checkpoints before/after a task so you can revert.
- Two settings layers: `config.toml` for model, approvals, sandbox, MCP ([`openai-codex-mcp`](../practices/openai-codex-mcp.md), [`openai-codex-sandbox`](../practices/openai-codex-sandbox.md)); editor `chatgpt.*` keys for UI (`openOnStartup`, `followUpQueueMode` queue vs steer, `reviewDelivery` inline vs detached, Windows `runCodexInWindowsSubsystemForLinux`). Do not put `chatgpt.*` in `config.toml`. `chatgpt.cliExecutable` is for CLI developers only.
- Local vs cloud: keep short edits in the IDE; connect **Codex web** when the task needs a longer cloud environment ([`openai-codex-cloud-environments`](../practices/openai-codex-cloud-environments.md)). ChatGPT desktop can share the same project chats when IDE context is on. Review diffs in place; `/review` follows `chatgpt.reviewDelivery`.
- VS Code **Agent Host** Codex (experimental, 1.138+): `chat.agentHost.codexAgent.enabled` — only one Codex implementation per window. Sign in with **Copilot Pro+** and/or **ChatGPT** and switch providers from the model picker without losing the thread; continue the same session in the ChatGPT app. Idle Codex quick chats can attach a folder or worktree and keep history/model/permissions. Importing Claude/Cursor setup is [`openai-codex-import`](../practices/openai-codex-import.md).
- Windows: native sandbox by default; flip WSL2 when the repo/toolchain is Linux-native (reloads the editor). JetBrains/VS Code-compatible editors run on macOS, Windows, and Linux. Subagent visibility in the IDE extension is still catching up to app/CLI ([`openai-codex-subagents`](../practices/openai-codex-subagents.md)).

## Sources

- [IDE extension (Codex)](https://developers.openai.com/codex/ide) — accessed 2026-09-19
- [Settings (Codex IDE)](https://developers.openai.com/codex/ide/settings) — accessed 2026-09-19
- [Commands (Codex IDE)](https://developers.openai.com/codex/ide/commands) — accessed 2026-09-19
- [Choose and use an agent harness](https://code.visualstudio.com/docs/agents/run/agent-harnesses) — accessed 2026-09-28
- [Visual Studio Code 1.138](https://code.visualstudio.com/updates/v1_138) — accessed 2026-09-28
