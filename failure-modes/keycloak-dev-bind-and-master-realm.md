---
id: keycloak-dev-bind-and-master-realm
title: Keycloak dev mode was reachable on the network, or the app lived in master
tags: [keycloak, dev-mode, realm, oidc]
kind: knowledge
status: active
updated: 2026-12-10
when_to_use: A Keycloak server started for a demo was reachable beyond localhost, or an application client was created in the master realm
---

## Summary

Keycloak ([`keycloak`](../practices/keycloak.md)) development mode is a first-run convenience, not a production configuration. On Windows Subsystem for Linux the zip guide says that mode binds every network address, so the welcome page and the admin console are not limited to the machine that started the server. The master realm is for administering Keycloak. An application registered there shares that administrative tenant.

## Notes

- **Bind address.** The getting-started guide calls out WSL specifically. Development mode there listens on `0.0.0.0`. Another host on the same network can open the server. The guide does not describe that bind for every operating system. Treat a development process on a shared or cloud network as reachable until you have checked the address it actually bound.
- **No default admin.** There is no built-in admin password. The first person who opens the welcome page creates the admin. On a server that is already reachable, that page is an open registration for full admin rights until someone completes it.
- **Production gap.** Before production, the same guide says to move to a database such as PostgreSQL, configure TLS with your own certificates, and replace the admin password with a stronger one. Leaving the development option on skips that list.
- **Master realm.** The server starts with one realm, named master. The guide says to use it only to manage Keycloak, and to create a separate realm for applications and users. A client, a user, or a token exchange configured in master is operating in the realm that administers the server. Standard token exchange stays inside one realm and only exchanges an access token for another client in that realm. A confidential client with the standard token-exchange switch is required for v2. Legacy v1 is a different, deprecated preview and is not the default.

## Sources

- [Getting started with the zip](https://www.keycloak.org/getting-started/getting-started-zip) — accessed 2026-12-10
- [Token exchange](https://www.keycloak.org/securing-apps/token-exchange) — accessed 2026-12-10
- [Downloads](https://www.keycloak.org/downloads) — accessed 2026-12-10
