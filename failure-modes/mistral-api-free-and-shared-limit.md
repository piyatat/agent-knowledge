---
id: mistral-api-free-and-shared-limit
title: A Mistral key returns 402, or one workspace rate-limits the others
tags: [mistral, billing, rate-limit, api]
kind: knowledge
status: active
updated: 2026-12-08
when_to_use: A Mistral chat call returned 402 or 429 even though the key was just created or another workspace is the busy one
---

## Summary

Mistral ([`mistral-api`](../practices/mistral-api.md)) lets Free mode create an API key that cannot call models, and it counts chat traffic from every workspace against one organization rate limit.

## Notes

- **402 on a new key.** Free mode has no API usage. Studio still creates keys. Chat completions fail with HTTP 402, code 2314, until pay-as-you-go with prepaid credits, or a Pro, Education, or Team plan. A 401 is a different failure: the key string is wrong or incomplete. A workspace spending cap also returns 402, and only that workspace stops. Other workspaces keep running.
- **Shared 429.** Requests per second and tokens per minute are separate organization limits. Development traffic and production traffic share them, so a busy dev workspace can rate-limit production. A workspace quota rule can only make that workspace stricter. Vibe and Mistral Code keys are the exception: those are limited per user. Batch jobs do not count against the real-time limits. `X-RateLimit-Remaining` is the header the limitations page names.
- **JSON mode.** With `response_format` set to a JSON object, the prompt still has to contain the word JSON. Without it, the limitations page says the model may stream whitespace indefinitely. JSON mode does not enforce a schema.

## Sources

- [Usage and rate limits](https://docs.mistral.ai/admin/billing-usage/usage-limits/) — accessed 2026-12-08
- [Workspace usage and limits](https://docs.mistral.ai/admin/workspaces/usage-limits) — accessed 2026-12-08
- [Known limitations](https://docs.mistral.ai/resources/known-limitations) — accessed 2026-12-08
