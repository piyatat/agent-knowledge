---
id: openclaw-agent
title: OpenClaw — Gateway, workspace files, skills, Code Mode
tags: [openclaw, cli, skills, agents-md]
status: active
updated: 2026-12-09
when_to_use: Installing or hardening OpenClaw (Gateway, AGENTS.md/SOUL.md, ClawHub skills), or contrasting its Code Mode with MCP code-mode
---

## Summary

**OpenClaw** is a local **Gateway** plus Control UI / TUI / channels (Telegram, Slack, Discord, WhatsApp, …) that runs one or more agents against a workspace. Default bind is loopback (`:18789`). It reuses a Claude Code or Codex login when present. Not Cursor Cloud Agents ([`cursor-cloud-always-on`](../practices/cursor-cloud-always-on.md)), not Claude Code Desktop ([`claude-code-desktop`](../practices/claude-code-desktop.md)), and not OpenAI Codex Code Mode ([`code-mode-tool-orchestration`](../practices/code-mode-tool-orchestration.md)).

## Notes

- Install: the install page offers the desktop apps (macOS 26.2 or later, Windows 10 20H2 or later, Linux x64 AppImage or Debian package) and documents a shell installer. The npm package name on that page is `openclaw`. This note does not repeat the installer. Then `openclaw gateway install` (LaunchAgent / systemd user / Windows Scheduled Task) and `openclaw dashboard`. `openclaw triage` is a read-only diagnosis that can hand a sanitized prompt to Claude Code, Codex, or the built-in agent. Config/credentials live under `~/.openclaw/`; the workspace (default `~/.openclaw/workspace`) is separate and should stay private.
- Bootstrap files injected at session start: `AGENTS.md` (operating rules; its `## Tools` section is **guidance only**), `SOUL.md` (persona/boundaries), `IDENTITY.md`, optional `USER.md` (4k cap) and `MEMORY.md` (private sessions). Daily logs go in `memory/YYYY-MM-DD.md`. Caps: `bootstrapMaxChars` 20k / `bootstrapTotalMaxChars` 60k. The workspace is the default cwd, **not** a sandbox — enable `agents.defaults.sandbox` if tools must stay inside `~/.openclaw/sandboxes`.
- Skills are `SKILL.md` folders. Precedence: workspace `skills/` → `.agents/skills` → `~/.agents/skills` → `~/.openclaw/skills` → workshop/bundled → `skills.load.extraDirs`. `openclaw skills install` writes workspace `skills/` (`--global` for managed). **ClawHub** is the community catalog — treat it as a marketplace ([`malicious-skills-supply-chain`](../failure-modes/malicious-skills-supply-chain.md)).
- Code Mode (Labs) hides most tool schemas and exposes `exec`/`wait` so the model writes JS that calls the catalog. Default `"auto"`; `node:vm` is **not** a security boundary — use `quickjs` for harder isolation. Headless CI: `openclaw agent exec` (timeout 600s; exit 2 on timeout).
- Security: one trusted operator/team per Gateway — not a multi-tenant boundary. Unknown DMs get a pairing code. Run `openclaw security audit` before exposing bind/auth. Channel messages and skill text are untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).
- **v2026.11.1** (2026-11-05): reliability patch (official notes: no new product surface). Failed Mac config saves no longer overwrite secrets; turning off Tailscale exposure keeps Gateway auth. Telegram/Discord/webhook turns keep reaching the agent after earlier handlers finish. `openclaw doctor` now **nonzero** when inspection is blocked, config is invalid, or required migrations are deferred (`doctor --json` scripts must handle that; unattended Doctor does not install missing plugins unless `--fix` / `--repair` / `--yes`). GitHub notes also: Claude CLI subscription accounts can expose configured models without a separate native login; `plugins.entries.anthropic.config.managedNativeTools` opts into native Agent/Workflow tools (default **off**; restricted runs keep existing tool limits).

## Sources

- [Getting started](https://docs.openclaw.ai/start/getting-started) — accessed 2026-10-03
- [Agent workspace](https://docs.openclaw.ai/concepts/agent-workspace) — accessed 2026-10-03
- [Skills](https://docs.openclaw.ai/tools/skills) — accessed 2026-10-03
- [Code Mode](https://docs.openclaw.ai/tools/code-mode) — accessed 2026-10-03
- [openclaw agent](https://docs.openclaw.ai/cli/agent) — accessed 2026-10-03
- [Security](https://docs.openclaw.ai/gateway/security) — accessed 2026-10-03
- [Install OpenClaw](https://openclaw.ai/install) — accessed 2026-12-09
- [v2026.11.1](https://docs.openclaw.ai/releases/2026.11.1) — accessed 2026-11-08
- [openclaw 2026.11.1](https://github.com/openclaw/openclaw/releases/tag/v2026.11.1) — accessed 2026-11-08
