---
id: lovable-credit-grants-and-daily-cap
title: Lovable spent a grant or stopped the free daily build credits
tags: [lovable, credits, billing]
kind: knowledge
status: active
updated: 2026-12-09
when_to_use: A Lovable build stopped after a few days on the free plan, or Cloud and chat drew down the wrong credit bucket
---

## Summary

Lovable ([`lovable`](../practices/lovable.md)) spends usage-specific grants before the general balance, and a free workspace's daily build credits stop for the rest of the month after 30 of them are used.

## Notes

- **Order.** Grants apply to one usage type and are shared by the workspace. Daily build credits cover build usage and, after the daily chat allowance is gone, chat usage. The monthly Cloud grant covers only Cloud. The monthly AI grant covers only AI gateway usage. The monthly connector grant covers only connectors billed through Lovable. When a grant is empty, that usage continues against general credits. General credits are then taken closest to expiry first.
- **Free cap.** Free daily build credits are 5 per day and at most 30 per calendar month. They refresh at 00:00 UTC and expire at the end of the day. Unused grants do not roll over. After the monthly cap, the credits page's free row has no further daily build credits until the next month. Plan mode is 1 credit plus any subagent research, so one planning message can cost more than 1.
- **What looks like a separate balance.** Usage details group build and chat under Build credits, and Cloud, AI gateway, and connectors under Run credits. Those labels are reports, not extra pools. The daily chat allowance is absent from the credit bar. Hosting a published app does not spend credits. The monthly Cloud, AI, and connector grants are marked temporary on the credits page.

## Sources

- [Credits and usage](https://docs.lovable.dev/introduction/credits-and-usage) — accessed 2026-12-09
