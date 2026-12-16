---
id: chroma
title: Chroma — a vector server you run, with no built-in login
tags: [chroma, vectors, auth, self-hosted]
kind: tool
category: vector-retrieval
status: active
updated: 2026-12-16
when_to_use: Running a Chroma server yourself, where the server config binds every interface and version 1.0 removed built-in login, instead of Chroma Cloud
---

## Summary

**Chroma** is a vector store you can run as a server or inside a process. GitHub's latest release tag is **1.5.9** (5 May 2026). Since **v1.0.0** (1 March 2025) the server does not ship a built-in login. The server configuration defaults the listen address to **0.0.0.0** and the port to **8000** ([`chroma-no-auth-and-bind`](../failure-modes/chroma-no-auth-and-bind.md)). Chroma Cloud ([`chroma-cloud`](../practices/chroma-cloud.md)) is the hosted database.

## Notes

- **Where to get it.** The CLI run page is `links.get`. It assumes the `chroma` command is already available and does not name 1.5.9. This note does not repeat an install command.
- **Two different binds.** `chroma run` defaults the host to `localhost` and the port to `8000`, and it stores data in a `chroma` directory unless you pass a path. The self-hosted server environment defaults `CHROMA_LISTEN_ADDRESS` to `0.0.0.0` and `CHROMA_PORT` to `8000`. A container or a config that follows those environment defaults is not the CLI's loopback default.
- **No built-in login.** The migration log for v1.0.0 says Chroma no longer provides built-in authentication implementations. The configuration page lists the older auth environment variables as historical. `CHROMA_ALLOW_RESET` defaults to false. The maximum payload defaults to 40 MiB. The persist path defaults to `./chroma` in the frontend config; container docs say to mount `/data`. The v1.0.0 migration changed the image's data directory from `/chroma/chroma` to `/data`.
- **Alternatives.** Chroma Cloud when the index should be serverless and billed per write and per query. Qdrant ([`qdrant`](../practices/qdrant.md)) when you want an API key on the server you run. LanceDB ([`lancedb`](../practices/lancedb.md)) when the vectors should stay inside the agent process with no server port.

## Sources

- [Run a Chroma server](https://docs.trychroma.com/docs/cli/run) — accessed 2026-12-16
- [Chroma configuration](https://docs.trychroma.com/reference/server-env-vars) — accessed 2026-12-16
- [Chroma migration](https://docs.trychroma.com/docs/overview/migration) — accessed 2026-12-16
- [Chroma 1.5.9](https://github.com/chroma-core/chroma/releases/latest) — accessed 2026-12-16
