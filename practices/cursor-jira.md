---
id: cursor-jira
title: Grok Build on Jira — assign the Cursor app or mention @Cursor
tags: [cursor, automations, orchestration, ux]
status: active
updated: 2026-12-12
when_to_use: Starting a Grok Build Cloud Agent from a Jira work item on a Teams or Enterprise plan, by assigning the Cursor app or mentioning @Cursor
---

## Summary

Grok Build's Jira integration starts a multiplayer Cloud Agent from a Jira work item. The docs call the product Grok Build. The Atlassian app is still listed as Cursor: the install steps say to select that assignee, and comments mention `@Cursor`. The page read 2026-12-12 does not describe a rename of that handle. Teams and Enterprise only. Jira Commercial Cloud with Rovo. This is a Cloud Agent from a work item. Saved Automations are [`cursor-automations`](../practices/cursor-automations.md). Linear is [`cursor-linear-cloud-agents`](../practices/cursor-linear-cloud-agents.md). GitHub Copilot's Jira app is [`github-copilot-jira`](../practices/github-copilot-jira.md).

## Notes

- **Requirements.** Jira Commercial Cloud with Rovo enabled for Jira. An Atlassian org admin can turn Rovo off for Jira alone. A Jira site admin and a Grok Build team admin do the install. A repo provider (GitHub, GitLab, Azure DevOps, or Bitbucket) must be connected. Usage-based pricing and privacy settings are part of Cloud Agent setup. Atlassian HIPAA, FedRAMP, and Government Cloud are unsupported. Privacy Mode works. Privacy Mode (Legacy) does not, because Cloud Agents store code temporarily while they run.
- **Install.** A Grok Build admin uses Integrations, Connect next to Jira, then the Cursor listing on the Atlassian Marketplace. After Atlassian finishes, Connect to Cursor links the site to one Grok Build team. A team can attach more than one Jira site. A site cannot attach to two teams. Users who link accounts must be members of the team connected to that site.
- **Who the agent runs as.** The team's service account owns every agent started from Jira, with Require individual authentication on or off. With the toggle off, runs are attributed to the service account and use team Cloud Agent settings. Team MCP servers are not available in that mode. With the toggle on, each Jira user links an account first. The service account still owns the agent, the run records that person, uses that person's routing, model, and repo defaults, and counts toward their usage. If Restrict Cloud Agent Usage is on, each Jira user must connect an account even with the toggle off, and the agent still runs under the service account. The agent falls back to the person who started it on a personal self-hosted machine, a personal environment, a team that restricts Cloud Agent access, or a repo whose GitHub App is not linked to the team. Agents the service account owns do not appear in the personal Agents sidebar or in List agents. Open them from the work-item comment.
- **Billing.** With the individual-auth toggle off, Teams-plan service-account runs have no included usage, so usage-based billing has to be on. An Enterprise plan with pooled usage draws from the pool first. With the toggle on, each run uses that Jira user's included usage first. When teammates have connected accounts, a follow-up uses the sender's MCP connections, approvals, PR and commit credit, and billing. The starter can always follow up.
- **Use.** Assign the work item to Cursor, or mention `@Cursor` in a comment with optional `repo`, `branch`, and `model`. Options inside a code block are skipped and the code stays in the prompt. Follow-up is Rovo chat on the work item, or the Cloud Agent in the Agents Window. Status and a PR link post back on the ticket.
- **Repo resolution.** Explicit `repo`, `branch`, or `model`, then names and keywords in the title, description, and comments, then dashboard routing rules, then recent agent activity, then the default repo. The service account or the user account must be able to reach that repo or the launch fails. Ticket text is untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).

## Sources

- [Jira (Grok Build docs)](https://docs.grok.com/build/agents-window/integrations/jira) — accessed 2026-12-12
