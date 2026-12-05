---
id: claude-code-337-background-skill-and-unchecked-exit
title: Claude Code exited when auto mode could not check, or a skill left the chat
kind: knowledge
tags: [claude, skills, headless, plugins]
status: active
updated: 2026-12-05
when_to_use: A headless Claude Code run exited 1 with no tool error, a skill left the conversation, or an allowlist stopped blocking Artifacts
---

## Summary

Claude Code 2.1.337 (2026-12-04) makes `claude -p` and Agent SDK runs exit 1 when auto mode could not check an action. Desktop, cloud, and Remote Control sessions can move a running skill to the background unless its frontmatter says `background: false`. `allowedMcpServers` no longer blocks Claude Code’s own Artifacts server. `/plugin install` accepts a git, HTTPS, or `owner/repo` address and installs it immediately.

## Notes

- **An unchecked auto-mode action fails the process.** `claude -p` and SDK runs end with `is_error: true` and exit code 1 when auto mode could not check an action. `CLAUDE_CODE_DISABLE_UNCHECKED_ACTIONS_ERROR=1` turns that exit off. In VS Code, the desktop app’s Code tab, and background agents, the same gap now asks for approval instead of refusing. On gateways, cloud providers, and self-hosted runners, the reply or the session error says when the safety check was refused or may be blocked, and who can fix it.
- **A skill can leave the conversation.** “Run in background” is available for a running skill in Desktop, cloud, and Remote Control sessions, except on third-party providers. `background: false` in that skill’s frontmatter keeps it in the conversation. `/loop` and other session-only scheduled tasks no longer run twice after you fork a session that is still open. That double run was a bug in earlier builds.
- **Plugins install from an address, and an allowlist missed Artifacts.** In the terminal, `/plugin install` takes a `git@` address, an `https://` URL, or an `owner/repo` name and the plugin is usable right away. `claude plugin configure`, `claude plugin install --config`, and `/plugin install` refuse options for a plugin the organization blocks. A plugin installed by `claude plugin install` in another terminal, or by a SessionStart hook, can load in an already open session without `/reload-plugins`. `allowedMcpServers` no longer blocks Claude Code’s own Artifacts server. `deniedMcpServers` and the organization’s Artifacts setting still do.
- **Hooks see which MCP servers are built in.** Hook input now includes `built_in` on MCP server details. Claude Desktop sets it on its own servers, and some of those servers run commands or control the computer. The left arrow and `/background` refuse a session that uses `CLAUDE_CODE_OAUTH_TOKEN` from the shell when the saved login belongs to another organization. Signing in to an Enterprise Admin Console organization keeps the computer’s managed allow rules and default mode, and its status line and MCP server list, unless that console has its own.

## Sources

- [Claude Code changelog](https://code.claude.com/docs/en/changelog) — accessed 2026-12-05
- [v2.1.337](https://github.com/anthropics/claude-code/releases/tag/v2.1.337) — accessed 2026-12-05
