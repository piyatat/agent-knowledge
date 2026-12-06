---
id: vapi-concurrency-and-retention
title: Vapi calls stop at the concurrency cap, and recordings follow the plan
kind: knowledge
tags: [vapi, voice, concurrency, retention]
status: active
updated: 2026-12-06
when_to_use: Placing more Vapi calls than the subscription concurrency cap, or assuming recordings outlive the plan
---

## Summary

Vapi ([`vapi`](../practices/vapi.md)) treats concurrent calls like phone lines. A full subscription refuses the next outbound start and the next inbound answer. Raw call data is deleted on the plan’s retention clock, which is 14 days on usage-only.

## Notes

- **One shared pool.** Call concurrency is the number of Vapi calls active at once. On the current billing model the pool belongs to the subscription, and every organization in it shares the lines. Usage-only includes 4. Core includes 10. Pro includes 30. Premier is custom. The concurrency doc’s legacy note is different: each organization on a legacy account has its own subscription, and that subscription includes 10 lines. An agent that assumes “10 per org” on a new usage-only account is planning for the legacy number.
- **What fails when the pool is full.** A new outbound call does not start, and a new inbound call is not accepted, until a slot frees. Outbound batches hit this first. The concurrency doc’s example is to run a long list in chunks, on the order of 50 to 100 numbers, instead of launching the whole list at once. A campaign setting named max concurrency only throttles that campaign. The purchase page says it does not reserve or buy lines. Extra lines are a billing add-on, and the dashboard shows the charge before it is confirmed. Reserved lines on the legacy billing screen are added on top of the lines the subscription already includes. Creating a call returns `subscriptionLimits` with `concurrencyBlocked`, `concurrencyLimit`, and `remainingConcurrentCalls`. `concurrencyBlocked` is true when the call did not start because every slot was full.
- **Retention.** Usage-only keeps raw data 14 days, Core 30 days, Pro 180 days. Longer retention is an add-on. Zero data retention comes with Core and Pro. It is not sold as an add-on on usage-only, so a usage-only account still stores the raw data for those 14 days. The EU region is not included below Premier.
- **The minute meter is separate from the cap.** Hosting on the pricing page is $0.05 per minute, prepaid, plus the transcriber, model, voice, and telephony at vendor prices. The cap can block a call that the credit balance could still pay for. Chats are $0.005 per turn on the billing docs, and that page says evals use the same rate starting 2026-12-15.

## Sources

- [Call concurrency](https://docs.vapi.ai/calls/call-concurrency) — accessed 2026-12-06
- [Purchase call concurrency](https://docs.vapi.ai/billing/purchase-call-concurrency) — accessed 2026-12-06
- [Pricing and Success Packages](https://docs.vapi.ai/billing/pricing-and-success-packages) — accessed 2026-12-06
- [Vapi pricing](https://vapi.ai/pricing) — accessed 2026-12-06
