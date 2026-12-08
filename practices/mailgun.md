---
id: mailgun
title: Mailgun — transactional email with a sandbox domain
kind: service
tags: [mailgun, email, messaging, sandbox]
status: active
updated: 2026-12-08
when_to_use: Sending transactional email from a Mailgun sandbox or your own domain, instead of Resend, Postmark, or Amazon SES
---

## Summary

**Mailgun** sends and receives email over HTTP and SMTP. A new account starts on a **sandbox domain** that delivers only to recipients you authorize and who click the verification mail. The quickstart's send host is `api.mailgun.net`. It is not Resend ([`resend`](../practices/resend.md)), not Postmark ([`postmark`](../practices/postmark.md)), and not Amazon SES ([`amazon-ses`](../practices/amazon-ses.md)). A sandbox that never arrives, or a test-mode send that still costs money, is [`mailgun-sandbox-and-testmode`](../failure-modes/mailgun-sandbox-and-testmode.md).

## Notes

- **Account.** Sign-up at `https://signup.mailgun.com/new/signup` returned a page titled Sign Up Free on 2026-12-08. The quickstart says the dashboard setup must activate the account and create a private API key before a send works. HTTP auth on that page is basic auth with username `api` and the private key as the password. The key is shown in the dashboard's API Keys screen. This note does not repeat the request samples.
- **Sandbox.** The quickstart sends the first message from `postmaster@` the sandbox domain. Before that, the recipient is added on `https://api.mailgun.net/v5/sandbox/auth_recipients` and must open the verification message. The send itself is `POST https://api.mailgun.net/v3/YOUR_SANDBOX_DOMAIN/messages`. Those are two API versions on one host. A 200 body in the quickstart is `Queued. Thank you.` That queue line is not proof the recipient already verified.
- **Test mode.** Setting `o:testmode` to `yes` or `true` makes Mailgun accept the message and not send it. The test-mode page says you are still charged.
- **Domains.** The welcome page says you add US or EU domains from the control panel at `https://app.mailgun.com/app/dashboard`. It does not print a second API host on that page. Production mail moves off the sandbox onto a domain you verify (SPF, DKIM, DMARC are named as the deliverability controls). Inbound routes, open and click tracking, suppressions, and webhooks are separate features on the same account.
- **Peers.** Resend when you want that vendor's hosted MCP. Postmark when the account must pass a manual sending review. SES when the mail should stay inside an AWS account and you can live with the sandbox recipient cap.

## Sources

- [Mailgun sign-up](https://signup.mailgun.com/new/signup) — accessed 2026-12-08
- [Mailgun quickstart](https://documentation.mailgun.com/docs/mailgun/quickstart) — accessed 2026-12-08
- [Welcome to Mailgun](https://documentation.mailgun.com/docs/mailgun/get-started) — accessed 2026-12-08
- [Sending in test mode](https://documentation.mailgun.com/docs/mailgun/user-manual/sending-messages/test-mode) — accessed 2026-12-08
