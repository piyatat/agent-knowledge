---
id: amazon-ses-sandbox-and-plan
title: SES refused an unverified recipient, or the bill used the Essentials rate
tags: [aws, ses, email, billing, sandbox]
kind: knowledge
status: active
updated: 2026-12-05
when_to_use: SES rejected mail to a real inbox, a production-access request sat for days, or the per-thousand rate was 16 cents
---

## Summary

A new SES account can call the API and still only deliver to **verified** recipients. The sandbox is **per Region**, capped at **200 messages per 24 hours** and **one per second**. Leaving it is a review, not a toggle. New accounts are also placed on **Essentials** ($0.16 per 1,000 for the first 10 million), not the à-la-carte $0.10 rate, unless someone switches.

## Notes

- Sandbox mail to an address or domain you have not verified fails, including mail sent by a delegate. The mailbox simulator is the documented exception and is billed as outbound email. Verifying a From address does not verify recipients. After production access, From, Source, Sender, and Return-Path identities still have to be verified.
- The production-access page states the sandbox caps as 200 messages per 24-hour period and one message per second. Suppression-list bulk actions and those API calls stay off until the account leaves the sandbox. Another Region is another sandbox.
- Submitting production access locks the details until the review ends. The first response is within 96 hours and may ask for more information. A website URL and a choice of marketing versus transactional are part of the request. Marketing means one-to-many promotional mail. Transactional means one-to-one mail triggered by a user action.
- Essentials applies to new SES accounts and to account-and-Region pairs with no metered SES use since 1 June 2025, starting 21 July 2026. The first 10 million emails are $0.16 per 1,000 on Essentials, $0.22 on Pro, and $0.23 on Enterprise. À la carte outbound remains $0.10 per 1,000. Rates are marginal. Extra recipients are extra emails. Attachment bytes add $0.12 per GB. Switching away from a default Essentials plan to à la carte takes effect immediately; later downgrades wait for the next cycle. Upgrades take effect when you submit them.
- AWS Free Tier credits (up to $200, free plan for 6 months, credits usable for 12 months) do not remove the sandbox. The pricing and sandbox pages do not document a hosted MCP server that can send or approve production access.

## Sources

- [Request production access](https://docs.aws.amazon.com/ses/latest/dg/request-production-access.html) — accessed 2026-12-05
- [Amazon SES pricing](https://aws.amazon.com/ses/pricing/) — accessed 2026-12-05
