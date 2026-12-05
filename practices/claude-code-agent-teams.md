---
id: claude-code-agent-teams
title: Claude Code agent teams — lead, teammates, mailbox
tags: [claude, multi-agent, orchestration, experimental]
status: active
updated: 2026-11-16
when_to_use: Enabling CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS for peer sessions with a shared task list, or contrasting teams with subagents and workflows
---

## Summary

**Agent teams** (experimental, off by default) coordinate **independent Claude Code instances**: a lead session plus teammates that message each other and claim a shared task list. Each teammate has its own context window. Not a subagent (result returns to the parent; [`claude-code-subagents`](../practices/claude-code-subagents.md)), not a dynamic workflow script ([`claude-code-workflows`](../practices/claude-code-workflows.md)), and not agent view ([`claude-code-agent-view`](../practices/claude-code-agent-view.md)). Enable with `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`.

## Notes

- Enable in shell env or `settings.json` `env`. Without the variable, no team dirs, no spawn, no proposals. **Interactive only** — `-p` and Agent SDK never spawn teammates; a named subagent stays a subagent. While enabled, a subagent Claude **names** in the lead launches as a teammate (even if you did not ask for a team). Set the var to `0` to restore ordinary named subagents (settings-file `env` reapplies on save).
- Ask in natural language. Lead populates tasks (when Task tools exist) and synthesizes. Panel: arrows + Enter to open a transcript; `x` stops; Ctrl+T toggles the task list. Display: `teammateMode` `in-process` (default since v2.1.179) vs `auto` / `tmux` / `iterm2` split panes (`--teammate-mode`; needs tmux or iTerm2 + `it2`). Split panes are unsupported in VS Code’s terminal, Windows Terminal, Ghostty.
- Model: spawn prompt → subagent definition `model` → `CLAUDE_CODE_SUBAGENT_MODEL` → lead model. `CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1` (v2.1.257+) skips the first two. `teammateDefaultModel` removed in v2.1.234. Teammates inherit lead effort and permission mode except `dontAsk`; `--dangerously-skip-permissions` applies to all. Permission prompts surface on the **lead**. Plan-mode teammates auto-approve plans in the lead session (you still approve tools).
- Architecture (v2.1.178+): team name `session-<first8 of session id>`; config `~/.claude/teams/{name}/` (removed on exit); tasks `~/.claude/tasks/{name}/` (persist for resume, same `cleanupPeriodDays`); mailboxes `…/inboxes/{agent}.json`. Do not hand-edit config. One team per session; no nested teams; lead cannot transfer. In-process teammates cannot run `background: true` subagents. `/resume` / `/rewind` do **not** restore in-process teammates — tell the lead to respawn. Idle rows hide 30s after the whole panel is idle (working / failed / viewed rows stay); more than three idle rows collapse.
- Named teammate from a **subagent / plugin definition**: `tools` (plus `SendMessage` and Task tools in-process), `model`, in-process `disallowedTools` / `effort`, and body (appended in-process; replaces the default prompt in split-pane). `skills` are **not** applied as a full teammate load; v2.1.295 **subagents** preload at most **32** skills from the `skills` field (each once) — a subagent with the Skill tool can still invoke the rest. In-process teammates ignore `mcpServers`. v2.1.288 fixed plugin-defined agents spawning with defaults instead of that prompt/tools/effort. v2.1.289: mods can `agent.spawn` teammates ([`claude-code-mods`](../practices/claude-code-mods.md)).
- v2.1.295: in-process teammates no longer fail their **first `SendMessage`** until tool search loads the tool. Forked skills invoked from Workflow subagents now deliver results to the invoking agent, not the main conversation. Relayed “approval” in `SendMessage` is still untrusted by the auto-mode classifier.
- Token cost scales with teammate count; start with 3–5 and partition files to avoid overwrite races. Hooks: `TeammateIdle`, `TaskCreated`, `TaskCompleted` — exit 2 sends feedback / blocks.
- **Code Mode (v2.1.326, 2026-11-16):** both experiments can be on. In-process teammates run in Code Mode; split-pane teammates start without it. A startup line that Code Mode cannot be used with agent teams yet means the binary is older than 2.1.326 ([`claude-code-code-mode`](../practices/claude-code-code-mode.md)).

## Sources

- [Agent teams](https://code.claude.com/docs/en/agent-teams) — accessed 2026-10-04
- [Create custom subagents](https://code.claude.com/docs/en/sub-agents) — accessed 2026-09-10
- [v2.1.288 release notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.288) — accessed 2026-10-04
- [v2.1.289 release notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.289) — accessed 2026-10-04
- [v2.1.295 release notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.295) — accessed 2026-10-08
- [Run tool calls from code with Code Mode](https://code.claude.com/docs/en/code-mode) — accessed 2026-11-16
- [v2.1.326](https://github.com/anthropics/claude-code/releases/tag/v2.1.326) — accessed 2026-11-16
