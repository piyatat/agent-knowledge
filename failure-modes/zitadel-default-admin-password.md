---
id: zitadel-default-admin-password
title: A new ZITADEL instance accepted the published admin password
kind: knowledge
tags: [zitadel, auth, identity, defaults]
status: active
updated: 2026-12-18
when_to_use: A fresh ZITADEL console accepted zitadel-admin with the published password, or the Linux guide was used for ZITADEL 4
---

## Summary

ZITADEL ([`zitadel`](../practices/zitadel.md)) creates a first admin on setup. The official Compose and Linux guides both sign in as `zitadel-admin@zitadel.localhost` with a published password. Anyone who can reach port 8080 before that password is changed can open the console.

## Notes

- **The published login.** Both guides use `Password1!` for `zitadel-admin`. Override it before the first start with `ZITADEL_FIRSTINSTANCE_ORG_HUMAN_PASSWORD`. A value that fails the default complexity rule stops setup. After the first start, change the password in the console; the first-instance variables are ignored.
- **Port 8080 is the default listen port.** The configuration defaults set `Port` to 8080 and `ExternalSecure` to false. The Compose quickstart publishes that port. Treat an instance that still has the published password as open to whoever can reach it.
- **ZITADEL 4 is not the Linux binary guide.** That guide says it does not work for the updated ZITADEL 4 and points at Docker. The latest release on 2026-12-18 is v4.22.1. Following the older binary steps on a v4 download is the wrong install path.
- **The masterkey is not a login, and it is permanent.** It must be 32 characters. After initialization, a new masterkey cannot decrypt the old data. The sample Postgres password `postgres` is a second default on the example config.

## Sources

- [Set up ZITADEL with Docker Compose](https://zitadel.com/docs/self-hosting/deploy/compose) — accessed 2026-12-18
- [Install ZITADEL on Linux](https://zitadel.com/docs/self-hosting/deploy/linux) — accessed 2026-12-18
- [Self-hosted configuration](https://zitadel.com/docs/self-hosting/manage/configure/configure) — accessed 2026-12-18
- [zitadel v4.22.1](https://github.com/zitadel/zitadel/releases/latest) — accessed 2026-12-18
