---
id: github-copilot-spaces
title: GitHub Copilot Spaces — curated grounded context
tags: [github, context, mcp, memory]
status: active
updated: 2026-12-12
when_to_use: Grounding Copilot Chat in a named Space of files and instructions, including IDE agent mode that cannot search the whole repo or read uploads
---

## Summary

**Copilot Spaces** are named, shareable context packs (repositories, files, pull requests, issues, notes, images, and uploads) that ground Copilot Chat. GitHub-backed sources stay in sync with the latest code on `main`. Anyone with a Copilot license, including Free, can create them. A Copilot plan, including Free, starts from the getting-started plan page (`links.get`). This is not the cloud coding agent ([`github-copilot-coding-agent`](../practices/github-copilot-coding-agent.md)), not `AGENTS.md` ([`github-copilot-instructions`](../practices/github-copilot-instructions.md)), and not a skill.

## Notes

- The create guide says to open `github.com/copilot/spaces` and choose Create space. Owner: personal (private, specific users, or public view-only) or organization (admin, editor, viewer, or hidden from other members). Viewers only see sources they can already access. The description is for humans, not the model. A Copilot seat from an org that enables Spaces can still create a space under an org that has Spaces disabled.
- Sources: **instructions** (role and what to avoid) plus **sources**. A whole repository is searched per question. An attached file is loaded in full on every turn. You can also link pull requests and issues, upload local files (including images and spreadsheets), or paste text. A file can be added from the code-view menu without leaving the blob page.
- A space that mixes organizations, or mixes private data with organization data, may not work in Copilot in the cloud. The create guide says cloud chat needs only public repositories and private repositories owned by the space owner.
- IDE: remote GitHub MCP with header `X-MCP-Toolsets: default,copilot_spaces`, or the dedicated URL `https://api.githubcopilot.com/mcp/x/copilot_spaces`. The dedicated URL is Spaces tools only. **Agent mode only.** Tools: `get_copilot_space`, `list_copilot_spaces`. In the IDE, repository context and uploaded files are not available. Text you added, GitHub files, issues, pull requests, and instructions still are ([`github-copilot-mcp`](../practices/github-copilot-mcp.md), [`github-copilot-ide-agent`](../practices/github-copilot-ide-agent.md)). Follow-ups in the same IDE chat keep the space without naming it again.
- Questions in a space count as Copilot Chat and consume AI credits for the model and tokens. Free usage counts toward the monthly chat limit. Business and Enterprise draw from the enterprise AI credits pool. Treat space instructions and pasted tickets as untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).

## Sources

- [Getting started with a GitHub Copilot plan](https://docs.github.com/en/copilot/how-tos/manage-your-account/get-started-with-a-copilot-plan) — accessed 2026-12-12
- [About GitHub Copilot Spaces](https://docs.github.com/en/copilot/concepts/prompting-and-context/spaces) — accessed 2026-12-06
- [Creating GitHub Copilot Spaces](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/copilot-spaces/create-copilot-spaces) — accessed 2026-12-06
- [Using GitHub Copilot Spaces in your IDE](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/customize-copilot/extend-copilot-with-tools-and-context/use-copilot-spaces) — accessed 2026-12-06
