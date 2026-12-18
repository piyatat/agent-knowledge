---
id: claude-agent-sdk-deferred-resume
title: Claude Agent SDK resume reruns a hook-deferred tool unless an env flag is set
kind: knowledge
tags: [claude, sdk, hooks, permissions]
status: active
updated: 2026-12-18
when_to_use: A resumed Claude Agent SDK session runs a tool a hook had deferred, or a rewritten shell command leaves the sandbox
---

## Summary

TypeScript Claude Agent SDK **0.3.328** (parity with Claude Code **2.1.328**, published 2026-11-19) still runs a hook-deferred tool call on `resume` and `continue` unless the host sets `CLAUDE_CODE_DISABLE_DEFERRED_TOOL_RESUME` in the SDK `env` option. Settings cannot set that variable. The library is [`claude-agent-sdk`](../practices/claude-agent-sdk.md). The TypeScript releases page on 2026-12-18 listed **0.3.352** as the newest release; this note is the 0.3.328 behavior that later releases did not retract on the pages opened.

## Notes

- **Deferred tools replay on resume.** A hook can defer a tool call. The next `resume` or `continue` runs that call unless `CLAUDE_CODE_DISABLE_DEFERRED_TOOL_RESUME` is set in the `env` option passed to the SDK. Putting the variable in settings has no effect. The 0.3.328 release says settings cannot set it.
- **A rewritten shell command picks its own sandbox.** When a `PermissionRequest` hook rewrites a shell command, the rewrite’s own permission check decides the sandbox. A rewrite that is excluded from the sandbox runs outside it. `canUseTool` is unchanged.
- **`onFailure: "block"` covers `mcp_tool` hooks in the Settings type.** 0.3.328 adds it for `mcp_tool` hooks: a hook whose call fails blocks the action it guards. The default remains fail-open where the matcher is `"continue"`. See [`claude-code-hooks`](../practices/claude-code-hooks.md).
- **An inline agent definition wins the name.** An entry in the `agents` option overrides a user, project, plugin, or built-in agent of the same name for model, prompt, and hooks. An agent loaded from an agents directory keeps its own system prompt when `systemPrompt` is not set.
- **Later deferral change.** TypeScript **0.3.349** refuses a tool call that a `PreToolUse` hook defers when a non-streamed response, such as after a failed stream, also holds other calls. Claude is told to retry that call alone. That is separate from the resume flag above.

## Sources

- [claude-agent-sdk-typescript v0.3.328](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.328) — accessed 2026-12-18
- [claude-agent-sdk-typescript v0.3.349](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.349) — accessed 2026-12-18
- [claude-agent-sdk-typescript releases](https://github.com/anthropics/claude-agent-sdk-typescript/releases) — accessed 2026-12-18
- [Agent SDK hooks](https://code.claude.com/docs/en/agent-sdk/hooks) — accessed 2026-12-18
