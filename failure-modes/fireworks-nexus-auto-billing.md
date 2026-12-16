---
id: fireworks-nexus-auto-billing
title: Nexus Auto bills closed models to your provider, and a platform key is not a Nexus plan
kind: knowledge
tags: [fireworks, billing, routing, accounts]
status: active
updated: 2026-12-16
when_to_use: A Nexus Auto turn billed the wrong account, firerouter 404s, or a Fireworks platform key cannot connect a harness
---

## Summary

Nexus and the Fireworks platform are different accounts. `auto` can spend a Fireworks included-usage balance on open models and, in the same session, spend an Anthropic or OpenAI account on a later turn. Cursor and the Copilot app ignore a key you saved locally ([`fireworks-nexus`](../practices/fireworks-nexus.md)).

## Notes

- **Two logins.** The Nexus app is `nexus.fireworks.ai`. The platform app is `app.fireworks.ai` (serverless, dedicated deployments, fine-tunes). The same email can hold both. A platform API key does not carry a Nexus plan. A Nexus key does not call platform features such as deployments. `nexus login` mints a Nexus key; pasting a platform key into a harness does not put that harness on a Nexus plan.
- **Who pays for a turn.** Open models bill the Fireworks side at serverless rates, and they draw down Pro or Team included usage. Closed models bill the Anthropic, OpenAI, or Bedrock account whose credential served the turn. Codex CLI and the ChatGPT desktop app use the Codex sign-in for most OpenAI turns. Claude Code uses the Claude login or `ANTHROPIC_API_KEY` for Anthropic turns. The response `model` field is the id that served that turn. LiteLLM returns its own `model_name`, not the serving model.
- **Where a saved key is actually sent.** An account Provider Key is connected by an admin and applies across harnesses, including Cursor IDE, the Copilot app, and Claude Desktop. A local key is saved with `nexus auto --anthropic-api-key` or `nexus auto --openai-api-key`, and the Auto page says local key support varies by tool. A request header `x-anthropic-api-key` or `x-openai-api-key` overrides the stored Provider Key. Bedrock is Provider Keys only.
- **Ids that fail.** `firerouter` no longer works. Use `auto`, or pin a full model id. Pinning an open model such as `glm-latest` is an Enterprise capability; Pro and Team pickers show `auto` plus the harness’s own Claude or ChatGPT models. Without an Anthropic or OpenAI credential, `auto` uses Fireworks open models. Naming a closed model that has no provider key returns **400** `no_credential`. The Auto, Plans, data-security, and APIs pages checked on this date do not describe a separate Fable retention error.
- **Usage pause and residency.** After a Pro or Team seat uses its included Fireworks allowance, Fireworks turns pause until the window resets. Closed-model turns can continue on the provider account. US is the only region Nexus supports. With US selected, `auto` is mapped to a US twin, or you name a US-only id such as `glm-5p3-us`, at `us.api.fireworks.ai`. Other Fireworks ids are rejected. Another region has to pin a model served in that region. Anthropic, OpenAI, and Bedrock calls still run in the region configured on that provider.
- **Zero data retention stops at the handoff.** Nexus does not store prompts, responses, or tool-call content. The provider that served a closed-model turn applies its own retention. Provider-key headers sent through a gateway can land in that gateway’s logs unless the gateway is told to mask them.

## Sources

- [Plans and accounts](https://docs.fireworks.ai/nexus/plans) — accessed 2026-12-16
- [Nexus Auto](https://docs.fireworks.ai/nexus/auto) — accessed 2026-12-16
- [Data security and privacy](https://docs.fireworks.ai/nexus/data-security) — accessed 2026-12-16
- [Nexus APIs and SDKs](https://docs.fireworks.ai/nexus/apis-and-sdks) — accessed 2026-12-16
- [Nexus Provider Keys](https://docs.fireworks.ai/nexus/provider-keys) — accessed 2026-12-16
