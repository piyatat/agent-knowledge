---
id: github-copilot-jetbrains
title: Copilot in JetBrains — plugin vs AI Assistant ACP vs CLI
tags: [github, acp, interoperability, ux]
status: active
updated: 2026-12-10
when_to_use: Using a Copilot subscription in a JetBrains IDE through the plugin, ACP, CLI, or Air, where the plugin needs IDE 2025.3 and charges the Copilot plan instead of JetBrains AI credits
---

## Summary

JetBrains IDEs expose **three Copilot surfaces** plus a fourth director: the **GitHub Copilot plugin** (full IDE agent), **Copilot inside JetBrains AI Assistant** over **ACP**, **Copilot CLI** in the integrated terminal, and **JetBrains Air** ([`github-copilot-jetbrains-air`](../practices/github-copilot-jetbrains-air.md)). Same Copilot subscription; different capabilities. Not Cursor-in-JetBrains ([`cursor-jetbrains-acp`](../practices/cursor-jetbrains-acp.md)) and not Claude Code’s JetBrains plugin ([`claude-code-jetbrains`](../practices/claude-code-jetbrains.md)).

## Notes

- **Plugin** (recommended for a full workflow): chat, inline chat, completions, next-edit, commit messages, code review, model picker / BYOK, multiple agent harnesses. Docs: the plugin is moving its local harness to **Copilot agent** as the default for feature parity. Public-preview **sandbox**, OpenTelemetry ([`github-copilot-otel`](../practices/github-copilot-otel.md)), and enterprise managed settings (plugins, MCP, permissions) apply here.
- Plugin **1.18.0** (2026-09-22): **assisted approvals** (public preview) auto-approve low-risk tool calls and still prompt on higher-risk ones. Re-edit an earlier user message to rewind conversation **and** file changes. Org/enterprise **skills** plus org-managed custom instructions now apply to **local and Copilot agent** sessions ([`github-copilot-skills`](../practices/github-copilot-skills.md), [`github-copilot-instructions`](../practices/github-copilot-instructions.md)). Codex harness **plan mode**. Persistent per-tool MCP controls plus a toggle for the built-in GitHub MCP server (still on by default). Inline chat is hidden in Gateway / remote-dev.
- **2026-10-10:** enterprise managed settings can pin the **default agent model** for new conversations (picker choice still wins). Diagnostic intention menus add **Fix** (agent mode when available, else ask). A new MCP setting **disables automatic server startup** for Copilot and Claude. Chat groups messages by turn; user messages can copy/edit. That changelog ended support for JetBrains IDE 2025.1. The 2026-11-30 changelog below raises the floor again.
- **2026-11-30:** the JetBrains changelog adds Automation (preview) for scheduled tasks, Microsoft Foundry and Azure OpenAI models in Copilot agent with a thinking-effort control, and opening a GitHub Copilot app session directly in IntelliJ IDEA. Custom agents use the first available model from their preferred list. Built-in JetBrains MCP server integration is generally available on IDE **2026.1** and later. **IDE 2025.2 is no longer supported** — updates require **2025.3** or newer. The install page does not name that floor; it points version compatibility at the JetBrains Marketplace.
- **2026-10-28 (JetBrains Universe):** **Copilot Fusion** is in the plugin (Standard / High / Max) and **replaces Auto** on a gradual rollout ([`github-copilot-hydrafusion`](../practices/github-copilot-hydrafusion.md)). **Local sandboxes** for JetBrains Copilot are **GA** (filesystem / network / credential bounds from developer or org policy — [`github-copilot-sandbox`](../practices/github-copilot-sandbox.md)). **NES** is GA. The **Microsoft Copilot agent harness** is the default when available. Settings: default permission mode for new sessions; Copilot at the top level of IDE settings; Copilot listed ahead of Local in the agent picker; session sidebar for side-by-side sessions; hover a turn for completion / generation time and per-model tokens.
- **AI Assistant ACP**: Copilot is a **bundled** Registry agent (no extra plugin to update). Chat/agent only — **no** completions, NES, inline chat, review, or commit-message generation. Alt+A / Cmd+Shift+A → agent picker → GitHub Copilot. Requires a valid Copilot subscription and credentials; the ACP Registry discovers it automatically. Wire protocol: Copilot CLI as an ACP server ([`github-copilot-cli`](../practices/github-copilot-cli.md)).
- **CLI in the IDE terminal**: same `copilot` binary as a standalone terminal ([`github-copilot-cli`](../practices/github-copilot-cli.md)). Completions/review are not included; pair with `/sandbox` / `--cloud` ([`github-copilot-sandbox`](../practices/github-copilot-sandbox.md)). Changelog 2026-09-08 also added a public-preview **CLI-to-IDE** handoff that can pull JetBrains selections, diagnostics, and file refs into a terminal session.
- Pick plugin when you need editor-native completions and review on IDE 2025.3 or newer. Pick ACP when the team already lives in AI Assistant and does not want a second plugin. Pick CLI for headless `-p` or sandbox policy. Pick **Air** when you want a task list that can run Copilot locally **or** in an Air Teams cloud VM (ACP over Copilot CLI — not GitHub’s cloud sandbox). The install page still lists the plugin, Air, and the CLI as the JetBrains entry points. Do not treat any of these as a merge gate.

## Sources

- [GitHub Copilot is now available in JetBrains Air](https://github.blog/changelog/2026-11-03-github-copilot-is-now-available-in-jetbrains-air/) — accessed 2026-11-03
- [GitHub Copilot in IDEs](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-in-ides) — accessed 2026-11-03
- [Install the GitHub Copilot extension in JetBrains](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/set-up-copilot/install-copilot-extension?tool=jetbrains) — accessed 2026-12-10
- [Automation and more in GitHub Copilot for JetBrains](https://github.blog/changelog/2026-11-30-automation-and-more-in-github-copilot-for-jetbrains/) — accessed 2026-12-10
- [Using GitHub Copilot in JetBrains IDEs](https://docs.github.com/en/copilot/concepts/agents/copilot-in-jetbrains) — accessed 2026-09-14
- [GitHub Copilot in JetBrains Universe releases](https://github.blog/changelog/2026-10-28-github-copilot-in-jetbrains-universe-releases/) — accessed 2026-10-28
- [About GitHub Copilot Fusion](https://docs.github.com/en/copilot/concepts/models/copilot-fusion) — accessed 2026-10-28
- [New controls and chat improvements in Copilot for JetBrains](https://github.blog/changelog/2026-10-10-new-controls-and-chat-improvements-in-copilot-for-jetbrains/) — accessed 2026-10-19
- [New features and improvements in Copilot for JetBrains](https://github.blog/changelog/2026-09-22-new-features-and-improvements-in-copilot-for-jetbrains/) — accessed 2026-09-26
- [Enterprise-managed sandbox in Copilot for JetBrains](https://github.blog/changelog/2026-09-08-enterprise-managed-sandbox-in-copilot-for-jetbrains/) — accessed 2026-09-14
- [ACP protocol overview](https://agentclientprotocol.com/protocol/overview) — accessed 2026-09-14

