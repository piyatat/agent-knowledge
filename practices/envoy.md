---
id: envoy
title: Envoy — the HTTP proxy you run
tags: [envoy, proxy, load-balancer, hosting]
kind: tool
category: hosting
status: active
updated: 2026-12-15
when_to_use: Routing HTTP with Envoy, where the admin server stays off until an address is set and then has no login, instead of HAProxy or a label-based router
---

## Summary

**Envoy** is an L7 proxy. The project home page says **1.40.2** is the current release. The admin server does not start unless the bootstrap sets an address. Once it does, that listener has no authenticator, and an empty `allow_paths` list exposes every admin path, including shutdown ([`envoy-admin-no-auth`](../failure-modes/envoy-admin-no-auth.md)). HAProxy ([`haproxy`](../practices/haproxy.md)) is the TCP and HTTP balancer whose stats page is the comparable footgun. Traefik ([`traefik`](../practices/traefik.md)) builds routes from container labels. nginx ([`nginx`](../practices/nginx.md)) is a web server. Consul ([`consul`](../practices/consul.md)) is the catalog that can sit in front of Envoy sidecars.

## Notes

- **Where to get it.** `links.get` is the 1.40.2 install page, which names Docker image tags `envoyproxy/envoy:v1.40.2` and `envoyproxy/envoy:distroless-v1.40.2`, plus a Homebrew formula. It says the apt repository at apt.envoyproxy.io is not maintained, and points at GitHub releases for a static binary. The unversioned docs path `latest` is the development branch (the page title was 1.41.0-dev). The install example on that page pulls a main-branch image. The tag table on the same page lists the stable image as `envoyproxy/envoy:v1.40-latest`. This note does not repeat those commands.
- **Admin listener.** The bootstrap says that if `admin.address` is unset, Envoy does not start an administration server. The operations page says the interface can shut the process down and can expose stats, cluster names, and certificate details, and that it is not authenticated. The example bind is **127.0.0.1:9901**. Mutations must be HTTP POST. A mutation sent as GET does nothing and returns **400**. If `allow_paths` is unset, every admin path is open. If it is set, other paths return **403**.
- **Alternatives.** HAProxy when the stats page and TCP balancing are the point. Traefik when labels should create the routes. nginx when the process should serve a site. Consul when the job is the service catalog rather than the proxy.

## Sources

- [Envoy](https://www.envoyproxy.io/) — accessed 2026-12-15
- [Installing Envoy 1.40.2](https://www.envoyproxy.io/docs/envoy/v1.40.2/start/install) — accessed 2026-12-15
- [Installing Envoy (latest docs)](https://www.envoyproxy.io/docs/envoy/latest/start/install) — accessed 2026-12-15
- [Administration interface (1.40.2)](https://www.envoyproxy.io/docs/envoy/v1.40.2/operations/admin) — accessed 2026-12-15
- [Bootstrap admin address (1.40.2)](https://www.envoyproxy.io/docs/envoy/v1.40.2/api-v3/config/bootstrap/v3/bootstrap.proto.html) — accessed 2026-12-15
