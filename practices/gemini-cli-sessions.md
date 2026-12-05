---
id: gemini-cli-sessions
title: Gemini CLI sessions — --resume, retention, and /resume
tags: [gemini, session, cli, memory]
status: active
updated: 2026-12-04
when_to_use: Resuming a Gemini CLI chat, setting retention, or contrasting /resume with checkpointing
---

## Summary

Gemini CLI **automatically records** each project’s conversation (prompts, replies, tool I/O, token stats, thoughts) under `~/.gemini/tmp/<project_hash>/chats/`. Resume with `--resume` / `-r` or interactive `/resume`. This is not shadow-git checkpointing ([`gemini-cli-checkpointing`](../practices/gemini-cli-checkpointing.md)) and not Auto Memory / GEMINI.md ([`gemini-cli-auto-memory`](../practices/gemini-cli-auto-memory.md), [`gemini-cli-gemini-md`](../practices/gemini-cli-gemini-md.md)).

## Notes

- Scope is **per project root hash**. Changing directories switches history. The session page says `--resume` with no argument loads the most recent session. Release v0.72.0 (2026-12-02) changes that choice to the session you were most recently active in, rather than the one most recently started. The session page, last updated on that site in June 2026, does not say this yet. `--resume 1` uses the `--list-sessions` index; `--resume <uuid>` loads by id. `--list-sessions` / `--delete-session <index-or-id>` manage from the shell. Interactive `/resume` (aliases `/chat`) opens a Session Browser: preview, `/` search, Enter to load, `x` to delete.
- Manual named branch points: `/resume save <tag>`, `/resume list`, `/resume resume <tag>` (also `/chat …` and `/resume checkpoints …` during migration). These are conversation tags, not file snapshots.
- Retention (`general.sessionRetention`): `enabled` default true; `maxAge` default `"30d"`; optional `maxCount`; `minRetention` default `"1d"` (cleanup will not delete newer). Deleting a session also drops associated plans, task trackers, tool outputs, and activity logs. Configure via `/settings` or `settings.json`.
- `model.maxSessionTurns`: default `-1` (unlimited). At the cap, interactive mode stops sending to the model (start a new session); headless exits with an error ([`gemini-cli-headless`](../practices/gemini-cli-headless.md)).
- Parallel tasks: use Git worktrees so each session has its own checkout. Rewind / replay is a separate feature from resume. Pair with checkpointing when you need to undo a tool write, not just reopen the chat.

## Sources

- [Session management](https://geminicli.com/docs/cli/session-management.md) — accessed 2026-12-04
- [Gemini CLI v0.72.0](https://github.com/google-gemini/gemini-cli/releases/tag/v0.72.0) — accessed 2026-12-04
- [Checkpointing](https://geminicli.com/docs/cli/checkpointing/) — accessed 2026-09-11
- [Manage context and memory](https://geminicli.com/docs/cli/tutorials/memory-management/) — accessed 2026-09-11
