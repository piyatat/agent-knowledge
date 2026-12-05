---
id: codex-174-exec-approval-and-symlink
title: Codex exec declined an approval, or a symlink escaped the sandbox
kind: knowledge
tags: [openai, codex, sandbox, approvals]
status: active
updated: 2026-12-04
when_to_use: A headless Codex run stopped for a human approval, a resume widened or kept a read-only sandbox, or a symlink path was outside the workspace
---

## Summary

Codex CLI 0.174.0 (2026-12-04) makes `codex exec` follow the configured approval policy. A new headless chat warns when a person must approve and declines the request. Resume and fork keep the saved policy and reviewer. On Linux and Windows the sandbox also applies to a path that reaches the same directory through a symlink or junction. Read-only chats stay read-only across resumes ([`openai-codex-exec`](../practices/openai-codex-exec.md)).

## Notes

- **Exec will not click Approve.** `codex exec` honors configured approvals for new chats. When it resumes or forks, it inherits the saved policy and reviewer. If the policy needs a person, the command warns and declines the request instead of waiting. Set a non-interactive approval policy before the run when nobody is at the terminal ([`openai-codex-sandbox`](../practices/openai-codex-sandbox.md)).
- **Read-only and symlinks.** Read-only chats keep that restriction across repeated resumes. Omitting a sandbox flag on resume does not open the thread up. On Linux and Windows, filesystem restrictions also cover a directory reached through a symlink or a junction, so a link inside the workspace is not a way around the sandbox ([`codex-lazy-mcp-and-exec-resume`](../failure-modes/codex-lazy-mcp-and-exec-resume.md) still applies to the saved sandbox mode from 0.172.0).
- **Hooks and MCP in 0.173.0 (2026-12-02).** Codex shares MCP connections by default and can talk to older local servers that require `initialize` as their first request ([`openai-codex-mcp`](../practices/openai-codex-mcp.md)). A supported synchronous command hook or MCP tool hook can set `onFailure` to `block`. A `PreToolUse` check that fails then stops the tool ([`openai-codex-hooks`](../practices/openai-codex-hooks.md)). `features.daemon_updates = false` in managed `requirements.toml` or local MDM policy blocks both scheduled and manual daemon updates.
- **Signed plugins and retired models.** Remote plugin installs and updates check the digest and signature of a signed archive before extracting it. On 2 December 2026 Codex removed GPT-5.6 Sol and GPT-5.6 Terra from the model picker for most users. Existing threads still run. Starting 23 December 2026, the next message in an affected thread switches GPT-5.6 Sol to GPT-6.2 Sol and GPT-5.6 Terra to GPT-6.1 Terra ([`openai-gpt-62-astra-sol`](../practices/openai-gpt-62-astra-sol.md)).

## Sources

- [ChatGPT & Codex changelog](https://learn.chatgpt.com/docs/changelog) — accessed 2026-12-04
- [Codex CLI 0.174.0](https://github.com/openai/codex/releases/tag/rust-v0.174.0) — accessed 2026-12-04
- [Codex CLI 0.173.0](https://github.com/openai/codex/releases/tag/rust-v0.173.0) — accessed 2026-12-04
