---
id: claude-code-desktop
title: Claude Code Desktop — Code tab vs CLI vs cloud
tags: [claude, ux, orchestration, hosting]
status: active
updated: 2026-12-11
when_to_use: Using the Claude Desktop Code tab, choosing Desktop vs CLI, or sending a CLI session with /desktop
---

## Summary

The Claude Desktop app’s **Code** tab is a GUI on the same engine as the CLI. A session needs a Pro, Max, Ultra, Team, or Enterprise plan. Environments are Local, Cloud, SSH, or Windows WSL. Panes include chat, diff, browser, terminal, file, plan, tasks, subagent, and the iOS Simulator on macOS. Local sessions share `CLAUDE.md`, hooks, skills, and `settings.json` with the CLI. Session lists stay separate until you move a CLI session with `/desktop` or `/resume`. Code stays its own tab when Unified Claude is on ([`claude-desktop-home`](../practices/claude-desktop-home.md)). This is not Claude Code on the web ([`claude-code-on-the-web`](../practices/claude-code-on-the-web.md)), not Remote Control ([`claude-code-remote-control`](../practices/claude-code-remote-control.md)), not VS Code ([`claude-code-vscode`](../practices/claude-code-vscode.md)), and not Cowork ([`claude-cowork`](../practices/claude-cowork.md)).

## Notes

- **Permission modes.** Manual (`default`), Accept edits (`acceptEdits`), Plan (`plan`), Auto (`auto`), and Bypass permissions (`bypassPermissions`). `dontAsk` is CLI-only. Auto is available on the Anthropic API for Opus 4.6 or later, Sonnet 4.6 or later, Haiku 5.5, or a Fable model. Admins can turn it off with `disableAutoMode`. Bypass has a Settings toggle on Pro, Max, and Ultra. On Team and Enterprise, organization policy controls it and there is no Settings toggle. Cloud sessions, including a self-hosted environment, support Accept edits, Plan, and Auto. They do not offer Bypass. In a cloud Accept edits session, most shell commands and file edits run without asking.
- **Computer use.** On for the Code tab on macOS and Windows for Pro, Max, and Ultra, after you enable it in Settings > Capabilities. It is a public beta on Team and Enterprise: Desktop v18.33141.0 or later, and an Owner turns it on. Some organizations cannot turn it on. The Linux desktop app does not have computer use. The iOS Simulator pane does not need it ([`claude-code-computer-use`](../practices/claude-code-computer-use.md)).
- **Moving a CLI session.** `/desktop` works on macOS, Windows, and Linux outside WSL when you sign in with a Claude subscription. ARM64 Windows needs Claude Code v2.1.334 or later. Linux needs v2.1.335 or later and a graphical desktop. It is not available in Docker, over SSH, in a background session, with an API key, or on Bedrock, Agent Platform, or Foundry. `claude --desktop` (v2.1.285 or later) opens Desktop on the current directory. In a local Desktop session, `/resume` continues a CLI session on this computer as the same session, not a copy. That command is not available in SSH, WSL, or cloud sessions.
- **Worktrees and Dispatch.** Worktree is off until you turn it on before the session starts. The default store is `.claude/worktrees/`. Dispatch is retired. Phone handoff is Claude Code on mobile.
- **What Desktop does not share.** No `--print` or `--output-format`. Agent teams stay CLI-only. Desktop uses dynamic workflows and cross-session messaging, and that messaging does not see cloud sessions or sessions started from the CLI or VS Code. Code Mode stays off even if settings turn it on. Local Code sessions also load MCP servers from `claude_desktop_config.json` (they win on a name clash, and in WSL they run on Windows). The standalone CLI does not load that file.
- **Third-party and Unified Claude.** Desktop uses Anthropic’s API unless you route it through a gateway or a 3P provider ([`claude-code-gateway`](../practices/claude-code-gateway.md)). Gateway delivery of managed MCP servers needs Claude Code v2.1.232 or later on the gateway server. On 3P, an unset `desktopHome` reads as `standard`, except a Code-only configuration on Desktop 5.1231.0 or later, which reads unset as `off` until 2026-12-17. Set `desktopHome` to `off` to keep Chat and Cowork off after that date. `"Bash"` in `disabledBuiltinTools` applies in Code as well as Cowork.

## Sources

- [Desktop application](https://code.claude.com/docs/en/desktop) — accessed 2026-12-11
- [Unified Claude in Claude Desktop on 3P](https://claude.com/docs/third-party/claude-desktop/unified-claude) — accessed 2026-12-11
- [Download Claude](https://claude.com/download) — accessed 2026-12-06
