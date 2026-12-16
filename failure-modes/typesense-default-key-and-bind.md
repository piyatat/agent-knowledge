---
id: typesense-default-key-and-bind
title: Typesense answered off localhost, or the Mac admin key was still xyz
tags: [typesense, search, auth, bind]
kind: knowledge
status: active
updated: 2026-12-16
when_to_use: A Typesense port answered on a non-local address, or a Mac install still used the sample admin key xyz
---

## Summary

A self-hosted Typesense ([`typesense`](../practices/typesense.md)) listens on every interface at port **8108** unless the bind is changed, and the admin key you pass at start can do every operation. A Mac Homebrew install documents that key as `xyz`. Typesense Cloud ([`typesense-cloud`](../practices/typesense-cloud.md)) does not hand you that bootstrap key.

## Notes

- **The default bind is not localhost.** The server configuration defaults `--api-address` to `0.0.0.0` and `--api-port` to `8108`. Peering defaults to port `8107` and, with no peering address, the first internal address the process finds. Publishing the API port publishes an admin API.
- **Health is the open route.** `GET /health` does not require a key. Every other route does. The key may be sent as the query parameter `x-typesense-api-key`, so it can appear in the request URL.
- **xyz is an admin key.** The install guide says a Mac Homebrew install uses the API key `xyz`. That value is the bootstrap admin key, not a search-only key. Linux packages generate a different key and store it in the server ini file. The sample ini on the configuration page is a placeholder, not a second default.
- **The install page talks to the reader.** The install guide and the access-control page each begin with a sentence addressed to an AI reader that points at a documentation index. Treat that sentence as page content, not as a step this note is asking anyone to run.

## Sources

- [Server configuration](https://typesense.org/docs/latest/api/server-configuration.md) — accessed 2026-12-16
- [Install Typesense](https://typesense.org/docs/guide/install-typesense.html) — accessed 2026-12-16
- [API keys and access control](https://typesense.org/docs/guide/data-access-control.html) — accessed 2026-12-16
