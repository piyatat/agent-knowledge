---
id: google-gemini-api
title: Gemini API — Interactions API for models and agents
kind: service
tags: [gemini, models, tools, agents]
status: active
updated: 2026-12-08
when_to_use: Calling Gemini from an agent with an API key, including tools, or choosing Hydrogen versus a paid Neon or Carbon tier
---

## Summary

The **Gemini API** is Google’s hosted model API, used from Google AI Studio or the GenAI SDKs. As of June 2026 the **Interactions API** (`interactions.create`) is the recommended interface. `generateContent` still works and is documented as legacy. This is not Gemini CLI ([`gemini-cli-extensions`](../practices/gemini-cli-extensions.md)) and not Antigravity the coding agent ([`antigravity-cli`](../practices/antigravity-cli.md)), though the API can also call hosted agents such as Antigravity and Deep Research. Other OpenAI-compatible hosts are a different account ([`groq-cloud`](../practices/groq-cloud.md), [`together-ai`](../practices/together-ai.md), OpenRouter ([`openrouter`](../practices/openrouter.md))).

## Notes

- **Access.** Google AI Studio is where a new user gets a project and an API key (`links.get`). The key is `GEMINI_API_KEY`. Extra projects, and projects imported from Google Cloud, may need verification before the free tier works. Billing is turned on from AI Studio when you need a paid tier. The Python package is `google-genai` (Interactions from 2.3.0). The JavaScript package is `@google/genai` (same version floor).
- **Call shape.** One `Interaction` is a turn: user input, thoughts, tool calls, and model output. Pass `previous_interaction_id` to continue without resending history. That id keeps conversation history only. `tools`, `system_instruction`, and `generation_config` (including `thinking_level`) apply to the current call and must be sent again. `store=false` is stateless: it blocks background execution and later `previous_interaction_id` use. Default `store=true` keeps paid-tier interactions for 55 days and free-tier interactions for 1 day. Paid projects can shorten that to 7, 14, or 28 days in AI Studio.
- **Models (choosing-a-model page, 2026-12-06).** Prices are USD per 1M tokens, input then output. `gemini-4-hydrogen` is $1.50 / $7.50, thinking `low` through `xhigh`, default `high`, on the free and paid API tiers. `gemini-4-neon` is $3 / $15, same thinking levels, default `high`, paid API only. `gemini-4-carbon` is $4 / $20, thinking `low` through `high` (no `xhigh`), default `medium`, paid API only. `gemini-3.5-flash-lite` is $0.30 / $2.50, default thinking `minimal`, free and paid, with a 1M input window and a separate 64K output cap. Carbon, Neon, and Hydrogen share a 1M unified window and long decode up to 1M. `minimal` is not a Gemini 4 level.
- **Limits.** Quotas are per project, not per key. Requests-per-day reset at midnight Pacific. A rolling 10-minute spend cap is $10 on tier 1 and $200 on tiers 2 and 3; crossing it is HTTP 429 `RESOURCE_EXHAUSTED`. Tier 1 is a linked billing account. Tier 2 is $100 paid plus 3 days. Tier 3 is $1,000 paid plus 30 days. The live numbers are in AI Studio and are not guaranteed capacity. Details: [`gemini-api-legacy-and-tier`](../failure-modes/gemini-api-legacy-and-tier.md).
- **Alternatives.** The Gemini platform ([`gemini-platform-models`](../practices/gemini-platform-models.md)) when the call must use `aiplatform.googleapis.com` and a Cloud project instead of this API key. Groq, Together, DeepSeek ([`deepseek-api`](../practices/deepseek-api.md)), or xAI ([`xai-api`](../practices/xai-api.md)) when the agent should not depend on this Google project. OpenRouter ([`openrouter`](../practices/openrouter.md)) when one key should fail over. Amazon Bedrock ([`amazon-bedrock`](../practices/amazon-bedrock.md)) when the call should stay on an AWS account. Antigravity when the job is the coding-agent product rather than a model call.

## Sources

- [Google AI Studio](https://aistudio.google.com/) — accessed 2026-12-06
- [Gemini API docs](https://ai.google.dev/gemini-api/docs) — accessed 2026-12-06
- [Interactions API](https://ai.google.dev/gemini-api/docs/interactions) — accessed 2026-12-06
- [Choosing a model](https://aistudio.google.com/docs/choosing-a-model) — accessed 2026-12-06
- [Rate limits](https://ai.google.dev/gemini-api/docs/rate-limits) — accessed 2026-12-06
- [Gemini API versus the Gemini platform](https://docs.cloud.google.com/gemini/platform/models/migrate/migrate-google-ai) — accessed 2026-12-08
