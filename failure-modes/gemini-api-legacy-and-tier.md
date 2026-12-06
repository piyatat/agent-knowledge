---
id: gemini-api-legacy-and-tier
title: A Gemini call uses a legacy method, drops tools, or hits a free-tier wall
kind: knowledge
tags: [gemini, models, billing, tools]
status: active
updated: 2026-12-06
when_to_use: A Gemini request 429s, ignores tools on the next turn, or a Neon or Carbon model is rejected on a free key
---

## Summary

The Gemini API ([`google-gemini-api`](../practices/google-gemini-api.md)) recommends the Interactions API. A follow-up that only sends `previous_interaction_id` does not keep tools or thinking settings, and Neon or Carbon will not run on the free tier.

## Notes

- **Legacy method.** New projects should call `interactions.create`. `generateContent` remains supported and is marked legacy. Batch, explicit caching, and Python automatic function calling are still generateContent features and are not on Interactions yet. Server-side implicit caching is available on Interactions through `previous_interaction_id`.
- **State is history only.** `previous_interaction_id` restores inputs and outputs. Resend `tools`, `system_instruction`, and `generation_config` on every turn or they disappear. `store=false` cannot be chained and cannot run in the background. Stored interactions last 55 days on the paid tier and 1 day on the free tier unless a paid project shortens retention in AI Studio.
- **Paid models and thinking names.** Hydrogen and Flash-Lite work on the free API tier. Neon and Carbon require the paid tier. `thinking_level` `minimal` is Flash-Lite only. `xhigh` is Neon and Hydrogen only. Carbon’s maximum is `high`, and its default is `medium`. Hydrogen and Neon default to `high`. The model-choice page says to set `max_output_tokens` to at least 65,536 when comparing thinking levels so the cap does not cut the answer.
- **Quotas.** Limits are per project. Another key on the same project shares them. Daily request quotas reset at midnight Pacific. Spend caps are a rolling 10 minutes: $10 on tier 1, $200 on tier 2 and tier 3. Cached input counts at the discounted rate toward that spend cap, and at a 1:1 ratio toward tokens-per-minute. The error is 429 `RESOURCE_EXHAUSTED`. Tier 1 starts when billing is linked. Tier 2 needs $100 paid and 3 days. Tier 3 needs $1,000 paid and 30 days.
- **Mixing models.** The next model must accept the previous turn’s output modalities. An image from `gemini-3.1-flash-image` cannot continue on a text-only or music model. Gemini 3 does not support remote MCP on this API yet. Implicit caching on Gemini 4 applies to prompts of at least 4,096 tokens and discounts cached input by 95% when shared instructions and tools sit at the start of the prompt.

## Sources

- [Interactions API](https://ai.google.dev/gemini-api/docs/interactions) — accessed 2026-12-06
- [Choosing a model](https://aistudio.google.com/docs/choosing-a-model) — accessed 2026-12-06
- [Rate limits](https://ai.google.dev/gemini-api/docs/rate-limits) — accessed 2026-12-06
