---
id: github-copilot-computer-use
title: Copilot computer use — desktop GUI from CLI and app
tags: [github, computer-use, cli, security]
status: active
updated: 2026-12-12
when_to_use: Enabling computer use in Copilot CLI or the desktop app, including Linux in app 1.7.0, or contrasting it with Claude or Cursor
---

## Summary

**Computer use** lets **GitHub Copilot CLI** and the **Copilot app** click, type, scroll, drag, and read accessible or visual context in local desktop apps. The October 2026 announcement covered **macOS and Windows**. The app concept page opened 2026-12-12, and app release 1.7.0, add **Linux** (x64 and arm64) in the desktop app. On Linux the app turns the desktop accessibility setting on and leaves it on, starts apps on XWayland under Wayland, and, as root, starts Chromium browsers without their sandbox. It is for GUI-only or legacy software with no API, CLI, or MCP. Not the Actions cloud agent ([`github-copilot-coding-agent`](../practices/github-copilot-coding-agent.md)), not `--cloud` ([`github-copilot-sandbox`](../practices/github-copilot-sandbox.md)), and not Claude Code screen control ([`claude-code-computer-use`](../practices/claude-code-computer-use.md)).

## Notes

- CLI: `/computer on` saves a preference and enables the bundled **computer-use plugin**, MCP server, and skills. `/computer show` reports plugin/MCP/skill state. `/computer off` disables. App: Settings → Computer Use → Enable, or `/computer on`. Local sessions only.
- macOS: grant **Accessibility** and **Screen Recording** to the computer-use helper. Org **managed settings** can block the feature; a local on-preference cannot override ([`github-copilot-managed-permissions`](../practices/github-copilot-managed-permissions.md)).
- Approvals follow the active CLI permission mode (`/permissions show`) or the app **Tool Permissions** (Sessions settings). Allow = this computer-use session; **Always allow** persists and is **shared** between CLI and app on the same machine; deny/cancel refuse. Configured deny rules still win. Review Always allowed apps in the app settings (delete removes the saved approval for both surfaces; it does not revoke a running session — Esc / Stop, then end the session).
- Interrupt: CLI `Esc` `Esc`; app Stop or `Esc`. Prompt with the outcome, the apps, and constraints. Confirm the named app/action matches the request before Always allow.
- Troubleshoot: `/plugin` for the bundled `computer-use` plugin, `/mcp list` for its server, and macOS Prerequisites showing Granted. Pair with [`computer-use-containment`](../practices/computer-use-containment.md) — on-screen content is prompt-injection.

## Sources

- [GitHub Copilot can now interact with desktop apps with computer use](https://github.blog/changelog/2026-10-01-github-copilot-can-now-interact-with-desktop-apps/) — accessed 2026-10-01
- [Using GitHub Copilot CLI to interact with desktop applications](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/computer-use) — accessed 2026-10-01
- [Using the GitHub Copilot app to interact with desktop applications](https://docs.github.com/en/copilot/how-tos/github-copilot-app/computer-use) — accessed 2026-10-01
- [GitHub Copilot app](https://docs.github.com/en/copilot/concepts/copilot-surfaces/github-copilot-app) — accessed 2026-12-12
- [GitHub Copilot app 1.7.0](https://github.com/github/app/releases/tag/v1.7.0) — accessed 2026-12-12
