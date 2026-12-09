---
id: cursor-linear-cloud-agents
title: Cursor Linear — @Build Cloud Agents vs automations
tags: [cursor, linear, automations, orchestration]
status: active
updated: 2026-12-09
when_to_use: Delegating a Linear issue to Build or mentioning @Build, where the Linear app was renamed from Cursor and triage rules still need a human assignee
---

## Summary

Linear **@Build** (or assigning the issue to **Build**) starts a Cloud Agent. The app appears as Build in Linear and was formerly listed as Cursor. Existing installs do not need a reinstall or a new authorization. That is not a Linear **Automation** trigger (issue created, status, or end of cycle), not a running agent's subscription, and not a Linear Loop ([`linear-loops-agent`](../practices/linear-loops-agent.md)). Slack still documents `@Cursor` ([`cursor-slack-cloud-agents`](../practices/cursor-slack-cloud-agents.md)).

## Notes

- A Grok Build admin connects Linear from integrations, authorizes a workspace and team, then finishes Cloud Agent setup: a repository provider and default repository, usage-based pricing, and privacy. First use links the accounts. PR creation needs a repository provider.
- Start: assign the issue to **Build**, or mention `@Build` in a comment. Non-development work is filtered out. Mention `@Build` again to follow up a running agent. Status appears in Linear; PRs open when the run finishes.
- Config keys (`[key=value]` in the issue or comment, or parent-child labels on the issue or project): `repo` (`owner/repository`), `branch`, `model`. The label group for repositories must be named exactly `repo` (case insensitive, not "Repository").
- Repository resolution: `[repo=…]` in the issue or its comments, then issue labels, then project labels, then the dashboard default repository.
- Linear triage rules can assign Build. Linear still requires a **human assignee** for those rules to fire. Issue and comment text is untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).

## Sources

- [Linear integration](https://docs.grok.com/build/agents-window/integrations/linear) — accessed 2026-12-09
- [Cloud Agents](https://docs.grok.com/build/agents-window/cloud-agent) — accessed 2026-12-09
