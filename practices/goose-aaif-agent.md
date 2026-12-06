---
id: goose-aaif-agent
title: goose — AAIF local agent (desktop, CLI, API)
tags: [aaif, goose, mcp, acp]
status: active
updated: 2026-12-06
when_to_use: Running the AAIF local agent goose on desktop or CLI, or connecting it over ACP from Zed, JetBrains, or VS Code
---

## Summary

**goose** is the AAIF local agent: a native desktop app, a CLI, and an ACP server, written in Rust. It is a runtime, not a protocol. Extensions are MCP servers. It can also delegate to Claude Code, Codex, Amp, or Pi over ACP. The same site documents Open Intelligence Kit as the reusable runtime behind goose when the agent should live inside another app. Do not confuse goose with IBM’s old Agent Communication Protocol. Desktop and CLI installers are on the install page (`links.get`).

## Notes

- Surfaces: macOS, Linux, and Windows desktop; the `goose` CLI; and `goose acp` over stdio. The home page names Zed, JetBrains, and VS Code as ACP clients. Repo: `aaif-goose/goose`. First-run desktop choices include an API key, a ChatGPT subscription, Tetrate Agent Router, OpenRouter, or another provider. The install page says the first automatic Tetrate sign-in includes $10 of credits for new and existing Tetrate users, and that goose currently works best with Claude 4 models. The home page says local models can run inside goose without a separate Ollama process, and that more than 85 providers are supported.
- **Extensions** are MCP servers. goose malware-scans external ones before activation. Built-ins include Developer (on by default; with the default autonomous mode it can run commands and edit files without asking), Computer Controller, Memory, Tutorial, and Auto Visualiser. Platform extensions: Analyze (default), Apps, Chat Recall, Code Mode (only when that build includes it), Extension Manager (default), Skills (default), Summon (default), Todo, and Top of Mind. Add one with `goose mcp`, `goose configure`, or Desktop → Extensions.
- **Skills** use the Skills platform extension. Recommended locations are `~/.agents/skills/` and `.agents/skills/`, plus plugin skills under `~/.agents/plugins/`. goose still discovers `.goose/skills/`, `.claude/skills/`, `~/.claude/skills/`, and platform config directories. A session starts with skill names and descriptions only; the body loads when the request matches or you name the skill. `~/.config/goose/` is configuration, not the skill root.
- **Recipes** are portable workflows (instructions, prompts, parameters, extensions, subrecipes) for sharing and CI. The CLI reads `.yaml` and `.json`. It does not read `.yml`. A recipe needs `title`, `description`, and at least one of `instructions` or `prompt` (`prompt` is required for headless). An explicit `extensions` list drops default platform extensions such as Summon unless you list `summon` or define `sub_recipes` (those auto-inject Summon).
- **ACP providers** (`GOOSE_PROVIDER=claude-acp|codex-acp|amp-acp|pi-acp`) replace the deprecated CLI-wrapper providers and pass goose extensions through as MCP. `goose session resume` and `goose session fork` are not supported, and ACP session ids differ from goose session ids. `GOOSE_MODE=auto` is `bypassPermissions` on Claude ACP and `agent-full-access` on Codex ACP. Codex `approve` is `read-only`, not a prompt for every action. Pair with [`agent-skills-open-standard`](../practices/agent-skills-open-standard.md) and [`agent-client-protocol-acp`](../glossary/agent-client-protocol-acp.md).

## Sources

- [goose home](https://goose-docs.ai/) — accessed 2026-12-06
- [Install goose](https://goose-docs.ai/docs/getting-started/installation/) — accessed 2026-12-06
- [Using Extensions](https://goose-docs.ai/docs/getting-started/using-extensions/) — accessed 2026-12-06
- [ACP Providers](https://goose-docs.ai/docs/guides/acp-providers/) — accessed 2026-12-06
- [Agent Skills](https://goose-docs.ai/docs/guides/context-engineering/using-skills/) — accessed 2026-12-06
- [Recipe reference](https://goose-docs.ai/docs/guides/recipes/recipe-reference/) — accessed 2026-12-06
- [Open Intelligence Kit](https://goose-docs.ai/docs/oi-kit/) — accessed 2026-12-06
