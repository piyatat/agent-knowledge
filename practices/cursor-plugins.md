---
id: cursor-plugins
title: Cursor plugins and team marketplaces
tags: [cursor, plugins, skills, supply-chain]
status: active
updated: 2026-10-15
when_to_use: Packaging or installing rules/skills/MCP/hooks as a Cursor or Agent Plugin instead of loose files
---

## Summary

A **plugin** is a Git-distributed bundle: skills and MCP (both formats) plus, for Cursor Plugins, rules, agents, commands, hooks, and variables. Official marketplace listings are open source and manually reviewed; community catalogs and team repos are not the same trust root. Installation still grants the plugin’s tools — review before Required/Default On.

## Notes

- **Agent Plugins** (open standard): root `plugin.json` with `$schema` `https://agent-plugins.org/schemas/1.0.0/plugin.schema.json`; skills + MCP. Spec-conformant plugins load in Cursor unchanged.
- **Cursor Plugins**: `.cursor-plugin/plugin.json` (name required); extra Cursor-only components. Local iterate: `~/.cursor/plugins/local/<name>` or a symlink; reload the window. Publish: cursor.com/marketplace/publish.
- Install from Customize (user, workspace, or team scope) or cursor.com/marketplace. Customize also shows a **team/community leaderboard** of popular plugins, skills, and MCPs — one click adds an entry ([`cursor-customize`](../practices/cursor-customize.md)). Community plugins/MCP: cursor.directory. Manifest detection is automatic (`plugin.json` vs `.cursor-plugin/plugin.json`). A leaderboard rank is not a trust root.
- Team marketplaces (Teams: 1, Enterprise: unlimited) import a repo from Dashboard → Plugins. GitHub is the documented import path; changelog also lists GitLab / Bitbucket / Azure DevOps imports. Modes: **Default Off** (opt-in), **Default On** (opt-out), **Required** (cannot uninstall). Access can be limited to Organization Groups (SCIM); older team-level SCIM directory groups are not auto-migrated.
- Default team marketplace can link Team MCP servers already used by Cloud Agents (Dashboard → Integrations & MCP → Add to Team Marketplace) so IDE/CLI users can install them — linking does not auto-enable for every developer; each user may still OAuth. Removing a linked MCP plugin can delete the Team MCP server for local **and** cloud; read the confirm dialog.
- **Canvases** are prebuilt setup templates inside a plugin (docs cite Hex and Atlassian). Open from Customize after install.
- CLI (v2026.07.13+): script marketplaces without `/plugin` — `agent plugin marketplace add <git-url>` (pin with `--git-ref`), `list` (`--format json`), `update` re-indexes from git, `remove` drops a **user-scoped** marketplace ([`cursor-cli-headless`](../practices/cursor-cli-headless.md)). Interactive `/plugin marketplace add` remains. Team Dashboard imports are still the path for Required/Default On governance.
- Cloud Agents: a **plugin slash command in a follow-up** installs that plugin for the turn even if it was not selected at start; if install fails, the agent asks you to drop the command or start a new run. Plugin-backed MCP that an admin granted still serves tools when the dashboard label differs from the plugin name or the agent runs as a deployment service account. On install/edit, plugins whose MCP config references `${env:NAME}` now prompt for each value instead of sending the placeholder. Commands that open MCP/plugins/rules/hooks settings go to **Customize**.
- Auto Refresh (GitHub App) re-indexes at most every 10 minutes. Enterprise **Allow Local Plugin Imports** (`~/.cursor/plugins/local`) is off by default. Marketplace review ≠ runtime allowlist: plugins still obey MCP allow/block lists; blocked servers install but cannot call. Treat third-party plugins as code you chose to run. Google Workspace mail/drive plugins: [`cursor-google-workspace-plugins`](../practices/cursor-google-workspace-plugins.md).

## Sources

- [Cursor Plugins](https://cursor.com/docs/plugins) — accessed 2026-10-15
- [Customize Cursor](https://cursor.com/docs/customize-cursor) — accessed 2026-10-09
- [Cursor CLI changelog](https://cursor.com/docs/cli/changelog) — accessed 2026-10-15
- [Cloud Agents release notes](https://cursor.com/docs/release-notes/cloud-agents) — accessed 2026-10-09
- [Cursor IDE release notes](https://cursor.com/docs/release-notes/ide) — accessed 2026-10-09
- [Plugins help](https://cursor.com/help/customization/plugins.md) — accessed 2026-08-24
- [Agent Plugins standard](https://agent-plugins.org) — accessed 2026-08-24
