---
id: claude-code-desktop
title: Claude Code Desktop — Code tab vs CLI vs cloud
tags: [claude, ux, orchestration, hosting]
status: active
updated: 2026-11-08
when_to_use: Using the Claude Desktop Code tab, choosing Desktop vs CLI, or sending a CLI session with /desktop
---

## Summary

The Claude **Desktop** app’s **Code** tab is a GUI on the same engine as the CLI: parallel sessions, panes (chat, diff, browser, terminal, file, plan, tasks, subagent, iOS Simulator), visual review, and Local / Cloud / SSH / WSL environments. Same `CLAUDE.md`, hooks, skills, and `settings.json` as the CLI; **separate session history**. Not Claude Code on the web ([`claude-code-on-the-web`](../practices/claude-code-on-the-web.md)), not Remote Control ([`claude-code-remote-control`](../practices/claude-code-remote-control.md)), not VS Code ([`claude-code-vscode`](../practices/claude-code-vscode.md)), and not **Cowork** / Unified Claude ([`claude-cowork`](../practices/claude-cowork.md), [`claude-desktop-home`](../practices/claude-desktop-home.md)). Code stays a **separate tab** when Unified Claude turns on.

## Notes

- Prompt setup: Environment (Local, Cloud, SSH, or Windows WSL), project folder (cloud can add multiple repos), model, permission mode. Modes: Manual (`default`), Accept edits (`acceptEdits`), Plan, Auto (Opus 4.6+ / Sonnet 4.6+ / Fable 5 when the account qualifies), Bypass (`bypassPermissions` — enable in Settings on Pro/Max; org policy on Team/Enterprise). Cloud has Accept edits / Plan / Auto only — no Bypass, no Manual (edits are pre-approved). `dontAsk` is CLI-only.
- Desktop-only: drag-and-drop panes, file attachments (images/PDFs), Browser pane (dev-server preview + external sites; clean profile, not Chrome extension logins), **computer use** (off by default; Pro/Max research preview; macOS/Windows; Linux has no computer use — [`claude-code-computer-use`](../practices/claude-code-computer-use.md)), **Dispatch** in the Cowork tab (Pro/Max; Team/Enterprise unsupported) which routes bugs/tests/PRs into a Code session, automatic worktrees, `/desktop` from a subscribed CLI (macOS and x64 Windows; not API-key / Bedrock / Agent Platform / Foundry).
- Shared config: `CLAUDE.md`, `.mcp.json`, `~/.claude.json`, hooks, skills. Local Code also loads `claude_desktop_config.json` MCP (wins on name clash); standalone CLI does not — `claude mcp add-from-claude-desktop` copies them. No `-p` / `--output-format`. Agent teams stay CLI-only; Desktop uses workflows and cross-session messaging instead.
- **Claude apps gateway (v2.1.296):** `managed.policies[]` accepts a **`code`** key — same settings shape as `cli`, applied in the Code tab. Together with `desktop`, it turns on Desktop gateway mode. If a Code session cannot start (including a machine not set up for the gateway’s `code` settings), the reason shows as a reply ([`claude-code-gateway`](../practices/claude-code-gateway.md)).
- **Unified Claude / `desktopHome` (2026-11-10):** Chat+Cowork merge does **not** absorb Code. `desktopHome: off` leaves Code (if enabled). Unset `coworkEgressAllowedHosts` no longer keeps Code-tab shell off-network on a device whose only config is a local file unless `blockReadsOutsideWorkingDirectories` is on ([`claude-desktop-home`](../practices/claude-desktop-home.md)). Windows OpenSSH connections now use `ssh.exe`, not `Claude.exe`.

## Sources

- [Download Claude](https://claude.com/download) — accessed 2026-12-06
- [Desktop application](https://code.claude.com/docs/en/desktop) — accessed 2026-10-09
- [CHANGELOG.md](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) — accessed 2026-10-09
- [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web) — accessed 2026-09-12
- [Remote Control](https://code.claude.com/docs/en/remote-control) — accessed 2026-09-12
- [Get started with Claude Cowork](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork) — accessed 2026-09-23
- [Unified Claude in Claude Desktop on 3P](https://claude.com/docs/third-party/claude-desktop/unified-claude) — accessed 2026-11-08
- [Configuration changelog](https://claude.com/docs/third-party/claude-desktop/configuration-changelog) — accessed 2026-11-08

