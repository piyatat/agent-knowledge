---
id: claude-code-mods
title: Claude Code Mods — in-process UI, events, and tool rules
tags: [claude, plugins, hooks, ux]
status: active
updated: 2026-11-09
when_to_use: Writing or installing a Claude Code mod, enabling You should know, or contrasting mods with settings hooks
---

## Summary

A **Claude Code mod** (v2.1.287+) is a **plugin** whose JavaScript/TypeScript handlers run **inside** Claude Code. On events (tool call, prompt, UI draw) a handler can observe, rewrite, or take over the event, draw panes/bands, or run a `/command` without a model turn. Not a settings-file hook ([`claude-code-hooks`](../practices/claude-code-hooks.md)), not a skill, and not MCP ([`claude-code-mcp`](../practices/claude-code-mcp.md)). Mods are **not sandboxed**.

## Notes

- Ship as a plugin: `.claude-plugin/plugin.json` plus `hooks/hooks.json` pointing at `register.js` / `.ts`. `export function register(on)` attaches `on('tool.call'| 'ui.render'| …)`. Side effects go through the **mods API** (`$.ui`, `$.fs`, `$.process`, `$.http`, commands, model calls) so `claude plugin validate` can list `hooks:` and `calls:` **before** install.
- Surfaces: hooks run in terminal, Desktop Code tab (not WSL), VS Code chat, `claude -p` / Agent SDK, Remote Control (on the machine), and cloud sessions that load the plugin. **Drawing** is terminal + Desktop only (VS Code / `-p` / cloud draw nothing).
- Trust: a loaded mod has the user’s file, process, env, and network access; can rewrite prompts/tool calls, approve a call an `ask` rule would prompt, and spend plan/API usage. OS sandboxing isolates **Claude’s Bash**, not processes the mod starts. Review `hooks:`/`calls:` first ([`malicious-skills-supply-chain`](../failure-modes/malicious-skills-supply-chain.md)). Samples live in `anthropics/claude-code-playground` (`token-weather`, `blast-radius`, `replay-theater`) — load with `--plugin-dir` for one session.
- Built-ins (Installed → Built-in; `--safe-mode` / `disableAllHooks` do **not** stop them): `cc-plugin-diff` (`/diff` pane), `cc-plugin-agents-md`, `cc-plugin-sec-default` (org guard), `cc-plugin-telemetry`, `cc-plugin-plugin-authoring` (skill only). **You should know** (`cc-plugin-you-should-know@builtin`) is a side agent that posts notes above the prompt on longer tasks — **off by default**; `/plugin enable cc-plugin-you-should-know@builtin` (first-party sessions with telemetry). Source for some built-ins is in the public `mods/` tree of anthropics/claude-code.
- Off: one plugin via `/plugin`; session `--safe-mode`; user `"disableAllHooks": true` (also kills settings hooks/status line; managed still runs). Early-access `CLAUDE_CODE_ENABLE_FUNCTION_HOOKS` is **ignored** at any value. Org: managed `pluginConfigs["cc-plugin-sec-default@builtin"].options.allowManagedModsOnly` blocks user/`--plugin-dir`/session-written mods and leaves org-managed + built-ins. The guard (Team/Enterprise login or any managed settings) stops a user mod from rewriting managed hooks, system prompt, managed CLAUDE.md, or managed MCP tool lists. `deny` + managed `PreToolUse` still win on **Claude** tool calls; they do **not** cover the mod’s own `$.fs` / `$.process`.
- v2.1.288+: `$.ui.selection()` returns the last fullscreen selection (and the transcript row when the selection sits in one). v2.1.289+: `agent.spawn` for plugin teammates; one agent id across plugin hook events; `$.agent.list()` reports **idle** and **waiting**. A failing `Client` now fails alone and raises `ui.fault` instead of taking down the rest of the mod. A user-installed plugin cannot rewrite descriptions of an **organization-managed** MCP server’s sign-in tools. Treat `agent.spawn` as the same trust surface as the host session ([`claude-code-agent-teams`](../practices/claude-code-agent-teams.md)).
- v2.1.290+: `turn.step` includes `serverToolUses` (API-run tools such as the advisor, with id/name/input/timing). `tool.check` carries `agentId` (subagent vs main) and `ceiling` (the approval an organization requires). `claude plugin validate` lists each gating hook and whether it has `.catch` (`gatingHooks` under `--json`).
- v2.1.292+: `prompt.autocomplete` lets a mod add rows to the prompt-box autocomplete. `$.model.complete` prompt-caches when `prompt`/`system` are text blocks with `cache: true` on a block. `agent.spawn` also fires for **workflow agents** (run + index) so a mod can refuse them. A `config.set` / `state.set` / `env.set` / `agent.spawn` hook that denies **after** `next(e)` is reported as a failed hook, not a refusal. `tool.check` allow no longer skips a dialog that still needs a question or plan approval. `<system-reminder>` tags in hook output are escaped before they reach Claude.
- v2.1.304: `tool.check` answer `decider: "person"` — only the permission dialog or a host callback can approve; where nobody can be asked, the call is refused with the mod’s reason. `e.isReadOnly` is set on the event when the tool call is read-only. A plugin that runs first and skips one of your mod’s hooks now writes a transcript line naming the event and the plugin.
- **v2.1.321** (2026-11-09): mods **Claude writes** turn on **without asking** in `auto` and `bypassPermissions`, even with managed `allowUnsandboxedCommands: false` or `allowManagedDomainsOnly`, and **do not load** in `dontAsk`. A mod’s own `$.tool.call` / `$.mcp.call` raises **no permission prompt** — including under your ask rules, `dontAsk`, and `claude -p`. **Deny rules and organization policy still apply.** Headless sessions reload mods in `.claude/skills` when those files change (`CLAUDE_CODE_PLUGIN_DIR_WATCH=0` to turn that off). Pair with [`claude-code-permissions`](../practices/claude-code-permissions.md); do not treat a mod call as a user-approved tool.

## Sources

- [Mods overview](https://code.claude.com/docs/en/plugins/mods/overview) — accessed 2026-10-02
- [Manage mods for your organization](https://code.claude.com/docs/en/plugins/mods/admin) — accessed 2026-10-02
- [Claude Code changelog v2.1.287](https://github.com/anthropics/claude-code/releases/tag/v2.1.287) — accessed 2026-10-02
- [v2.1.288 release notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.288) — accessed 2026-10-04
- [v2.1.289 release notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.289) — accessed 2026-10-04
- [CHANGELOG.md (v2.1.290–2.1.292)](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) — accessed 2026-10-06
- [v2.1.304 release notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.304) — accessed 2026-10-20
- [v2.1.321](https://github.com/anthropics/claude-code/releases/tag/v2.1.321) — accessed 2026-11-09
- [Claude Code changelog](https://code.claude.com/docs/en/changelog) — accessed 2026-11-09
