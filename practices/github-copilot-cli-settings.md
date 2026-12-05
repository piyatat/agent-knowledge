---
id: github-copilot-cli-settings
title: Copilot CLI settings.json — /settings vs config.json
tags: [github, cli, config, permissions]
status: active
updated: 2026-11-07
when_to_use: Changing Copilot CLI user/repo/local settings, or debugging a leftover ~/.copilot/config.json
---

## Summary

Copilot CLI user preferences live in **`~/.copilot/settings.json`** (JSONC). Interactive **`/settings`** (`/config` alias) edits them. CLI **1.0.93** reads user-setting keys **only** from `settings.json` — leftover keys in `~/.copilot/config.json` are **ignored**. Not managed org policy ([`github-copilot-managed-permissions`](../practices/github-copilot-managed-permissions.md)) and not `mcp-config.json` ([`github-copilot-mcp`](../practices/github-copilot-mcp.md)).

## Notes

- Scopes: user `$COPILOT_HOME/settings.json` (default `~/.copilot`); repo `.github/copilot/settings.json` (committable); local `.github/copilot/settings.local.json`. `/settings --repo` / `--local` target those files; only repo-overridable keys can be set that way. Managed/MDM rows are read-only and tagged `(managed)`.
- `/settings` opens a searchable editor (User / Repo / Repo local / Problems tabs). **CLI 1.0.107** (2026-11-06): `/settings` is the **unified dashboard** for **all** users — plugins, MCP servers, and settings in one place, with **global search** across settings and local resources ([`github-copilot-plugins`](../practices/github-copilot-plugins.md), [`github-copilot-mcp`](../practices/github-copilot-mcp.md)). `/settings KEY VALUE` sets inline (booleans `on`/`off`; dotted paths like `footer.showBranch`). `/settings KEY` lists valid values. `/settings show KEY` prints the current value and **masks** secret-named fields. `/config unset KEY` removes a user key. Restart-required keys (e.g. `experimental`, proxy) say so. `copilot help config` now lists the settings catalog (including `askUser`, `effortLevel`, `planModel`, `toolSearch`, `worktreeBaseRef`) and points `logLevel` at `/settings` / `settings.json`, not `copilot config`.
- Inline set **excludes** security-sensitive keys (credential stores, shell-running settings) and list/structured values — open the file with Ctrl+E from the editor. CLI **1.0.92-4** also adds out-of-session `copilot config` list/read/set/remove.
- `trustedFolders` and path/URL allowlists are still documented on the configure page. `--config-dir` is deprecated; use `COPILOT_HOME`. Invalid `settings.json` is ignored with a Problems-tab warning. Before 1.0.93, leftover user keys in `config.json` could still merge — copy them into `settings.json` if `/settings` looks empty after upgrade.
- Common keys: `autoUpdate`, `theme`, `renderMarkdown`, `banner`, `beep`, `includeCoAuthoredBy`, `footer.showBranch`, `sandbox.enabled` ([`github-copilot-sandbox`](../practices/github-copilot-sandbox.md)). Do not put tokens in committed repo settings.

## Sources

- [Changing settings with the /settings command](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/change-settings) — accessed 2026-10-05
- [GitHub Copilot CLI configuration directory](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-config-dir-reference) — accessed 2026-10-05
- [GitHub Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference) — accessed 2026-10-05
- [Configuring GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/configure-copilot-cli) — accessed 2026-10-05
- [copilot-cli v1.0.92-4](https://github.com/github/copilot-cli/releases/tag/v1.0.92-4) — accessed 2026-10-05
- [copilot-cli changelog (1.0.107)](https://github.com/github/copilot-cli/blob/main/changelog.md) — accessed 2026-11-07
- [GitHub Copilot weekly releases — November 2](https://github.blog/changelog/2026-11-06-github-copilot-weekly-releases-november-2/) — accessed 2026-11-07
- [copilot-cli changelog (1.0.93)](https://github.com/github/copilot-cli/blob/main/changelog.md) — accessed 2026-10-07
