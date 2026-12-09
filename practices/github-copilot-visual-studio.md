---
id: github-copilot-visual-studio
title: Copilot in Visual Studio — Agent, Plan, and SDK chat
tags: [github, ux, mcp, orchestration]
status: active
updated: 2026-12-09
when_to_use: Using Copilot Ask, Plan, or Agent in Visual Studio, including the SDK chat that version 18.12 turns on by default
---

## Summary

**Visual Studio** Copilot Chat has **Ask**, **Plan**, and **Agent** modes in the editor. Agent mode (17.14+) edits the solution, runs terminals, and loops on build/test failures. Visual Studio **2026 version 18.12** (10 November 2026) makes the **Copilot SDK** chat the default for eligible accounts. It is the same harness as Copilot CLI and the Copilot app. An explicit choice to disable editor preview features is kept. Turning **Use new Copilot chat experience** off and restarting returns to the previous chat. Not VS Code Agent Host ([`github-copilot-ide-agent`](../practices/github-copilot-ide-agent.md)) and not the Actions cloud agent ([`github-copilot-coding-agent`](../practices/github-copilot-coding-agent.md)).

## Notes

- Prerequisites: Visual Studio **2022 17.14+** (unified Copilot is built-in from 17.10). Enable **Agent mode in the chat pane** under Tools → Options → GitHub → Copilot → Copilot Chat. Enterprise admins can hide it with the Copilot dashboard **Editor preview features** flag.
- Agent: high-level task → tools (built-in, MCP, skills) → keep/undo. MCP tools you add stay off until checked, except a server under a persistently trusted path on 18.13, which starts enabled. Confirmation before non-built-in tools / terminals; Allow can persist per session, solution, or always. Workspace file edits stay inside the solution tree / open directory (exclusions apply); **terminal commands have the VS process’s permissions**. Checkpoints: **Restore** next to a prior prompt (no stepwise undo). VS **2026 18.6+**: multi-file summary diff.
- **Plan agent** (separate mode): read-only explore, clarifying questions, writes markdown under `.copilot/plans/`, then **Implement plan** hands off to Agent. In-session **Planning** (Enable Planning checkbox) is a different scratchpad under `%LOCALAPPDATA%\Temp\VisualStudio\copilot-vs` and is deleted with the session.
- VS-only tools: `find_symbol` (C++, C#, Razor, TypeScript, plus other LSP languages); C++ `get_symbol_call_hierarchy` / `get_symbol_class_hierarchy` with the Desktop C++ workload. Built-in `@debug`, `@profiler`, `@test`, `@vs`. Workspace custom agents stay in the repository `.github\agents` folder. From 18.12, new personal agents are created in `%USERPROFILE%\.copilot\agents`, shared with Copilot CLI. Visual Studio does not move files out of `%USERPROFILE%\.github\agents`; that folder still works if it is set explicitly ([`github-copilot-custom-agents`](../practices/github-copilot-custom-agents.md)). Feature matrix: skills, custom agents, code review, MCP, and bring-your-own-model are present; there is no Edit mode.
- **18.12 chat.** Interactive is one request and a reply. Autopilot keeps going until the agent treats the task as done. Manual and Allow all are separate tool-permission choices. Autopilot together with Manual rejects tools that are not set for automatic approval, instead of waiting for a prompt. Allow all shows a warning. The session stores both modes. A session can point at a working folder that is not the open solution, and Copilot trust is a separate path list from general workspace trust.
- **Bring your own model** is generally available in 18.12, not only the September preview. No GitHub sign-in is required when the endpoint is reachable. One provider can keep several named connections. Custom Endpoint covers OpenAI-compatible hosts, including OpenRouter, and a local LM Studio server. The API format is Completions or Responses for non-Anthropic providers, and Messages for Anthropic. Existing configurations move to Messages for Anthropic and Completions for the others. Provider calls and Agent mode use Visual Studio's proxy. An administrator can turn the feature off; the model picker then has no Add model provider entry. The September preview still required Agent (Preview) and a re-add of Ollama models that had been configured on the old harness.
- **18.13** (8 December 2026) keeps the new chat as the default. When GitHub enterprise settings disable bypassing tool permissions, a local preference cannot turn that bypass back on. MCP servers under a persistently trusted path are enabled without a separate enabled-server entry. An explicit disable still wins. MCP tools can pause for a structured form; dismissing the form declines the request. Cloud-agent handoff from Chat can still open a remote session ([`github-copilot-coding-agent`](../practices/github-copilot-coding-agent.md)). Terminal commands are not a merge gate.

## Sources

- [GitHub Copilot in Visual Studio — September update](https://github.blog/changelog/2026-10-22-github-copilot-in-visual-studio-september-update-2/) — accessed 2026-10-23
- [Visual Studio 2026 release notes](https://learn.microsoft.com/en-us/visualstudio/releases/2026/release-notes) — accessed 2026-12-09
- [Bring Your Own Model is now generally available in Visual Studio](https://devblogs.microsoft.com/visualstudio/bring-your-own-model-is-now-generally-available-in-visual-studio/) — accessed 2026-12-09
- [Use Agent Mode (Visual Studio)](https://learn.microsoft.com/en-us/visualstudio/ide/copilot-agent-mode) — accessed 2026-09-29
- [Get started with GitHub Copilot (Visual Studio)](https://learn.microsoft.com/en-us/visualstudio/ide/visual-studio-github-copilot-get-started) — accessed 2026-09-29
- [Copilot feature matrix](https://docs.github.com/en/copilot/reference/copilot-feature-matrix) — accessed 2026-09-29
- [Installing the Copilot extension](https://docs.github.com/en/copilot/how-tos/set-up/install-copilot-extension) — accessed 2026-12-08
