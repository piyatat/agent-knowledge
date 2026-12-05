---
id: amazon-ses
title: Amazon SES — sandbox email on AWS, with Essentials as the default plan
kind: service
tags: [aws, ses, email, messaging]
status: active
updated: 2026-12-05
when_to_use: Sending email from an AWS account, where each Region starts in a sandbox and new accounts land on Essentials
---

## Summary

**Amazon SES** sends and receives email on AWS. Every new account is placed in the **sandbox** separately in each Region: 200 messages per 24 hours, one message per second, and only to verified addresses or the mailbox simulator. Accounts with no metered SES activity since 1 June 2025 start on the **Essentials** plan as of 21 July 2026, which is not the older à-la-carte rate. Sign-up is an AWS account (`links.get`). Use SES when the mail should live in the same AWS account as the rest of the app. Use Resend ([`resend`](../practices/resend.md)) when an agent should manage mail over a hosted MCP server.

## Notes

- **Access.** On 2026-12-05, `links.get` stayed on itself with HTTP 200 (title AWS Console - Signup). There is no separate SES product key. The sandbox rules are on `links.docs`. The pricing and sandbox pages do not document a hosted MCP server.
- **Sandbox, per Region.** You can use the SES features, but you can send only to verified email addresses and domains, or to the mailbox simulator. The cap is 200 messages per 24 hours and 1 message per second. A delegate sender is under the same verified-recipient rule. Account-level suppression bulk actions and the suppression-list API calls are disabled. Leaving the sandbox does not remove the need to verify every From, Source, Sender, and Return-Path identity. Production access is a request in the console or through the account-details API. You cannot edit the submitted details until the review finishes. AWS says the first response is within 96 hours and that it can take longer. Sending from EC2 may also need the port 25 throttle lifted; that is a separate request.
- **Plans.** Essentials, for the first 10 million emails a month, is $0.16 per 1,000. The next tier, 10–100 million, is $0.14, then $0.11. Tiers apply only to the volume inside each tier, and outbound volume is counted separately from Mail Manager inbound volume. Pro adds $105 per account per Region per month and starts at $0.22 per 1,000. Enterprise adds $500 and starts at $0.23. À la carte outbound is $0.10 per 1,000 with no monthly minimum. Attachment data is an extra $0.12 per GB. Outbound charges are per recipient. The mailbox simulator is billed like outbound mail. A plan upgrade starts immediately. The first switch off a default Essentials plan to à la carte also starts immediately. Any other downgrade waits until the next billing cycle.
- **Credits.** The pricing page says new AWS customers can receive up to $200 in Free Tier credits usable on SES. The free plan lasts 6 months after the account is created. Credits must be used within 12 months. That credit is not a removal of the sandbox.
- **Alternatives.** Resend ([`resend`](../practices/resend.md)) when the agent should call a hosted mail MCP. SendGrid ([`sendgrid`](../practices/sendgrid.md)) when mail should sit on a Twilio account and a 60-day trial is enough. Postmark ([`postmark`](../practices/postmark.md)) when a reviewed transactional stream matters more than an AWS login. Details of the sandbox and the plan switch: [`amazon-ses-sandbox-and-plan`](../failure-modes/amazon-ses-sandbox-and-plan.md).

## Sources

- [Amazon SES pricing](https://aws.amazon.com/ses/pricing/) — accessed 2026-12-05
- [Request production access](https://docs.aws.amazon.com/ses/latest/dg/request-production-access.html) — accessed 2026-12-05
- [AWS account sign-up](https://signup.aws.amazon.com/billing/signup) — accessed 2026-12-05
