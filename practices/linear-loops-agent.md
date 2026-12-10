---
id: linear-loops-agent
title: Linear Automations — scheduled and event-triggered Linear Agent (formerly Loops)
tags: [linear, automations, mcp, orchestration]
status: active
updated: 2026-12-10
when_to_use: Scheduling or triggering Linear Agent with Automations, formerly Loops, including Slack reactions and inbound webhooks
---

## Summary

**Automations** (formerly **Loops**) are saved Linear Agent workflows. They run on a schedule or when a supported issue, project, initiative, cycle, release, pull-request, Slack, or webhook event matches. The Loops docs URL now serves this Automations guide. This is not a Cursor `@Cursor` Cloud Agent ([`cursor-linear-cloud-agents`](../practices/cursor-linear-cloud-agents.md)) and not a Cursor Automation Linear trigger ([`cursor-automations`](../practices/cursor-automations.md)). Runs spend workspace AI credits. The guide does not limit the feature to paid plans. On Enterprise, owners can enable it only for selected teams.

## Notes

- Create one from the workspace **Automations** sidebar, a team Automations tab, a template, a prompt, or by finishing the outcome in Linear Agent chat (⌘/Ctrl+J) and asking Linear to save it. Turn the feature on under Settings → Features → Automations. Caps: 100 automations per team, 500 workspace-level, 100 unpublished drafts per person, and 8 conditions. Names stop at 64 characters and descriptions at 255.
- **Reasoning level** under Capabilities & access: **Auto** (Linear picks), **Low**, **Medium**, or **High**. High costs more. A workspace template copies instructions, supported trigger configuration, schedules, and compatible settings. It does not copy owner, enabled state, team access, trusted external sources, or connector auth. Slack/chat, pull-request, and webhook triggers cannot be saved as templates. A triage template needs a destination team that has triage enabled.
- **GitHub pull-request triggers** need a connected repository the workspace allows automations to access, plus Settings → Features → Automations → **Allow automations to access code**. Personal GitHub access is not enough. Events include create, ready for review, status (including Merged), reviewers, GitHub team reviewers, labels, pushes, checks, reviews, comments, and resolved comments. Merged is a status change, not a deploy, and a later edit of an already merged pull request does not start another run. **Run now** is unavailable for pull-request triggers. Access code is Disabled, Read, or Read & write. Write also needs coding sessions enabled.
- **Slack.** A message trigger is a new top-level message in a selected public or private channel. A private channel requires Linear to be invited into that channel, and the person configuring the trigger has to belong to it. A reaction trigger is a selected emoji on a top-level message, and the automation runs at most once per message. Externally shared channels, direct messages, thread replies, edits, guest posts, Linear or Asks posts, and bot mentions do not start a run. An admin turns on Linear Agent and Allow Automations access under Settings → Integrations → Slack. Posting uses the workspace Slack connection, not a personal Slack MCP. An automation can use one Slack workspace. Posts link back to the run.
- **Webhooks.** The trigger provides a URL and a secret. A successful call returns **202 Accepted**, which means the event was received, not that the run finished. Retry the same event with the same Webhook-Id and the same secret so it does not run twice. Rotating or removing a secret invalidates the previous value immediately. Standard Webhooks signatures can replace the bearer secret.
- MCP connectors are workspace-scoped. Enterprise owners or Business admins can allow any connector or only an allowlist. **Manage tools…** picks tools. Automatic approval skips prompts and does not grant extra access in the other product. Web access can send workspace content off Linear. **Allow changes outside of triggering entity** does not apply to scheduled, Slack, or webhook runs. Issue triggers that start from Slack or email need those sources enabled; workspace owners choose the trusted trigger sources. When credits run out, automations pause unless an admin buys more or turns on auto top-up. Purchased credits expire 12 months after purchase. Promotional credits expire on their own terms. Treat trigger text as untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).

## Sources

- [Sign up for Linear](https://linear.app/signup) — accessed 2026-12-10
- [Automations](https://linear.app/docs/automations) — accessed 2026-12-10
- [Automations (Loops URL)](https://linear.app/docs/loops) — accessed 2026-12-10
