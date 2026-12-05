---
id: claude-code-hooks
title: Claude Code hooks — settings.json lifecycle gates
kind: tool
tags: [claude, hooks, permissions, safety]
status: active
updated: 2026-12-05
when_to_use: Authoring .claude/settings.json hooks, including MCP elicitation gates, or choosing command/http/prompt hooks instead of CLAUDE.md advice
---

## Summary

Claude Code **hooks** run at named lifecycle events (CLI, IDE, Desktop, and Claude Code on the web). Put must-never policy here, not in `CLAUDE.md`. This is not Cursor `.cursor/hooks.json` ([`cursor-hooks-json`](../practices/cursor-hooks-json.md)) and not a plugin marketplace entry ([`claude-code-plugins`](../practices/claude-code-plugins.md)). MCP mid-tool user prompts use `Elicitation` / `ElicitationResult` ([`claude-code-elicitation`](../practices/claude-code-elicitation.md)). [`memory-files-vs-enforcement-hooks`](../practices/memory-files-vs-enforcement-hooks.md) is the decision; this page is the Claude surface.

## Notes

- Locations (entries **merge**, they do not replace): `~/.claude/settings.json` (user), `.claude/settings.json` (project, committable), `.claude/settings.local.json` (gitignored), managed policy, plugin `hooks/hooks.json`, plus skill/subagent frontmatter (active only while that component runs). Same hooks fire inside subagents; input includes `agent_id` / `agent_type`.
- Handler `type`: `command` (stdin JSON → stdout JSON), `http` (POST same JSON), `mcp_tool` (text treated as command stdout), `prompt`, `agent`. Tool events honor `matcher` (tool name, `Edit|Write`, `mcp__.*`) and optional `if` permission-rule syntax (`Bash(git *)`). `$CLAUDE_PROJECT_DIR` is the launch root. `Elicitation` / `ElicitationResult` match the **MCP server name**. Notification matchers include `elicitation_dialog` and `elicitation_url_dialog`.
- Blocking: **exit 2** blocks even if JSON says `permissionDecision: "allow"`. On `Elicitation` / `ElicitationResult`, exit 2 denies the prompt / declines the response and **ignores** `hookSpecificOutput`. Exit 0 + `hookSpecificOutput.action` (`accept`/`decline`/`cancel`) plus optional `content` (form fields) is the structured path. Other exits are fail-open unless valid JSON supplies a decision — do not use exit 1 as a security gate. HTTP: 2xx + JSON body uses the same schema. **v2.1.295+:** set `"onFailure": "block"` on a `command` or `http` hook so a hook that **cannot start, times out, or exits with a code other than 0 or 2** blocks the action (same effect as exit 2 on that event; on `PermissionRequest` it denies). Default `"continue"` is fail-open — a missing policy script lets the call through. **v2.1.317+:** Agent SDK **callback** matchers take the same `onFailure` / `on_failure` (Python) — a thrown or empty callback with `"block"` stops the action; `"continue"` remains fail-open. `Stop` / `SubagentStop` / `TaskCompleted` / `TeammateIdle` ignore the option. Claude Code’s `initialize` now reports `hook_on_failure_supported`; the SDK refuses to start if any matcher is not `"continue"` and the CLI cannot honor it ([`claude-agent-sdk`](../practices/claude-agent-sdk.md)). `disableAllHooks` cannot turn off **managed** hooks unless set at the managed level; `--settings '{"disableAllHooks": true}'` wins over project/local for one run. v2.1.296: managed `PreToolUse` `"continue": false` and managed `prompt` hooks that block now refuse the call **without ending the turn**.
- **v2.1.328 (2026-11-19):** `"onFailure": "block"` also applies to `mcp_tool` hooks, the same as `command` and `http`. A managed `PostToolUse` hook no longer runs for a call that was refused before it ran: no log entry, rewrite, block, or stop on that event. `PostToolBatch` still receives most of those calls, and they are not marked refused.
- **v2.1.329 (2026-11-19):** The trust dialog names where a folder’s hooks are declared. Claude Desktop and other non-interactive hosts warn in the conversation when hooks in managed settings fail to load. Inside Code Mode, a `PreToolUse` hook that errors no longer refuses the script’s tool call. `"onFailure": "block"` is what refuses it ([`claude-code-mode-hook-fail-open`](../failure-modes/claude-code-mode-hook-fail-open.md)).
- **v2.1.331 (2026-11-23):** A `PermissionDenied` hook that returns `retry: true` tells Claude to make the refused call again only when you asked for that call.
- **v2.1.332 (2026-11-25):** `PreSkillShellCommand` can refuse the inline shell commands in a skill or command as that skill loads. A settings file that names this event on 2.1.331 or older opens a dialog at start ([`claude-code-332-model-alias`](../failure-modes/claude-code-332-model-alias.md)).
- **v2.1.335 (2026-12-03):** an `Interrupt` hook fires when a turn is stopped and says whether a person, another session, or the system stopped it. In a cloud session, a hook that leaves its plugin folder with `../` fails and can block shell commands ([`claude-code-336-org-url-and-cloud-hook`](../failure-modes/claude-code-336-org-url-and-cloud-hook.md)).
- **v2.1.337 (2026-12-04):** hook input includes `built_in` on each MCP server. Claude Desktop sets it on its own servers, and some of those run commands or control the computer ([`claude-code-337-background-skill-and-unchecked-exit`](../failure-modes/claude-code-337-background-skill-and-unchecked-exit.md)).
- `/hooks` is **read-only**. `defaultMode: "bypassPermissions"` in project/local settings is ignored (set it in user/managed settings or `--permission-mode`). Cursor can map `PreToolUse` → `preToolUse` when third-party skills are on; keep a native `.cursor/hooks.json` for Cloud Agents.

## Sources

- [Hooks reference](https://code.claude.com/docs/en/hooks) — accessed 2026-10-09
- [Automate actions with hooks](https://code.claude.com/docs/en/hooks-guide) — accessed 2026-10-09
- [v2.1.295](https://github.com/anthropics/claude-code/releases/tag/v2.1.295) — accessed 2026-10-09
- [CHANGELOG.md](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) — accessed 2026-10-09
- [Agent SDK hooks](https://code.claude.com/docs/en/agent-sdk/hooks) — accessed 2026-11-03
- [v2.1.317](https://github.com/anthropics/claude-code/releases/tag/v2.1.317) — accessed 2026-11-03
- [Claude Code changelog](https://code.claude.com/docs/en/changelog) — accessed 2026-12-05
- [v2.1.337](https://github.com/anthropics/claude-code/releases/tag/v2.1.337) — accessed 2026-12-05
- [v2.1.331](https://github.com/anthropics/claude-code/releases/tag/v2.1.331) — accessed 2026-11-23
- [v2.1.332](https://github.com/anthropics/claude-code/releases/tag/v2.1.332) — accessed 2026-11-25
- [v2.1.335](https://github.com/anthropics/claude-code/releases/tag/v2.1.335) — accessed 2026-12-04
- [Claude Code setup](https://code.claude.com/docs/en/setup) — accessed 2026-11-19
- [Claude Code memory](https://code.claude.com/docs/en/memory) — accessed 2026-08-22
