---
id: github-copilot-jetbrains-air
title: Copilot in JetBrains Air — local login, cloud tasks on JetBrains AI credits
tags: [github, acp, jetbrains, sandbox]
status: active
updated: 2026-12-10
when_to_use: Running Copilot in JetBrains Air on a local Copilot login, or as an Air Teams cloud task that spends JetBrains AI credits
---

## Summary

**GitHub Copilot in JetBrains Air** is Copilot as an ACP agent in Air's task list. Locally, Air in the IDE can use Copilot's own GitHub login and a Copilot subscription, without the Copilot plugin ([`github-copilot-jetbrains`](../practices/github-copilot-jetbrains.md)). Air Teams cloud tasks, including when the selected agent is GitHub Copilot, spend JetBrains AI credits. A Copilot plan or a provider key connected in the IDE does not pay for those cloud runs. The 3 November 2026 announcement said the opposite for cloud tasks (Copilot plan, not JetBrains AI credits) and described a fresh machine with nothing carried over. The cloud-tasks page is the one to plan against. This is not Junie ([`jetbrains-junie`](../practices/jetbrains-junie.md)) and not GitHub's own cloud sandbox ([`github-copilot-sandbox`](../practices/github-copilot-sandbox.md)).

## Notes

- **Install.** The Air quickstart says to install the Air plugin from the JetBrains Marketplace when the IDE does not bundle it, and to enable the bundled Air plugin when it is already there. The plugin is free. The agent still needs its own account. GitHub's IDE page lists Copilot in JetBrains Air as the entry point for chat, agentic tasks, and model selection without a separate Copilot plugin. The Copilot plugin remains the broader IDE integration (completions, review, and the rest).
- **Local Copilot.** The 3 November announcement still matches local use: pick GitHub Copilot in Air's agent picker and sign in with GitHub. A Copilot subscription is required. Air Teams is not. Air's authorization page lists Copilot as Sign in with GitHub (OAuth) or a device code, and says a provider login bills that provider. Air can reuse a Copilot login it already finds on the machine.
- **Air Teams cloud.** Supported cloud agents include Claude, Codex, GitHub Copilot, and Junie. Cloud tasks and automations always use the JetBrains AI provider and spend JetBrains AI credits from the subscription, whichever of those agents you pick. A provider account works for local tasks only. An organization admin sets the credit limit and which agents are allowed. You start a cloud task signed in with a JetBrains account, from air.jetbrains.cloud, from Air in the IDE, or from the Air phone app.
- **What a cloud task keeps.** The environment is a container. It shallow-clones the latest commit, then commits the agent's result to a task branch and pushes after every turn. After 75 minutes idle the environment is suspended; after 24 hours idle the task is archived and cannot be resumed, while the branch remains. Resuming the same task restores disk state, including uncommitted files and installed packages, but not running processes. A new task on the same repository may reuse a personal snapshot of that prepared environment and still checks the repository out fresh. Snapshots expire, so a run can start cold. Treat the November announcement's "nothing carries over" line as out of date.
- **Wire protocol.** The announcement says Air runs the official Copilot CLI over ACP ([`github-copilot-cli`](../practices/github-copilot-cli.md), [`agent-client-protocol-acp`](../practices/agent-client-protocol-acp.md)). Agents added only through `acp.json` stay on the machine and are not available for Air Teams cloud tasks.

## Sources

- [Cloud tasks](https://www.jetbrains.com/help/air/tasks.html) — accessed 2026-12-10
- [Supported agents](https://www.jetbrains.com/help/air/supported-agents.html) — accessed 2026-12-10
- [Quickstart guide](https://www.jetbrains.com/help/air/air-in-ides-quickstart.html) — accessed 2026-12-10
- [GitHub Copilot in IDEs](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-in-ides) — accessed 2026-12-10
- [Use your GitHub Copilot plan in JetBrains Air](https://blog.jetbrains.com/air/2026/11/github-copilot-in-air/) — accessed 2026-12-10
