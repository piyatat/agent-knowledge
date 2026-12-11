---
id: gemini-cli-extensions
title: Gemini CLI extensions — gemini-extension.json packages
tags: [gemini, extensions, mcp, skills]
kind: tool
status: active
updated: 2026-12-11
when_to_use: Packaging or installing a Gemini CLI extension instead of loose settings.json MCP or skills
---

## Summary

A Gemini CLI **extension** is a directory with **`gemini-extension.json`**, loaded from `~/.gemini/extensions` (and workspace copies). It can ship MCP servers, a `GEMINI.md` context file, custom commands, hooks, skills, sub-agents, policy rules, themes, and a plan directory. It is not a Cursor or Claude plugin ([`cursor-plugins`](../practices/cursor-plugins.md), [`claude-code-plugins`](../practices/claude-code-plugins.md)). The stable CLI on 2026-12-11 is **v0.73.0** (released 2026-12-08). That release expands install and update consent so the prompt covers extension contents, signatures, tools, and hooks before the change is applied.

## Notes

- **Install and update.** Outside interactive mode: `gemini extensions install` from a GitHub URL or a local path, with `--ref`, `--auto-update`, `--pre-release`, `--consent`, and `--skip-settings`. GitHub installs need `git`. The CLI copies the extension; later changes need `gemini extensions update`, or `update --all`. `--consent` skips the confirmation and does not show what the extension adds. An update asks again when hooks, context files, skills, sub-agents, custom commands, policy files, MCP server entries, settings, the plan directory, or any other file in the extension folder changes. A version-only change does not ask again. Declining leaves the installed copy. `link` symlinks a local directory for live edit. Interactive `/extensions list` only. Restart the CLI before command or skill changes apply. v0.68.0 (2026-11-10) serializes concurrent installs with a per-extension lock; the reference page updated 2026-11-25 does not repeat that lock.
- **Manifest.** `name` should be lowercase or numbers with dashes, and should match the directory name. `version` and `description` are part of the documented example. `mcpServers` matches settings except **`trust` is forbidden**. `${extensionPath}`, `${workspacePath}`, and `${/}` substitute in the manifest and in `hooks/hooks.json`. The same server name in `settings.json` wins. `contextFileName`, or a default `GEMINI.md` in the extension directory. `excludeTools` can name `run_shell_command(rm -rf)`. `migratedTo` points installs at a new repo. `plan.directory` is the fallback plan folder. `themes` are selected as `name (extension-name)`.
- **Extras.** `commands/*.toml` become `/deploy` or `/gcs:sync`. A name that clashes with a user or project command is prefixed, such as `/gcp.deploy`. Hooks live in `hooks/hooks.json`, not in the manifest. Skills are `skills/**/SKILL.md`. Sub-agents are `agents/*.md` and are marked preview. `policies/*.toml` are tier 2, alongside workspace policies: above defaults, below user and admin. Extension `allow` and `yolo` decisions are ignored. Install `settings[]` (`envVar`, `sensitive`) land in `.env` or the keychain. Extensions do not inherit the full shell environment — only safe variables plus declared `envVar`s.
- **Supply chain.** Treat a git install URL as untrusted ([`malicious-skills-supply-chain`](../failure-modes/malicious-skills-supply-chain.md)). Passing `--consent` hides the file, tool, and hook list that v0.73.0 otherwise shows. Pair MCP servers with `mcp.allowed` ([`gemini-cli-mcp`](../practices/gemini-cli-mcp.md)).

## Sources

- [Latest stable release: v0.73.0](https://geminicli.com/docs/changelogs/latest/) — accessed 2026-12-11
- [Extension reference](https://geminicli.com/docs/extensions/reference/) — accessed 2026-12-11
- [Gemini CLI extensions](https://geminicli.com/docs/extensions/) — accessed 2026-12-11
- [Gemini CLI v0.68.0](https://github.com/google-gemini/gemini-cli/releases/tag/v0.68.0) — accessed 2026-11-10
