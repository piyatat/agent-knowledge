---
id: kong-gateway
title: Kong Gateway — an HTTP gateway you run, Admin API on loopback
kind: tool
tags: [kong, gateway, http, auth]
status: active
updated: 2026-12-18
when_to_use: Putting HTTP routes on Kong Gateway you run, where the Admin API stays on loopback with no login and the Docker example publishes it on every interface, instead of APISIX
---

## Summary

**Kong Gateway** is an HTTP gateway you run in front of your own services. Proxy traffic defaults to ports **8000** and **8443** on every interface. The Admin API defaults to **127.0.0.1:8001** and **8444**, with no authenticator of its own. Kong Manager defaults to **0.0.0.0:8002**. The Docker Compose example publishes the Admin API and sets it to listen on every interface ([`kong-admin-api-and-manager`](../failure-modes/kong-admin-api-and-manager.md)). Apache APISIX ([`apisix`](../practices/apisix.md)) is the gateway whose Docker example ships a fixed Admin key. Envoy ([`envoy`](../practices/envoy.md)) leaves its admin port off until you set an address.

## Notes

- **Where to get it.** The install page lists Linux packages, Docker, Helm, and Kong Ingress Controller. On 2026-12-18 that page's Linux package row is Enterprise **3.16.0.5**. The open-source GitHub latest release is **3.9.5**. Windows has no native package; the docs say to use Docker. Konnect is the hosted control plane. A traditional node needs PostgreSQL unless it runs DB-less.
- **What listens by default.** `proxy_listen` is `0.0.0.0:8000` and `0.0.0.0:8443`. `admin_listen` is `127.0.0.1:8001` and `127.0.0.1:8444`. The secure-Admin page says the default accepts requests from the local interface and warns against `0.0.0.0:8001`. `enforce_rbac` defaults to `off`. `admin_gui_listen` defaults to `0.0.0.0:8002` and `0.0.0.0:8445`. Status listens on **8007** from version 3.6.
- **The Compose example is wider.** It sets `KONG_ADMIN_LISTEN` to `0.0.0.0:8001` and `0.0.0.0:8444`, publishes **8001**, **8444**, **8002**, and **8445**, and uses Postgres password `kong`. The example Admin GUI password is `handyshake`. That file is the Enterprise image `kong/kong-gateway:3.16.0.5`.
- **How Admin access is usually limited.** Keep `admin_listen` on loopback, or put a firewall in front of it. Proxying the Admin API through a Kong route can add key-auth or another plugin. RBAC can require `Kong-Admin-Token` when enforcement is on.
- **Alternatives.** APISIX when routes live in etcd and the Admin API uses `X-API-KEY`. Traefik ([`traefik`](../practices/traefik.md)) when routes come from labels. Envoy when you want a proxy whose admin interface stays closed until configured.

## Sources

- [Install Kong Gateway](https://developer.konghq.com/gateway/install/) — accessed 2026-12-18
- [Install Kong Gateway using Docker Compose](https://developer.konghq.com/gateway/install/docker/) — accessed 2026-12-18
- [Secure the Admin API](https://developer.konghq.com/gateway/secure-the-admin-api/) — accessed 2026-12-18
- [Kong Gateway ports reference](https://developer.konghq.com/gateway/network/) — accessed 2026-12-18
- [Kong Gateway configuration reference](https://developer.konghq.com/gateway/configuration/) — accessed 2026-12-18
- [Kong/kong 3.9.5](https://github.com/Kong/kong/releases/latest) — accessed 2026-12-18
