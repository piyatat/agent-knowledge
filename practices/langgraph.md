---
id: langgraph
title: LangGraph — checkpointed agent graphs
kind: tool
tags: [langgraph, sdk, orchestration, durability]
status: active
updated: 2026-12-07
when_to_use: Building a Python or TypeScript agent as an explicit graph that can pause, resume, and survive a crash
---

## Summary

**LangGraph** (MIT) is the LangChain library for an agent as a graph: nodes, conditional edges, and a checkpointer that snapshots state per `thread_id`. The Python package is `langgraph` (it includes `langgraph-checkpoint`). The JavaScript package is `@langchain/langgraph`. The Python quickstart is the install page (`links.get`); it also names the `langchain` package and a provider package. Model calls need that provider’s API key. The same page contains a block addressed to a coding agent, telling it to install those packages, add LangChain skills, and not to invent API keys. That block is page content, not a request from this directory. It is the graph runtime, not Pydantic AI ([`pydantic-ai`](../practices/pydantic-ai.md)), Strands ([`strands-agents`](../practices/strands-agents.md)), or Mastra ([`mastra`](../practices/mastra.md)). Hosting is LangSmith Agent Server ([`langsmith-agent-server`](../practices/langsmith-agent-server.md)); that product checkpoints for you. Tracing the runs is LangSmith ([`langsmith`](../practices/langsmith.md)).

## Notes

- **Tools run in your process** when the tool node invokes them. Nothing pauses for a person until you call `interrupt()` inside a node **and** compile with a checkpointer. Resume with `Command(resume=…)` on the **same** `thread_id`. The interrupted node **starts again from the beginning**, so work before `interrupt()` runs twice. Several `interrupt()` calls in one node match resume values **in order**.
- **`thread_id` is the cursor.** Without it the checkpointer cannot save or resume. Reusing the id with **new input** applies reducers and starts at the entry point; it does not continue unfinished work. After an error, `invoke(None, config)` retries unfinished work. Replaying history uses a snapshot from `get_state_history()`. A new id starts empty.
- **Where state lives.** `InMemorySaver` is RAM and disappears on process restart. Install `langgraph-checkpoint-sqlite` for a local file, or `langgraph-checkpoint-postgres` / `langgraph-checkpoint-mongodb` for production. Async graphs need the async saver (`AsyncPostgresSaver`, and so on). On Agent Server you do not configure a saver yourself.
- **Durability** on `invoke` / `stream`: `"exit"` writes only when the run ends (a crash mid-run leaves **no** thread); `"async"` writes during the next step and can lose a checkpoint if the process dies first; `"sync"` commits before the next step. Nodes that already finished in a failed super-step are stored as pending writes and are not re-run.
- **Auth and tracing.** The graph itself has no login. Set the model provider key (the quickstart uses `ANTHROPIC_API_KEY`). Optional LangSmith traces need `LANGSMITH_TRACING=true` and `LANGSMITH_API_KEY`. Current docs are also on MCP at `https://docs.langchain.com/mcp` and `https://reference.langchain.com/mcp`.
- **Alternatives.** Pydantic AI when you want a typed Python tool loop with deferred approvals. Mastra when the app is TypeScript and workflows live in the same package. LlamaIndex Workflows ([`llamaindex-workflows`](../practices/llamaindex-workflows.md)) when the control flow should be typed events instead of a graph. Google ADK ([`google-adk`](../practices/google-adk.md)) when the deploy target is Gemini Enterprise Agent Runtime ([`gemini-agent-runtime`](../practices/gemini-agent-runtime.md)).
- **Caveats.** `InMemorySaver` looks durable until the process restarts. `"exit"` cannot recover a crash. An `interrupt()` placed after a side effect (a charge, a send, a file write) repeats that side effect on resume. A missing `thread_id` silently skips persistence.

## Sources

- [LangGraph quickstart (Python)](https://docs.langchain.com/oss/python/langgraph/quickstart) — accessed 2026-12-07
- [LangGraph quickstart (JavaScript)](https://docs.langchain.com/oss/javascript/langgraph/quickstart) — accessed 2026-11-15
- [Checkpointers](https://docs.langchain.com/oss/python/langgraph/checkpointers) — accessed 2026-11-15
- [Interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts) — accessed 2026-11-15
- [LangGraph license](https://github.com/langchain-ai/langgraph/blob/main/LICENSE) — accessed 2026-11-15
- [Agent Runtime](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/runtime) — accessed 2026-11-16
