---
id: cline-agent
title: Cline — rules, skills, MCP, and CLI
tags: [cline, skills, mcp, agents-md]
status: active
updated: 2026-12-07
when_to_use: Configuring Cline rules that fail open on invalid YAML, or skills where a global name beats the workspace, instead of a host that only reads AGENTS.md
---

## Summary

**Cline** is an open coding agent (IDE extension, Desktop, CLI). Always-on **rules** vs on-demand **skills** (`SKILL.md`). Reads **AGENTS.md** and `~/.agents/AGENTS.md`. MCP is `mcpServers` JSON (stdio or remote). Not Continue ([`continue-agents`](../practices/continue-agents.md)) and not Cursor plugins. The install page covers Desktop (macOS, Windows in beta), the IDE extension including JetBrains, the CLI package cline, and the SDK package `@cline/sdk`.

## Notes

- Rules: workspace `.clinerules/` or `.cline/rules/` (VS Code “New rule” still writes `.clinerules/`); global `~/Documents/Cline/Rules`, `~/.cline/rules`, `~/Cline/Rules` (Windows also OneDrive Documents). Also auto-detects `.cursorrules` and `.windsurfrules`. Workspace beats global on conflict. Toggle per file. No frontmatter = always on. `paths:` globs = activate from open/visible/edited/mentioned files; `paths: []` never; invalid YAML **fails open**. Rules are context, not enforcement ([`memory-files-vs-enforcement-hooks`](../practices/memory-files-vs-enforcement-hooks.md)).
- Skills: directory plus `SKILL.md`; `name` must equal the folder; `description` at most 1024 characters. Progressive load (metadata, then the body, then `docs`, `templates`, or `scripts`). A matching description triggers the `skills` tool, or you invoke it as `/skill-name`. Workspace `.cline/skills/` (also `.clinerules/skills/`, `.claude/skills/`, and `.agents/skills/`); global `~/.cline/skills/` and `~/.agents/skills/`. **Same name: global wins** (opposite of Kiro). Keep the body under about 5k tokens ([`skills-dispatch-hygiene`](../practices/skills-dispatch-hygiene.md)).
- MCP: IDE extension settings JSON, or the CLI file `~/.cline/data/settings/cline_mcp_settings.json`. The overview’s wizard is `cline mcp`; `cline config mcp` lists servers. Omit `type` and a remote server is treated as legacy SSE; set type `streamableHttp` for the current remote transport. Limit `autoApprove` to safe tools. That page documents the IDE extension and the CLI.
- Other project dirs: `.cline/hooks`, `.cline/agents`, plugins, and cron. The install page also lists a Kanban preview beside the CLI and SDK. Only install rules, hooks, skills, and plugins you trust ([`malicious-skills-supply-chain`](../failure-modes/malicious-skills-supply-chain.md)).

## Sources

- [Cline skills](https://docs.cline.bot/customization/skills) — accessed 2026-12-07
- [Installing Cline](https://docs.cline.bot/getting-started/installing-cline) — accessed 2026-12-07
- [Cline rules](https://docs.cline.bot/customization/cline-rules) — accessed 2026-12-07
- [Cline MCP](https://docs.cline.bot/mcp/mcp-overview) — accessed 2026-12-07
- [Cline config layout](https://docs.cline.bot/getting-started/config) — accessed 2026-12-07
