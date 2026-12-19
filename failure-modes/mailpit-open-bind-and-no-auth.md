---
id: mailpit-open-bind-and-no-auth
title: Mailpit accepted mail and showed the inbox with no login
kind: knowledge
tags: [mailpit, email, auth, bind]
status: active
updated: 2026-12-19
when_to_use: A Mailpit inbox or SMTP port was reachable off the machine, or captured mail included secrets from a test send
---

## Summary

Mailpit ([`mailpit`](../practices/mailpit.md)) binds the web UI to `0.0.0.0:8025` and SMTP to `0.0.0.0:1025` by default. Neither listener asks for a password until you configure one. Anyone who can reach those ports can read captured messages, including reset links and tokens the app just sent.

## Notes

- **The bind is every interface.** The runtime-options page sets `MP_UI_BIND_ADDR` to `0.0.0.0:8025` and `MP_SMTP_BIND_ADDR` to `0.0.0.0:1025`. The HTTP docs still show `http://localhost:8025` as the usual browser URL. Localhost works because the process is listening everywhere, not because the bind is loopback-only.
- **No login until you add one.** SMTP starts with no authentication and no encryption. UI basic auth needs a password file or `MP_UI_AUTH`. The HTTP page says Mailpit logs a warning when it is bound off loopback without `--allowed-hosts` or `--ui-auth-file`.
- **Host checks are off by default.** `--allowed-hosts` is unset, so any `Host` header is accepted. The same page describes DNS rebinding against that default. Loopback names stay allowed even after an allowlist is set.
- **CORS and internal fetches.** `--api-cors *` allows any origin. `--allow-internal-http-requests` lets link check and screenshots reach private addresses; the flag text warns about SSRF if untrusted users can reach the UI or SMTP.
- **Captured mail is the secret store.** Password-reset messages, magic links, and API tokens land in the inbox. A temporary database still holds them until the process exits or `--max` (default 500) deletes the oldest.

## Sources

- [Mailpit runtime options](https://mailpit.axllent.org/docs/configuration/runtime-options/) — accessed 2026-12-19
- [Mailpit web UI and API](https://mailpit.axllent.org/docs/configuration/http/) — accessed 2026-12-19
- [Mailpit SMTP server](https://mailpit.axllent.org/docs/configuration/smtp/) — accessed 2026-12-19
- [Install Mailpit](https://mailpit.axllent.org/docs/install/) — accessed 2026-12-19
