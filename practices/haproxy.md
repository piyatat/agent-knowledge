---
id: haproxy
title: HAProxy — the TCP and HTTP load balancer you run
tags: [haproxy, proxy, load-balancer, hosting]
kind: tool
category: hosting
status: active
updated: 2026-12-14
when_to_use: Load-balancing TCP or HTTP with HAProxy, where the stats page defaults to no login, instead of a web server such as nginx or a label-based router
---

## Summary

**HAProxy** balances TCP and HTTP. On 2026-12-14 the project site lists stable **3.5.0** (released 2 December 2026, supported through 2028 Q1) and LTS **3.4.9**. Even-numbered branches are the long-term lines, about five years. The 3.5 configuration manual says `stats enable` publishes statistics with built-in defaults: path `/haproxy?stats`, realm "HAProxy Statistics", **no authentication**, and no scope restriction ([`haproxy-stats-no-auth`](../failure-modes/haproxy-stats-no-auth.md)). nginx ([`nginx`](../practices/nginx.md)) is a web server. Caddy ([`caddy`](../practices/caddy.md)) is the HTTPS server with an admin API. Traefik ([`traefik`](../practices/traefik.md)) builds routes from container labels.

## Notes

- **Where to get it.** The 3.5 source directory is `links.get`. The project site is the version table: 3.5 is the current stable branch, 3.4 is the current LTS, and 3.1 is already unmaintained. Odd-numbered branches are the shorter stable lines.
- **Stats page.** `stats enable` is enough to turn the page on. The manual lists those defaults and says to set the other values rather than rely on them. `stats auth` adds a username and password; more than one line is more than one account. `stats hide-version` keeps the version off that page. The stats socket, separate from the HTTP page, defaults to 10 concurrent connections and a 10 second timeout.
- **Alternatives.** nginx when the job is serving a site. Caddy when automatic HTTPS and the admin API are the point. Traefik when Docker or Kubernetes labels should create the routes. HAProxy when the process should balance TCP or HTTP and the stats page has a login before anyone can open it.

## Sources

- [HAProxy](https://www.haproxy.org/) — accessed 2026-12-14
- [HAProxy 3.5 source directory](https://www.haproxy.org/download/3.5/src/) — accessed 2026-12-14
- [HAProxy 3.5 configuration manual](https://docs.haproxy.org/3.5/configuration.html) — accessed 2026-12-14
