---
id: claude-code-jetbrains
title: Claude Code in JetBrains — plugin plus hidden ide MCP
tags: [claude, acp, interoperability, ux]
status: active
updated: 2026-12-06
when_to_use: Installing the Claude Code JetBrains plugin plus the CLI, or allowlisting the hidden ide MCP tool
---

## Summary

Claude Code in JetBrains is a **Marketplace plugin plus the `claude` binary on PATH**, not a bundled CLI and not Cursor’s ACP Registry agent ([`cursor-jetbrains-acp`](../practices/cursor-jetbrains-acp.md)). Anthropic publishes the plugin and says the JetBrains Marketplace is third-party software it does not endorse, maintain, or audit. The plugin starts `claude` in the IDE terminal and exposes a hidden local MCP server named `ide` (filtered from `/mcp`) so diffs, selection, and diagnostics reach the CLI. It works with IntelliJ IDEA, PyCharm, Android Studio, WebStorm, PhpStorm, and GoLand. Login accepts a paid Claude plan (Pro, Max, Ultra, Team, or Enterprise) or a Claude Console account. No API key is required.

## Notes

- Install the CLI first, then the plugin from the page at `links.get`, and restart the IDE. If `claude` is not on the IDE PATH, set the Claude command in Settings → Tools → Claude Code [Beta]. The docs’ WSL example is a login shell in the distribution you name. Launch from the integrated terminal, or `/ide` from an external terminal. Remote Development: install on the **host** (Settings → Plugin (Host)), not the local client.
- Features: `Cmd/Ctrl+Esc` quick launch; IDE diff viewer (`/config` → Diff tool `auto` vs `terminal` — the entry appears only while connected); current selection and tab as context (`Read` deny rules block both the selected text and the open-file notice). A message queued while Claude is working keeps the selection from when you pressed Enter. `Cmd+Option+K` / `Alt+Ctrl+K` inserts a file reference such as `@file#L1-99`. Claude does not request diagnostics on its own after edits. `getDiagnostics` (`mcp__ide__getDiagnostics`) is the only model-visible MCP tool, and each call covers one file. The JetBrains plugin does not expose a code-execution tool to the model.
- Security: `acceptEdits` / Auto can edit IDE config files that the IDE later executes — prefer Manual on untrusted prompts. `ide` listens on an ephemeral port with a per-start token in `~/.claude/ide/.lock` (or `$CLAUDE_CONFIG_DIR/ide/`) sent as `X-Claude-Code-Ide-Authorization`. Transport is unencrypted `ws://`. Default bind is `127.0.0.1`; **Accept connections from all network interfaces** exposes the port on the LAN in cleartext — use only for WSL2 NAT / remote-IDE, prefer mirrored networking. PreToolUse MCP allowlists must include `mcp__ide__getDiagnostics`.

## Sources

- [JetBrains IDEs](https://code.claude.com/docs/en/jetbrains) — accessed 2026-12-06
