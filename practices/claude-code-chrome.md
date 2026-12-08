---
id: claude-code-chrome
title: Claude Code Chrome — Claude in Chrome browser tools
tags: [claude, browser, computer-use, mcp]
status: active
updated: 2026-12-08
when_to_use: Connecting Claude Code to Claude in Chrome, where an API key, zero data retention, or a third-party host keeps the browser off
---

## Summary

**Chrome integration** connects Claude Code (CLI or VS Code) to the **Claude in Chrome** extension so Claude can open tabs, click, type, read console and DOM, upload files, and record GIFs in the signed-in browser. The desktop download page also lists that extension as a Claude connector. This is not the Grok Build browser ([`cursor-browser`](../practices/cursor-browser.md)), not Playwright MCP, and not computer use of native apps ([`claude-code-computer-use`](../practices/claude-code-computer-use.md)).

## Notes

- **Who can turn it on.** Chrome, Edge, or another detected Chromium browser (Brave, Arc, Vivaldi, Opera), extension 1.0.36 or later, and a direct Anthropic login on Pro, Max, Ultra, Team, or Enterprise via `/login`. An API key or a `claude setup-token` keeps Chrome off even with `--chrome`. Bedrock, Google Cloud Agent Platform, and Microsoft Foundry do not carry this feature. WSL is unsupported. HIPAA organizations leave Claude in Chrome off until an Owner enables it, and the Business Associate Agreement does not cover data sent to third-party sites through it. Zero data retention for Claude Code disables it inside Claude Code even if the org toggle is on and even if you pass `--chrome`. `/chrome` then reports that organization policy disabled it. The extension can still be used outside Claude Code where the org allows it.
- **Start.** `claude --chrome` shows a one-time site-permission dialog. `/chrome` checks status, reconnects, manages permissions, and picks among connected browsers. Enabled by default is one setting shared by the CLI and VS Code. `claude --no-chrome` skips it for one CLI session. With that setting on and Claude Code 2.1.287 or later, each VS Code session connects as it starts, before `@browser`. Earlier versions, or the setting off, connect when you type `@browser`. A project `.claude/settings.json` cannot force Chrome on with `CLAUDE_CODE_ENABLE_CFC`. Claude Code ignores that env value so a checked-out repo cannot attach the browser.
- **Session.** New tabs go in a tab group tied to the session and share the browser's logins. Login and CAPTCHA pages pause. `/clear` closes the group, including open pages, unless work that survives the clear is still running. Switching sessions, exiting, or clearing while that work runs closes the group only when it holds empty new tabs. If several browsers are connected, Claude asks which one to use and keeps that choice. The extension and Claude Code must be the same claude.ai account and the same organization, or tools return that the browser extension is not connected. `/status` shows Claude Code's organization.
- **Permissions.** Approving a site allows actions there. In auto mode, when the classifier itself approves a browser call, the extension can skip its own per-site check for that call unless a permission rule denies the site. Plan mode prompts before a GIF, a new tab, `tabs_context_mcp` with `createIfEmpty`, or a `browser_batch` that includes those actions. In an interactive CLI session, if bypass-permissions mode is available and feature-flag fetching is off, those plan-mode calls run without a prompt. VS Code still asks before a not-yet-allowed site in Manual, Accept edits, Auto, and Bypass until you type `@browser` in a session that connected at start.
- **Uploads and recordings.** The session must be allowed to read the file. One upload is at most 10 MB total. Files with multiple hard links are refused. From 2.1.293, names or folders used for credentials (`.env`, `.pem`, `.key`, anything under `.ssh`) are refused. GIFs record whatever is visible, including signed-in pages. `deniedMcpServers` on `claude-in-chrome` hides the install prompt. An exclusive `managed-mcp.json` blocks `claude --chrome` unless managed `allowClaudeInChromeWithManagedMcp` is on (2.1.282 or later). The connection uses a native messaging host and `bridge.claudeusercontent.com`. An IP allowlist that blocks that host fails. A service worker that goes idle needs `/chrome` then Reconnect. Before 2.1.290, Reconnect only opened the extension page and did not restart a failed session connection.

## Sources

- [Use Claude Code with Chrome](https://code.claude.com/docs/en/chrome) — accessed 2026-12-08
- [Download Claude](https://claude.com/download) — accessed 2026-12-08
