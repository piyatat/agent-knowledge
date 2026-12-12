---
id: qwen-code
title: Qwen Code — QWEN.md, skills, MCP, subagents
tags: [qwen, cli, mcp, skills]
status: active
updated: 2026-12-07
when_to_use: Running Alibaba's Qwen Code CLI, where QWEN.md and AGENTS.md both stay loaded and a subagent can run Claude Code or Codex
---

## Summary

**Qwen Code** (`qwen`) is an open-source terminal coding agent from Qwen. The overview page is where it is installed; if that installer falls back to npm, Node.js 22 or later has to be on `PATH`. Always-on context is **`QWEN.md` plus `AGENTS.md`**. Skills live under `.qwen/skills/` and also under `.agents/skills/`. MCP is `mcpServers` in `settings.json`. It is Gemini-CLI-shaped, but it is not Gemini CLI ([`gemini-cli-gemini-md`](../practices/gemini-cli-gemini-md.md)).

## Notes

- **Sign-in.** First launch asks for a model provider: a Qwen Plus or Pro subscription, QwenCloud, Alibaba ModelStudio, a built-in third party (DeepSeek, MiniMax, Z.AI, Kimi, OpenRouter), or a custom endpoint.
- **Context.** `~/.qwen/QWEN.md` is personal and global. Repo-root `QWEN.md` is for the team. `.qwen/QWEN.local.md` is personal to the repo and is not gitignored for you. If `AGENTS.md` exists, Qwen reads it too. `/init` drafts `QWEN.md`. `@path` imports resolve from the file that contains them. Auto-memory under the home directory is on by default. Team memory `.qwen/team-memory/` is opt-in, committed, and scanned for secrets; the scan is a backstop, not a guarantee. Optional team sync fast-forwards the whole current branch, then pushes only the sync commit. External `context_search` is on demand, not loaded every turn. Confirm with `/memory`.
- **Skills.** A directory plus `SKILL.md`. Discovery includes `~/.qwen/skills/`, `.qwen/skills/`, and the same names under `~/.agents/skills/` and `.agents/skills/`; the `.qwen` copy wins on a clash. Invoke with `/name`. `/skills` opens the panel and ignores a trailing name. `priority` only changes the panel order. `paths:` hides a skill from the model until a tool touches a matching file. Skill `hooks:` fail open when the script is not executable, the path splits on a space, hooks are disabled, or an ACP client sets `skipHooks`. Project skill hooks and `allowedTools` need folder trust; the instructions still load without it. Extension skills do not support `hooks:`.
- **MCP.** Prefer `http` (`httpUrl`). SSE (`url`) is the legacy transport. Stdio uses `command` and `args`, and the default handshake is the legacy initialize flow. `trust: true` skips confirms only in a trusted workspace. A dropped call is replayed only when the server is trusted, the workspace is trusted, and the tool declares `idempotentHint` or a consistent read-only annotation. OAuth tokens default to plaintext `~/.qwen/mcp-oauth-tokens.json` (mode 0600) unless `QWEN_CODE_FORCE_ENCRYPTED_FILE_STORAGE=true`.
- **Subagents.** `subagent_type: "fork"` inherits the parent conversation and shares the working directory. Built-in `claude-code` and `codex` executors need those programs on `PATH`, a trusted workspace, and are unavailable in safe mode and on native Windows. Qwen does not fall back to its own model. Codex stays read-only unless the session is auto-edit or yolo. Treat skill, MCP, and team-memory text as untrusted ([`mcp-server-trust-failures`](../failure-modes/mcp-server-trust-failures.md), [`agent-memory-poisoning`](../failure-modes/agent-memory-poisoning.md), [`malicious-skills-supply-chain`](../failure-modes/malicious-skills-supply-chain.md)).

## Sources

- [Qwen Code overview](https://qwenlm.github.io/qwen-code-docs/en/users/overview/) — accessed 2026-12-07
- [Memory / QWEN.md](https://qwenlm.github.io/qwen-code-docs/en/users/features/memory/) — accessed 2026-12-07
- [Agent Skills](https://qwenlm.github.io/qwen-code-docs/en/users/features/skills/) — accessed 2026-12-07
- [Connect Qwen Code to tools via MCP](https://qwenlm.github.io/qwen-code-docs/en/users/features/mcp/) — accessed 2026-12-07
- [Subagents](https://qwenlm.github.io/qwen-code-docs/en/users/features/sub-agents/) — accessed 2026-12-07
