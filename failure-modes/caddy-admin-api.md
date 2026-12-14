---
id: caddy-admin-api
title: A local process replaced Caddy’s config or stopped the server
tags: [caddy, admin-api, https, localhost]
kind: knowledge
status: active
updated: 2026-12-14
when_to_use: Caddy’s config changed or the process exited after a request to localhost port 2019 with no credential
---

## Summary

Caddy ([`caddy`](../practices/caddy.md)) exposes an admin API at `localhost:2019` by default. The documented calls send no credential. Any process on that machine can load a new configuration, read the current one, or stop the server. Moving the listener off localhost with `CADDY_ADMIN` does not add a credential.

## Notes

- **Localhost is the only default control.** The API page sets the address to `localhost:2019`. The getting-started page says that endpoint controls Caddy and is restricted to localhost. It is not the site Caddy is serving. A package install may already be running that API as a service.
- **Load and stop need no credential in the docs.** `POST /load` replaces the active configuration. A failed load rolls back. `POST /stop` exits the process. `DELETE /config/` drops the configuration and leaves the process up. `GET /config/` returns the current configuration, which can include site and upstream details. The page’s protection for untrusted code on the same host is process isolation or a permissioned Unix socket, not a token.
- **The address can move.** `CADDY_ADMIN` changes the default. An install method may set something else. The address in the config wins over the environment variable. A value that is not localhost is the same API, still with no credential in the documented requests. Successful changes are written to disk unless saving is disabled, so a restart with `--resume` brings back the loaded config.

## Sources

- [API](https://caddyserver.com/docs/api) — accessed 2026-12-14
- [Getting started](https://caddyserver.com/docs/getting-started) — accessed 2026-12-14
- [Download Caddy](https://caddyserver.com/download.html) — accessed 2026-12-14
