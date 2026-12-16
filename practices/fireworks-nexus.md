---
id: fireworks-nexus
title: Fireworks Nexus — route a coding agent across open and closed models
kind: service
tags: [fireworks, routing, models, coding]
status: active
updated: 2026-12-16
when_to_use: Routing Claude Code, Codex, Cursor, or Copilot through Fireworks Nexus, where closed-model turns bill your own provider key
---

## Summary

**Fireworks Nexus** connects a coding harness to model id `auto`. Each user turn goes to a Fireworks open model or, when you have connected a credential, to an Anthropic or OpenAI model on your own account. The same turn, including its tool calls, stays on that model until the next user message. Nexus accounts, keys, and bills are separate from the Fireworks platform account you use for raw serverless inference ([`fireworks-nexus-auto-billing`](../failure-modes/fireworks-nexus-auto-billing.md)).

## Notes

- **Access.** Sign up at the Nexus app linked from `links` and pick Pro, Team, or Enterprise. Nexus Desktop runs on macOS and on Windows x64. Linux uses the CLI. The CLI needs Node.js **22** or later; on Windows it is installed and run from Git Bash. Claude Desktop is not supported on Windows. On Linux, Claude Desktop support is listed as coming soon. Claude Desktop opens a separate workspace from your claude.ai chats, connectors, and skills. The quickstart's login step can select a Nexus account or a Fireworks platform account. The plans page still treats those as separate accounts: a platform key is not a Nexus plan.
- **Auth.** `nexus login` stores the Nexus key in the OS keychain, or in an encrypted file when no keychain exists. Closed-model calls need a Provider Key an admin saves on the account, or a local key on harnesses that accept one. The provider-keys page says an account Provider Key works in Cursor IDE, the Copilot app, and Claude Desktop. A request header `x-anthropic-api-key` or `x-openai-api-key` overrides the stored Provider Key. Bedrock is Provider Keys only.
- **Plans (Plans page, 2026-12-16).** Pro is **$8** per month for one seat. Team is **$10** per seat per month, up to **200** seats. Included usage resets on a rolling window and monthly, and counts turns that run on Fireworks. Anthropic and OpenAI turns bill the provider account that served them. When a Pro or Team seat exhausts included usage, Fireworks turns pause until the window resets. Pro and Team can select `auto` and the harness’s own Claude or ChatGPT models. Direct open-model ids such as `glm-latest` are an Enterprise control. The Plans page is the current price list.
- **What `auto` can call.** With only a Fireworks key, open models. An Anthropic or OpenAI credential, a Claude or ChatGPT sign-in in a harness that supports it, or a request header adds that family. Without a credential for a provider, `auto` stays on the other models. The response `model` field names the model that served the turn. Closed ids on the Auto page include `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-fable-5-1`, `gpt-6.1-sol`, `gpt-6-astra`, and `gpt-6-luna`. Open ids listed there include `kimi-k3`, `kimi-k3-fast`, `glm-5p3`, `glm-5p3-fast`, `glm-5p3-flash`, and `deepseek-v4p1-flash`. The old id `firerouter` no longer works. Naming a closed model that has no provider key returns **400** `no_credential`.
- **Wire APIs.** Messages clients use base URL `https://api.fireworks.ai/inference` (they append `/v1/messages`). Chat Completions and Responses use `https://api.fireworks.ai/inference/v1`. The same model id works on all three. A gateway should send `auto` or a full id. The APIs page lists **404** `Model id not found` when the id is unknown or the account cannot use that router.
- **Privacy.** Nexus is zero data retention on every plan: prompts, responses, code, and tool calls are not stored, and traces are not kept. Service metadata (token counts, harness, which model served the turn, routing scores) is kept and de-identified after **30 days**. A turn sent to Anthropic, OpenAI, or Bedrock follows that provider’s policy. US is the only region Nexus supports. With US selected, send `auto` (mapped to a US twin) or a US-only id such as `glm-5p3-us` to `us.api.fireworks.ai`. Other Fireworks ids are rejected. Another region has to pin a model served in that region.
- **Alternatives.** OpenRouter, Helicone, or Portkey when the agent is your own loop rather than Claude Code, Codex, Cursor, or Copilot. Together Link ([`together-link`](../practices/together-link.md)) when the harness should stay on Together-hosted open models, including OpenCode and Pi. Cerebras or Groq when you want one fast open model and no router. The Fireworks platform console when you need dedicated deployments or fine-tunes, which a Nexus key cannot do.
- **Caveats.** A closed model id with no credential returns **400** `no_credential`; `auto` without that credential uses open models instead. The Auto, Plans, data-security, and APIs pages checked on this date do not describe a separate Fable retention error. Web search for Claude Code, Claude Desktop, Codex, and ChatGPT stays the harness’s native tools, run server-side by Fireworks. The CLI does not add web search to OpenCode, Pi, Cursor, VS Code, Copilot, or DeepSeek Harness.

## Sources

- [Nexus quickstart](https://docs.fireworks.ai/nexus/quickstart) — accessed 2026-12-16
- [Nexus Auto](https://docs.fireworks.ai/nexus/auto) — accessed 2026-12-16
- [Plans and accounts](https://docs.fireworks.ai/nexus/plans) — accessed 2026-12-16
- [Data security and privacy](https://docs.fireworks.ai/nexus/data-security) — accessed 2026-12-16
- [Nexus APIs and SDKs](https://docs.fireworks.ai/nexus/apis-and-sdks) — accessed 2026-12-16
- [Nexus Provider Keys](https://docs.fireworks.ai/nexus/provider-keys) — accessed 2026-12-16
