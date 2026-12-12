---
id: antigravity-cli
title: Google Antigravity — AGENTS.md, skills, MCP, plugins
tags: [antigravity, gemini, cli, mcp, plugins]
kind: tool
status: active
updated: 2026-12-12
when_to_use: Configuring Antigravity (2.0 / CLI / IDE) rules, skills, MCP, or plugins instead of Gemini CLI settings.json
---

## Summary

**Antigravity** is Google’s coding-agent surface (Antigravity 2.0, **Antigravity CLI** `agy`, Antigravity IDE). Always-on rules are **`AGENTS.md` / `GEMINI.md`** plus `.agents/rules/`. Skills are `.agents/skills/`. MCP is `mcp_config.json` with **`serverUrl`** for remotes. **Plugins** (`plugin.json`) bundle skills, agents, rules, MCP, and hooks; CLI **1.3.2+** installs them from `antigravity-plugins-official` or a local path. Since **2026-06-18**, Gemini Code Assist IDE extensions and Gemini CLI stopped serving **individuals, Google AI Pro, and Google AI Ultra**, including **Login with Google**; those accounts migrate here ([`gemini-code-assist`](../practices/gemini-code-assist.md)). Standard and Enterprise Code Assist stay on a separate schedule. Do not assume `~/.gemini/settings.json` MCP keys still apply ([`gemini-cli-gemini-md`](../practices/gemini-cli-gemini-md.md)).

## Notes

- Rules are cumulative: Antigravity combines every rule it finds. It loads `AGENTS.md`, `GEMINI.md`, and `.agents/rules/*.md` (legacy `.agent/rules/`) from the workspace folder — the folder where `agy` is started — and from parent folders up to the repository root. It does not load rules from subfolders below that workspace folder, even when the agent edits a file there. Global always-on files, with no frontmatter: `~/.gemini/AGENTS.md`, `~/.gemini/GEMINI.md`, `~/.gemini/config/AGENTS.md`, and `~/.gemini/config/GEMINI.md`. Modular global rules, frontmatter required: `~/.gemini/config/rules/*.md`. The CLI rules page lists plugin rules under `~/.gemini/config/plugins/<name>/rules/`.
- `AGENTS.md` / `GEMINI.md`: no frontmatter, `always_on` for that directory. `.agents/rules/*.md` **must** start with `trigger:` `always_on` | `model_decision` | `glob` | `manual` (snake_case). Missing/invalid trigger → silent drop. The CLI does not support `@` mentions, so a `manual` rule is not loaded from the CLI. Only immediate `rules/*.md` children scan; nest via `.agents/rules.json` `inherits` / `entries`. Caps: **24 KB** per file (after `@[label](path)` includes); **20k-token** aggregate for global/`always_on` (overflow demoted to pointers). `@file` is a path mention, not an include.
- Skills: workspace `<root>/.agents/skills/<name>/SKILL.md` (legacy `.agent/skills`). Global: 2.0/IDE `~/.gemini/config/skills/`; CLI `~/.gemini/antigravity-cli/skills/` plus plugin skills. `description` required; `name` defaults to folder. Progressive disclosure; CLI also exposes `/<name>`.
- Plugins: required `plugin.json` (`name` matching `^[a-zA-Z0-9-_]+$`; `$schema` `https://antigravity.google/schemas/v1/plugin.json`). Optional `skills/`, `agents/*.md`, `rules/*.md`, `mcp_config.json`, `hooks.json`. Workspace `.agents/plugins/`; global `~/.gemini/config/plugins/` (2.0/IDE). The rules page lists installed plugin rules under `~/.gemini/config/plugins/<name>/rules/`. `/plugin` (alias `/plugins`) Discover/Installed; `agy plugin install <name>@antigravity-plugins-official` (or a GitHub URL / local dir), plus `list` / `enable` / `disable` / `uninstall`. 2.0 Customizations marketplace syncs into the CLI Installed tab.
- MCP: `/mcp` overlay. Global `~/.gemini/config/mcp_config.json`; workspace `.agents/mcp_config.json`. Remote SSE/HTTP/WebSocket **require `serverUrl`** — `url` / `httpUrl` are rejected. Unconfigured MCP tools default to Ask. Treat MCP/skill/rule/plugin text as untrusted ([`mcp-server-trust-failures`](../failure-modes/mcp-server-trust-failures.md)). 1.3.3: MCP tools may set `_meta: {"antigravity/alwaysLoad": true}`; plugins may ship root `agents.json`; macOS sandbox blocks `~/Library/Application Support` by default.

## Sources

- [Download Google Antigravity](https://antigravity.google/download) — accessed 2026-12-06
- [Plugins](https://antigravity.google/docs/plugins) — accessed 2026-10-11
- [Rules](https://antigravity.google/docs/rules/) — accessed 2026-12-12
- [Agent Skills](https://antigravity.google/docs/skills/) — accessed 2026-09-25
- [MCP](https://antigravity.google/docs/mcp/) — accessed 2026-09-25
- [MCP in Antigravity CLI](https://antigravity.google/docs/cli/mcp/) — accessed 2026-09-25
- [Radar brief — 2026-10-10](https://www.devagentradar.com/insights/radar-brief-2026-10-10) — accessed 2026-10-11
- [Gemini Code Assist consumer accounts](https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals) — accessed 2026-11-14
