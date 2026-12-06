---
id: cloudflare-workers-ai
title: Cloudflare Workers AI — serverless models billed in neurons
kind: service
tags: [cloudflare, models, inference, workers]
status: active
updated: 2026-12-06
when_to_use: Running an open model on Cloudflare from a Worker binding or the REST API, billed in neurons, instead of a GPU host you operate
---

## Summary

**Workers AI** runs a catalog of hosted models on Cloudflare’s network. A Worker calls them through an AI binding. Anything else calls the REST API with an account token. Billing is in **neurons**, including a daily free allotment, not a reserved GPU. This is not the Workers isolate runtime ([`cloudflare-workers`](../practices/cloudflare-workers.md)) and not AI Gateway’s routing product ([`cloudflare-ai-gateway`](../practices/cloudflare-ai-gateway.md)), though a binding or REST call can be pointed at a gateway for spend limits.

## Notes

- **Access.** Create a Cloudflare account at the dashboard sign-up (`links.get`). Workers AI is on the Free and Paid Workers plans. The REST guide starts from the Workers AI page in the dashboard, Use REST API, then a token template. A custom token needs both Workers AI Read and Workers AI Edit. Calls go to `https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/run/{model}` with `Authorization: Bearer`.
- **Binding.** A Worker sets an `ai` binding (the docs’ example name is `AI`) in Wrangler or the dashboard, then calls `env.AI.run(model, input)`. Pages Functions set that binding in the dashboard, not in a local config file. `stream: true` returns a stream. Gateway spend limits and rate limits apply only to calls that actually go through AI Gateway.
- **Price (pricing page, 2026-12-06).** $0.011 per 1,000 neurons. Every account gets 10,000 neurons per day at no charge. The free plan cannot buy more; further calls fail until the next reset. Workers Paid pays $0.011 per 1,000 neurons above that daily 10,000. The counter resets at 00:00 UTC. Neurons are the GPU measure; the pricing table also shows an equivalent token price. A small instruct model can be a few thousand neurons per million tokens. Frontier ids such as `@cf/zai-org/glm-5.3` are hundreds of thousands of neurons per million output tokens.
- **Paid-only models.** The pricing page requires a paid billing method for `@cf/moonshotai/kimi-k2.6`, `@cf/moonshotai/kimi-k2.7-code`, `@cf/zai-org/glm-5.2`, `@cf/zai-org/glm-5.3`, `@cf/zai-org/glm-5.3-flash`, `@cf/deepseek-ai/deepseek-v4-flash-0731`, `@cf/deepseek-ai/deepseek-v4.1-flash-1017`, `@cf/deepseek-ai/deepseek-v4-pro-0813`, and `@cf/thinkingmachines/inkling-2-small`. Workers Paid or prepaid AI Gateway credits (Unified billing on that gateway) satisfy it. Prepaid frontier calls get higher rate limits. Pitfalls: [`workers-ai-neurons-and-paid-models`](../failure-modes/workers-ai-neurons-and-paid-models.md).
- **Alternatives.** Groq ([`groq-cloud`](../practices/groq-cloud.md)), Together ([`together-ai`](../practices/together-ai.md)), or the Gemini API ([`google-gemini-api`](../practices/google-gemini-api.md)) when the model is not in this catalog. A GPU you control is vLLM ([`vllm`](../practices/vllm.md)). Workers itself is the isolate, not the model call.

## Sources

- [Workers AI overview](https://developers.cloudflare.com/workers-ai/) — accessed 2026-12-06
- [Workers AI pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) — accessed 2026-12-06
- [Workers AI bindings](https://developers.cloudflare.com/workers-ai/configuration/bindings/) — accessed 2026-12-06
- [Workers AI REST API](https://developers.cloudflare.com/workers-ai/get-started/rest-api/) — accessed 2026-12-06
- [Cloudflare sign-up](https://dash.cloudflare.com/sign-up) — accessed 2026-12-06
