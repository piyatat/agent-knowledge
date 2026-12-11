---
id: circleci-free-credits-expire
title: CircleCI stopped at the end of the month, or Performance bought another credit block
tags: [circleci, credits, billing, ci]
kind: knowledge
status: active
updated: 2026-12-11
when_to_use: A CircleCI build stopped after the free monthly credits expired, or a Performance plan refilled credits and charged for another block
---

## Summary

CircleCI ([`circleci`](../practices/circleci.md)) spends credits as jobs run. Free-plan credits, and the 30,000 credits included with Performance, expire after a month and do not roll over. Paid credits roll over month to month and expire a year after purchase. On the default Performance plan, using up the purchased credits buys another block without a separate approval.

## Notes

- **What expires.** The pricing page says Free credits expire after a month and do not roll over. Performance includes those same 30,000 credits, and they expire the same way. Additional credits cost $15 for every 25,000. Those paid credits roll over and expire after a year. Canceling the subscription forfeits unused credits. Open-source organizations on Free can draw up to 400,000 credits a month for Linux, Arm, and Docker; private repositories and open-source Windows or macOS do not get that pool.
- **Automatic refill.** The default Performance purchase refills when the credits run out, to 25% of the monthly amount, and at least 25,000 credits. A monthly purchase of 200,000 credits therefore buys another 50,000 when it hits zero. Prepaid bulk credits follow the same one-year expiry. Self-hosted runners are not charged per minute, but the organization needs at least one credit or those tasks do not run.
- **Not a GitHub Actions minute.** A green config can still stop because the wallet expired or because a larger resource class spent the 30,000 credits faster than a small Docker class. The pricing example rates Linux Medium at 10 credits a minute, which turns 30,000 credits into 3,000 minutes, while the Free plan's "6,000 build minutes" figure is for a small Docker resource class.

## Sources

- [Pricing](https://circleci.com/pricing/) — accessed 2026-12-11
