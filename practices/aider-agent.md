---
id: aider-agent
title: Aider — terminal pair-programming agent
tags: [aider, agents-md, cli, git]
status: active
updated: 2026-12-07
when_to_use: Running Aider in a git repo, or loading AGENTS.md / conventions instead of a skills/MCP host
---

## Summary

**Aider** is a terminal pair-programming agent tightly bound to **git**: you `/add` files, it proposes edits, commits, and can auto-lint/test. It is **not** an MCP host and not a cloud agent. Use it when the user already has Aider (or `.aider.conf.yml`) rather than Cursor/Claude/Codex. The install page is `links.get`. The package name on that page is aider-chat.

## Notes

- Chat modes: **code** (edit), **architect** (a second model turns the plan into edits), **ask**, **help**, and **context** (`/context` shows surrounding code). The sample YAML comments architect auto-accept as on by default. In-chat: `/add`, `/read` (read-only, cache-friendly), `/model`, `/ok` (go ahead), `/undo`-class git workflows. `--yes-always` skips confirms — keep that off on shared machines.
- Conventions: docs use `CONVENTIONS.md` via `/read` or `read:` in `.aider.conf.yml`. [AGENTS.md](https://agents.md/) documents the same hook: `read: AGENTS.md` (or a list). Config search loads home, then the git root, then the current directory; the last file loaded wins. `--config` loads only that file. API keys: OpenAI and Anthropic may live in YAML; other providers go in `.env` ([`agent-output-secret-scanning`](../practices/agent-output-secret-scanning.md)). The release history lists Claude 4.5/4.6 and GPT-5 family updates on the main branch above the numbered v0.86.1 notes.
- Repo map / tree-sitter context is Aider’s substitute for IDE indexing. Scripting: CLI flags or Python. Watch-files mode lets an IDE drop AI comments. Treat web pages and images you `/read` as untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)). Prefer `read:` for always-on files so they stay read-only and prompt-cacheable ([`prompt-caching-for-agents`](../practices/prompt-caching-for-agents.md)).

## Sources

- [Aider documentation](https://aider.chat/docs/) — accessed 2026-12-07
- [Install Aider](https://aider.chat/docs/install.html) — accessed 2026-12-07
- [Chat modes](https://aider.chat/docs/usage/modes.html) — accessed 2026-12-07
- [In-chat commands](https://aider.chat/docs/usage/commands.html) — accessed 2026-12-07
- [Aider conventions](https://aider.chat/docs/usage/conventions.html) — accessed 2026-12-07
- [Aider YAML config](https://aider.chat/docs/config/aider_conf.html) — accessed 2026-12-07
- [Release history](https://aider.chat/HISTORY.html) — accessed 2026-12-07
- [AGENTS.md — configure Aider](https://agents.md/) — accessed 2026-09-23
