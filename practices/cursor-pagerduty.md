---
id: cursor-pagerduty
title: Cursor Automations — PagerDuty incident triggers
tags: [cursor, automations, orchestration, ops]
status: active
updated: 2026-12-12
when_to_use: Starting a Cursor Automation from PagerDuty incident events (not a mention-based Cloud Agent)
---

## Summary

**PagerDuty** is an Automation **trigger** for Grok Build Cloud Agents: incident triggered, acknowledged, resolved, or any incident event. The automations page (`links.get`) says only a team admin can connect or disconnect that integration. There is no `@Cursor` mention surface on PagerDuty (unlike Slack/Linear). The hosted PagerDuty MCP server is a separate product ([`pagerduty`](../practices/pagerduty.md)). This trigger is not a Sentry issue trigger ([`cursor-sentry`](../practices/cursor-sentry.md)).

## Notes

- Events: **Incident triggered**, **Incident acknowledged**, **Incident resolved**, **Any incident event**. Use no-repo for triage/status posts (Slack/MCP only — cannot edit code or open PRs). Attach a repo or multi-repo environment when the run should patch and open a PR. Source-control triggers still require a repo; PagerDuty does not infer one.
- Automations are billed as Cloud Agents at the model’s **max** context window. Connecting MCP grants **every** tool on that server. Incident titles/descriptions are untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)). Memories persist across runs (`MEMORIES.md` by default) and can be poisoned by trigger text.
- Contrast: webhook triggers are a generic POST if PagerDuty is not connected; Sentry has its own issue events. Promoting Private → Team Owned changes identity — re-bind integrations.

## Sources

- [Automations](https://docs.grok.com/build/agents-window/cloud-agent/automations) — accessed 2026-12-12
- [Cursor Automations](https://cursor.com/docs/cloud-agent/automations) — accessed 2026-09-18
- [Cloud agents overview](https://cursor.com/docs/cloud-agent) — accessed 2026-09-18
