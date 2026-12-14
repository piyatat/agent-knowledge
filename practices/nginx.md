---
id: nginx
title: nginx — the HTTP server you run
tags: [nginx, http, proxy, hosting]
kind: tool
category: hosting
status: active
updated: 2026-12-14
when_to_use: Serving HTTP with nginx on a machine you run, where the stock config listens on port 80 with no login and error pages include the version
---

## Summary

**nginx** is the HTTP server from F5. The download page on 2026-12-14 lists mainline **1.31.11** and stable **1.30.9**, plus older legacy tarballs, Windows builds, and pre-built Linux packages. The config that ships with 1.31.11 listens on port **80** for `localhost`, serves a static `html` directory, and has no authentication directive turned on. `server_tokens` defaults to **on**, so error pages and the `Server` header include the version ([`nginx-version-header-and-open-port`](../failure-modes/nginx-version-header-and-open-port.md)). Caddy ([`caddy`](../practices/caddy.md)) is the other server you run, with an admin API on localhost. Traefik ([`traefik`](../practices/traefik.md)) routes containers from labels.

## Notes

- **Where to get it.** The download page is `links.get`. It separates mainline from stable and links Linux packages for both. The beginner's guide says the configuration file is `nginx.conf` in `/usr/local/nginx/conf`, `/etc/nginx`, or `/usr/local/etc/nginx`.
- **What the stock file does.** In the 1.31.11 `conf/nginx.conf`, `worker_processes` is 1 and the `user` line is commented out. The one active `server` block is `listen 80` and `server_name localhost`. `location /` uses `root html`. The PHP, HTTPS, and `.htaccess` blocks in that file are comments. The beginner's guide says that when `listen` is omitted, the standard port is **80**.
- **Version header.** `server_tokens` defaults to `on`. Error pages and the `Server` response header then include the nginx version. The directive also accepts `off`, `build`, or, on a commercial subscription from 1.9.13, an explicit string. The stock file does not set it, so the default applies.
- **Alternatives.** Caddy when the admin API and automatic HTTPS should stay on a machine you operate. Traefik when Docker or Kubernetes labels should create the routes. nginx when the listener is this server and the stock site on port 80 has been replaced before the port is reachable.

## Sources

- [Download nginx](https://nginx.org/en/download.html) — accessed 2026-12-14
- [Beginner's guide](https://nginx.org/en/docs/beginners_guide.html) — accessed 2026-12-14
- [ngx_http_core_module](https://nginx.org/en/docs/http/ngx_http_core_module.html) — accessed 2026-12-14
- [nginx.conf (1.31.11)](https://github.com/nginx/nginx/blob/release-1.31.11/conf/nginx.conf) — accessed 2026-12-14
