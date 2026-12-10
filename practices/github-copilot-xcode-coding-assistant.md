---
id: github-copilot-xcode-coding-assistant
title: Copilot in Xcode’s coding assistant — native Intelligence vs extension
tags: [github, ux, interoperability, preview]
status: active
updated: 2026-12-10
when_to_use: Enabling GitHub Copilot in the Xcode 27.3 coding assistant, instead of the separate Copilot for Xcode extension
---

## Summary

**Xcode 27.3 RC** release notes list GitHub Copilot in the coding assistant (feedback 185837709). That build requires a Mac on macOS Tahoe 26.6 or later. Setup is Xcode, Settings, Intelligence, not the GitHub Copilot for Xcode extension ([`github-copilot-xcode-eclipse`](../practices/github-copilot-xcode-eclipse.md)). Apple's download page offers the App Store Xcode and a separate beta list; the Copilot line is a new feature in the 27.3 RC notes, so a release that is still on 27.2 does not include it. This is not Cursor's `xcrun mcpbridge` ([`cursor-xcode`](../practices/cursor-xcode.md)) and not JetBrains Air ([`github-copilot-jetbrains-air`](../practices/github-copilot-jetbrains-air.md)).

## Notes

- **Where to get it.** Apple's download page is the install entry: the App Store build under Development essentials, and beta versions (including the Xcode beta listed with the latest releases) on the same page. Install the 27.3 RC before expecting the native Copilot agent.
- **Two Copilot surfaces.** GitHub's Xcode quickstart still documents the extension: Editor, GitHub Copilot, Open Chat, plus inline suggestions. The native assistant is the coding-assistant provider the 27.3 RC notes add. Apple's coding-intelligence page says you enable an agent under Intelligence settings with Get, then Install, and that the agent may receive project files. That page names ChatGPT and Claude, plus Add an Agent for any ACP agent. Do not assume agent mode, MCP, checkpoints, or custom agents from the extension's feature matrix apply to the native assistant.
- **RC caveat.** The same 27.3 RC notes say plugins installed in directory paths that contain spaces might trigger hook errors. The native assistant was announced as a public preview on 4 November 2026; the notes opened on 10 December 2026 are the RC, not that beta.
- **Leaving the Mac.** Treat prompts and project files the assistant sends to Copilot as leaving the Mac ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).

## Sources

- [Xcode 27.3 RC Release Notes](https://developer.apple.com/documentation/xcode-release-notes/xcode-27_3-release-notes) — accessed 2026-12-10
- [Download](https://developer.apple.com/download/) — accessed 2026-12-10
- [Setting up coding intelligence](https://developer.apple.com/documentation/xcode/setting-up-coding-intelligence) — accessed 2026-12-10
- [GitHub Copilot is now available in Xcode’s coding assistant](https://github.blog/changelog/2026-11-04-github-copilot-is-now-available-in-xcodes-coding-assistant/) — accessed 2026-11-04
