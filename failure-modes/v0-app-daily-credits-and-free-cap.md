---
id: v0-app-daily-credits-and-free-cap
title: v0 paused a generation or spent the wrong credit bucket
tags: [v0, vercel, credits, billing]
kind: knowledge
status: active
updated: 2026-12-09
when_to_use: A v0 generation paused, daily credits vanished at midnight UTC, or a ChatGPT-linked chat still spent v0 credits
---

## Summary

v0 ([`v0-app`](../practices/v0-app.md)) pauses generation when the v0 credit balance is empty, and several grants expire or refuse to substitute for that balance.

## Notes

- **Empty balance.** Generations billed to v0 credits stop when the balance is used up. Buying more credits is a Premium, Plus, or Business action. Enterprise purchases go through an account executive. A failed agent run can still consume credits; the FAQ records that repeated agent failures spend credits while the agent is being improved.
- **Free offer.** New signups under the one-time Free offer get $5 once per user in each personal or team account. That grant does not renew. Existing Free users keep a $5 monthly allowance. The pricing page shows the current signup offer; billing settings show the allowance on the account. Free also has a daily limit of 7 messages. Premium, at $20/month, is being sunset for new users.
- **Daily login credits.** Premium, Plus, and Business add $2 the first time v0 is used each UTC day. Those credits expire at 00:00 UTC and do not roll into the next day. Free and Enterprise do not include them. Paid monthly credits roll over and expire after 65 days. Moving to Free drops unused monthly plan credits; a Free grant can replace them. Purchased credits expire one year after purchase and cannot be spent without an active paid plan.
- **ChatGPT does not replace the balance.** Connecting ChatGPT Plus, Pro, or Business covers eligible OpenAI responses, but each request still has a v0 platform fee, and images, delegated subagents, and other supporting work still use v0 credits. Hitting the ChatGPT limit pauses generation. v0 does not automatically move those responses onto the v0 credit balance.

## Sources

- [v0 pricing](https://v0.app/docs/pricing) — accessed 2026-12-09
- [v0 FAQs](https://v0.app/docs/faqs) — accessed 2026-12-09
