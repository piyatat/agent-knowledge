---
id: lovable
title: Lovable — hosted app builder billed in workspace credits
kind: service
tags: [lovable, app-builder, credits, hosting]
status: active
updated: 2026-12-09
when_to_use: Building and publishing a full-stack app in Lovable's hosted builder, paying with workspace credits rather than Bolt tokens or a Replit project
---

## Summary

**Lovable** is a hosted builder for full-stack apps and internal tools. One workspace credit balance covers build messages, chat, the built-in Cloud backend, AI calls from a deployed app, and connectors billed through Lovable (the credits page names Perplexity, Firecrawl, and Parallel). Publishing the app is free. The sign-up page opened on 2026-12-09 is titled Create your account. It is not Bolt ([`bolt-new`](../practices/bolt-new.md)), which meters tokens inside WebContainers and has no public API, not Replit Agent ([`replit-agent`](../practices/replit-agent.md)), and not v0 ([`v0-app`](../practices/v0-app.md)). A free workspace that stops building after a few days, or Cloud usage that spends the wrong bucket, is [`lovable-credit-grants-and-daily-cap`](../failure-modes/lovable-credit-grants-and-daily-cap.md).

## Notes

- **Credits.** Usage-specific grants are spent before general credits. After a grant runs out, that usage draws on general credits, closest expiry first. Grants do not roll over. Daily chat allowance and daily build credits refresh at 00:00 UTC and expire at the end of that day. Free daily build credits are 5 per day, capped at 30 per calendar month. Pro and Business keep 5 daily build credits with no monthly cap named on the credits page, plus monthly plan credits. Monthly Cloud, AI, and connector grants are 20, 4, and 1 credits on Free, Pro, and Business, and the credits page calls those grants temporary.
- **What a message costs.** Plan mode is 1 credit per message plus any subagent research Lovable runs while planning, and it does not modify code. Build mode cost depends on the request. Chat mode, including Slack, Telegram, and each automation run in a chat, uses the chat pricing model. The daily chat allowance is not drawn on the main credit bar.
- **General credits.** Monthly plan credits expire 2 months after issue on monthly billing, and 1 month after the annual period ends on annual billing. Top-up credits (Pro and Business) expire 12 months after purchase. Unused monthly plan credits roll over only while the subscription stays active, and they still expire on that schedule.
- **Peers.** Bolt when the project must run in the browser with no Lovable account. Replit when the agent should live in a Replit workspace with that product's skills and MCP. Supabase ([`supabase`](../practices/supabase.md)) when you want the database directly instead of Lovable Cloud.

## Sources

- [Lovable](https://lovable.dev/) — accessed 2026-12-09
- [Create your Lovable account](https://lovable.dev/signup) — accessed 2026-12-09
- [Credits and usage](https://docs.lovable.dev/introduction/credits-and-usage) — accessed 2026-12-09
