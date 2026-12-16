---
id: ntfy-open-topics-and-stale-push
title: ntfy let anyone publish, or an old web push kept arriving after access was revoked
tags: [ntfy, push, auth, topics]
kind: knowledge
status: active
updated: 2026-12-16
when_to_use: An ntfy port 80 accepted a publish with no login, or a phone kept getting pushes after the topic ACL was removed
---

## Summary

A default ntfy process listens on every interface at port **80** and allows anonymous read and write on every topic. Turning on a database does not by itself deny that access. Builds before **v2.38.4** also kept sending web pushes for up to **60** days after read access was revoked ([`ntfy`](../practices/ntfy.md)).

## Notes

- **Open server.** `ntfy serve` with no config file listens on `:80`. The config page says everyone can read and write any topic, and that this is how the public server is configured. `auth-default-access` is `read-write` until you change it. Setting `auth-file` creates a user database and does not change that default. Setting `database-url` enables authentication and still leaves the default at `read-write`, so anonymous clients can publish and subscribe until the value is `deny-all`.
- **Web push on older builds.** **v2.38.4** (2026-12-08) checks read access again before each web push, so a revoked topic stops. Before that, a subscription kept receiving until it expired, up to **60** days, and access granted again did not require a new subscription. The same release stops a caller who only knows the push endpoint URL from replacing the subscription. A browser tab opened before the upgrade needs a reload before turning notifications off works while logged out.
- **Email.** If email publishing is enabled, anonymous users can send to any address until `smtp-sender-verify` is true. Before **v2.38.4**, a title could place the message body into email headers, and with `behind-proxy` off every email publisher shared one rate-limit bucket.
- **What disappears.** The default message cache is memory only, for **12** hours, and a restart drops it. Attachments last **3** hours unless that lifetime is changed. The sample private-server config on the documentation page contains example passwords and an example token. The server does not create those users unless that example is what you actually load.

## Sources

- [Configuring the ntfy server](https://docs.ntfy.sh/config/) — accessed 2026-12-16
- [Installing ntfy](https://docs.ntfy.sh/install/) — accessed 2026-12-16
- [ntfy v2.38.4](https://github.com/binwiederhier/ntfy/releases/latest) — accessed 2026-12-16
