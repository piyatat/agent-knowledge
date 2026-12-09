---
id: sambanova-cloud
title: SambaCloud — OpenAI-compatible inference with preview rate tiers
kind: service
tags: [sambanova, inference, openai-compatible, rate-limits]
status: active
updated: 2026-12-09
when_to_use: Calling SambaCloud's OpenAI-compatible chat API for its hosted models, instead of Groq, Together, or the Gemini API
---

## Summary

**SambaCloud** is SambaNova's hosted inference API. The OpenAI-compatible base URL on the keys page is `https://api.sambanova.ai/v1`, and chat completions use `/v1/chat/completions` with a bearer key. The portal at cloud.sambanova.ai is where an account is created and where keys are made. **SambaStack** is the separate deployment an administrator provisions; its base URL and key tool come from that admin. It is not Groq ([`groq-cloud`](../practices/groq-cloud.md)), not Together ([`together-ai`](../practices/together-ai.md)), and not the Gemini API ([`google-gemini-api`](../practices/google-gemini-api.md)). A handful of calls that 429, or a dashboard model missing from the cap table, is [`sambanova-preview-and-free-tier`](../failure-modes/sambanova-preview-and-free-tier.md).

## Notes

- **Keys.** The API section of the portal creates a key. It is shown once and cannot be opened again. Each user can hold 25 keys. The dashboard quickstart names the environment variable `SAMBANOVA_API_KEY`.
- **Models on the dashboard** opened 2026-12-09: `GLM-5.3`, `MiniMax-M3.1-Flash`, `gemma-4-31B-it`, and `gpt-oss-120b`. The rate-limits page the same day says every SambaCloud model is a **Preview** model for evaluation only, not for production, with limited capacity and possible removal at short notice. Its tier tables name only `gpt-oss-120b` and `gemma-4-31B-it`.
- **Tiers.** No payment method is the Free tier: 20 requests per minute, 20 requests per day, and 200,000 tokens per day for each model in that table. A linked payment method is the Developer tier: 60 requests per minute and 12,000 requests per day for those two models, plus a **20 million token** daily cap across all models. Higher limits are sales. Responses include `x-ratelimit-limit-requests`, `x-ratelimit-remaining-requests`, and `x-ratelimit-reset-requests`, plus the `-day` variants for the daily request cap.
- **AWS.** The Marketplace page says SambaNova is not a public self-serve listing. A private offer does not create the API key; the key is still made in the SambaCloud portal.
- **Peers.** Groq or Cerebras ([`cerebras-inference`](../practices/cerebras-inference.md)) when the model id and the published cap must match a production tier. Together or Fireworks ([`fireworks-nexus`](../practices/fireworks-nexus.md)) when the account should not depend on this preview list. The Gemini API when the call should stay on a Google project.

## Sources

- [SambaCloud](https://cloud.sambanova.ai/) — accessed 2026-12-09
- [API keys and URLs](https://docs.sambanova.ai/docs/en/get-started/api-keys-urls) — accessed 2026-12-09
- [SambaNova model rate limits](https://docs.sambanova.ai/docs/en/models/rate-limits) — accessed 2026-12-09
- [AWS Marketplace integration](https://docs.sambanova.ai/docs/en/integrations/aws-marketplace) — accessed 2026-12-09
