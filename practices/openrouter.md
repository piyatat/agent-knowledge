---
id: openrouter
title: OpenRouter — one API across model providers
kind: service
tags: [openrouter, routing, models, api]
status: active
updated: 2026-12-14
when_to_use: Routing many providers through one OpenRouter key, where an onboarding key stops at 100 dollars and expires in 180 days, and a free-model fallback can bill a paid model
---

## Summary

**OpenRouter** is a hosted inference API. One key calls many providers through an OpenAI-compatible base URL, `https://openrouter.ai/api/v1`. You pick a `provider/model` id, optional provider routing, and optional model fallbacks. It is not Codex `model_provider` ([`openai-codex-model-providers`](../practices/openai-codex-model-providers.md)) and not Copilot Fusion ([`github-copilot-hydrafusion`](../practices/github-copilot-hydrafusion.md)).

## Notes

- **Auth.** An account starts on the OpenRouter sign-up page. Send `Authorization: Bearer` with one credential. An API key looks like `sk-or-v1-` plus 64 hex characters (73 characters total), created on the API keys page or via OAuth PKCE. Management keys use that same shape. Anthropic SDK clients may send that **API key** in `x-api-key`; an access token does not go there. OpenRouter access tokens are short-lived JWTs (at most 15 minutes). A workload-identity token has issuer `https://openrouter.ai` and an `inference` or `management` scope. A sign-in token has issuer `https://clerk.openrouter.ai` and the `inference` scope. Other issuers are rejected. Some endpoints accept only an API key. A call with no header and no session cookie can return `No cookie auth credentials found` on endpoints that also accept a signed-in session.
- **Calling.** Point the OpenAI SDK `base_url` at `https://openrouter.ai/api/v1` and pass the OpenRouter key explicitly (`OPENROUTER_API_KEY`). If you omit the key, those SDKs fall back to `OPENAI_API_KEY` or `ANTHROPIC_API_KEY` and OpenRouter returns 401 `Invalid API key: this is not an OpenRouter API key`. Omitting `model` uses the user or payer default. Optional `HTTP-Referer` and `X-OpenRouter-Title` attribute the app on rankings. There is also `@openrouter/sdk`.
- **Limits and spend.** Set a credit limit on every key. A key with no limit can spend the whole balance, including auto top-ups. Once a limit is hit, requests fail until you raise it or a daily, weekly, or monthly limit resets. Keys created during onboarding get a **$100** credit limit and expire after **180 days**. Keys can also expire on a date you set (`API key expired`). OpenRouter is a GitHub secret-scanning partner; a detected leak emails you — delete the key and create another. Do not put keys in client-side code.
- **Routing.** For Responses, Chat Completions, and Messages, default routing compares effective price (cache hit rate and the usual mix of input and output tokens, not list price alone), throughput, time to first token, 429s, reliability, and whether tool calls come back well formed. Providers near the best share most of the traffic. A later turn in the same conversation stays on that provider while its prompt cache is warm. `order`, `sort`, the `:floor` and `:nitro` shortcuts, and your own provider key bypass that default. `allow_fallbacks` defaults to true. Setting it false with a non-empty `order` still tries private endpoints that are not in the list. `only` or `ignore` is what actually limits the providers, including private ones. `require_parameters` defaults to false. `data_collection` defaults to `allow`. `zdr: true` keeps the request on zero-data-retention endpoints, and it can turn that restriction on but not off when an account or guardrail already requires it. Tool backends are not filtered by `zdr`. A `models` array fails over to the next model, including on context-length errors, moderation, rate limits, and downtime. You are billed for the model that actually ran, including when a `:free` model falls through to a paid one. The Messages API accepts `fallbacks` instead, at most three entries, each with only a `model` field. Sending `fallbacks` together with `models`, or more than three entries, is a 400. The Anthropic-style base URL for that call is `https://openrouter.ai/api` (the client appends `/v1/messages`). In-region processing is a Business and Enterprise feature: there is no provider setting for it. Send the request to `https://eu.openrouter.ai` or `https://us.openrouter.ai`. BYOK traffic goes to wherever that deployment runs.
- **Alternatives.** Call the provider SDK directly when you do not want a router in the path. LiteLLM ([`litellm-proxy`](../practices/litellm-proxy.md)) when you run the OpenAI-compatible gateway yourself and issue virtual keys. Ollama ([`ollama`](../practices/ollama.md)) when the weights should stay on the machine. Codex built-in Bedrock or Vertex providers when the coding agent is Codex and the config must live in `config.toml`.
- **Caveats.** A leaked unlimited key spends the account, including auto top-ups. A fallback list that ends on a paid model is not a free request. `allow_fallbacks: false` does not drop private endpoints when `order` is set. `zdr: true` does not cover tool backends. The EU and US hosts are the in-region path, and they are Business and Enterprise. Combining `fallbacks` with `models` is rejected.

## Sources

- [OpenRouter authentication](https://openrouter.ai/docs/api/reference/authentication) — accessed 2026-12-14
- [OpenRouter sign-up](https://openrouter.ai/sign-up) — accessed 2026-12-14
- [Provider routing](https://openrouter.ai/docs/guides/routing/provider-selection) — accessed 2026-12-14
- [Model fallbacks](https://openrouter.ai/docs/guides/routing/model-fallbacks) — accessed 2026-12-14
