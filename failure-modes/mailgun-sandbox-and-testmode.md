---
id: mailgun-sandbox-and-testmode
title: Mailgun queued a message that nobody received
tags: [mailgun, email, sandbox, billing]
kind: knowledge
status: active
updated: 2026-12-08
when_to_use: A Mailgun send returned Queued but the inbox stayed empty, or a test send still showed up on the bill
---

## Summary

Mailgun ([`mailgun`](../practices/mailgun.md)) will accept a sandbox send that the recipient is not allowed to get, and it will charge for a test-mode message it never delivers.

## Notes

- **Sandbox recipients.** The first domain is a sandbox. The quickstart adds the recipient on `/v5/sandbox/auth_recipients` and will not deliver until that person opens the verification message. The send URL is a different version, `/v3/{sandbox-domain}/messages`, on `api.mailgun.net`. The documented success body is `Queued. Thank you.` Queueing is not the same as the recipient being authorized. The from-address in the quickstart is `postmaster@` that sandbox domain.
- **Test mode.** `o:testmode` set to `yes` or `true` accepts the message and does not send it. The test-mode page says those messages are still charged.
- **Account not ready.** The quickstart says the dashboard setup has to activate the account and create the private API key before the samples work. Auth is basic, username `api`, password the private key.

## Sources

- [Mailgun quickstart](https://documentation.mailgun.com/docs/mailgun/quickstart) — accessed 2026-12-08
- [Sending in test mode](https://documentation.mailgun.com/docs/mailgun/user-manual/sending-messages/test-mode) — accessed 2026-12-08
