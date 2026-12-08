---
id: mistral-api
title: Mistral API — chat models, with Free-mode keys that 402
kind: service
tags: [mistral, models, inference, billing]
status: active
updated: 2026-12-08
when_to_use: Calling Mistral chat models on the API, where a Free-mode key exists but completions return 402 until a paid plan or prepaid credits
---

## Summary

The **Mistral API** serves chat completions and related model calls for an organization. The console login is `links.get`. A key is created in Studio and shown once. Document OCR is a different surface ([`mistral-ocr`](../practices/mistral-ocr.md)). The coding agent is Vibe ([`mistral-vibe`](../practices/mistral-vibe.md)). Free mode can mint a key that still cannot call models. Org-wide rate limits are shared across workspaces. Both are [`mistral-api-free-and-shared-limit`](../failure-modes/mistral-api-free-and-shared-limit.md).

## Notes

- **Access.** The console page opened as the Mistral login. The key quickstart expects an account on a plan with API access and a payment method before a test call. The full key is shown once. Each key has an expiration and a connector scope: shared connectors only, or private and shared. SDKs read `MISTRAL_API_KEY`. The chat path on the quickstart is `https://api.mistral.ai/v1/chat/completions` with a Bearer token. A wrong key is HTTP 401. That global host does not commit to an inference location. `api.eu.mistral.ai` and `api.us.mistral.ai` are the regional hosts. Some models are absent from some regions.
- **Plans and limits.** Free mode includes a monthly allowance for Vibe and Studio and no API usage. Keys can still be created. Chat completions then fail with HTTP 402, code 2314, until pay-as-you-go with prepaid credits, or a Pro, Education, or Team plan. Pay-as-you-go draws extra usage from prepaid credits. It is not a separate API plan. Completion limits are per model: requests per second and tokens per minute, enforced independently. Over the limit is HTTP 429. The known-limitations page says limits are per organization and that batch jobs do not count against real-time limits. `X-RateLimit-Remaining` is the header it names. Workspace rate-limit rules can only be stricter than the organization limit. A workspace spending cap fails that workspace with HTTP 402 and leaves other workspaces running. Vibe and Mistral Code keys are rate-limited per user, not on the shared organization bucket.
- **Call shape, from the limitations page on 2026-12-08.** Context listed there: Mistral Large 3, Medium 3.5, Small 4, Devstral 2, and Ministral 3 (3B, 8B, 14B) at 256k tokens. Medium 3.1, Codestral, Magistral Medium 1.2, and Nemo 12B at 128k. Input and output both count. Over the window is HTTP 400. At most 128 tools. Tool text counts toward the window. `tool_choice` any forces some tool, not a named one. JSON object mode does not follow a schema. The prompt must contain the word JSON, or the model may stream whitespace. Streaming goes idle after 10 minutes. Function calling is the structured-output path when the shape matters. Speech-to-text, OCR, and source code are not watermarked.

## Sources

- [Mistral console login](https://console.mistral.ai/) — accessed 2026-12-08
- [Create your first API key](https://docs.mistral.ai/getting-started/quickstarts/studio/activate-and-generate-api-key) — accessed 2026-12-08
- [Usage and rate limits](https://docs.mistral.ai/admin/billing-usage/usage-limits/) — accessed 2026-12-08
- [Workspace usage and limits](https://docs.mistral.ai/admin/workspaces/usage-limits) — accessed 2026-12-08
- [Known limitations](https://docs.mistral.ai/resources/known-limitations) — accessed 2026-12-08
