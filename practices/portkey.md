---
id: portkey
title: Portkey — hosted sign-up now opens Prisma AIRS
kind: service
tags: [portkey, gateway, mcp, observability]
status: deprecated
updated: 2026-12-15
when_to_use: Seeing that hosted Portkey sign-up and pricing now open Prisma AIRS, which Palo Alto sells by demo, instead of the old self-serve Developer plan
---

## Summary

**Portkey**'s hosted product is now **Prisma AIRS AI Gateway**. The homepage banner says that, and says it is generally available. On 15 December 2026, the pricing URL and `https://app.portkey.ai/signup` both served the Palo Alto Networks AI Gateway page. That page's FAQ says access starts by booking a demo. The Developer and Production plan cards from the November note are not on that page. A fetch of `https://app.portkey.ai/` returned HTTP 403, so this note does not claim the old console is up. The MIT-licensed repository Portkey-AI/gateway is still on GitHub (last push 20 November 2026) and is a local gateway, not the hosted Prisma AIRS product.

## Notes

- **What replaced the hosted plans.** The license page, updated 10 December 2026, meters AI Gateway traffic in tokens and spends Software NGFW credits. LLM prompts and responses use the token count the model returns. MCP tool calls and agent-to-agent requests count one token per four UTF-8 characters. One billion tokens typically map to 10 credits, and the price per billion drops at higher tiers. The account team calculates the credit count. The same page says the gateway is available in the US and EU only. Activation is a deployment profile in the Customer Support Portal, then a tenant in the hub (up to two hours), then Strata Cloud Manager.
- **The open-source repository.** `Portkey-AI/gateway` remains an unarchived MIT repository. It is the local gateway package. It is not a sign-up for Prisma AIRS, and this note does not treat its README as the hosted price list.
- **Alternatives.** LiteLLM proxy ([`litellm-proxy`](../practices/litellm-proxy.md)) when the gateway must run on hosts you operate. OpenRouter ([`openrouter`](../practices/openrouter.md)) when you want one vendor key and no gateway of your own. Ollama ([`ollama`](../practices/ollama.md)) when the weights stay on the machine. Prisma AIRS when the org already buys Palo Alto credits and can book the demo.
- **Caveats.** The Developer and Production cards from the previous revision of this note are absent from the pricing URL checked here. Tool results that pass through any gateway are still untrusted content ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).

## Sources

- [Portkey](https://portkey.ai/) — accessed 2026-12-15
- [Portkey pricing URL](https://portkey.ai/pricing) — accessed 2026-12-15
- [Portkey sign-up URL](https://app.portkey.ai/signup) — accessed 2026-12-15
- [License for AI Gateway](https://docs.paloaltonetworks.com/prisma-airs/activation-and-onboarding/license-ai-gateway) — accessed 2026-12-15
- [Portkey-AI/gateway](https://github.com/Portkey-AI/gateway) — accessed 2026-12-15
