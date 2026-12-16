---
id: cerebras-retired-model-ids
title: Cerebras replacement ids were removed, and reasoning_effort none does not stop GPT OSS
kind: knowledge
tags: [cerebras, models, deprecation, reasoning]
status: active
updated: 2026-12-16
when_to_use: A Cerebras model id from an old guide 404s, the public endpoint shows a zero Inkling price, or reasoning_effort none still returns thinking tokens
---

## Summary

Cerebras shared inference on **2026-12-16** lists `gpt-oss-120b`, `qwen-3.8-27b`, and the limited preview `inkling-2-small`. Older deprecation rows name replacements that were later removed. `reasoning_effort: "none"` does not turn reasoning off on GPT OSS, and `reasoning_format: "none"` does not turn it off on any model. A missing `max_completion_tokens` reserves about **16K** output tokens before the call runs ([`cerebras-inference`](../practices/cerebras-inference.md)).

## Notes

- **The shared catalog is three ids.** The model catalog page lists `inkling-2-small`, `gpt-oss-120b`, and `qwen-3.8-27b` for Free Trial and Pay as You Go. Inkling 2 Small is marked a limited preview. The public models endpoint returned **0** dollars per million input and output tokens for that id, and `context_length` **262144**, which matches the paid context on the catalog (64K free / 262K paid). The model page that rendered the same day did not show a dollar rate. Treat the zero as an empty field, not a published price. Other families in the reasoning guide (Kimi, GLM 5.3 Flash, Gemma 4 31B) are Dedicated Inference: send the endpoint id your org was assigned, not the shared catalog id.
- **A missing completion cap reserves 16K.** The rate-limits page estimates output as `max_completion_tokens` when set, and about **16K** tokens when it is not. That reservation is counted before the call runs, so several requests a minute can 429 while usage monitoring still shows a small actual output. The changelog on **2026-12-14** raised Inkling Pay as You Go to **750** RPM, **150K** uncached TPM, and **750K** total TPM. Free-trial Inkling limits were left at **15** RPM, **30K** uncached, **150K** total, plus **1M** per hour and **1M** per day.
- **Replacement rows point at models that later left.** The **2026-02-16** row tells you to move `qwen-3-32b` and `llama-3.3-70b` to GPT OSS, and several 2025 rows also name `llama-3.3-70b`. That id is the one deprecated on **2026-02-16**. The **2026-01-20** row sends `zai-glm-4.6` to Z.ai GLM 4.7; `zai-glm-4.7` was deprecated on **2026-08-17**. The **2026-09-03** row removes `gemma-4-31b` from shared inference and names `qwen-3.8-27b`; Gemma remains on Dedicated only. The page itself says older migration advice reflects availability on the announcement date.
- **`none` is not one switch.** On `gpt-oss-120b`, `reasoning_effort` accepts `low`, `medium` (default), and `high`. `none` is not supported, so the model always emits reasoning tokens and they count as completion tokens. Setting `reasoning_format` to `none` selects the model’s default format; it does not disable reasoning. To disable reasoning, the model must support `reasoning_effort: "none"`. Qwen 3.8 27B does. GPT OSS does not.
- **Qwen parameters that now fail.** Do not send `disable_reasoning`, `enable_thinking`, `preserve_thinking`, or `thinking_budget`. Use `reasoning_effort` and `clear_thinking`. Qwen’s `high` effort is its native `xhigh` mode, and `high` is the default, so a request that omits effort spends reasoning tokens. `hidden` is not supported on Qwen. `clear_thinking: true` drops historical assistant reasoning and keeps the final answer; omitting it preserves the reasoning you replayed. Chat Completions is stateless, so you resend that history yourself.
- **Dedicated models ignore or reject the same fields.** Kimi K2.7 Code accepts `reasoning_effort` and ignores the value, including `none`. Kimi K3 and GLM 5.3 Flash reject `none`. Kimi K3 and Kimi K3.1 Pro accept only `parsed` reasoning format. Do not send `clear_thinking` to the Kimi ids.
- **Tool calls you did not declare.** The GPT OSS model page says the model may call tools that are not in the request, and that a follow-up saying it is hallucinating a tool call can make it correct itself. Treat an unexpected tool name as a model behavior, not as proof that a tool exists ([`tool-call-failures`](../failure-modes/tool-call-failures.md)).

## Sources

- [Model catalog](https://inference-docs.cerebras.ai/models/overview) — accessed 2026-12-16
- [Inkling 2 Small](https://inference-docs.cerebras.ai/models/inkling-2-small) — accessed 2026-12-16
- [Rate limits](https://inference-docs.cerebras.ai/support/rate-limits) — accessed 2026-12-16
- [Change log](https://inference-docs.cerebras.ai/support/change-log) — accessed 2026-12-16
- [Public model record for Inkling 2 Small](https://api.cerebras.ai/public/v1/models/inkling-2-small?format=huggingface) — accessed 2026-12-16
- [Deprecations](https://inference-docs.cerebras.ai/support/deprecation) — accessed 2026-11-18
- [Reasoning](https://inference-docs.cerebras.ai/capabilities/reasoning) — accessed 2026-11-18
- [OpenAI GPT OSS](https://inference-docs.cerebras.ai/models/openai-oss) — accessed 2026-11-18
- [Qwen 3.8 27B](https://inference-docs.cerebras.ai/models/qwen-3.8-27b) — accessed 2026-11-18
