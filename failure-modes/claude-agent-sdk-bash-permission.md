---
id: claude-agent-sdk-bash-permission
title: A Claude Agent SDK Bash command that used to auto-approve now waits on canUseTool
kind: knowledge
tags: [claude, sdk, permissions, bash]
status: active
updated: 2026-12-18
when_to_use: A read-only or acceptEdits Bash command started asking for approval, or dontAsk denied a command that used to run
---

## Summary

TypeScript Claude Agent SDK **0.3.347** (parity with Claude Code **2.1.347**, published 2026-12-14) changed which Bash commands skip the approval callback. A read-only or `acceptEdits` command that contains `$`, brackets, comments, assignments, newlines, or non-ASCII letters now goes to `canUseTool`. `dontAsk`, or a session with no callback, denies that command. The library is [`claude-agent-sdk`](../practices/claude-agent-sdk.md).

## Notes

- **The release marks this breaking.** Commands that previously counted as read-only, or that `acceptEdits` approved, now need the callback when the command text has those characters. A host that relied on auto-approval and never implemented `canUseTool` will see the call denied under `dontAsk`, or left waiting when a callback was expected and missing.
- **The permissions page is the current mode table.** On 2026-12-18 that page still says `acceptEdits` auto-approves file edits and filesystem operations such as `mkdir`, `rm`, and `mv` inside the working directories. The 0.3.347 change is about the Bash command text, not a removal of `acceptEdits` itself. Read both before treating a shell command as already approved.
- **`canUseTool` is still skipped for calls an earlier step approves.** A command that still matches an allow rule, or that `bypassPermissions` approves, does not reach the callback. Put checks that must see every call in a `PreToolUse` hook.

## Sources

- [claude-agent-sdk-typescript v0.3.347](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.347) — accessed 2026-12-18
- [Configure permissions (Agent SDK)](https://code.claude.com/docs/en/agent-sdk/permissions) — accessed 2026-12-18
- [claude-agent-sdk-typescript releases](https://github.com/anthropics/claude-agent-sdk-typescript/releases) — accessed 2026-12-18
