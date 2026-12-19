---
id: mailpit
title: Mailpit — a mail catcher you run for app email tests
kind: tool
tags: [mailpit, email, smtp, testing]
status: active
updated: 2026-12-19
when_to_use: Catching app email on Mailpit you run, where SMTP on 1025 and the UI on 8025 bind every interface with no login, instead of sending through Resend or Postmark
---

## Summary

**Mailpit** is an SMTP server and web UI that stores messages instead of delivering them. It is the local catcher for password resets, receipts, and agent-sent mail during development. Defaults bind the UI to **0.0.0.0:8025** and SMTP to **0.0.0.0:1025**, with no authentication and no TLS ([`mailpit-open-bind-and-no-auth`](../failure-modes/mailpit-open-bind-and-no-auth.md)). Resend ([`resend`](../practices/resend.md)), Postmark ([`postmark`](../practices/postmark.md)), and Mailgun ([`mailgun`](../practices/mailgun.md)) deliver real mail.

## Notes

- **Where to get it.** The installation page is `links.get`. It lists package managers, static binaries from the releases page, Docker, and a source build. Linux and Mac users are also offered a vendor install script; this note does not repeat that script. The default database is a temporary file that disappears when the process exits. `--database` / `MP_DATABASE` keeps messages.
- **Ports and bind.** Runtime options list `--listen` / `MP_UI_BIND_ADDR` as `0.0.0.0:8025` and `--smtp` / `MP_SMTP_BIND_ADDR` as `0.0.0.0:1025`. POP3 stays off until `--pop3-auth-file` or equivalent credentials are set; if enabled, the bind default is `0.0.0.0:1110`. The install page’s shorter wording is ports 8025 and 1025.
- **Auth and TLS.** SMTP starts with no encryption and no authentication. UI basic auth needs `--ui-auth-file` or `MP_UI_AUTH`. SMTP auth needs a password file and, by default, TLS. `--smtp-auth-accept-any` accepts any username and password, including none. `--send-api-auth-accept-any` does the same for `/api/v1/send` only.
- **Storage and side effects.** `--max` defaults to 500 messages; older mail is deleted. `--max-message-size` defaults to 50 MB. Relay and forward stay off until configured. `--smtp-relay-all` is documented as use with extreme caution. Chaos, SpamAssassin, and Rspamd are optional.
- **Alternatives.** A hosted transactional provider when the message must leave the machine. Mailpit when the test only needs to prove the app composed and submitted the message.

## Sources

- [Install Mailpit](https://mailpit.axllent.org/docs/install/) — accessed 2026-12-19
- [Mailpit configuration](https://mailpit.axllent.org/docs/configuration/) — accessed 2026-12-19
- [Mailpit runtime options](https://mailpit.axllent.org/docs/configuration/runtime-options/) — accessed 2026-12-19
- [Mailpit web UI and API](https://mailpit.axllent.org/docs/configuration/http/) — accessed 2026-12-19
- [Mailpit SMTP server](https://mailpit.axllent.org/docs/configuration/smtp/) — accessed 2026-12-19
- [axllent/mailpit](https://github.com/axllent/mailpit) — accessed 2026-12-19
- [Mailpit home](https://mailpit.axllent.org/) — accessed 2026-12-19
