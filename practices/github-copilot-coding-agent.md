---
id: github-copilot-coding-agent
title: GitHub Copilot cloud agent — sandbox, Actions, or remote
tags: [github, orchestration, ci, agents-md]
status: active
updated: 2026-12-10
when_to_use: Assigning a paid Copilot plan a GitHub coding task, where a cloud sandbox is the default and an issue assignment still runs on Actions
---

## Summary

**Copilot in the cloud** (older docs still say "coding agent") researches a GitHub-hosted repository, plans, edits on a branch, and can open **one pull request** per task. Where the client offers a choice, the default environment is a **cloud sandbox** ([`github-copilot-sandbox`](../practices/github-copilot-sandbox.md)). Choose **GitHub Actions** for setup steps, larger or self-hosted runners, or Windows. A third option, **Remote**, attaches a custom environment. This is not IDE agent mode, not Cursor on GitHub ([`cursor-github-cloud-agents`](../practices/cursor-github-cloud-agents.md)), and not `openai/codex-action`. Paid Copilot plans get this experience; Copilot Free stays on the older chat.

## Notes

- **Who can start.** The newer cloud experience on GitHub.com and GitHub Mobile has been available since 2026-10-28 to paid plans, subject to organization and enterprise policy. Start from github.com/copilot, the Copilot panel on a file, issue, or pull request, the dashboard, or a repository Agents tab. A paid plan is started from the Copilot plan how-to linked in Sources. Copilot Free can still chat on GitHub.com and GitHub Mobile, and does not get Copilot in the cloud.
- **Which environment actually runs.** Cloud is the default when the picker offers both Cloud and Actions. Assigning an issue to Copilot, or mentioning `@copilot` on a pull request, runs on **Actions** with no environment choice. A session started from the older Copilot Chat path also runs on Actions. The environment is fixed when the session starts.
- **What each environment can do.** A cloud sandbox can span repositories in one organization; the billing page requires those repositories to share one owner, and that owner is billed. Actions is one repository. Cloud-sandbox sessions can resume across the Copilot app, VS Code, JetBrains, CLI, web, and Mobile. Actions sessions stay on the GitHub website. Chat data is kept for the life of the account in a cloud sandbox and for 28 days on Actions. Cloud sandboxes honor repository and organization firewall allowlists. They do not run `copilot-setup-steps.yml`, custom Actions compute, or self-hosted runners. Actions does. Cloud sandboxes take dotfiles, personal MCP servers, and connectors. Actions takes repository MCP, custom instructions, and content exclusions. Cloud sandboxes do not support plugins. Actions supports plugins and does not enforce the enterprise managed MCP server lists.
- **Limits that still hold.** One branch and one pull request per task, on both Cloud and Actions. An Actions session stops at 59 minutes; that cap cannot be raised. Without write access the session is read-only. Copilot only works on repositories hosted on GitHub. Rulesets can block pull requests unless Copilot is a bypass actor. The third-party MCP policy is off until an admin enables it. Interactive cloud sandboxes use assisted permissions by default.
- **Cost.** Model use draws AI credits. Cloud-sandbox compute and memory draw the account's included compute, shared with standard GitHub-hosted runners on private and internal repositories, separate from AI credits. Billing for cloud sandboxes began on 2026-11-23. Published rates are $0.000024 per vCPU-second, $0.000003 per GiB-second while running, and $0.005 per GiB-month of snapshot storage while stopped. An AI-credits budget does not cap sandbox charges. With no payment method, usage stops when the included compute is gone. A sandbox budget set to stop at 100% blocks further sandbox use.
- **Knowledge and review.** Repository `AGENTS.md`, `.github/copilot-instructions.md`, organization instructions, and Copilot Memory still apply ([`github-copilot-memory`](../practices/github-copilot-memory.md)). Agent Merge can watch a pull request and work on failed Actions or merge conflicts. Issue and comment text is untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)). Do not treat the agent as a merge gate.

## Sources

- [GitHub Copilot on GitHub.com and GitHub Mobile](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github) — accessed 2026-12-10
- [What changed with Copilot in the cloud](https://docs.github.com/en/copilot/get-started/whats-changing-with-copilot-in-the-cloud) — accessed 2026-12-10
- [Billing for cloud and local sandboxes](https://docs.github.com/en/billing/concepts/product-billing/cloud-and-local-sandboxes) — accessed 2026-12-10
- [Getting started with a GitHub Copilot plan](https://docs.github.com/en/copilot/how-tos/manage-your-account/get-started-with-a-copilot-plan) — accessed 2026-12-10
- [About cloud sandboxes for GitHub Copilot](https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/about-cloud-sandboxes) — accessed 2026-11-01
- [About GitHub Copilot Memory](https://docs.github.com/en/copilot/concepts/prompting-and-context/copilot-memory) — accessed 2026-11-01
