---
id: together-ai
title: Together AI — OpenAI-compatible inference for open models
kind: service
tags: [together, models, inference, tools]
status: active
updated: 2026-12-16
when_to_use: Calling Together-hosted open models after a fifteen-dollar purchase leaves the Limited tier, where a US endpoint is 1.25x and does not fall back, instead of a Hugging Face token that fails over
---

## Summary

**Together AI** hosts open models behind `https://api.together.ai/v1`. Chat completions, tools, vision, images, speech, and the Responses API are on that base URL. Assistants, threads, and runs are not. You run the tool loop. A new organization is on the Limited tier until it buys credits. **Together Link** ([`together-link`](../practices/together-link.md)) is the separate launcher for Claude Code, Codex, OpenCode, and Pi. Dedicated GPU endpoints and clusters share the same account and the same prepaid balance ([`together-prepaid-and-compat`](../failure-modes/together-prepaid-and-compat.md)).

## Notes

- **Access.** Sign in at the console linked from `links` with Google or GitHub, and keep using that same provider. The account docs say LinkedIn sign-in was removed; that email can sign in with Google or GitHub instead. There is no free trial. Every new organization starts on the Limited tier. Until it buys at least **$15** of credits, inference returns **402**, and the playground, API keys, invites, projects, dedicated endpoints, and model uploads stay closed. A promotional grant does not count as that purchase. A new key is shown once. The Python and TypeScript SDKs read `TOGETHER_API_KEY`. The Together CLI uses its own login, not that variable. The API and the CLI do not return the credit balance.
- **Auth.** Keys are scoped to a project. A key still works after the member who created it is removed. Admins and members can create and revoke keys. There is no per-key spend cap or rate limit; both apply to the organization. Keys created before multi-project support sit on the organization's default project.
- **Prices (pricing page and billing docs, 2026-12-16).** Prepaid credits, unless a Scale or Enterprise contract says otherwise. Credits do not expire. After the first **$15** purchase, later purchases are **$5** to **$50,000** at a time, or up to **$100,000** on Scale and Enterprise. Serverless is priced per million tokens. The chat table listed GLM-5.3 at **$1.26** input, **$0.234** cached, and **$3.96** output, and MiniMax M3.1 Flash at **$0.15 / $0.015** cached / **$0.60**. `openai/gpt-oss-120b` is in the removal history for **2026-12-09**, with dedicated endpoints still marked supported, and it was not a chat-price row; the fine-tuning table still names gpt-oss-120B at **$2.50** per million supervised-tuning tokens. Dedicated inference is per GPU-hour (H100 on-demand **$5.49**). The US endpoint is **1.25×** for input, cached input, and output, and only the models on the geo page, including GLM-5.3, GLM-5.3-Flash, Kimi K3, Kimi K3.1 Pro, DeepSeek V4.1 Flash, and MiniMax M3.1 Flash. A zero prepaid balance returns **402**.
- **Tools.** Pass `tools` on chat completions. The model returns `tool_calls`; your process runs them and appends the results. Which models accept tools is the serverless and dedicated catalogs, not every id. Image, speech, and Responses calls use the matching OpenAI SDK methods. Embeddings on `/v1/embeddings` are dedicated endpoints only.
- **Alternatives.** Groq or Cerebras when you want one fast shared model and a smaller catalog. OpenRouter when the agent must fail over across vendors. Fireworks Nexus ([`fireworks-nexus`](../practices/fireworks-nexus.md)) or Together Link when the caller is an existing coding harness. vLLM when the weights must stay on a host you control.
- **Caveats.** Flat OpenAI ids such as `gpt-4o` return **404**. Model ids are namespaced (`MiniMaxAI/MiniMax-M3.1-Flash`). See [`together-prepaid-and-compat`](../failure-modes/together-prepaid-and-compat.md) for redirects, the US **404**, and the missing spend caps.

## Sources

- [Quickstart](https://docs.together.ai/docs/quickstart) — accessed 2026-11-18
- [OpenAI compatibility](https://docs.together.ai/docs/inference/openai-compatibility) — accessed 2026-12-16
- [Authentication](https://docs.together.ai/docs/api-keys-authentication) — accessed 2026-11-18
- [Manage your account](https://docs.together.ai/docs/account-management) — accessed 2026-11-18
- [How billing works](https://docs.together.ai/docs/administration/billing) — accessed 2026-12-16
- [Add credits](https://docs.together.ai/docs/administration/credits) — accessed 2026-12-16
- [Pricing](https://www.together.ai/pricing) — accessed 2026-12-16
- [Geo-specific inference](https://docs.together.ai/docs/serverless/geo-specific-inference) — accessed 2026-12-16
- [Deprecations](https://docs.together.ai/docs/deprecations) — accessed 2026-12-16
- [Function calling](https://docs.together.ai/docs/inference/function-calling) — accessed 2026-11-18
