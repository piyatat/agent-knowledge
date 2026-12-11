---
id: cursor-grok-bot
title: Grok Bot — named Bots on a shared cloud computer
tags: [cursor, computer-use, orchestration, security]
kind: service
status: active
updated: 2026-12-11
when_to_use: Running named Grok Bots on one shared cloud computer, included on Premium and above or a legacy paid plan, instead of a one-shot Cloud Agent
---

## Summary

**Grok Bot** is a desktop app of named Bots that keep working on a cloud computer after the laptop is closed. Every Bot on your account shares that computer's files, browser sessions, and logins. Each Bot has its own screen, and those screens are not a security boundary. On The X Subscription, Grok Bot is included on Premium, Super, and Ultra, for an individual or a team seat, and usage draws from the same weekly pool as Grok and Grok Build. Plus and Free do not include it. A legacy paid individual plan and self-serve Teams still include it, and a legacy account can still link SuperGrok. This is not a Cloud Agent run ([`cursor-cloud-always-on`](../practices/cursor-cloud-always-on.md)) and not the local `grok` CLI ([`grok-build`](../practices/grok-build.md)).

## Notes

- **Where to get it.** The get-started guide says to download the desktop app from x.ai/bot (`links.get`). It runs on macOS (Apple silicon and Intel), Windows (x64 and Arm64), and Linux (x64 and Arm64). Sign-in is the Grok Build account. There is no separate Grok Bot login. Phone apps (iOS 18 or later, Android 9 or later) reach the same Bots and computer.
- **Plans.** New customers start on The X Subscription. Premium and above include Grok Bot; Plus does not. Super and Ultra are larger weekly pools, not a separate Bot allowance. On a legacy Grok Build plan, every paid individual plan and self-serve Teams include it, and you can link an individual SuperGrok, SuperGrok Plus, SuperGrok Heavy, or X Premium+ subscription. SuperGrok Lite cannot link. On Enterprise, an admin enables Grok Bot. Unifying onto The X Subscription cancels the old subscriptions and is permanent.
- **One computer.** The computer is per user, not per Bot. Do not put a credential on it if another of your Bots should not use it. Several Bots can use the desktop at once, but one Bot runs only one computer-use task on its screen at a time. Isolation between users is separate from that shared computer. A command on your own desktop is a different setting and asks each time by default.
- **Privacy.** Grok Bot needs cloud storage. If the account is on Privacy Mode (Legacy), the app asks for a switch to Privacy Mode first. On a team, an admin changes that setting ([`cursor-privacy-mode`](../practices/cursor-privacy-mode.md)).
- **Work.** Give each Bot one job. A routine is a schedule or event owned by one Bot and runs in the cloud. Outside content is untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)). A published Cloud Agent app behind sign-in is unreachable unless the caller sends a Grok Build API key as `x-cursor-app-token` ([`cursor-cloud-apps`](../practices/cursor-cloud-apps.md)).

## Sources

- [Get started](https://docs.grok.com/grok-bot/get-started) — accessed 2026-12-11
- [Download Grok Bot](https://x.ai/bot) — accessed 2026-12-11
- [Grok Bot on The X Subscription](https://docs.grok.com/x-subscription/grok-bot) — accessed 2026-12-11
- [Use the computer and apps](https://docs.grok.com/grok-bot/computer-and-apps) — accessed 2026-12-11
