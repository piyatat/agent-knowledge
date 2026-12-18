---
id: authelia
title: Authelia — a login portal you run in front of a reverse proxy
kind: tool
tags: [authelia, oidc, proxy, self-hosted]
status: active
updated: 2026-12-18
when_to_use: Putting Authelia in front of apps behind a reverse proxy, where the portal must be HTTPS and the lite bundle’s sample user password is authelia, instead of Keycloak or authentik
---

## Summary

**Authelia** is an authentication and authorization server you run, usually in front of a reverse proxy. It can do forwarded authentication with a session cookie, or act as an OpenID Connect provider. The latest GitHub release on 2026-12-18 is **v4.39.28**. The process itself listens for plain HTTP unless you set a TLS key and certificate. The get-started guide says Authelia must be served over HTTPS, including for testing. The lite Compose bundle ships a sample user whose password is `authelia` ([`authelia-https-and-lite-password`](../failure-modes/authelia-https-and-lite-password.md)). Keycloak ([`keycloak`](../practices/keycloak.md)), authentik ([`authentik`](../practices/authentik.md)), and ZITADEL ([`zitadel`](../practices/zitadel.md)) are identity servers with their own consoles. Authelia is the proxy gate.

## Notes

- **Where to get it.** The Docker page lists the images `authelia/authelia` and `ghcr.io/authelia/authelia`. Configuration is a YAML file, not a web installer. The first start can write `config.template.yml`. There is no default admin created by a setup wizard.
- **Listen address.** The server `address` default is `tcp://:9091/`, which listens on every interface on port **9091**. TLS on the process is off until both a key and a certificate are set. The docs say Authelia typically listens unencrypted and expects TLS at the proxy. Forwarded authentication also requires the protected apps to use `https` or `wss`, because the session is a cookie.
- **Access control.** `access_control.default_policy` defaults to **deny**. A request that matches no rule is denied. The get-started example starts with `default_policy: deny` and a `one_factor` rule. `bypass` skips authentication for matching requests.
- **Users and secrets.** The file backend reads users from a path you set. The lite bundle tells you to edit `users_database.yml` and change the `authelia` user or its password. The Docker standalone example expects secret files for the JWT secret, the session secret, the storage password, and the storage encryption key. The file notifier can write messages to a local file; the docs recommend SMTP for production.
- **Health.** `/api/health` answers 200 whenever the server accepts requests and does not require authentication. The verbose health endpoint is off by default. Turning on `detailed` can put connection strings and directory base DNs in that unauthenticated response.
- **Alternatives.** Keycloak or authentik when the job is an identity server with realms or a first-run admin flow. ZITADEL when the first instance creates a published admin password. Clerk ([`clerk`](../practices/clerk.md)) or Auth0 ([`auth0`](../practices/auth0.md)) when sign-in should be hosted.

## Sources

- [Authelia get started](https://www.authelia.com/integration/prologue/get-started/) — accessed 2026-12-18
- [Authelia Docker](https://www.authelia.com/integration/deployment/docker/) — accessed 2026-12-18
- [Authelia server configuration](https://www.authelia.com/configuration/miscellaneous/server/) — accessed 2026-12-18
- [Authelia access control](https://www.authelia.com/configuration/security/access-control/) — accessed 2026-12-18
- [Authelia file backend](https://www.authelia.com/configuration/first-factor/file/) — accessed 2026-12-18
- [Authelia configuration prologue](https://www.authelia.com/configuration/prologue/introduction/) — accessed 2026-12-18
- [authelia v4.39.28](https://github.com/authelia/authelia/releases/latest) — accessed 2026-12-18
