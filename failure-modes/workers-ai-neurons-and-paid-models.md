---
id: workers-ai-neurons-and-paid-models
title: A Workers AI call dies after the daily neurons, or a frontier model needs a paid plan
kind: knowledge
tags: [cloudflare, models, billing, workers]
status: active
updated: 2026-12-06
when_to_use: A Workers AI request fails after a few calls, a frontier model id is rejected on the free plan, or the REST token gets 403
---

## Summary

Workers AI ([`cloudflare-workers-ai`](../practices/cloudflare-workers-ai.md)) shares one neuron budget across every model on the account. The free allotment is small for frontier models, and several of those models refuse to run until a paid method is attached.

## Notes

- **Daily cap.** Free and Paid both include 10,000 neurons per day, resetting at 00:00 UTC. On the free plan, the next call after that fails until the reset. Workers Paid bills $0.011 per 1,000 neurons above the allotment. The pricing page says exceeding a limit fails the operation. Image models add neurons per tile and per step, so a short text prompt is not the whole cost. Audio is per minute or per thousand characters, depending on the model.
- **Neuron scale.** The same 10,000 neurons is many calls of a small instruct model and very few calls of a frontier model. On the pricing page, `@cf/meta/llama-3.2-1b-instruct` is 2,457 neurons per million input tokens and 18,252 per million output tokens. `@cf/zai-org/glm-5.3` is 127,273 per million input tokens and 400,000 per million output tokens. A single long GLM output can spend the whole free day.
- **Paid model list.** These ids need Workers Paid or prepaid AI Gateway credits: `kimi-k2.6`, `kimi-k2.7-code`, `glm-5.2`, `glm-5.3`, `glm-5.3-flash`, `deepseek-v4-flash-0731`, `deepseek-v4.1-flash-1017`, `deepseek-v4-pro-0813`, and `inkling-2-small` (each with its `@cf/...` prefix on the pricing page). Unified billing is a setting on the gateway, and the binding or REST request has to name that gateway. Gateway rate limits do not apply to a binding call that bypasses the gateway.
- **REST auth.** The documented token template needs Workers AI Read and Workers AI Edit. A token with only one of those permissions does not match the REST guide. The account id in the URL is the Workers AI account, not a zone id. Binding calls do not use that token; they use the Worker’s `ai` binding (`env.AI.run` in the docs’ example).

## Sources

- [Workers AI pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) — accessed 2026-12-06
- [Workers AI bindings](https://developers.cloudflare.com/workers-ai/configuration/bindings/) — accessed 2026-12-06
- [Workers AI REST API](https://developers.cloudflare.com/workers-ai/get-started/rest-api/) — accessed 2026-12-06
