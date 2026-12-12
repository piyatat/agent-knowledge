---
id: cursor-microsoft-teams
title: Cursor Microsoft Teams — @Build Cloud Agents
tags: [cursor, automations, orchestration, ux]
status: active
updated: 2026-12-12
when_to_use: Starting a shared Cloud Agent from Microsoft Teams with @Build, on a team service account, while the app is still named Cursor
---

## Summary

Microsoft Teams mentions of **`@Build`** start or steer a **Cloud Agent**. The docs call the product Grok Build. The Teams app is still named Cursor, and account linking still signs in at cursor.com. This is not a saved Automation trigger ([`cursor-automations`](../practices/cursor-automations.md)) and not Slack `@cursor` ([`cursor-slack-cloud-agents`](../practices/cursor-slack-cloud-agents.md)). A connected repo provider is still required: GitHub, GitLab, Azure DevOps, or Bitbucket. Channel agents run as a team-owned service account by default, so teammates can follow up in the same thread. The integration page was last updated 2026-12-09. Install starts from that page (`links.get`): Grok Build integrations, or the Microsoft Marketplace listing the page names, then the Cursor app in Teams.

## Notes

- Install from dashboard integrations or the Microsoft Marketplace listing, install the Cursor app in Teams, then connect a repo provider, usage-based pricing, and privacy. Each person links their own Teams identity to a Grok Build account. Cloud Agents and Team Bots in that Microsoft organization share the link. If the account is not linked, the bot sends a Link Account card in a 1:1 chat. The word `account` sent to a Team Bot checks or removes that bot link. `@Build unlink` and `@Build disconnect` unlink Cloud Agents.
- `@Build` plus a prompt starts a run. In a channel thread that already has an agent, another `@Build` mention is a follow-up. Who may follow up is the Team follow-ups setting, not ownership alone. The person who started the agent can always follow up. `@Build help` lists commands. Options, in prose or as `key=value`: `repo`, `env` or `environment` (wins over `repo`), `branch`, `model`. Quote environment names that contain spaces. Inline options beat names inferred from the message. Dashboard defaults apply when nothing is set. Routing order is explicit options, then message content, then recent agent activity, then the default repository.
- Agents started in Teams run under a team-owned service account so personal secrets, files, and tokens stay off the machine. Each message still uses the sender’s own MCP connections, approvals, pull-request and commit credit, and billing. The agent falls back to running as the person who started it when it uses a personal self-hosted machine, a personal environment, a team that restricts Cloud Agent access, or a repository whose GitHub App is not linked to the team. Personal chats and group chats continue from Open in Web or Open in Desktop, not as thread follow-ups. The launch card can switch repository. Completion notifies in Teams, with a view-pull-request action when one was opened.
- Cloud Agents support Privacy Mode and do not support Legacy Privacy Mode, because they need temporary code storage. Display agent summary can show paths and code snippets. Thread text is untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)). Requested permissions are identity, direct messages for setup and notifications, channel and chat message read, and team and channel metadata. The app works in personal chats, team channels, and group chats.

## Sources

- [Microsoft Teams (Grok Build docs)](https://docs.grok.com/build/agents-window/integrations/microsoft-teams) — accessed 2026-12-12
