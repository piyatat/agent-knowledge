---
id: openai-codex-ide
title: Codex IDE extension — VS Code, Cursor, JetBrains, Xcode
tags: [openai, ux, cli, orchestration]
status: active
updated: 2026-12-08
when_to_use: Installing Codex beside the editor, choosing Agent Host vs the Codex extension, or local IDE chat vs Codex cloud handoff
---

## Summary

The **Codex IDE extension** runs the same coding agent as the CLI, with open files and selections already in context. VS Code, Cursor, and Windsurf share one extension; JetBrains and Xcode have their own integrations. Agent behavior comes from `~/.codex/config.toml` (shared with CLI). `developers.openai.com/codex/ide` redirects to the ChatGPT Learn page. Not Copilot IDE agent mode ([`github-copilot-ide-agent`](../practices/github-copilot-ide-agent.md)) and not Cursor’s built-in Agent.

## Notes

- Install from the IDE page (`links.get`): VS Code and compatible editors use the Codex extension; Xcode and JetBrains have their own entry points. Sidebar: Codex icon, or Command Palette **Codex: Open Codex Sidebar**. Xcode: coding assistant → new chat → Codex. JetBrains: AI Chat → Codex. Create Git checkpoints before and after a task so you can revert.
- Two settings layers: `config.toml` for model, approvals, sandbox, and MCP ([`openai-codex-mcp`](../practices/openai-codex-mcp.md), [`openai-codex-sandbox`](../practices/openai-codex-sandbox.md)); editor `chatgpt.*` keys for UI. Documented defaults include `openOnStartup` false, `followUpQueueMode` `queue` (the legacy `interrupt` value is treated as `steer`), `reviewDelivery` `inline`, and Windows `runCodexInWindowsSubsystemForLinux` false (changing it reloads the editor). `chatgpt.cliExecutable` is for CLI developers only. Do not put `chatgpt.*` in `config.toml`. Open the gear in the Codex sidebar, then Codex Settings, or open `config.toml` from there.
- Local vs cloud: keep short edits in the IDE; connect **Codex web** when the task needs a longer cloud environment ([`openai-codex-cloud-environments`](../practices/openai-codex-cloud-environments.md)). When the ChatGPT desktop app and the IDE extension are open on the same project, they share active chats. Turn IDE context on in the app composer to include files open in the editor. `/review` follows `chatgpt.reviewDelivery` (inline in the current chat, or a detached review chat).
- VS Code **Agent Host** Codex is still experimental, and the harness page no longer pins it to a VS Code version. `chat.agentHost.codexAgent.enabled` shows Codex in the Agents window **without** the extension. `chat.editor.codex.preferAgentHost` also puts that integration in the Chat view; only one Codex implementation appears per window, and the editor asks for a restart. Enterprise-managed settings disable it unless an administrator allows it. Signing in to ChatGPT, or setting the user flag, does not override that. Copilot-backed models need **Copilot Pro+**. A free ChatGPT account is enough for ChatGPT-backed models. With both signed in, the model picker groups by provider and saves the choice with the session. Importing Claude or Cursor setup is [`openai-codex-import`](../practices/openai-codex-import.md).

## Sources

- [Codex IDE extension](https://learn.chatgpt.com/docs/codex/ide) — accessed 2026-12-08
- [Developer settings (IDE)](https://learn.chatgpt.com/docs/developer-settings?surface=ide) — accessed 2026-12-08
- [Choose and use an agent harness](https://code.visualstudio.com/docs/agents/run/agent-harnesses) — accessed 2026-12-08
