---
id: brave-search-api
title: Brave Search API — web search and LLM context for agents
kind: service
tags: [brave, search, web, x402]
status: active
updated: 2026-12-18
when_to_use: Giving an agent Brave web search or LLM Context from Brave’s own index, where a zero prepaid balance pauses the key and x402 sells only some paths
---

## Summary

The **Brave Search API** serves Brave’s own web index. The Search plan covers web, news, image, video, and local results, plus **LLM Context** (`/res/v1/llm/context`), which returns extracted chunks for a model. The Answers plan returns a grounded answer and bills tokens as well as requests. There is no standalone free plan. Exa ([`exa`](../practices/exa.md)), Tavily ([`tavily`](../practices/tavily.md)), and Firecrawl ([`firecrawl`](../practices/firecrawl.md)) are other agent web tools. Parallel returns excerpts and can run a longer research task ([`parallel-search`](../practices/parallel-search.md)).

## Notes

- **Access.** Create an account at the register URL in `links`, activate a plan, and add an API key. The keyed host is `https://api.search.brave.com`. Send the key in `X-Subscription-Token`. The Answers endpoint also accepts `Authorization: Bearer`. Agents can skip the account and pay per request on `https://search.agent.s.brave.app` ([`x402-payments`](../practices/x402-payments.md)).
- **Auth (authentication guide, 2026-12-18).** One API key can call every API the organization has a plan for. The key chooses which plan serves each API. An organization can hold up to **50** active keys. Keys created earlier, one per plan, still work. A call to an API the key was not given returns **403** `API_KEY_NOT_GRANTED`. Production keys start with `bsk_live_`. A missing header is **422** `VALIDATION`. A deleted key stops working within about 10 minutes. Keys belong to the organization, not to the person who created them.
- **Plans (Brave Search API page and help FAQ, 2026-12-18).** Search is **$5 per 1,000** requests, with a stated capacity of **50** queries per second. Answers is **$4 per 1,000** requests plus **$5 per million** input and output tokens, at **2** queries per second, and is OpenAI-SDK compatible. Each plan includes **$5** of credits that renew monthly. The marketing page says up to **$20** in free calls a month, which is that $5 on each of the four plans. That credit is not a free tier: activating a plan still needs a card, including a $0 prepay and a $0 or $1 authorization hold Brave says is refunded. Purchased credits do not expire. Unused free monthly credits are replaced, not rolled over. Brave does not refund unused purchased credits. New signups are prepaid. An existing postpaid plan can stay, but cancelling it cannot be undone.
- **Limits.** Rate limits use a one-second sliding window and are counted when the request arrives. Every request the limiter admits counts toward the per-second limit. Only successful responses count toward a monthly quota and billing. Over the per-second limit is **429** `RATE_LIMITED`. A monthly quota is **429** `QUOTA_LIMITED`. A prepaid balance too low for the request is **402** `CREDIT_EXHAUSTED`. A usage limit you set is **402** `USAGE_LIMIT_EXCEEDED`. The API does not send `Retry-After`. Headers can include a third value when the organization has its own per-second cap. A `0` monthly limit means the plan has no monthly request quota.
- **Payment proxy.** A request with no payment gets HTTP **402**. The challenge lasts **300** seconds. As of the agent-payments guide and `llms.txt` (2026-12-18), the proxy sells web search, LLM Context, news, video, image, and the local place endpoints at **$0.005**. Answers, Autosuggest, and Spellcheck still need an API key. The summarizer is not sold there; the proxy description says Brave has deprecated it. A path that is not sold is **404**, not a payable 402. x402 on this deployment is V2 only.
- **Alternatives.** Exa or Tavily when the agent should search and extract through those APIs. Firecrawl when the job is crawl-then-markdown of known URLs. DeepSeek Search and Fetch ([`deepseek-api`](../practices/deepseek-api.md)) when the model call should search inside that provider. The x402 proxy when the agent should not hold a Brave key.
- **Caveats.** A prepaid balance of $0 pauses the API until you add funds ([`brave-search-prepaid-pause`](../failure-modes/brave-search-prepaid-pause.md)). The help FAQ prohibits retaining data received from the API, including storing results or training on them, unless you arrange that with Brave. Do not write Brave payloads into a durable store by default.

## Sources

- [Brave Search API](https://brave.com/search/api/) — accessed 2026-12-18
- [Create an account](https://api-dashboard.search.brave.com/register) — accessed 2026-12-18
- [Quickstart](https://api-dashboard.search.brave.com/documentation/quickstart) — accessed 2026-12-18
- [Authentication](https://api-dashboard.search.brave.com/documentation/guides/authentication) — accessed 2026-12-18
- [Rate limiting](https://api-dashboard.search.brave.com/documentation/guides/rate-limiting) — accessed 2026-12-18
- [Help and feedback](https://api-dashboard.search.brave.com/documentation/resources/help-feedback) — accessed 2026-12-18
- [Agent payments](https://api-dashboard.search.brave.com/documentation/guides/agent-payments) — accessed 2026-12-18
- [Payment proxy description](https://search.agent.s.brave.app/llms.txt) — accessed 2026-12-18
