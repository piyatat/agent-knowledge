---
id: cursor-jira
title: Grok Build on Jira — assign the Cursor app or mention @Cursor
tags: [cursor, automations, orchestration, ux]
status: active
updated: 2026-12-07
when_to_use: Starting a Grok Build Cloud Agent from a Jira work item on a Teams or Enterprise plan, by assigning the Cursor app or mentioning @Cursor
---

## Summary

Grok Build's Jira integration starts a multiplayer Cloud Agent from a Jira work item. The docs call the product Grok Build. The Atlassian app is still listed as Cursor, and that is the assignee name. The how-to on the page read 2026-12-07 still says to mention `@Cursor`, and the same page says that handle becomes `@Build` on 7 December 2026 with no reinstall. Teams and Enterprise only. Jira Commercial Cloud with Rovo. This is a Cloud Agent from a work item. Saved Automations are [`cursor-automations`](../practices/cursor-automations.md). Linear is [`cursor-linear-cloud-agents`](../practices/cursor-linear-cloud-agents.md). GitHub Copilot's Jira app is [`github-copilot-jira`](../practices/github-copilot-jira.md).

## Notes

- **Requirements.** Jira Commercial Cloud with Rovo enabled for Jira. An Atlassian org admin can turn Rovo off for Jira alone. A Jira site admin and a Grok Build team admin do the install. A repo provider (GitHub, GitLab, Azure DevOps, or Bitbucket) must be connected. Usage-based pricing and privacy settings are part of Cloud Agent setup. Atlassian HIPAA, FedRAMP, and Government Cloud are unsupported. Privacy Mode works. Privacy Mode (Legacy) does not, because Cloud Agents store code temporarily while they run.
- **Install.** A Grok Build admin uses Integrations, Connect next to Jira, then the Cursor listing on the Atlassian Marketplace. After Atlassian finishes, Connect to Cursor links the site to one Grok Build team. A team can attach more than one Jira site. A site cannot attach to two teams. Users who link accounts must be members of the team connected to that site.
- **Who the agent runs as.** The default is a team service account, so teammates can steer the same work item. Team MCP servers are unavailable in that mode until Require individual authentication is on. That toggle runs every agent as the Jira user, with that user's routing, model, repo defaults, and dashboard. With the toggle off, a team that has turned on Restrict Cloud Agent Usage still requires each Jira user to connect a Grok Build account before a run starts. The run stays on the service account. The agent falls back to the person who started it on a personal self-hosted machine, a personal environment, a team that restricts Cloud Agent access, or a repo whose GitHub App is not linked to the team.
- **Billing.** With the individual-auth toggle off, Teams-plan service-account runs have no included usage, so usage-based billing has to be on. An Enterprise plan with pooled usage draws from the pool first. With the toggle on, each run uses that Jira user's included usage first. When teammates have connected accounts, a follow-up uses the sender's MCP connections, approvals, PR and commit credit, and billing. The starter can always follow up.
- **Use.** Assign the work item to Cursor, or mention `@Cursor` in a comment with optional `repo`, `branch`, and `model`. Options inside a code block are skipped and the code stays in the prompt. Follow-up is Rovo chat on the work item, or the Cloud Agent in the Agents Window. Status and a PR link post back on the ticket.
- **Repo resolution.** Explicit `repo`, `branch`, or `model`, then names and keywords in the title, description, and comments, then dashboard routing rules, then recent agent activity, then the default repo. The service account or the user account must be able to reach that repo or the launch fails. Ticket text is untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).

## Sources

- [Jira (Grok Build docs)](https://docs.grok.com/build/agents-window/integrations/jira) — accessed 2026-12-07
