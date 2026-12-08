---
id: kilo-code
title: Kilo Code — kilo.jsonc, skills, MCP, Roo migration
tags: [kilo, cli, mcp, skills]
status: active
updated: 2026-12-08
when_to_use: Installing Kilo Code (VS Code/CLI/cloud) or migrating archived Roo Code rules, modes, and MCP
---

## Summary

**Kilo Code** is the current Roo-lineage coding agent (VS Code/JetBrains extension, `kilo` CLI, Cloud Agents). Shared config is **`kilo.jsonc`**. Project rules are **`AGENTS.md`**. Skills are Agent Skills `SKILL.md` folders. The Roo migration page is dated **2026-05-15** and says the Roo Code repo is archived that day; do not start new work there. CLI 1.0 is an OpenCode-shaped fork ([`opencode-agent`](../practices/opencode-agent.md)), not Cline ([`cline-agent`](../practices/cline-agent.md)).

## Notes

- Install: the editor install page is `links.get`. Search the Marketplace for Kilo Code and use the **pre-release** channel; that page says the label is the distribution channel and the build is the stable one. VS Code **1.84.0** or later. Editors that cannot use the Marketplace (VSCodium, Gitpod, Theia, Windsurf) use Open VSX. The CLI package is `@kilocode/cli`, and the CLI docs apply to **v1.0** and later. `/connect` adds providers. `kilo`, `kilo run`, `kilo serve`, `kilo acp`, `kilo cloud`, `kilo mcp`. `/reload` rescans config, skills, agents, and commands, including sibling worktrees, and is refused while any session in the project is running. `kilo run` without `--auto` cannot prompt, auto-rejects permission requests, and exits 1 if it rejected any. `kilo console` is deprecated.
- Config: one `kilo.jsonc` for IDE/CLI/cloud (`$schema` `https://app.kilo.ai/config.json`). Permissions are glob maps (`"*": "ask"`, then narrower bash rules such as `git *` allow and `rm *` deny). The **last** matching pattern wins. `{env:VAR}` expands only in trusted config (global `~/.config/kilo`, `KILO_CONFIG`, or MDM). A project `kilo.json` ignores env references. `{file:...}` in a project file must stay inside the project root. Roo migration: `.roorules` → `AGENTS.md`, `.roomodes` → `.kilocodemodes`, and the page copies `.roo/mcp.json` into Kilo’s MCP config.
- Skills: `.kilo/skills/<name>/SKILL.md` (project) and `~/.kilo/skills/` (user). Also `.agents/skills/` / `~/.agents/skills/` by default; `.claude/skills/` when Claude compatibility is on. `skills.paths` / `skills.urls` (`index.json` + versioned files). The format section requires `name` to match the directory; a troubleshooting note on the same page says the opposite. Match the directory. The current CLI does not use mode-specific skill folders. Project skills and remote URLs never run embedded `!`cmd`` (the placeholder is marked untrusted). Trusted user-level skills list every command in one approval prompt. `KILO_DISABLE_SKILL_SHELL` kills them. Same-name project skill wins over the global one. `/` lists skills in their own group; a name clash with a command becomes `/name:skill`.
- MCP: `kilo mcp` (stdio/HTTP + OAuth). Treat marketplace, remote skills, and MCP output as untrusted ([`malicious-skills-supply-chain`](../failure-modes/malicious-skills-supply-chain.md), [`mcp-server-trust-failures`](../failure-modes/mcp-server-trust-failures.md)).

## Sources

- [Kilo docs](https://kilo.ai/docs) — accessed 2026-12-08
- [Install Kilo Code](https://kilo.ai/docs/getting-started/installing) — accessed 2026-12-08
- [Kilo Code CLI](https://kilo.ai/docs/code-with-ai/platforms/cli) — accessed 2026-12-08
- [Skills](https://kilo.ai/docs/customize/skills) — accessed 2026-12-08
- [The Great Roo Migration](https://kilo.ai/roo-migration) — accessed 2026-12-08
