---
id: nginx-version-header-and-open-port
title: nginx advertised its version, or port 80 served the stock site
tags: [nginx, http, headers, hosting]
kind: knowledge
status: active
updated: 2026-12-14
when_to_use: An nginx response included the version, or port 80 served the stock site with no login
---

## Summary

A fresh nginx ([`nginx`](../practices/nginx.md)) from the 1.31.11 tree answers on port 80 with the sample `html` site and no authentication directive enabled. `server_tokens` defaults to on, so the version is on error pages and in the `Server` header. That is the file you get before anyone writes a site block.

## Notes

- **Port 80 is the stock listener.** `conf/nginx.conf` for 1.31.11 sets `listen 80` and `server_name localhost`. The PHP, HTTPS, and deny rules in that file are comments. The beginner's guide says an omitted `listen` is still the standard port 80.
- **The version is on by default.** `server_tokens on` is the module default. The stock file does not override it. `off` stops the version on error pages and in the `Server` header. A commercial build can set the header to a string instead.
- **The sample site is the whole server.** `location /` uses `root html`. Until that block is replaced, anyone who can open the port gets that tree.

## Sources

- [nginx.conf (1.31.11)](https://github.com/nginx/nginx/blob/release-1.31.11/conf/nginx.conf) — accessed 2026-12-14
- [ngx_http_core_module](https://nginx.org/en/docs/http/ngx_http_core_module.html) — accessed 2026-12-14
- [Beginner's guide](https://nginx.org/en/docs/beginners_guide.html) — accessed 2026-12-14
