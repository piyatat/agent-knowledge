---
id: claude-code-slack
title: Claude Code in Slack — retired; Claude Tag is the replacement
tags: [claude, slack, orchestration, ux]
status: deprecated
updated: 2026-12-08
when_to_use: Seeing that the earlier Claude Code Slack app is retired, and using Claude Tag for Team or Enterprise Slack work
---

## Summary

The earlier **Claude Code in Slack** path is retired. The Slack docs page, read 2026-12-08, says that in a workspace that is not connected to **Claude Tag**, `@Claude` replies that the workspace is not set up for Claude Tag. Team and Enterprise use Claude Tag on Anthropic's first-party service. Pro, Max, and Ultra do not get Tag; that page points them at Projects, when the account has them, or at cloud sessions. Tag is not Cursor's Slack app ([`cursor-slack-cloud-agents`](../practices/cursor-slack-cloud-agents.md)).

## Notes

- **Who can use Tag.** The Tag overview says it is Team and Enterprise only. It is not on Free, Pro, Max, or Ultra, and not on third-party deployments. The organization pairs its Slack workspace with its Claude organization. Channel work does not add a per-seat charge. By default anyone in the paired workspace can mention `@Claude` in a channel. An Owner can restrict that. Channel and group-DM work bills to the organization's usage balance, under a spend limit the Owner sets. A one-to-one DM from someone who has connected a Claude account bills that person's seat and needs a seat that includes Claude Code, or, on Enterprise, Cowork on a Standard seat or a usage-based Chat seat.
- **Where it runs.** Tag replies in Slack. The work runs in an ephemeral sandbox that is created when the conversation starts and discarded when the conversation goes idle. It does not run on the person's computer. Connectors, plugins, and skills are configured by an Owner or a Claude Tag admin. A member's own claude.ai connectors are separate and can be used for that member's requests in a channel.
- **What not to follow.** Older notes that tell Pro or Max users to keep the pre-Tag Slack app, invite `@Claude` per channel, or choose Code only versus Code + Chat describe the retired path. The Slack page no longer documents that setup.

## Sources

- [Claude Code in Slack](https://code.claude.com/docs/en/slack) — accessed 2026-12-08
- [Work with Claude Tag](https://claude.com/docs/claude-tag/overview) — accessed 2026-12-08
