---
id: promptfoo
title: Promptfoo — prompt evals and agent red teams
kind: tool
tags: [promptfoo, evals, red-team, ci]
status: active
updated: 2026-12-14
when_to_use: Regression-testing prompts from a YAML file in CI, or red-teaming an endpoint whose attack text is produced by a remote Promptfoo service by default
---

## Summary

**Promptfoo** is a local CLI and config (`promptfooconfig.yaml`) for prompt evals and red-team scans. The npm package and the Homebrew formula are both named promptfoo. The install page, read 2026-12-14, supports Node.js **22** from 22.22.2, Node.js **24** from 24.15.0, and Node.js **26** or later, and recommends the latest Node.js 24 LTS. The getting-started page is where those channels, including a one-shot package run, are documented. It is not Cursor Agent SDK evals ([`cursor-agent-sdk-evals`](../practices/cursor-agent-sdk-evals.md)) and not Gemini CLI’s eval command ([`gemini-cli-evals`](../practices/gemini-cli-evals.md)).

## Notes

- **Eval.** `promptfoo init` writes a config, or `promptfoo init --example getting-started` copies a sample. Prompts, `providers`, and `tests` live in YAML. `promptfoo eval` runs the matrix; `promptfoo view` opens a local browser. Assertions (`contains`, `llm-rubric`, `cost`, `latency`, JavaScript) grade outputs. The getting-started guide’s `cost` and `latency` examples check a finished response; they do not stop a slow call or cap the bill. Providers need their own credentials (`OPENAI_API_KEY` for the OpenAI example). Agent targets can be an HTTP URL, a JS or Python file, or an executable.
- **Red team.** `promptfoo redteam init`, then `redteam run` (generate plus eval), then `redteam report`. Plugins such as `excessive-agency`, `rbac`, `tool-discovery`, and `agentic:memory-poisoning` build attacks; strategies such as `jailbreak:meta` deliver them. The configuration reference’s default attack-generation provider is `openai:gpt-5`, **5** tests per plugin. When generation runs on the machine with an OpenAI key, that page’s default model is `gpt-5.5-2026-04-23` through the Responses API, and smaller tasks use `gpt-5.4-mini-2026-03-17`. In CI, the red-team run or the `promptfoo/promptfoo-action` action, plus a tag, records the run without editing the scan file. Every plugin in the AIUC B001 collection requires the remote generator; with remote generation off, that generate step can finish with no tests and exit 0 unless the strict flag is set.
- **Remote generation.** By default, adversarial inputs are produced by Promptfoo’s **remote** service, including when you are logged into Promptfoo Cloud. Set `PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true` to generate locally. The docs warn that local generation is lower quality, and that some providers (they name Anthropic) may disable an account used to generate harmful cases — they recommend the default OpenAI provider for that step. A custom provider can still be the **target** while remote generation stays on.
- **Alternatives.** A product eval harness when the cases must replay that agent’s own transcripts. Langfuse ([`langfuse`](../practices/langfuse.md)) when you need a trace store and scores, not a CI gate. Ollama as a `redteam.provider` when attack generation must stay on the machine.
- **Caveats.** A red-team run with the default sends attack-generation traffic off the machine. `cost` / `latency` asserts are not spend controls. Generating attacks with a provider account can violate that provider’s use policy.

## Sources

- [Install Promptfoo](https://www.promptfoo.dev/docs/installation/) — accessed 2026-12-14
- [Getting started](https://www.promptfoo.dev/docs/getting-started/) — accessed 2026-11-16
- [CI/CD integration](https://www.promptfoo.dev/docs/integrations/ci-cd/) — accessed 2026-11-16
- [Red team configuration](https://www.promptfoo.dev/docs/red-team/configuration/) — accessed 2026-12-14
- [How to red team LLM agents](https://www.promptfoo.dev/docs/red-team/agents/) — accessed 2026-11-16
