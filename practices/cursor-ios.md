---
id: cursor-ios
title: Grok Build for iOS — cloud inbox and Remote Control
tags: [cursor, ux, mobile, orchestration]
status: active
updated: 2026-12-09
when_to_use: Starting or steering a Grok Build cloud agent from the iPhone or iPad app, or handing a desktop session to the phone with Remote Control
---

## Summary

**Grok Build for iOS** is the native inbox for the same Cloud Agents backend as cursor.com/agents and the desktop Agents Window. It is not an IDE. Search the App Store for **Grok Build**. Versions before **1.21.0** were listed as Cursor; updating keeps the sign-in and agents. The listing opened on 2026-12-09 is published by X Corp., requires iOS 26.0 or iPadOS 26.0, and also lists Apple Vision on visionOS 26.0. Android is planned. Not Slack `@cursor` ([`cursor-slack-cloud-agents`](../practices/cursor-slack-cloud-agents.md)) and not Claude Remote Control ([`claude-code-remote-control`](../practices/claude-code-remote-control.md)).

## Notes

- **Plans.** Premium, Super, Ultra, Teams, and Enterprise, plus the legacy Start, Pro, Pro+, and Ultra plans, when the plan includes Cloud Agents. SSO works. English UI. **Privacy Mode (Legacy) cannot start agents** — the app prompts a one-way switch to Privacy Mode ([`cursor-privacy-mode`](../practices/cursor-privacy-mode.md)). Runs are tagged `source: iosApp`. Cache-first inbox; Live Activities for up to eight agents; push when a turn finishes.
- **On device.** Pick a Cloud machine, a pool, or one of My Machines. Any cloud-agent model runs at its maximum context. Design Mode on photos, camera shots, or UI ([`cursor-design-mode`](../practices/cursor-design-mode.md)). Dictate, or start a voice chat, including from Siri ([`cursor-voice-chat`](../practices/cursor-voice-chat.md)). Slash commands, skills, and automations already configured. Choose MCP servers per run, including Slack. Tap a subagent card for its transcript. Review diffs, commits, deployments, approvals, comments, and checks; change reviewers; squash-merge, mark ready, update the branch, toggle auto-merge, publish, or close. iPad keeps chat beside review and accepts Apple Pencil on an image.
- **Web only.** Editor, terminal, and file browser (mobile shows the diff). Environments and secrets. Adding MCP servers. Connecting GitHub or GitLab. Automations, rules, and skills admin. Billing and usage.
- **Across devices.** Desktop and web agents appear in the mobile inbox. Mobile-started agents appear in the desktop Cloud Agents panel. From a local IDE chat, use **Move to Cloud**, or hand the session to the phone with Remote Control ([`cursor-remote-control`](../practices/cursor-remote-control.md)).
- **Remote Control** (Agents Window only, Grok Build **3.9.8+**). The agent loop moves to the cloud; terminal, edits, tests, and git stay on the computer. Turn it on under Settings → Agents, run `/remote-control`, then send the next message. Needs cloud data storage. Local or Remote SSH workspace; a Git remote is optional. Keep the computer awake (optional Keep this computer awake while plugged in). Teams and Enterprise: an admin enables it at Grok Dashboard → Cloud Agents → Self-Hosted, which also turns on self-hosted worker access. While that switch is off, members cannot hand a local session to another device. Admins can see registered computers and paired devices and revoke one device, one computer, or every computer for a member.

## Sources

- [Grok Build for iOS](https://cursor.com/docs/cloud-agent/mobile) — accessed 2026-12-09
- [Grok Build on the App Store](https://apps.apple.com/app/cursor/id6767085653) — accessed 2026-12-09
