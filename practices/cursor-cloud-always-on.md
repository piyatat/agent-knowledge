---
id: cursor-cloud-always-on
title: Grok Build cloud agents — subscriptions, /goal, and opt-in isolation
tags: [cursor, orchestration, subagent, durability]
kind: service
status: active
updated: 2026-12-11
when_to_use: Keeping a Grok Build Cloud Agent awake for GitHub, Slack, Linear, or a timer, where a service-account run cannot subscribe and a pending check holds CI
---

## Summary

A Grok Build Cloud Agent can wait on events and wake in the same conversation. Subscriptions cover one GitHub pull request, CI on a branch, Slack thread replies and channel messages, Linear issue create/state and comments, and a one-off or cron timer. Bursts coalesce, and a subscription lasts at most 180 days. A service-account agent, including an automation set to run as a service account, does not get the subscribe skill. `/goal` is still a long-lived objective and is still rolling out. Subagents share the parent checkout unless you ask for isolation. On The X Subscription, Cloud Agents are Premium and above, Teams, and Enterprise; Free and Plus do not include them. Legacy Start, Pro, Pro+, and Ultra still include them.

## Notes

- **Subscriptions.** Events arrive as follow-ups with the conversation's context. Several events close together can wake the agent once, and it re-reads the pull request, thread, or issue before acting. The agent also unsubscribes when the wait is over. Recurring checks are the built-in `/loop` skill. Describe the wait in the prompt, or invoke the subscribe skill. GitHub, Slack, and Linear each need that integration connected.
- **CI waits on every check.** A CI subscription delivers one result for the commit, success or failure with the failed check names, only after every check has finished. One check left pending holds the whole result. Finish those with GitHub's required conclusion so the subscription can deliver while merge stays blocked.
- **Who can subscribe.** The agent must be owned by a person. Automations that run as a service account do not get subscription tools. Automatic GitHub Actions retries on a pull request the agent opened are separate ([`cursor-cloud-pr-artifacts`](../practices/cursor-cloud-pr-artifacts.md)) and, on the help page, are Teams and Enterprise only.
- **`/goal`.** The agent overview still documents `/goal` for an objective that continues until it is done, for example fixing flaky tests until CI is green. In the TUI, Ctrl+C pauses the goal. Pair it with a Custom Mode or with `/loop`. If the slash is missing, the page says to try a new chat ([`cursor-cli-headless`](../practices/cursor-cli-headless.md)).
- **Subagents.** They start with a clean context and do not see the parent's history. They share the parent's checkout by default, so parallel edits can overwrite each other. Asking for isolation gives each child its own branch: a git worktree on the same machine, or its own cloud VM and clone. `/in-cloud` from a local session hands the next task to a cloud subagent on its own VM. Steering still waits for the next tool boundary ([`cursor-message-queue`](../practices/cursor-message-queue.md)).
- **Plans and moves.** "Move to Cloud" copies the conversation, not uncommitted local files. Commit or stash first. Usage is the same plan pool as editor and CLI agent work, at the selected model's rate. Legacy request-based plans bill Cloud Agents in Max Mode. Origin can be the SCM ([`cursor-origin`](../practices/cursor-origin.md)). The same runs show in the iOS inbox ([`cursor-ios`](../practices/cursor-ios.md)).
- **Untrusted input.** Review text, Slack, and Linear comments are prompt-injection surface ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)). Personal skills reach these VMs only when Sync Skills is on ([`cursor-skills-cloud-sync`](../practices/cursor-skills-cloud-sync.md)).

## Sources

- [Cloud Agent capabilities](https://docs.grok.com/build/agents-window/cloud-agent/capabilities) — accessed 2026-12-11
- [What can Cloud Agents do?](https://docs.grok.com/build/agents-window/help/ai-features/cloud-agents) — accessed 2026-12-11
- [Agent overview](https://docs.grok.com/build/agents-window/agent/overview) — accessed 2026-12-11
- [Agents Window subagents](https://docs.grok.com/build/agents-window/subagents) — accessed 2026-12-11
