---
id: jetbrains-air
title: JetBrains Air — one IDE workspace for coding agents
tags: [jetbrains, acp, ide, agents]
kind: tool
status: active
updated: 2026-12-07
when_to_use: Running coding agents you already have from one JetBrains IDE workspace, bundled in 2026.3 and a Marketplace plugin on 2026.2
---

## Summary

**Air in IDEs** is a JetBrains plugin that starts coding agents, watches them, and reviews their diffs. It is not a model host. Agents come from programs already on the machine (Air detects them the way the IDE detects SDKs) or from the JetBrains ACP registry. Authorization is JetBrains AI for the agents that support it, a provider you configure, or the agent’s own login. The plugin is free. The agent may still need its own account. It does not replace AI Assistant ([`jetbrains-ai-assistant`](../practices/jetbrains-ai-assistant.md)). Junie inside Air is [`jetbrains-junie`](../practices/jetbrains-junie.md). Copilot delegated from Air is [`github-copilot-jetbrains-air`](../practices/github-copilot-jetbrains-air.md).

## Notes

- **Install.** On IDE 2026.2, install the Air in IDEs plugin from the Marketplace. From 2026.3 it is bundled; confirm it is enabled under Plugins. It is not offered for Android Studio. Sessions use the project that is open. Start from the toolbar, or press Ctrl twice for the global prompt. Review finishes in a code-review diff; line notes go back to the agent with the next message.
- **What it runs.** ACP agents talk to Air over the Agent Client Protocol ([`agent-client-protocol-acp`](../practices/agent-client-protocol-acp.md)). A CLI agent can also open in its own terminal tab. A detected agent keeps the configuration it already had. Presets save an agent, model, and operation mode for the next session. Air does not turn AI on by itself and does not ask you to log in until you authorize an agent.
- **Billing follows the source you pick.** JetBrains AI covers the agents that support it (the authorization page lists Claude Agent, OpenAI Codex, and Junie) when the JetBrains account has an eligible license or organization workspace. Junie Lite is a free Junie model tier that needs only that account. A configured provider bills that provider. A third-party subscription sends code to that provider, not through JetBrains. A Claude subscription cannot authorize Claude Agent in the chat surface; that chat needs JetBrains AI or an Anthropic API key. The Claude subscription works in the terminal surface Air opens.
- **Not AI Assistant.** AI Assistant stays a separate, supported plugin: chat, completion, and its own agents. Air is the workspace for agents you already installed. Switching to Air does not disable AI Assistant.
- **Watch the policy.** An admin can hide agents, providers, models, and MCP servers, or hide the Air UI entirely. Junie is removed when the IDE license has AI turned off ([`jetbrains-air-org-policy`](../failure-modes/jetbrains-air-org-policy.md)).

## Sources

- [Air in IDEs](https://www.jetbrains.com/help/air/air-in-ides-overview.html) — accessed 2026-12-07
- [Air in IDEs quickstart](https://www.jetbrains.com/help/air/air-in-ides-quickstart.html) — accessed 2026-12-07
- [Configure agent authorization](https://www.jetbrains.com/help/air/air-in-ides-authorization.html) — accessed 2026-12-07
- [Junie](https://junie.jetbrains.com/) — accessed 2026-12-07
