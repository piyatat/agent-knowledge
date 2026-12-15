---
id: deepeval
title: DeepEval — Pytest-style evals for agents and MCP
kind: tool
tags: [deepeval, evals, mcp, python]
status: active
updated: 2026-12-15
when_to_use: Unit-testing an agent in Pytest or Vitest with DeepEval, where import loads dotenv files and the default judge is OpenAI
---

## Summary

**DeepEval** is Confident AI’s open-source eval framework (Apache-2.0). PyPI lists Python package `deepeval` **4.3.7** (1 December 2026), Python **3.10** up to but not including **4**. npm package `deepeval` **0.9.26** (11 November 2026) runs as Vitest. Metrics judge with OpenAI unless you set another model. Import loads dotenv files ([`deepeval-dotenv-autoload`](../failure-modes/deepeval-dotenv-autoload.md)). **Confident AI** is the separate hosted product that scores production traces. This is an eval library, not a tracing backend ([`langfuse`](../practices/langfuse.md), [`braintrust`](../practices/braintrust.md)) and not Inspect AI ([`inspect-ai`](../practices/inspect-ai.md)).

## Notes

- **Access.** The getting-started page (`links.get`) is the Python install page. The npm package is the TypeScript SDK and expects Vitest. `deepeval test run` collects tests the way Pytest or Vitest does. A coding-agent skill is also offered from that site. Python-only surfaces on the npm page include the synthesizer, the named benchmarks, red teaming, and several framework integrations.
- **Auth and files.** Local runs need no account. The getting-started page says import loads environment files, with existing process environment ahead of `.env.local` and then `.env`. Set `DEEPEVAL_DISABLE_DOTENV=1` to stop that. The npm page says the same two files are auto-loaded. `deepeval login` is optional. Setting `CONFIDENT_API_KEY` is how the getting-started page turns on sending traces to Confident AI. Details: [`deepeval-dotenv-autoload`](../failure-modes/deepeval-dotenv-autoload.md). This note does not quote Confident AI prices.
- **What it scores.** End-to-end outputs, full agent trajectories, and single steps (LLM calls, tools, retrieval, handoffs). MCP metrics include task completion, MCP use, and multi-turn MCP use. Build the test case after the app run, with the servers and the tools that were called. Metrics return **0–1** with a default threshold of **0.5**. The MCP task-completion page defaults `model` to **gpt-5.4** and `eval_mode` to **llm**. `hybrid` and `system_one` call Jev (`system_one_model` defaults to `jev-latest`) and do not need an OpenAI key. Any supported model can replace the default ([`llm-judge-bias`](../practices/llm-judge-bias.md)).
- **Alternatives.** Promptfoo when the suite should live in YAML and CI red-teams ([`promptfoo`](../practices/promptfoo.md)). Inspect AI when the eval must run a tool-using agent inside a sandbox ([`inspect-ai`](../practices/inspect-ai.md)). Braintrust or Langfuse when the primary job is production traces rather than a local test runner.
- **Caveats.** Logging in changes where results go: a logged-in run also appears on Confident AI. Judge quality is a model you chose, not a ground truth. MCP evals only see the interactions you recorded on the test case.

## Sources

- [Introduction](https://deepeval.com/docs/introduction) — accessed 2026-12-15
- [Getting started](https://deepeval.com/docs/getting-started) — accessed 2026-12-15
- [MCP task completion](https://deepeval.com/docs/metrics-mcp-task-completion) — accessed 2026-12-15
- [deepeval on PyPI](https://pypi.org/project/deepeval/) — accessed 2026-12-15
- [deepeval on npm](https://www.npmjs.com/package/deepeval) — accessed 2026-12-15
- [confident-ai/deepeval](https://github.com/confident-ai/deepeval) — accessed 2026-12-15
