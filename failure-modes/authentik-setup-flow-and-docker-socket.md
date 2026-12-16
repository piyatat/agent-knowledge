---
id: authentik-setup-flow-and-docker-socket
title: authentik let the first visitor set akadmin, or the worker held the Docker socket
tags: [authentik, oidc, bootstrap, docker]
kind: knowledge
status: active
updated: 2026-12-16
when_to_use: An authentik port 9000 still showed initial setup, or a worker container had the host Docker socket mounted
---

## Summary

authentik does not ship a default `akadmin` password. The Compose install tells you to open port **9000** on the server and set that password, so the first visitor who can reach the port becomes the admin. The same file mounts the Docker socket into the worker ([`authentik`](../practices/authentik.md)).

## Notes

- **Initial setup.** After Compose starts, `http://<server>:9000` prompts for the `akadmin` password. Until that flow finishes, there is no password to guess because none has been set. Publishing the port before the password is set hands that step to whoever connects. The troubleshooting page says a stuck initial-setup flow can be bypassed by setting the password from inside the server container, and that path skips the flow.
- **Bootstrap secrets.** `AUTHENTIK_BOOTSTRAP_PASSWORD`, `AUTHENTIK_BOOTSTRAP_PASSWORD_HASH`, and `AUTHENTIK_BOOTSTRAP_TOKEN` are read only on the first startup. The token value is the API key for `akadmin`. The plaintext password option is documented as something to avoid in favor of the hash. Both password forms together are an error. These variables cannot be passed with the file-based secret syntax in Compose, so they sit in the environment. A later restart does not rotate them.
- **Docker socket.** The default Compose mount is the host socket at `/var/run/docker.sock` on the worker, used to deploy outposts. The install page says that has the usual socket risks. Removing the mount means outposts are deployed by hand. A recovery link from the login troubleshooting page grants direct access to whoever has it.
- **What else is easy to miss.** Error reporting is off until enabled. Mounting the host timezone into the containers is documented as breaking OAuth and SAML. The downloaded Compose file keeps the version it was generated with; the releases index can already show a newer line, currently led by **2026.11**.

## Sources

- [Docker Compose installation](https://docs.goauthentik.io/install-config/install/docker-compose/) — accessed 2026-12-16
- [Automated install](https://docs.goauthentik.io/install-config/automated-install/) — accessed 2026-12-16
- [I can't log in to authentik](https://docs.goauthentik.io/troubleshooting/login/) — accessed 2026-12-16
- [Releases](https://docs.goauthentik.io/releases/) — accessed 2026-12-16
