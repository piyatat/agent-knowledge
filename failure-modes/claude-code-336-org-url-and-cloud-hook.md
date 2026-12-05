---
id: claude-code-336-org-url-and-cloud-hook
title: Claude Code dropped the org base URL, or a cloud hook blocked the shell
kind: knowledge
tags: [claude, mcp, hooks, enterprise]
status: active
updated: 2026-12-04
when_to_use: A managed Claude Code hook or MCP server called the wrong host, a cloud session blocked a shell, or the first headless start had no plugins
---

## Summary

Claude Code 2.1.336 (2026-12-03) stops copying an Enterprise Admin Console organization’s `ANTHROPIC_BASE_URL` into managed hooks, managed MCP servers, and credential helpers. 2.1.335 (the same week) stops local MCP servers when that organization disallows them, and a cloud session can block shell commands when a plugin hook reaches outside its own folder with `../`.

## Notes

- **The org base URL is no longer ambient.** Managed hooks, managed MCP servers, and credential helpers no longer receive the `ANTHROPIC_BASE_URL` an Enterprise Admin Console organization sets. A helper that used to follow the org gateway because the variable was in the environment now uses its own default host. Pass the URL on that helper’s own configuration. `allowedAdminConsoleOrgUUIDs` applies the organization’s settings after sign-in and still allows API keys and tokens. `forceLoginOrgUUID` does not leave that door open. GovCloud Bedrock connections in those organizations with no base URL use the FIPS endpoints.
- **Local MCP can be turned off from the org.** When “Allow local MCP servers” is off, Claude Code stops local MCP servers unless an admin allowlist names them. `claude mcp add --web` on a paid plan adds a remote server as a claude.ai connector from the terminal; that is a different path from a local stdio server. Plugins fetched on a headless first start (`claude -p` or the Agent SDK) may not load until a later start or an SDK reload ([`claude-code-plugins`](../practices/claude-code-plugins.md)).
- **Cloud sessions and hooks.** A cloud session loads the plugins and mods in the repository’s `.claude/skills`. A hook that steps out of its plugin folder with `../` fails there and can block shell commands ([`claude-code-hooks`](../practices/claude-code-hooks.md)). `claude plugin validate` warns when a plugin has files in `bin/`, which claude.ai refuses; `--strict` fails the command. `BASH_DEFAULT_BACKGROUND_TIMEOUT_MS` lengthens the default background-shell limit in Agent SDK and cloud sessions and leaves foreground timeouts alone. `CLAUDE_CODE_RETRY_WATCHDOG_MAX_SUBAGENT_MODEL_LIMIT_WAIT_MS` lets unattended retry stop a subagent’s wait at some usage limits instead of sleeping until they reset ([`claude-code-retry-watchdog`](../practices/claude-code-retry-watchdog.md)).
- **Smaller behavior changes in the same builds.** WebFetch gives up after 30 seconds with no data. `CLAUDE_CODE_WEBFETCH_SILENCE_MS` changes that; `0` turns it off. Answering No at the startup `--add-dir` trust prompt starts the session without that directory in most cases, instead of exiting. `/model` omits retired models except the one already in use. An `Interrupt` hook runs when a turn is stopped and records whether a person, another session, or the system stopped it.

## Sources

- [Claude Code changelog](https://code.claude.com/docs/en/changelog) — accessed 2026-12-04
- [v2.1.336](https://github.com/anthropics/claude-code/releases/tag/v2.1.336) — accessed 2026-12-04
- [v2.1.335](https://github.com/anthropics/claude-code/releases/tag/v2.1.335) — accessed 2026-12-04
