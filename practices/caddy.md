---
id: caddy
title: Caddy — the HTTPS server you run
tags: [caddy, https, proxy, admin-api]
kind: tool
category: hosting
status: active
updated: 2026-12-14
when_to_use: Serving sites with Caddy on a machine you run, where the admin API on localhost can load a new config or stop the process
---

## Summary

**Caddy** is the HTTP server you run, with an admin API that loads configuration. The GitHub releases page on 2026-12-14 lists **v2.11.9** (5 November 2026) as latest. A process started with no config is blank. The admin API defaults to `localhost:2019` and the documented calls send no credential ([`caddy-admin-api`](../failure-modes/caddy-admin-api.md)). ACME ([`acme`](acme.md)) is the certificate protocol. Cloudflare Tunnel ([`cloudflare-tunnel`](../practices/cloudflare-tunnel.md)) publishes a local service without opening an inbound port.

## Notes

- **Where to get it.** The download page is `links.get`. It builds a binary from the standard modules plus any extra plugins you select, and it says to choose only plugins you trust. The getting-started page assumes `caddy` is already on the path. A package-manager install may already be running as a service; that page says to stop the service before the tutorial.
- **Admin API.** The default address is `localhost:2019`, limited to localhost. `CADDY_ADMIN` can change it. Some install methods set a different address. The address in the config wins over the environment variable. `POST /load` replaces the active configuration and rolls back if the new one fails. `POST /stop` exits the process. `DELETE /config/` unloads the configuration and leaves the process running. The API page says that if untrusted code runs on the same machine, isolate the process or bind the endpoint to a permissioned Unix socket. A successful change is saved to disk unless that is disabled. `caddy run --resume` loads the last saved config. Two overlapping edits can overwrite each other; `Etag` and `If-Match` are how one request detects that.
- **Config shape.** With no file and no flags, the configuration is empty. A file named `Caddyfile` in the current directory is loaded on `caddy run`. JSON is the native config. A Caddyfile is adapted to JSON, and through the API the only way to load an adapted format is `/load`. 2.11.9 treats two site blocks that share a hostname and disagree on `client_auth` as an error, instead of keeping the first policy and dropping the stricter one.
- **Alternatives.** Cloudflare Tunnel when the origin should stay off the public internet. A Cloud Run service ([`google-cloud-run`](../practices/google-cloud-run.md)) when the workload should scale to zero on Google Cloud. Caddy when the HTTPS listener should stay on a machine you operate and nothing else on that machine should be able to call `localhost:2019`.

## Sources

- [Download Caddy](https://caddyserver.com/download.html) — accessed 2026-12-14
- [Getting started](https://caddyserver.com/docs/getting-started) — accessed 2026-12-14
- [API](https://caddyserver.com/docs/api) — accessed 2026-12-14
- [Caddy v2.11.9](https://github.com/caddyserver/caddy/releases/tag/v2.11.9) — accessed 2026-12-14
