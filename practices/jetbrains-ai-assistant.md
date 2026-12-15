---
id: jetbrains-ai-assistant
title: JetBrains AI Assistant — IDE chat, agents, and ACP registry
kind: tool
tags: [jetbrains, acp, ux, orchestration]
status: active
updated: 2026-12-12
when_to_use: Hosting Junie, Claude, Codex, or a registry agent in JetBrains AI Assistant, where built-in agents spend JetBrains credits and ACP agents do not
---

## Summary

**JetBrains AI Assistant** is the IDE plugin that hosts AI Chat, completion, next-edit suggestions, commit messages, MCP, and a picker of coding agents (**Junie, Claude, Codex, GitHub Copilot**). Those built-in agents share the **JetBrains AI** credit quota with Junie ([`jetbrains-junie`](../practices/jetbrains-junie.md)) when they are activated on that subscription. **ACP agents** from the in-IDE registry or `~/.jetbrains/acp.json` do **not** need that subscription. Not the Copilot plugin ([`github-copilot-jetbrains`](../practices/github-copilot-jetbrains.md)), not Cursor-in-JetBrains ([`cursor-jetbrains-acp`](../practices/cursor-jetbrains-acp.md)), and not Junie CLI ([`jetbrains-junie-cli`](../practices/jetbrains-junie-cli.md)).

## Notes

- **Access:** the plugin ships with IntelliJ IDEA and most other JetBrains IDEs. IntelliJ itself is installed from the download page linked from this entry. Open AI Chat and pick an agent, or Settings → Tools → AI Assistant → Agents. Built-in agents (including Junie) need a JetBrains AI subscription, or the provider login that agent documents (Junie also accepts an OpenAI or Anthropic API key). A provider OAuth or API-key activation bills that provider and can expose only that agent, not every AI Assistant feature.
- **Plans (licensing page, 2026-12-12):** the individual figures are a free trial (10 credits), **AI Free** (3 credits per 30 days), **AI Pro** ($10, 10 credits), and **AI Ultimate** ($30, 35 credits). The organization figures on the same page are a 20-credit trial, AI Free (3), AI Pro ($20, 20 credits), AI Ultimate ($60, 70 credits), and **AI Enterprise** ($60, quota described as on par with Ultimate or higher; the exact Enterprise number is not published). One credit is about one US dollar. The quota resets 30 days after first use, not on a calendar month. Extra credits last 12 months and are spent only after the monthly quota is gone. AI Free is not in Android Studio, Community PyCharm or IntelliJ, or free PyCharm Unified, and it is not part of an IDE trial. AI Free, and the AI Pro bundled with All Products Pack or dotUltimate, cannot be activated through the License Server. In a JetBrains Central org, an admin grants AI from a shared pool; the migration table lists 70 credits for AI Ultimate, 20 for AI Pro, All Products Pack, and dotUltimate, and 3 for AI Free. Since **2026-07-13** the JetBrains AI service is unavailable in China, including purchased top-up credits. API keys, third-party and local models, and ACP agents in IDE **2025.3.2+** still work there.
- **ACP registry:** AI Chat → mode selector → **Install From ACP Registry**, or the Agents settings page. The IDE downloads the agent and a Node or Python runtime when the agent needs one. First use can prompt for that agent’s own login. A blue dot means Update. Uninstall is on the same page.
- **Custom agents:** Add Custom Agent writes `~/.jetbrains/acp.json`. Each `agent_servers` entry is a display name plus `command`, `args`, and optional `env`. Prefer a full path. Most agents expect you to log in once in a terminal; a pasted `API_KEY` in that file is the exception, not the default. The IDE can offer **Add to configuration** when it finds an ACP binary already installed.
- **MCP / permissions:** **Pass custom MCP servers** (default on for custom agents via `use_custom_mcp`) forwards your MCP config. **Pass IntelliJ MCP server** (`use_idea_mcp`, default off) exposes the IDE’s MCP tools; `idea_mcp_allowed_tools` can narrow that list. JetBrains IDE Services or JetBrains Central admins can hide registry agents and block custom agents.
- **Limits:** ACP agents are **not supported in WSL**. Registry agents and custom subprocesses are local stdio. Extended logs (`llm.agent.extended.logging` in the IDE Registry, then restart) include prompts and replies — strip them before sharing. **Get ACP Logs** downloads the archive.
- **Alternatives:** Junie when you want JetBrains’ own multi-step agent (Default / Plan / Goal) inside this chat. Copilot’s own plugin or JetBrains Air when the task should bill a Copilot subscription ([`github-copilot-jetbrains-air`](../practices/github-copilot-jetbrains-air.md)). Claude Code’s JetBrains plugin when you want Claude’s IDE surface instead of an ACP child ([`claude-code-jetbrains`](../practices/claude-code-jetbrains.md)).
- **Caveats:** an agent that fails to appear is usually bad JSON or a relative `command`. Restart the IDE after fixing `acp.json`. Do not treat a registry listing as a trust decision — you still authenticate the agent and review its diffs.

## Sources

- [Download IntelliJ IDEA](https://www.jetbrains.com/idea/download/) — accessed 2026-12-08
- [AI Assistant in JetBrains IDEs](https://www.jetbrains.com/help/idea/ai-assistant-in-jetbrains-ides.html) — accessed 2026-11-14
- [JetBrains AI plans and usage](https://www.jetbrains.com/help/ai-assistant/licensing-and-subscriptions.html) — accessed 2026-12-12
- [Agent Client Protocol (ACP)](https://www.jetbrains.com/help/ai-assistant/acp.html) — accessed 2026-12-12
- [What's the difference between Junie and AI Assistant?](https://support.jetbrains.com/hc/en-us/articles/40036414168722-What-s-the-difference-between-Junie-and-AI-Assistant) — accessed 2026-11-14
- [Junie by JetBrains](https://www.jetbrains.com/help/ai-assistant/junie-agent.html) — accessed 2026-11-14
