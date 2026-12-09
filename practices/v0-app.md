---
id: v0-app
title: v0 — Vercel app builder billed in v0 credits
kind: service
tags: [v0, vercel, app-builder, credits]
status: active
updated: 2026-12-09
when_to_use: Building a full-stack app in v0 and publishing it on Vercel, paying with v0 credits rather than Lovable workspace credits or Bolt tokens
---

## Summary

**v0** is Vercel's hosted builder for full-stack web apps. A chat generates UI and backend code, previews it, and publishes onto Vercel. The sign-up page opened on 2026-12-09 is titled Sign up for v0. An existing Vercel account signs in at v0.app and does not need a second account. It is not Lovable ([`lovable`](../practices/lovable.md)), which spends workspace credits, and not Bolt ([`bolt-new`](../practices/bolt-new.md)), which meters tokens inside WebContainers and has no public API. A generation that stops, a daily grant that disappears at midnight UTC, or a ChatGPT-linked chat that still spends v0 credits is [`v0-app-daily-credits-and-free-cap`](../failure-modes/v0-app-daily-credits-and-free-cap.md).

## Notes

- **Plans (pricing page, 2026-12-09).** Free is $0. Premium is $20/month and is being sunset for new users. Plus is $30 per user per month. Business is $100 per user per month. Enterprise is custom. Free has a daily limit of 7 messages. Paid plans are credit-based. Plus, Business, and Enterprise add shared projects and a shared credit pool. Business adds a data opt-out. Enterprise adds SAML SSO. Included credits are $20/month on Premium and $30 per user per month on Plus and Business. Free credits follow the offer on the account.
- **Credits.** Generations billed to v0 credits draw the balance, and generation pauses when it is empty. On a paid plan, unused monthly credits roll over and expire after 65 days. If the account moves to Free, unused monthly plan credits do not carry over; a Free grant can replace them before that expiry. Purchased credits stay in the balance, expire one year after purchase, and require an active paid plan to spend. Premium, Plus, and Business can buy more credits. Enterprise purchases go through an account executive.
- **Daily and free grants.** Premium, Plus, and Business add $2 of daily login credits the first time v0 is used each UTC day. They expire at 00:00 UTC and do not accrue. Free and Enterprise do not include them. New signups under the one-time Free offer receive $5 once per user in each personal or team account. Existing Free users keep a $5 monthly allowance. A one-time allowance does not renew.
- **ChatGPT plans.** ChatGPT Plus, Pro, and Business can cover eligible responses from supported OpenAI models. A v0 credit balance is still required: each AI request has a platform fee in v0 credits, and image generation, delegated subagents, and other supporting work also use v0 credits. If the ChatGPT limit is hit, v0 pauses and does not automatically switch those responses onto v0 credits.
- **Publish.** For a project without GitHub, Publish deploys the chat to the connected Vercel project. With GitHub, v0 opens or reuses a pull request, merges it, and starts the production deployment. It does not push directly to the default branch. Previews run in Vercel Sandbox ([`vercel-sandbox`](../practices/vercel-sandbox.md)). Environment variables are the Vercel project's.

## Sources

- [v0](https://v0.app/) — accessed 2026-12-09
- [Sign up for v0](https://vercel.com/signup/v0) — accessed 2026-12-09
- [v0 pricing](https://v0.app/docs/pricing) — accessed 2026-12-09
- [v0 FAQs](https://v0.app/docs/faqs) — accessed 2026-12-09
