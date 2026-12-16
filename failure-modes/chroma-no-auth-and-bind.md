---
id: chroma-no-auth-and-bind
title: Chroma answered with no login, or the bind was every interface
tags: [chroma, vectors, auth, bind]
kind: knowledge
status: active
updated: 2026-12-16
when_to_use: A Chroma server accepted a client with no token, or a container was reachable on port 8000 from another machine
---

## Summary

Chroma ([`chroma`](../practices/chroma.md)) stopped shipping built-in authentication in **v1.0.0**. The CLI run command still defaults to localhost, but the server configuration defaults the listen address to every interface on port **8000**. Chroma Cloud ([`chroma-cloud`](../practices/chroma-cloud.md)) is a different deployment.

## Notes

- **Auth variables from older guides do nothing on a current server.** The configuration page says v1.0.0 no longer ships built-in authentication implementations and lists the old `CHROMA_SERVER_AUTHN_*` variables as historical. A process that is up and answering is not waiting for a token those variables used to require.
- **The CLI and the server config do not bind the same way.** `chroma run` defaults the host to `localhost` and the port to `8000`. `CHROMA_LISTEN_ADDRESS` defaults to `0.0.0.0` with the same port. A Docker publish of port 8000 follows the server default, not the CLI default.
- **Reset stays off.** `CHROMA_ALLOW_RESET` defaults to false. The payload cap defaults to 40 MiB. Those limits are not a login.

## Sources

- [Chroma configuration](https://docs.trychroma.com/reference/server-env-vars) — accessed 2026-12-16
- [Chroma migration](https://docs.trychroma.com/docs/overview/migration) — accessed 2026-12-16
- [Run a Chroma server](https://docs.trychroma.com/docs/cli/run) — accessed 2026-12-16
