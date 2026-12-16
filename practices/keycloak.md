---
id: keycloak
title: Keycloak — self-hosted OpenID Connect and SAML server
tags: [keycloak, oidc, saml, realms]
kind: tool
status: active
updated: 2026-12-10
when_to_use: Running your own OpenID Connect or SAML server with Keycloak, instead of a hosted auth vendor, and keeping apps out of the master realm
---

## Summary

**Keycloak** is the CNCF identity server you run yourself. The downloads page, checked on 2026-12-10, offers server **26.8.2** (Quarkus distribution, container image, and operator). The zip getting-started guide requires **OpenJDK 25** and walks through development mode. There is no default admin user. The first admin is created on the welcome page after the server is up. Apps belong in their own realm. The built-in **master** realm is only for managing Keycloak. Better Auth ([`better-auth`](../practices/better-auth.md)) is a TypeScript library inside the app. authentik ([`authentik`](../practices/authentik.md)) is another server you run, where the first visitor to port 9000 sets `akadmin`. Clerk ([`clerk`](../practices/clerk.md)) and Auth0 ([`auth0`](../practices/auth0.md)) are hosted vendors. Development mode on WSL is reachable from the network ([`keycloak-dev-bind-and-master-realm`](../failure-modes/keycloak-dev-bind-and-master-realm.md)).

## Notes

- **Get it.** The downloads page is the server distribution, not a hosted sign-up. Client adapter and client-library versions on that same page are not the server version. The JavaScript adapter line is 26.2.5 and the admin client, authorization client, and policy enforcer lines are 26.0.13, next to server 26.8.2. Do not assume one version number covers the zip and the clients.
- **Development mode.** The zip guide starts the server with the development option so themes and first-time setup have convenient defaults. On Windows Subsystem for Linux, that mode binds all network addresses (`0.0.0.0`), so other machines on the network can reach it. The guide's production checklist is a production database such as PostgreSQL, your own TLS certificates, and a stronger admin password. Development mode is not that configuration.
- **Realms and clients.** A realm is a tenant. Create one for applications. Users, clients, and login settings live there. The sample client in the guide is OpenID Connect with the standard flow, an explicit redirect URI, and a web origin. A redirect of `*` is not what that guide sets.
- **Token exchange.** Standard token exchange (v2) is the supported feature and is on by default at the server, but the client that sends the exchange still needs the Standard token exchange switch, and that client must be confidential. It exchanges an existing Keycloak access token for a token aimed at another client in the same realm. The subject token type for that flow is an access token. Legacy token exchange (v1) is preview, deprecated, and off by default. It covers external tokens and impersonation, and it needs fine-grained admin permissions v1 because v2 does not carry token-exchange permissions. Prefer v2 unless you still need one of those legacy cases.

## Sources

- [Keycloak](https://www.keycloak.org/) — accessed 2026-12-10
- [Downloads](https://www.keycloak.org/downloads) — accessed 2026-12-10
- [Getting started with the zip](https://www.keycloak.org/getting-started/getting-started-zip) — accessed 2026-12-10
- [Token exchange](https://www.keycloak.org/securing-apps/token-exchange) — accessed 2026-12-10
