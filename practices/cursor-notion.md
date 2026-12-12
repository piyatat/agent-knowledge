---
id: cursor-notion
title: Grok Build in Notion — agents from specs and task boards
tags: [cursor, automations, orchestration, ux]
status: active
updated: 2026-12-12
when_to_use: Delegating a Notion spec or task to a Grok Build agent that uses a personal API key, on a Notion Business or Enterprise plan
---

## Summary

Grok Build in Notion (beta) runs a Cloud Agent from Notion Agents. It is available to every Grok Build user on Notion Business or Enterprise. The integration page (`links.get`), still dated 2026-11-23 when opened 2026-12-12, is where setup starts: Notion Agents, New Agent, Grok Build. Setup, mentions, and task assignment stay in Notion. Code and pull requests run in a sandboxed Cloud Agent VM. Usage bills the existing Grok Build account. There is no extra Notion charge. The agent is created in Notion as Grok Build and is tied to one person's API key. This is separate from Grok Bot's Notion plugin ([`cursor-grok-bot`](../practices/cursor-grok-bot.md)) and from Jira or Linear mentions ([`cursor-jira`](../practices/cursor-jira.md), [`cursor-linear-cloud-agents`](../practices/cursor-linear-cloud-agents.md)).

## Notes

- **Requirements.** GitHub connected on the Grok Build account, for repos and pull requests. A Grok Build User API key, created during setup. Notion Business or Enterprise.
- **Install.** In Notion: Agents, New Agent, Grok Build. Start from a template (Code Q&A, Bug Triage, and others) or from scratch. Paste the API key. Share the pages, databases, and spaces that agent needs, such as the task database and spec pages. Repos, environment, and connections come from that user's Grok Dashboard.
- **Permissions.** The key is personal, so activity belongs to that Grok Build account, not the whole Notion workspace. Each agent only sees Notion content listed in Tools & access. Permissions are not inherited from whoever starts a run. The first mention on a page asks for page access. A workspace where the agent has no permission should prompt for access. A private page has to be shared with the agent. A page limited to a group the agent is not in stays closed.
- **Use.** Comment and mention the agent on a spec, then open View chat. Or assign a database task. The agent updates status, posts comments, and links pages or PRs. Mentions in comments are the reliable path. A mention in the page body is less reliable. The agent-mentioned trigger has to be on. Sessions also show in the Agents Window.
- **GitHub push.** The token needs Contents read/write and Pull requests read/write. Check SSO or org approval, the default repository, and replace an expired token. Runs follow the privacy settings already set in the Agents Window, including zero data retention. Spec and task text is untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).

## Sources

- [Notion (Grok Build docs)](https://docs.grok.com/build/agents-window/integrations/notion) — accessed 2026-12-12
