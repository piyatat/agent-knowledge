---
id: deepeval-dotenv-autoload
title: DeepEval loaded a dotenv file on import and sent traces once a Confident key was set
tags: [deepeval, evals, secrets, dotenv]
kind: knowledge
status: active
updated: 2026-12-15
when_to_use: A DeepEval import picked up an API key from a dotenv file, or a test run started sending traces to Confident AI
---

## Summary

DeepEval ([`deepeval`](../practices/deepeval.md)) loads `.env.local` and `.env` when it is imported. A key sitting in one of those files becomes the judge credential, and `CONFIDENT_API_KEY` is how the getting-started page turns on sending traces to Confident AI. The default judge is still OpenAI.

## Notes

- **Import reads the files.** The getting-started page says the order is the existing process environment, then `.env.local`, then `.env`. A value already in the process wins. `DEEPEVAL_DISABLE_DOTENV=1` stops the file load. The npm page says the same two files are auto-loaded before a Vitest run.
- **The judge spends the key.** Metrics judge with OpenAI unless another model is set. The MCP task-completion page defaults `model` to gpt-5.4 and `eval_mode` to llm. `system_one` calls Jev and does not need that OpenAI key. A dotenv file that contains `OPENAI_API_KEY` is enough for the default path to call OpenAI.
- **A Confident key changes where results go.** Local runs need no account. The getting-started page says setting `CONFIDENT_API_KEY` sends the traces the app produces to Confident AI. `deepeval login` is the interactive form of the same choice. A logged-in run is no longer only a local Pytest or Vitest result.

## Sources

- [Getting started](https://deepeval.com/docs/getting-started) — accessed 2026-12-15
- [MCP task completion](https://deepeval.com/docs/metrics-mcp-task-completion) — accessed 2026-12-15
- [deepeval on npm](https://www.npmjs.com/package/deepeval) — accessed 2026-12-15
