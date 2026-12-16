---
id: cerebras-inference
title: Cerebras Inference — fast OpenAI-compatible shared models
kind: service
tags: [cerebras, models, inference, openai]
status: active
updated: 2026-12-16
when_to_use: Calling Cerebras shared gpt-oss, Qwen, or the Inkling 2 Small preview after a card unlocks a one-time credit, with no renewing free tier
---

## Summary

**Cerebras Inference** serves a short shared catalog behind an OpenAI-compatible API at `https://api.cerebras.ai/v1`. On 2026-12-16 the shared catalog lists `gpt-oss-120b`, `qwen-3.8-27b`, and the limited preview `inkling-2-small`. Dedicated Inference is reserved capacity and a larger catalog, addressed by an endpoint id rather than the shared model id. It is a single-vendor inference API ([`groq-cloud`](../practices/groq-cloud.md)), separate from a gateway you operate and from Nexus routing ([`fireworks-nexus`](../practices/fireworks-nexus.md)).

## Notes

- **Access.** Create an account in the Cloud Console linked from `links`, then a key. Requests send `Authorization: Bearer`. The official Python package is `cerebras-cloud-sdk` and the Node package is `@cerebras/cerebras_cloud_sdk`. An OpenAI client uses base URL `https://api.cerebras.ai/v1`. Pass `reasoning_format` and `clear_thinking` through `extra_body`. List live ids rather than trusting an old sample ([`cerebras-retired-model-ids`](../failure-modes/cerebras-retired-model-ids.md)).
- **Plans.** There is no renewing free tier. Adding a payment method grants a one-time **$5** credit that expires **30 days** after activation. You are not charged or enrolled in paid usage by that step. Playground and API stay inactive until a payment method is added, and they pause when the credit expires or runs out until you buy Pay as You Go credits. The first purchase moves the org to the Developer tier. Promotional credits are non-transferable and can be withheld for duplicate accounts.
- **Prices and limits (catalog and rate-limits pages, 2026-12-16).** `gpt-oss-120b`: **$0.35 / $0.75** per million input/output tokens, about **3000** tokens/second, context **65k** free / **131k** paid, max output **32k** / **40k**. Free-trial limits **5** RPM, **30K** uncached TPM, **90K** total TPM, **1M** TPD. Developer: **1K** RPM, **500K** uncached TPM, **1.5M** total TPM, no daily cap. `qwen-3.8-27b`: **$0.99 / $1.49**, about **1850** tokens/second, context **64k** free / **128k** paid, same **32k / 40k** output split. Free-trial and Developer rate limits match: **300** RPM, **150K** uncached TPM, **750K** total TPM (temporarily up from **450K**), no hourly or daily cap. Images on those two: **2** per request on the free trial, **10** on Pay as You Go, **10 MiB** payload. `inkling-2-small` is a limited preview (594 billion parameters, 17 billion active): about **1500** tokens/second, context **64K** free / **262K** paid. Free trial: **15** RPM, **30K** uncached TPM, **150K** total TPM, **1M** tokens per hour, **1M** per day, **2** images. Developer, raised on **2026-12-14** with the free-trial column left unchanged: **750** RPM, **150K** uncached TPM, **750K** total TPM, **10** images. The public models endpoint the same day returned **0** for both Inkling prices and `context_length` **262144**. The model page calls it a limited preview and the rendered page did not show a dollar rate. That zero is an empty field, not a published price ([`cerebras-retired-model-ids`](../failure-modes/cerebras-retired-model-ids.md)).
- **Rate-limit shape.** Limits are per organization and per model. Two token buckets apply: uncached TPM, and total TPM (default **3×** uncached; Qwen’s total is temporarily **5×**). A **429** says which bucket. The estimate before the call is input plus `max_completion_tokens`, or about **16K** output tokens if that field is omitted, so a missing cap can 429 before any token is generated. Quota refills continuously. The Limits page in the console can differ from the docs when a project cap is set.
- **Tools and reasoning.** Both shared models support streaming, structured outputs, tool calling, and prompt caching. Qwen also supports parallel tool calls and images. Defaults: GPT OSS `reasoning_effort` **medium** (cannot be `none`); Qwen **high**, which selects Qwen’s native `xhigh`, and `none` disables it. `reasoning_format: "none"` does not disable reasoning. Reasoning tokens count toward `max_completion_tokens`.
- **Alternatives.** GroqCloud for a different fast catalog and server-side MCP tools. OpenRouter or a gateway when the agent must fail over. vLLM when the weights must stay on a host you control. Dedicated Inference when you need a model that is no longer on the shared catalog.
- **Caveats.** GPT OSS may call a tool you did not declare; the model page says to reprompt that it is hallucinating a tool call. The API maps the `system` role to developer-level instructions for that model. `min_tokens` can make it emit EOS tokens that break a parser. Cached tokens still count toward the total TPM bucket.

## Sources

- [Cerebras quickstart](https://inference-docs.cerebras.ai/quickstart) — accessed 2026-11-18
- [Model catalog](https://inference-docs.cerebras.ai/models/overview) — accessed 2026-12-16
- [OpenAI GPT OSS](https://inference-docs.cerebras.ai/models/openai-oss) — accessed 2026-11-18
- [Qwen 3.8 27B](https://inference-docs.cerebras.ai/models/qwen-3.8-27b) — accessed 2026-11-18
- [Inkling 2 Small](https://inference-docs.cerebras.ai/models/inkling-2-small) — accessed 2026-12-16
- [Rate limits](https://inference-docs.cerebras.ai/support/rate-limits) — accessed 2026-12-16
- [Account and billing](https://inference-docs.cerebras.ai/console/account-billing) — accessed 2026-12-16
- [Change log](https://inference-docs.cerebras.ai/support/change-log) — accessed 2026-12-16
- [Public models](https://inference-docs.cerebras.ai/api-reference/models/public-models) — accessed 2026-12-16
- [Public model record for Inkling 2 Small](https://api.cerebras.ai/public/v1/models/inkling-2-small?format=huggingface) — accessed 2026-12-16
- [Public model list](https://api.cerebras.ai/public/v1/models?format=huggingface) — accessed 2026-12-16
- [Reasoning](https://inference-docs.cerebras.ai/capabilities/reasoning) — accessed 2026-11-18
- [OpenAI compatibility](https://inference-docs.cerebras.ai/resources/openai) — accessed 2026-11-18
- [Authentication](https://inference-docs.cerebras.ai/api-reference/authentication) — accessed 2026-11-18
