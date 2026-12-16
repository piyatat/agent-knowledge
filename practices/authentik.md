---
id: authentik
title: authentik — an identity server you run, open until akadmin has a password
tags: [authentik, oidc, saml, identity]
kind: tool
category: auth-identity
status: active
updated: 2026-12-16
when_to_use: Running your own OIDC or SAML server with authentik, where the first visitor to port 9000 sets the akadmin password and the worker mounts the Docker socket, instead of Keycloak
---

## Summary

**authentik** is the identity server from Authentik Security that you run. The releases index leads with **2026.11**. The Compose install is for a test or a small production host. Until someone finishes initial setup, the default user `akadmin` has no password, and the page tells you to open port **9000** on the server ([`authentik-setup-flow-and-docker-socket`](../failure-modes/authentik-setup-flow-and-docker-socket.md)). Keycloak ([`keycloak`](../practices/keycloak.md)) is the other identity server in this directory. Clerk ([`clerk`](../practices/clerk.md)) is hosted.

## Notes

- **Where to get it.** The Compose install page is `links.get`. It is the page that tells you how to obtain the Compose file. That file pins the version that was current when it was downloaded, so a later release needs a new file. This note does not repeat the download. The releases index is the version list. A hosted sign-up is not this product.
- **What the first start exposes.** HTTP listens inside the stack on port **9000** and HTTPS on **9443**. The install page says to open `http://<server>:9000` and set a password for `akadmin`. That flow is how the first admin is created. There is no documented default password on that page. A bootstrap password, a bootstrap password hash, or a bootstrap token is read only on the first startup, and only on the worker. The token string you set is an API credential for `akadmin`. Setting both the plaintext password and the hash is an error. The hash has to be the full output of that version's password-hash command. Automated install also requires the public base URL, or it fails.
- **Docker socket.** The default Compose file mounts the host Docker socket into the worker so authentik can deploy outposts. The same page says that mount has the usual risks and that a socket proxy, or removing the mount and deploying outposts yourself, is the alternative.
- **Other switches.** Error reporting stays off unless the error-reporting setting is turned on. The server expects UTC. The install page says not to mount the host timezone files into the containers, because that breaks OAuth and SAML. A recovery key, described on the login troubleshooting page, gives whoever holds the link direct access to the instance. PostgreSQL passwords longer than **99** characters are rejected.
- **Alternatives.** Keycloak ([`keycloak`](../practices/keycloak.md)) when the server should be that project and apps must stay out of the master realm. Better Auth ([`better-auth`](../practices/better-auth.md)) when sign-in should be a library inside a TypeScript app. Clerk ([`clerk`](../practices/clerk.md)) or WorkOS ([`workos`](../practices/workos.md)) when the identity service should be hosted.
- **Caveats.** Bootstrap values do not apply again on a later restart. Changing `akadmin` after the first start is a different path. The Compose file you already downloaded does not move to **2026.11** by itself.

## Sources

- [authentik](https://goauthentik.io/) — accessed 2026-12-16
- [Docker Compose installation](https://docs.goauthentik.io/install-config/install/docker-compose/) — accessed 2026-12-16
- [Automated install](https://docs.goauthentik.io/install-config/automated-install/) — accessed 2026-12-16
- [Releases](https://docs.goauthentik.io/releases/) — accessed 2026-12-16
- [I can't log in to authentik](https://docs.goauthentik.io/troubleshooting/login/) — accessed 2026-12-16
