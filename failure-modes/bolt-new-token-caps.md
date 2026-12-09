---
id: bolt-new-token-caps
title: Bolt stopped on a token cap or dropped rollover tokens
tags: [bolt, tokens, billing]
kind: knowledge
status: active
updated: 2026-12-09
when_to_use: Bolt stopped mid-month even though yesterday's daily tokens were unused, or a paid cancel dropped the remaining balance
---

## Summary

Bolt ([`bolt-new`](../practices/bolt-new.md)) counts each day's free tokens toward a 1 million monthly cap, and a paid plan drops leftover tokens when the subscription ends.

## Notes

- **Free.** 300K tokens a day and 1 million a month. The daily reset is 00:00 UTC and unused daily tokens do not carry to the next day. They do count toward the month. After the month is full, the daily bar does not refresh until the 1st, and Billing and usage can read `Daily limit: monthly limit reached, resets on the 1st`. Editing existing code in Code view, and publishing, do not spend tokens.
- **Paid rollover.** Unused monthly allowance stays for two months from the start of the cycle that issued it, only while the paid subscription is active, and is consumed oldest first. A mid-cycle upgrade's new tokens expire two months from the start of that cycle, not from the upgrade day. Annual plans still issue tokens monthly under the same two-month rule. A reload purchase does not expire, and only the highest individual monthly Pro plan or an annual Pro plan can buy one.
- **Cancel.** At the end of the billing cycle, canceling or a failed payment removes every allocation, including rollover. Resubscribing before those rollover tokens expire brings the unexpired remainder back with the new plan's allocation. Tokens spent on a paid plan do not reduce the free 1 million cap after a downgrade to Free.

## Sources

- [Bolt tokens](https://support.bolt.new/account/tokens) — accessed 2026-12-09
- [Bolt FAQs](https://support.bolt.new/reference/faq) — accessed 2026-12-09
