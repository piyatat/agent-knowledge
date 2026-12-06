---
id: opencode-agent
title: OpenCode — terminal/desktop agent, MCP, skills
tags: [opencode, mcp, skills, agents-md]
status: active
updated: 2026-12-06
when_to_use: Installing the Anomaly OpenCode desktop or terminal agent, or wiring its MCP, skills, and AGENTS.md
---

## Summary

**OpenCode** (Anomaly) is an open-source coding agent: desktop app, terminal UI, mobile, and an SDK. The home page (`links.get`) is where you download the desktop builds. Free models need no account. The terminal package name is `@opencode/cli`. The Homebrew formula is `opencode-v2` from tap `anomalyco/tap`. `/init` writes a root **`AGENTS.md`**. Not Cursor CLI ([`cursor-cli-headless`](../practices/cursor-cli-headless.md)), not Codex ([`openai-codex-sdk`](../practices/openai-codex-sdk.md)). Zed can host it as an ACP External Agent ([`zed-external-agents`](../practices/zed-external-agents.md)).

## Notes

- Modes: **Build** (default, all tools) vs **Plan** (Tab; writes ask). Custom primary/subagents live in `opencode.json` `agent` or `.opencode/agents/` markdown. Permission keys (`read`, `edit`, `bash`, `skill`, `task`, MCP wildcards like `mymcp_*`) are `allow` / `ask` / `deny` ([`permission-modes-allow-ask-deny`](../practices/permission-modes-allow-ask-deny.md)).
- Skills: `SKILL.md` under `.opencode/skills/<name>/`, `~/.config/opencode/skills/`, plus Claude/agent-compatible `.claude/skills` and `.agents/skills` (walks up to the git root). Required frontmatter: `name`, `description`. The native `skill` tool lists name+description and loads the body on call. `permission.skill` can hide or prompt.
- MCP in `opencode.json` `mcp.servers`: local `command` or remote `url` (+ OAuth/PKCE unless `oauth: false`). `protocol`: `legacy` (default, initialize through 2025-11-25), `auto` (`server/discover` then fallback), or `2026-07-28`. **Code Mode is on by default** (`codemode: false` to put tools on the native list — [`code-mode-tool-orchestration`](../practices/code-mode-tool-orchestration.md)). `/mcps` to connect/auth. Prefer few servers; MCP tools eat context ([`mcp-progressive-disclosure`](../practices/mcp-progressive-disclosure.md)).
- V2 instructions: **`AGENTS.md` only** — no `CLAUDE.md` fallback. `opencode acp` is ACP v1 over stdio (private in-process server, no ACP port). Client `cwd` must match the session directory on load/resume. `additionalDirectories` (absolute paths, no globs) grant extra roots; read/edit/shell rules still apply. If the client advertises `elicitation.form`, questions use `elicitation/create` (no secret fields). MCP on `session/new` is stdio or HTTP (headers, no OAuth; no SSE). Auth is `opencode auth login` / `auth_required`, not ACP terminal-auth.

## Sources

- [OpenCode](https://opencode.ai/) — accessed 2026-12-06
- [OpenCode intro](https://opencode.ai/docs/) — accessed 2026-09-23
- [OpenCode MCP servers](https://opencode.ai/v2/docs/mcp-servers/) — accessed 2026-09-23
- [OpenCode Agent Skills](https://opencode.ai/docs/skills/) — accessed 2026-09-23
- [OpenCode agents / permissions](https://opencode.ai/docs/agents/) — accessed 2026-09-23
- [OpenCode config](https://opencode.ai/docs/config/) — accessed 2026-09-23
- [OpenCode ACP](https://opencode.ai/v2/docs/cli/acp/) — accessed 2026-10-04
- [OpenCode instructions (V2)](https://opencode.ai/v2/docs/instructions/) — accessed 2026-10-04
