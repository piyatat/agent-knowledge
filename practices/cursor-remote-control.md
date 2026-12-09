---
id: cursor-remote-control
title: Grok Build Remote Control — phone handoff for a desktop session
tags: [cursor, ux, session, security]
status: active
updated: 2026-12-09
when_to_use: Handing a desktop Grok Build session to the phone, with the agent loop in the cloud and tool calls still on the computer
---

## Summary

**Remote Control** is the phone path for an agent already running on your computer. The **agent loop** moves to Grok Build's cloud and **tool calls stay on the machine**. The mobile page opened on 2026-12-09 does not describe a second mode that leaves the loop on the computer. It is not Claude Remote Control ([`claude-code-remote-control`](../practices/claude-code-remote-control.md)) and not Copilot CLI `/remote` ([`github-copilot-remote-control`](../practices/github-copilot-remote-control.md)). The inbox itself is [`cursor-ios`](../practices/cursor-ios.md).

## Notes

- **Where.** Agents Window only. Client **3.9.8+**. Settings → Agents must be on before `/remote-control`. Send the next message after the slash command. The session shows up in the phone inbox. The computer must stay awake and online; Keep this computer awake is under Settings → Agents while the machine is plugged in.
- **Account.** Premium, Super, Ultra, Teams, and Enterprise, and the legacy Start, Pro, Pro+, and Ultra plans, for users with Cloud Agents access. Cloud data storage must be allowed. Privacy Mode (Legacy) cannot start Cloud-backed agents ([`cursor-privacy-mode`](../practices/cursor-privacy-mode.md)). Local or Remote SSH workspace. A Git remote is not required.
- **Teams.** Dashboard → Cloud Agents → Self-Hosted. Turning Remote Control on also enables the team's self-hosted worker access. While it is off, members cannot enable Remote Control or hand a local session to another device. Admins see registered computers and paired devices and can revoke a device, a computer (until that owner turns Remote Control back on there), or every computer for a member.
- **Trust.** Repository, secrets, credentials, and build caches stay on the machine. Tool results and the model context needed to continue the session cross to Grok Build. Sessions are bound to your account and your machine. This is not a sandbox ([`cursor-run-modes`](../practices/cursor-run-modes.md)).

## Sources

- [Grok Build for iOS](https://cursor.com/docs/cloud-agent/mobile) — accessed 2026-12-09
