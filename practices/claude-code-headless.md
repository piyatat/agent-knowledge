---
id: claude-code-headless
title: Claude Code headless — claude -p and --bare
tags: [claude, cli, ci, orchestration]
status: active
updated: 2026-12-05
when_to_use: Scripting Claude Code in CI, or choosing --bare vs --permission-prompts none
---

## Summary

`claude -p` / `--print` runs Claude Code **non-interactively** and exits. `--bare` skips auto-discovery of hooks, skills, plugins, MCP, auto memory, and `CLAUDE.md` — recommended for CI and becoming the default for `-p`. This is the CLI surface of [`claude-agent-sdk`](../practices/claude-agent-sdk.md), not Cursor `agent -p` ([`cursor-cli-headless`](../practices/cursor-cli-headless.md)).

## Notes

- Conflicts: `-p` rejects `--bg`, and rejects `--cloud` with a task description. `--cloud` + session id + `-p` queues a message into that cloud session. Combine with `--continue`, `--allowedTools`, `--output-format` (`text` / `json` / `stream-json`), `--json-schema`.
- Without `--bare`, `-p` loads the same context as interactive — including project hooks and `.mcp.json` — and **cannot show** workspace-trust or per-server approval dialogs. Treat untrusted checkouts as already approved unless you pass `--bare` and re-add only what you need (`--settings`, `--mcp-config`, `--agents`, `--plugin-dir`).
- Bare mode does not read OAuth / keychain. Set `ANTHROPIC_API_KEY` (or `apiKeyHelper` in `--settings`). Bedrock / Google Agent Platform / Foundry keep their provider creds. Tools left: Bash, Read, Edit.
- Background Bash started during `-p` is killed ~5s after the final result; background **subagents** wait (default 10 min, `CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS`). SIGTERM → abort, kill Bash tree, `SessionEnd`, exit 143. Stdin cap 10MB.
- `--safe-mode` is different: keeps auth, model, built-in tools, and permissions, but drops customizations; managed policy still applies. `--bare` is the CI default you should plan for.
- Unattended hosts that still have a permission host (Agent SDK `canUseTool`, or `--permission-prompt-tool`): pass **`--permission-prompts none`** (v2.1.259+) so Claude **denies** instead of waiting. Combine with `--permission-mode auto` if the classifier should still allow pre-approved work. The flag also hides person-only tools such as `AskUserQuestion` and cancels unanswered MCP elicitation. Default is `host`. Earlier CLIs reject the flag as unknown.
- **v2.1.337 (2026-12-04):** `claude -p` and SDK runs end with `is_error: true` and exit 1 when auto mode could not check an action. `CLAUDE_CODE_DISABLE_UNCHECKED_ACTIONS_ERROR=1` opts out ([`claude-code-337-background-skill-and-unchecked-exit`](../failure-modes/claude-code-337-background-skill-and-unchecked-exit.md)).

## Sources

- [Run Claude Code programmatically](https://code.claude.com/docs/en/headless) — accessed 2026-09-16
- [CLI reference](https://code.claude.com/docs/en/cli-reference) — accessed 2026-09-16
- [Claude Code changelog](https://code.claude.com/docs/en/changelog) — accessed 2026-12-05
- [v2.1.337](https://github.com/anthropics/claude-code/releases/tag/v2.1.337) — accessed 2026-12-05
