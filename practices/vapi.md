---
id: vapi
title: Vapi — hosted phone and voice agents billed per minute
kind: service
tags: [vapi, voice, phone, concurrency]
status: active
updated: 2026-12-06
when_to_use: Hosting phone or voice calls on Vapi, where a shared concurrency cap blocks extra calls and hosting is per minute plus the voice and model vendors
---

## Summary

Vapi (`vapi`) is a hosted platform for phone and voice agents. You pay a per-minute hosting fee plus the transcriber, model, voice, and telephony vendors at their own prices. A subscription includes a fixed number of simultaneous calls. When those slots are full, more calls do not start. ElevenAgents ([`elevenlabs-agents`](../practices/elevenlabs-agents.md)) is a hosted voice agent on ElevenLabs’ own voice. LiveKit Agents ([`livekit-agents`](../practices/livekit-agents.md)) is a program you run that joins a room. The cap and the retention window are the pitfalls: [`vapi-concurrency-and-retention`](../failure-modes/vapi-concurrency-and-retention.md).

## Notes

- **Account and price.** Create an account at the Vapi dashboard sign-up page. The pricing page, read on 2026-12-06, starts usage-only with $5 of credits, then $0.05 per minute of Vapi hosting, prepaid, with model, voice, and transcriber costs passed through. The calculator on that page prices a chosen transcriber, model, and voice separately from hosting. Every minute an assistant runs is billed. Chats are $0.005 per turn plus that turn’s model and tool cost. The billing docs say the same chat rate applies to simulations and, starting 2026-12-15, to evals. Usage-only has no response or uptime service-level agreement. A response agreement starts with Core.
- **What is included.** Usage-only on both the pricing page and the billing docs: 4 concurrent calls, 2 organizations, 1 Vapi phone number, 14 days of raw data retention. Core is $29 per month on the pricing page, with 10 concurrent calls and 5 phone numbers. Pro is 10 percent of the Vapi hosting fee with a $999 per month minimum, 30 concurrent calls, and 10 phone numbers. Premier is contact sales, with custom concurrency and the only path to the EU region. The billing-docs table lists Core at 5 organizations. The Core card on the pricing page listed 2 organizations on the same day. Concurrency, phone numbers, and retention matched across the two pages. Read the dashboard before planning org count.
- **Concurrency is shared.** On the current model, every organization in a subscription shares that subscription’s call lines. A campaign’s max-concurrency setting limits that campaign. It does not buy more lines. Extra lines are an add-on. Inbound and outbound calls use the same pool.
- **Retention and region.** Usage-only keeps raw call data for 14 days. Core is 30 days, Pro is 180 days. Zero data retention is included with Core and Pro and is not an add-on on usage-only. The EU region is Premier only. A product MCP for assistants, calls, and phone numbers is documented at `mcp.vapi.ai`. The docs pages also mention a separate index for searching those docs. A banner on those pages is only about that index.

## Sources

- [Create a Vapi account](https://dashboard.vapi.ai/signup) — accessed 2026-12-06
- [Vapi pricing](https://vapi.ai/pricing) — accessed 2026-12-06
- [Pricing and Success Packages](https://docs.vapi.ai/billing/pricing-and-success-packages) — accessed 2026-12-06
- [Call concurrency](https://docs.vapi.ai/calls/call-concurrency) — accessed 2026-12-06
- [Purchase call concurrency](https://docs.vapi.ai/billing/purchase-call-concurrency) — accessed 2026-12-06
