---
id: vercel-ai-sdk
title: Vercel AI SDK — ToolLoopAgent and harnesses
kind: tool
tags: [vercel, sdk, typescript, orchestration]
status: active
updated: 2026-12-14
when_to_use: Building a TypeScript tool-calling agent on AI SDK 7, which requires Node.js 22 or newer, instead of Mastra or LangGraph
---

## Summary

The **AI SDK** (`ai` on npm) is Vercel’s TypeScript toolkit for text, structured output, tools, and agents across providers. **`ToolLoopAgent`** is the documented agent loop. A separate **Harness** surface runs Claude Code, Codex, or Pi through `HarnessAgent`. It is not Mastra ([`mastra`](../practices/mastra.md)), not LangGraph ([`langgraph`](../practices/langgraph.md)), and not the Vercel Sandbox microVM ([`vercel-sandbox`](../practices/vercel-sandbox.md)).

## Notes

- **Install.** This is **AI SDK 7**. The migration guide requires **Node.js 22 or later**, tested on 22, 24, and 26. Node.js 18 and 20 are unsupported. Node.js 22 reached end of maintenance on **30 April 2026**; that guide prefers Node.js 24 or 26 for production. The Node.js quickstart still asks for Node.js 22 or newer. The packages on that path are `ai`, `zod`, and `dotenv`. That path uses a **Vercel AI Gateway** key in `AI_GATEWAY_API_KEY` and model ids such as `anthropic/claude-sonnet-5.5`. A direct provider is another package, such as `@ai-sdk/openai`, plus a provider instance. `zod` defines tool and output schemas. The quickstart page has the install commands. The option name `system` is still accepted as a deprecated fallback; if both `instructions` and `system` are set, `instructions` wins.
- **Loop.** Construct `new ToolLoopAgent({ model, instructions, tools })`, then `generate({ prompt })` or `stream({ prompt })`. Each step is one generation: text finishes the loop, a tool call runs `execute` and continues. Default stop is **`isStepCount(20)`**. The loop also stops when finish reason is not tool-calls, a tool has no `execute`, a call needs approval, or a `stopWhen` condition hits. `toolChoice` is `'auto'` unless you set `'required'`, `'none'`, or a named tool. `isLoopFinished()` runs until tools are done and can spin.
- **Tools and approval.** `tool({ description, inputSchema, execute })`. Credentials belong in `toolsContext` plus the tool’s `contextSchema`, not in the prompt. `toolApproval` on the agent (`'user-approval'`, `'approved'`, `'denied'`, or a function) overrides a tool’s `needsApproval`. `allowSystemInMessages` defaults to rejecting `role: "system"` inside `prompt` / `messages` because that is a prompt-injection path; put standing instructions in `instructions`.
- **Sandbox flag.** `experimental_sandbox` is per call (`generate` / `stream`). Passing it does **not** sandbox the tool. `execute` must call the sandbox itself, and the sandbox description is not added to the prompt unless you include it. Shell or code tools without that delegation run on the host ([`agent-code-sandboxing`](../practices/agent-code-sandboxing.md)).
- **UI and harnesses.** `createAgentUIStreamResponse({ agent, uiMessages })` is the route helper. `InferAgentUIMessage` types `useChat`. `@ai-sdk/tui` wraps a `ToolLoopAgent` in a terminal UI. `HarnessAgent` runs an existing coding-agent harness; it is not `ToolLoopAgent` with a shell tool. Claude Code and Codex adapters need a network sandbox with an exposed port. A host-runtime harness such as Pi does not. The harness docs call these packages experimental.
- **Alternatives.** Mastra when you want workflows, MCP permissions, and a dev server in one TypeScript project. LangGraph when the loop must be an explicit checkpointed graph. Pydantic AI ([`pydantic-ai`](../practices/pydantic-ai.md)) for a typed Python loop.
- **Caveats.** A gateway model string does not work without `AI_GATEWAY_API_KEY` or a direct provider package. The 20-step default cuts off long tool chains. System messages in the user prompt are rejected until you opt in. An experimental sandbox left unused does not contain `execute`.

## Sources

- [AI SDK introduction](https://ai-sdk.dev/docs/introduction) — accessed 2026-11-16
- [Node.js quickstart](https://ai-sdk.dev/docs/getting-started/nodejs) — accessed 2026-12-14
- [Building agents](https://ai-sdk.dev/docs/agents/building-agents) — accessed 2026-12-14
- [Agents overview](https://ai-sdk.dev/docs/agents/overview) — accessed 2026-11-16
- [ToolLoopAgent reference](https://ai-sdk.dev/docs/reference/ai-sdk-core/tool-loop-agent) — accessed 2026-12-14
- [Migrate AI SDK 6.x to 7.0](https://ai-sdk.dev/docs/migration-guides/migration-guide-7-0) — accessed 2026-12-14
- [HarnessAgent](https://ai-sdk.dev/docs/ai-sdk-harnesses/harness-agent) — accessed 2026-12-14
