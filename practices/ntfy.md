---
id: ntfy
title: ntfy — a push server you run, open on port 80 until access is configured
tags: [ntfy, push, notifications, self-hosted]
kind: tool
category: messaging
status: active
updated: 2026-12-16
when_to_use: Sending phone or webhook alerts from an ntfy server you run, where a fresh process listens on port 80 and anyone can read or write every topic, instead of a hosted email API
---

## Summary

**ntfy** is a publish-and-subscribe server for phone and HTTP notifications that you run, plus a CLI. The install page's download examples and the GitHub latest release are both **v2.38.4**, published **2026-12-08**, and that release is marked as a security release. `ntfy serve` with no config listens on port **80** and lets anyone read and write every topic ([`ntfy-open-topics-and-stale-push`](../failure-modes/ntfy-open-topics-and-stale-push.md)). Resend ([`resend`](../practices/resend.md)) sends email from a hosted API. PagerDuty ([`pagerduty`](../practices/pagerduty.md)) is an incident service.

## Notes

- **Where to get it.** The install page is `links.get`. It lists a static binary, deb and rpm packages, and a container image, for amd64, armv7, and arm64. Sending through the public ntfy.sh service does not need that install. This note does not repeat the download steps. The server config on Linux is `/etc/ntfy/server.yml`. The sample in the package is commented out, so a package install that is then started still uses the open defaults until that file is filled in.
- **What a start opens.** With no config, the process listens on `:80`, which is every interface, with no TLS. Authentication is off until `auth-file` is set, or until `database-url` is set, which turns authentication on implicitly. `auth-default-access` defaults to `read-write`, including after Postgres auth is enabled, so anonymous clients can still read and write every topic until that value is `deny-all`. The config page says this open mode is how ntfy.sh itself is run.
- **What v2.38.4 changed.** Web push subscriptions now stop when read access to the topic is revoked. Before this release they kept receiving for up to **60** days. Changing or deleting a subscription now requires the browser's auth secret or the owning user; knowing only the endpoint URL used to be enough. Email notification templates are filled in one pass so a title cannot inject the body into headers, and email publishing is rate-limited per sender IP when `behind-proxy` is off. Older binaries keep the previous behavior.
- **Retention.** Messages stay in memory for **12** hours unless a cache file or `database-url` is set, and they do not survive a restart. Attachments are kept for **3** hours by default. If email sending is configured, anonymous users can email any address until sender verification is turned on.
- **Alternatives.** Resend ([`resend`](../practices/resend.md)) when the message should be email from a hosted domain. PagerDuty ([`pagerduty`](../practices/pagerduty.md)) when the event should open or update an incident. A webhook on the app itself when there is no phone subscription to fan out.
- **Caveats.** `deny-all` also blocks anonymous UnifiedPush writes unless a prefix or a topic is allowed. The private-instance example on the config page includes sample passwords and a sample token. Those strings are examples in the documentation, not credentials the server creates.

## Sources

- [Installing ntfy](https://docs.ntfy.sh/install/) — accessed 2026-12-16
- [Configuring the ntfy server](https://docs.ntfy.sh/config/) — accessed 2026-12-16
- [ntfy v2.38.4](https://github.com/binwiederhier/ntfy/releases/latest) — accessed 2026-12-16
