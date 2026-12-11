---
id: claude-cowork
title: Claude Cowork — knowledge-work agent vs Code tab
tags: [claude, orchestration, browser, automations]
status: active
updated: 2026-12-11
when_to_use: Distinguishing Claude Cowork from Claude Code, or configuring Cowork cloud tasks, browser, or permissions
---

## Summary

**Claude Cowork** is Anthropic’s agentic knowledge-work surface (research, files, documents, spreadsheets, browser). It is not the Code tab ([`claude-code-desktop`](../practices/claude-code-desktop.md)) and not `claude.ai/code` ([`claude-code-on-the-web`](../practices/claude-code-on-the-web.md)). Paid plans are Pro, Max, Ultra, Team, and Enterprise. Desktop on macOS, Windows, and Linux (beta) includes it on every paid plan. Web and mobile include it on Pro, Max, Ultra, and Team (beta on Team), and on Enterprise when an owner enables it. The Chrome side panel is on every paid plan; an Enterprise owner also enables Claude in Chrome and Cowork in the cloud. The unified chat-and-Cowork experience is on for Pro, Max, and Ultra, and for Team and Enterprise where the organization turns it on. Organizations that use zero data retention cannot enable it. Code stays a separate tab.

## Notes

- **Where the session runs.** The get-started guide describes Cowork tasks as running in the cloud, so work continues when the laptop sleeps, and the same session opens from desktop, web, or mobile. Local files, the built-in desktop browser, and computer use still need the Desktop app open and connected on macOS or Windows. On Team, “Run Cowork in the cloud” is on by default. On Enterprise it is off until an owner turns it on, and a custom role needs that capability. With the HIPAA configuration applied to Claude Code (local mode) and Cowork (local mode), cloud Cowork is not available. Cowork itself is on by default, and off by default when the organization has enabled HIPAA. Dispatch is retired.
- **Permissions.** Manual asks. Auto reviews actions and is rolling out as the default on Pro, Max, Ultra, and Team. Enterprise tasks outside the Chrome Cowork side panel still start in Manual; that side panel starts in Auto. A connector tool set to Always allow skips Auto’s check, except a tool the connector marks as destructive. Skip does not run that check, but a tool set to Always ask still pauses. On Team and Enterprise, “Allow Always allow” for write-capable connector tools is off by default, so those tools are approved per task. Deleting a file in a folder you connected still needs an explicit Allow. Claude does not ask before deleting files the task keeps for itself.
- **Network.** Cowork respects the organization’s network egress permissions, applied when the session is created. A change during a conversation does not affect that conversation. Egress settings do not apply to web fetch, web search, artifacts, or MCP, including Claude in Chrome. Web fetch runs server-side and is limited to search results and URLs you shared.
- **Plugins and schedules.** Plugins bundle skills, connectors, and sub-agents and are saved to the account, so they also show up in chat and Claude Code. `/schedule` runs in the cloud and does not need the device awake. Treat page content and connectors as injection sources ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md), [`computer-use-containment`](../practices/computer-use-containment.md)).
- **Unified Claude on 3P.** Current Desktop reads an unset `desktopHome` as `standard`. A configuration that leaves only Code on (`coworkTabEnabled` false and `chatTabEnabled` not true) on Desktop 5.1231.0 or later reads unset as `off` until 2026-12-17. Set `desktopHome` to `off` to keep Chat and Cowork off. The first Cowork-capable conversation may download the VM bundle from `downloads.claude.ai`. Limit tools with `disabledBuiltinTools` and `builtinToolPolicy`. `"Bash"` in that list applies in Code sessions too ([`claude-desktop-home`](../practices/claude-desktop-home.md)).

## Sources

- [Get started with Claude Cowork](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork) — accessed 2026-12-11
- [Use Claude Cowork on Team and Enterprise plans](https://support.claude.com/en/articles/13455879-use-claude-cowork-on-team-and-enterprise-plans) — accessed 2026-12-11
- [Unified Claude in Claude Desktop on 3P](https://claude.com/docs/third-party/claude-desktop/unified-claude) — accessed 2026-12-11
- [Download Claude](https://claude.com/download) — accessed 2026-12-08
- [Claude Cowork product](https://claude.com/product/cowork) — accessed 2026-09-23
