---
id: deepseek-api
title: DeepSeek API — OpenAI-compatible models, tools, and search
kind: service
tags: [deepseek, models, tools, search]
status: active
updated: 2026-12-18
when_to_use: Calling DeepSeek on an OpenAI-compatible API, where thinking is on by default and weekday peak hours cost twice the off-peak token price
---

## Summary

The **DeepSeek API** is DeepSeek’s hosted inference API. OpenAI-format calls go to `https://api.deepseek.com`. Anthropic-format calls go to `https://api.deepseek.com/anthropic`. The current ids are `deepseek-flash` (DeepSeek-V4.1-Flash-1214) and `deepseek-v4-pro` (DeepSeek-V4-Pro-0813). Thinking is on by default. Claude Code, GitHub Copilot, and OpenCode can use this API as a model backend. Groq, Cerebras, Together, and xAI are other OpenAI-compatible hosts ([`groq-cloud`](../practices/groq-cloud.md), [`cerebras-inference`](../practices/cerebras-inference.md), [`together-ai`](../practices/together-ai.md), [`xai-api`](../practices/xai-api.md)).

## Notes

- **Access.** The first-call page sends key creation to `https://platform.deepseek.com`. This check (2026-12-18) could not read that host: the signup URL returned a CloudFront challenge, and the platform root returned 403. The existing `links.get` stays the signup URL already cited. Send the key as `Authorization: Bearer`. The first-call page also points harness authors at a developer-preview DeepSeek Harness. This entry is the inference API.
- **Auth.** One bearer key per request. There is no documented end-user OAuth on the inference call. Limits are per account, not per key. Optional `user_id` (Anthropic format: `metadata.user_id`) separates content safety, KV cache, and scheduling. The rate-limit page recommends ASCII letters, digits, `_`, and `-`, at most 512 UTF-8 bytes, and says not to put personal data in it. On an account with a raised quota, an empty id is its own concurrency bucket.
- **Models and price (pricing page, 2026-12-18).** Both models: 1M context, up to 384K output, JSON, tools, the Responses API, the Anthropic API, and beta chat-prefix completion. FIM completion is beta and only in non-thinking mode. Vision is on Flash only. Prices are per 1M tokens. Off-peak is half of peak. Peak is 01:00–04:00 and 06:00–10:00 UTC, Monday–Friday, excluding Chinese public holidays. Flash, off-peak then peak: cache-hit input $0.003 / $0.006, cache-miss $0.15 / $0.30, output $0.60 / $1.20. V4-Pro: $0.022 / $0.044, $0.66 / $1.32, $1.98 / $3.96. Granted balance is spent before topped-up balance. Call Flash as `deepseek-flash`. The retired names `deepseek-v4-flash` and `deepseek-v4-flash-vision-exp` still route to V4.1-Flash-1214 and bill at the Flash price. The same page lists file parsing and OCR at $0.225 per 1,000 pages, TTS at $0.45 per 10,000 characters ($0.225 limited-time), and ASR at $0.116 per hour ($0.058 limited-time).
- **Search.** Standalone Search and Fetch are `POST /v1/tools/search` and `POST /v1/tools/fetch` on the same host, $0.75 per 1,000 successful requests. A Search call bills only when it returns HTTP 200 and a non-empty `results` array. Fetch bills only when it returns page content. Account QPS is 100 for Search and 25 for Fetch, and Fetch also has a per-domain cap. Server-side search and page-fetch inside a model call are not billed as tool calls. The pages they return are billed as model tokens. That covers the web tools, Anthropic `web_search`, Responses `web_search`, Web Search in Claude Code, and DeepSeek Harness when the web-search provider is DeepSeek server-side search or Auto. Image search is not on the standalone Search API yet.
- **Limits.** In-flight concurrency is 2,500 for Flash and 500 for V4-Pro, counted until the response finishes. Over the cap is HTTP 429. A higher cap is requested, not bought as a tier. If inference has not started after 10 minutes, the server closes the connection. While it waits, a non-streaming response sends empty lines and a stream sends `: keep-alive` comments.
- **Alternatives.** Groq, Cerebras, Together, or xAI when the agent should not depend on this account. Exa, Tavily, or Brave Search ([`brave-search-api`](../practices/brave-search-api.md)) when search should be a tool you call and pay for yourself. OpenRouter when one key should fail over across providers.
- **Caveats.** Thinking mode silently ignores sampling parameters, and a tool loop that drops `reasoning_content` returns HTTP 400 ([`deepseek-reasoning-and-peak`](../failure-modes/deepseek-reasoning-and-peak.md)). HTTP 402 means the balance is empty. Do not retry other Search or Fetch 4xx responses without changing the request.

## Sources

- [Your first API call](https://api-docs.deepseek.com/) — accessed 2026-12-18
- [Models and pricing](https://api-docs.deepseek.com/quick_start/pricing) — accessed 2026-12-18
- [Rate limit and isolation](https://api-docs.deepseek.com/quick_start/rate_limit) — accessed 2026-12-18
- [Thinking mode](https://api-docs.deepseek.com/guides/thinking_mode) — accessed 2026-12-18
- [Search and Fetch](https://api-docs.deepseek.com/guides/search) — accessed 2026-12-18
- [DeepSeek platform signup](https://platform.deepseek.com/sign_up) — accessed 2026-11-19; 2026-12-18 check was blocked by the host
- [DeepSeek home](https://www.deepseek.com/) — accessed 2026-12-18
