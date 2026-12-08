---
id: cursor-cli-headless
title: Grok Build TUI — headless agent in scripts and CI
tags: [cursor, cli, ci, permissions]
status: active
updated: 2026-12-08
when_to_use: Running the Grok Build terminal agent headlessly in a script or CI, instead of the desktop Agents Window
---

## Summary

The docs now call the terminal agent the **Grok Build TUI**. The command is `grok`, installed separately from the desktop Agents Window. Headless mode is `grok -p` (`--single`). The pages opened on 2026-12-08 do not document a binary named `agent` or an environment variable named `CURSOR_API_KEY`. CI auth on those pages is `XAI_API_KEY`. `--always-approve` (alias `--yolo`) auto-approves tool calls; deny rules and PreToolUse hooks still apply.

## Notes

- **Install.** The install page and the TUI overview document a shell installer and a PowerShell installer. This note does not repeat them. After install, `grok` is on `PATH`. Requirements on the overview: macOS (Apple silicon or Intel) or Linux (x86_64 or arm64) with glibc **2.28+**. Alpine and other musl systems are not supported. On Windows, use PowerShell or WSL. Sign-in needs a SpaceXSI account, or an API key. `grok update` updates interactive and headless use. The enterprise page says the installer host is `x.ai`, with a `storage.googleapis.com` fallback if that host is blocked, and that neither host is required if you distribute the binary yourself.
- **Headless.** `-p` sends one prompt. `--output-format` is `plain`, `json` (one object at the end), or `streaming-json` (newline-delimited events). Also on that page: `--model`, `--session-id`, `--resume`, `--continue`, `--cwd`, `--always-approve`, and `--no-alt-screen`. Headless runs are saved as sessions. Pass `--no-auto-update`, or set `auto_update = false` under `[cli]` in `~/.grok/config.toml`, or a script still does a background update check. The headless page's example of that section names the package `xai-grok-shell`.
- **Auth.** Overview: a browser on your machine, `grok login --device-auth` for SSH, or `XAI_API_KEY` for CI. Enterprise order when several credentials exist: `model.api_key`, then `model.env_key`, then the active session token, then `XAI_API_KEY`. API keys are not refreshable. `disable_api_key_auth` in `requirements.toml` stops first-party API-key login and replaces a leftover first-party key with the IdP session token. Third-party base URLs that are not on `x.ai` stay. `force_login_team_uuid` also turns API-key auth off.
- **Permissions.** The permissions page is the TUI, not the Agents Window. Auto is the TUI default when the feature is on: a classifier allows tools it treats as safe, and dangerous ones can still prompt. Ask is the default when auto is unavailable. Always-approve is `grok --always-approve`, `/always-approve`, Ctrl+O, or Shift+Tab. Shift+Tab cycles Agent, Plan, Ask, Auto (when available), and Always-approve. Plan mode is separate: edit tools stay limited, and the plan review is not skipped under auto or always-approve. The default `permission_mode` belongs in `~/.grok/config.toml` (or managed requirements), not in a project `.grok/config.toml`. Legacy `approval_mode` and `yolo = true` still work; `permission_mode` wins if more than one is set. `--allow` and `--deny` use the same patterns. Filters named on the page: `Bash`, `Edit`, `Read`, `Grep`, `MCPTool`, `WebFetch`, and `WebSearch`. Deny wins. A remembered always-allow still prompts for patterns such as `rm` and `git push`; an explicit config or CLI allow does not. Under always-approve those patterns run unless you deny them.
- **Headless modes** on the enterprise page: `dontAsk` silently denies anything without an explicit allow. `acceptEdits` auto-approves file edits and still prompts for shell commands, so a script that cannot answer should not depend on that prompt. Locking always-approve off (`disable_bypass_permissions_mode`) is honored only from root-owned `/etc/grok/requirements.toml`, not from the user requirements file. The same page says Claude Code's bypass lock is not applied to this always-approve switch.
- **ACP.** `grok agent stdio` speaks ACP on stdin and stdout. The headless page says `session/prompt` returns completion metadata and the assistant text arrives as `session/update` chunks. Auth methods in that example are `xai.api_key` when `XAI_API_KEY` is set, otherwise a cached token.
- **Older notes.** Permission tokens, cloud handoff, and print-mode behavior described against a `agent` binary are not on the pages above. Read this note for the current command, then [`cursor-cli-persist`](../practices/cursor-cli-persist.md), [`cursor-message-queue`](../practices/cursor-message-queue.md), and [`permission-modes-allow-ask-deny`](../practices/permission-modes-allow-ask-deny.md) only where they still match the desktop or an older build.

## Sources

- [Download and install Grok Build](https://docs.grok.com/build/agents-window/help/getting-started/install) — accessed 2026-12-08
- [Terminal UI overview](https://docs.grok.com/build/overview) — accessed 2026-12-08
- [Headless and scripting](https://docs.grok.com/build/cli/headless-scripting) — accessed 2026-12-08
- [Permissions](https://docs.grok.com/build/features/permissions) — accessed 2026-12-08
- [Enterprise deployments](https://docs.grok.com/build/enterprise) — accessed 2026-12-08
