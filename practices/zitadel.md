---
id: zitadel
title: ZITADEL — an identity server you run, with a known first admin password
kind: tool
tags: [zitadel, oidc, identity, self-hosted]
status: active
updated: 2026-12-18
when_to_use: Running your own OIDC server with ZITADEL, where the first instance creates zitadel-admin with a published password, instead of Keycloak or authentik
---

## Summary

**ZITADEL** is an identity server you run, with OpenID Connect and a management console. The latest GitHub release on 2026-12-18 is **v4.22.1**. The Linux binary guide says it does not cover ZITADEL 4 and points at Docker instead. A first start creates `zitadel-admin` with a published password ([`zitadel-default-admin-password`](../failure-modes/zitadel-default-admin-password.md)). Keycloak ([`keycloak`](../practices/keycloak.md)) has no default admin user. authentik ([`authentik`](../practices/authentik.md)) lets the first visitor set `akadmin`.

## Notes

- **Where to get it.** The Compose guide is the current self-host path for ZITADEL 4. It needs Docker Engine 24 or newer and at least 2 GB of RAM. The stack in that guide is Traefik, the ZITADEL API, the Login UI, and PostgreSQL. The console needs end-to-end HTTP/2.
- **Listen address.** The configuration defaults listen on port **8080**. `ExternalSecure` defaults to false. The Compose quickstart publishes `8080` and tells you to open `http://localhost:8080`. If `ZITADEL_DOMAIN`, the external port, and `ExternalSecure` do not match the public URL, the server returns "Instance not found."
- **First admin.** The Compose and Linux guides both log in as `zitadel-admin@zitadel.localhost` with password `Password1!`. That password is the default until you set `ZITADEL_FIRSTINSTANCE_ORG_HUMAN_PASSWORD` before the first start. The password must be at least 8 characters and include upper case, lower case, a number, and a symbol. `ZITADEL_FIRSTINSTANCE_*` values apply only on the first start.
- **Secrets that cannot be rotated in place.** The masterkey must be exactly 32 characters and encrypts data at rest. Changing it after initialization loses access to that data. The Compose guide also asks for a Login UI session cookie secret of at least 32 characters, and for database passwords you generate yourself. The example Postgres password in the sample config is `postgres`.
- **Alternatives.** Keycloak when you want realms and a first admin created on the welcome page. authentik when the first visitor to port 9000 should set the admin password. Clerk ([`clerk`](../practices/clerk.md)) or Auth0 ([`auth0`](../practices/auth0.md)) when the identity server should be hosted.

## Sources

- [Set up ZITADEL with Docker Compose](https://zitadel.com/docs/self-hosting/deploy/compose) — accessed 2026-12-18
- [Install ZITADEL on Linux](https://zitadel.com/docs/self-hosting/deploy/linux) — accessed 2026-12-18
- [Self-hosted configuration](https://zitadel.com/docs/self-hosting/manage/configure/configure) — accessed 2026-12-18
- [zitadel v4.22.1](https://github.com/zitadel/zitadel/releases/latest) — accessed 2026-12-18
