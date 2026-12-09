---
id: bolt-new
title: Bolt.new — browser app builder on StackBlitz WebContainers
kind: service
tags: [bolt, stackblitz, app-builder, tokens]
status: active
updated: 2026-12-09
when_to_use: Building a website or app in the browser with Bolt and StackBlitz WebContainers, when there is no public API to drive it
---

## Summary

**Bolt** is StackBlitz's browser builder for websites, web apps, mobile apps, and prototypes. Projects run in **WebContainers**, so there is no local install. The FAQ says Bolt has **no public API, CLI, or SDK**. Sign-up is at bolt.new, which opened on 2026-12-09 as the builder itself. Account actions such as resetting email go through StackBlitz. It is not Lovable ([`lovable`](../practices/lovable.md)), which bills a workspace in credits and hosts Cloud backends, and not Replit Agent ([`replit-agent`](../practices/replit-agent.md)). A free account that stops before the calendar month ends, or a cancel that drops leftover tokens, is [`bolt-new-token-caps`](../failure-modes/bolt-new-token-caps.md).

## Notes

- **Free tokens.** Up to 300K tokens a day and 1 million tokens a month. Daily tokens reset at 00:00 UTC and do not carry over. Daily use counts toward the monthly cap. Near 1 million, the next day's allowance is only what remains, and the Billing and usage page can show `Daily limit: monthly limit reached, resets on the 1st`. Tokens used on a paid plan do not count toward that free monthly cap after a downgrade. Code view edits do not spend tokens. Publish to a `bolt.host` address does not spend tokens.
- **Paid tokens.** Upgrading removes the daily cap. The monthly amount is the plan's allowance and refills on the renewal time in UTC, not at midnight. Unused paid allowance rolls over for two months from the start of the cycle that issued it, while the paid subscription stays active, and is spent oldest first. Canceling or a failed renewal drops every allocation, including rollover, at the end of the cycle. A token reload does not expire, and the tokens page limits reloads to the highest individual monthly Pro plan or any annual Pro plan.
- **Free hosting and database.** The FAQ's free publish limits are 10 GB of bandwidth and 333,333 web requests a month on `bolt.host`. Going over takes the site offline for the rest of the month, and those limits cannot be raised on Free. Free sites show a Made in Bolt badge. Custom domains are paid. A Supabase database needs Pro or Teams. Each project can be shared with up to 3 collaborators, who spend their own tokens.
- **Peers.** Lovable when the meter should be workspace credits and a built-in backend. Replit when the agent should run in a Replit project. Supabase ([`supabase`](../practices/supabase.md)) when the database account should exist on its own.

## Sources

- [Bolt](https://bolt.new/) — accessed 2026-12-09
- [Bolt FAQs](https://support.bolt.new/reference/faq) — accessed 2026-12-09
- [Bolt tokens](https://support.bolt.new/account/tokens) — accessed 2026-12-09
