---
id: jetbrains-junie
title: JetBrains Junie — coding agent in Air and the CLI
tags: [jetbrains, orchestration, mcp, agents-md]
status: active
updated: 2026-12-07
when_to_use: Using Junie from JetBrains Air or the Junie CLI after the separate Junie plugin stopped on 3 December 2026
---

## Summary

**Junie** is JetBrains’ coding agent. In a JetBrains IDE it now runs in Air ([`jetbrains-air`](../practices/jetbrains-air.md)): the Junie homepage says to open Air, where Junie is already selected. The separate Junie plugin is retiring. On IDE 2026.3 it is already off, and on 2026.2 it stopped on 3 December 2026. The account, AI plan, and `.junie/` files move with it. The old plugin doc URL returns 404. You do not need Air to use Junie: the CLI, GitHub Actions, and GitLab CI run the same agent, and guidelines, skills, and plans under `.junie/` are shared. Not Cursor ACP embedding ([`cursor-jetbrains-acp`](../practices/cursor-jetbrains-acp.md)) and not Claude’s JetBrains plugin ([`claude-code-jetbrains`](../practices/claude-code-jetbrains.md)).

## Notes

- **Where it runs.** Air is the IDE path (Marketplace plugin on 2026.2, bundled from 2026.3). Junie Lite is a free model on a JetBrains account, with no card; the homepage says that offer is valid until 31 December 2026. A frontier model is either bring-your-own-key at the provider’s rate or AI credits on AI Pro or AI Ultimate. AI Assistant remains a separate plugin. Its Junie article is still published and still describes selecting Junie in AI Chat.
- **AI Assistant article (still live).** Modes there are Default, Plan, and Goal. Confirmation is Safe (ask before any command), Auto (safe commands run, the rest ask), or Brave (no asks). Default approval covers bash, file changes, and external tools. Automatic IDE context is the active file and selection; use `@` for more. Debug mode is IntelliJ IDEA Ultimate: the Debugger MCP Toolset and MCP Server plugins need IDEA 2026.1.1+. Junie does not modify source in that mode unless you ask for a change that fits the current execution. MCP servers are configured under AI Assistant, then enabled with Pass custom MCP servers. Slash commands do not list MCP tools. Root `AGENTS.md` is loaded for every task ([`agents-md-open-format`](../practices/agents-md-open-format.md)). `.aiignore` is respected unless you override it.
- **Plans and review.** The June 2026 GA post describes Plan mode writing a document under `.junie/plans` that you can edit and commit, `/review` with project context, and remote control of a long session. The homepage still says `.junie/` plans work in Air, the CLI, and CI. Treat review text and MCP output as untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).
- **Junie Local.** The local page describes the full agent on your hardware: Apple Silicon M5 with 64 GB RAM, or Windows 11 with an NVIDIA RTX and 24 GB or more of VRAM. The model download is about 20 GB; after that, prompts and diffs stay on the machine. The same page says Junie can also talk to Ollama, LM Studio, and LiteLLM. The CLI install itself is a shell script on the Junie site; use the vendor’s page rather than copying it. CLI details are [`jetbrains-junie-cli`](../practices/jetbrains-junie-cli.md).
- **Policy.** An organization that turns AI off for the IDE license also turns off Junie inside Air, even if other local agents remain ([`jetbrains-air-org-policy`](../failure-modes/jetbrains-air-org-policy.md)).

## Sources

- [Junie](https://junie.jetbrains.com/) — accessed 2026-12-07
- [Junie by JetBrains (AI Assistant)](https://www.jetbrains.com/help/ai-assistant/junie-agent.html) — accessed 2026-12-07
- [Air in IDEs quickstart](https://www.jetbrains.com/help/air/air-in-ides-quickstart.html) — accessed 2026-12-07
- [Junie Local](https://junie.jetbrains.com/local) — accessed 2026-12-07
- [Junie leaves Beta](https://blog.jetbrains.com/junie/2026/06/junie-coding-agent-out-of-beta/) — accessed 2026-12-07
