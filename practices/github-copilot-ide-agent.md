---
id: github-copilot-ide-agent
title: GitHub Copilot IDE agent mode vs cloud agent
tags: [github, orchestration, ux, permissions]
status: active
updated: 2026-10-06
when_to_use: Using Copilot Chat Agent/Plan/Ask in an IDE, choosing Agent Host vs cloud agent, or setting Assisted permissions
---

## Summary

**IDE agent mode** (VS Code, JetBrains, Visual Studio, …) lets Copilot pick files, stream edits, run terminal commands, and iterate **in your local workspace**. In current VS Code Stable, many of those sessions run in a dedicated **Agent Host** process over AHP ([`agent-host-protocol-ahp`](../glossary/agent-host-protocol-ahp.md)), so the session can outlive the window. **Cloud agent** is a separate Actions-hosted job ([`github-copilot-coding-agent`](../practices/github-copilot-coding-agent.md)). Org policy can hide the Agent option. Each agent-mode prompt consumes GitHub AI credits. VS Code can also run Claude/Codex harnesses or pick **Cloud** as a session target ([`vscode-agent-harnesses`](../practices/vscode-agent-harnesses.md)).

## Notes

- VS Code Chat agents dropdown: **Agent** (autonomous local edits + tools/MCP), **Plan** (implementation plan; Start Implementation / Open in Editor hand off to Agent), **Ask** (answers, no autonomous multi-file loop). JetBrains/VS also document **Edit** (you pick the file set, accept per turn) vs Agent. Visual Studio 2022 17.14+ / 2026 Agent (Preview) is [`github-copilot-visual-studio`](../practices/github-copilot-visual-studio.md). Xcode and Eclipse agent dropdowns are [`github-copilot-xcode-eclipse`](../practices/github-copilot-xcode-eclipse.md) (no Agent Host). Official **feature matrix** (preview) lists skills/checkpoints/review/MCP per IDE — do not assume VS Code parity. Not Cursor’s four modes ([`cursor-agent-modes`](../practices/cursor-agent-modes.md)).
- Agent Host vs extension host: host sessions apply edits to the session folder/worktree (review, then commit/merge/discard). Extension-host sessions still use keep/undo pending edits. Shared multi-window sessions, multiple chats, quick chats, remote/Dev Container hosts, and Assisted permissions are Agent Host–only. Autopilot is an **agent mode** on the host and a **permission level** on the extension host. Existing extension-host sessions stay there. Assisted details (LLM judge, `chat.assistedPermissions.enabled`, vs Allow all): [`vscode-assisted-permissions`](../practices/vscode-assisted-permissions.md).
- Subagents: enable `runSubagent` in the tools picker (and in custom-agent `tools` frontmatter). Same model/tools as the parent; **cannot nest**; no mid-run user pauses; result returns to the main chat. Invoke automatically (description match), by name, or `#runSubagent`. Custom agents: [`github-copilot-custom-agents`](../practices/github-copilot-custom-agents.md).
- Spaces MCP tools work **only in Agent mode** ([`github-copilot-spaces`](../practices/github-copilot-spaces.md)). Cloud-agent “Delegate this task” / `/delegate` from the same Chat box starts the **remote** agent (may offer to push local changes first) — do not confuse the two buttons. Local Dev Container sessions put the host **inside** the container ([`github-copilot-dev-containers`](../practices/github-copilot-dev-containers.md)).
- CLI `copilot` is another local surface ([`github-copilot-cli`](../practices/github-copilot-cli.md)). VS Code can **discover** recent Copilot CLI / Copilot app sessions and continue them after Agent Host adopts the first message ([`vscode-external-sessions`](../practices/vscode-external-sessions.md)). Treat issue text and MCP results as untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)). Do not use IDE agent mode as a merge gate.
- VS Code **1.136–1.140** (Sept 2026; changelog 2026-10-01): Agents window can schedule automations ([`vscode-agent-automations`](../practices/vscode-agent-automations.md)), enable **Agent Merge** on an active session ([`github-copilot-agent-merge`](../practices/github-copilot-agent-merge.md)), open a PR form from Copilot/Claude/Codex sessions, start Dev Container sessions from a local or remote folder (SSH/Tunnel/WSL), and show a hierarchical related-chats list. Eligible preview users can pick **HydraFusion** in the model picker ([`github-copilot-hydrafusion`](../practices/github-copilot-hydrafusion.md), still research preview). A follow-up into an ongoing chat no longer interrupts the active turn. Attach a GitHub issue/PR from Add Context or by pasting its URL. Continue a workspace-less quick chat by attaching a folder; continue a ChatGPT Codex conversation in VS Code without copy-paste.

## Sources

- [Asking GitHub Copilot questions in your IDE](https://docs.github.com/en/copilot/how-tos/chat-with-copilot/chat-in-ide) — accessed 2026-09-09
- [About GitHub Copilot cloud agent — vs agent mode](https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent) — accessed 2026-09-09
- [GitHub Copilot features — agentic](https://docs.github.com/en/copilot/get-started/features) — accessed 2026-09-09
- [Using Copilot cloud agent in your IDE](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-in-your-ide) — accessed 2026-09-09
- [VS Code Agent Host architecture](https://code.visualstudio.com/docs/agents/concepts/agent-host) — accessed 2026-09-19
- [Visual Studio Code 1.136](https://code.visualstudio.com/updates/v1_136) — accessed 2026-09-19
- [Choose and use an agent harness](https://code.visualstudio.com/docs/agents/run/agent-harnesses) — accessed 2026-09-20
- [Manage agent sessions in VS Code](https://code.visualstudio.com/docs/agents/run/sessions/manage-sessions) — accessed 2026-09-20
- [Copilot feature matrix](https://docs.github.com/en/copilot/reference/copilot-feature-matrix) — accessed 2026-09-29
- [Manage approvals and permissions](https://code.visualstudio.com/docs/agents/run/approvals) — accessed 2026-09-30
- [GitHub Copilot in VS Code, September 2026 releases](https://github.blog/changelog/2026-10-01-github-copilot-in-vs-code-september-2026-releases/) — accessed 2026-10-06

