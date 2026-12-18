---
id: kong-admin-api-and-manager
title: Kong Admin API or Manager was reachable with no login
kind: knowledge
tags: [kong, admin, gateway, auth]
status: active
updated: 2026-12-18
when_to_use: A Kong Admin API on port 8001 accepted a request from another host, or Kong Manager on 8002 was open with no login
---

## Summary

Kong Gateway ([`kong-gateway`](../practices/kong-gateway.md)) protects the Admin API by binding it to loopback, not by requiring a password. Kong Manager listens on every interface by default. The Docker Compose example publishes both and moves the Admin API onto every interface.

## Notes

- **Default Admin bind is loopback.** `admin_listen` defaults to `127.0.0.1:8001` and `127.0.0.1:8444`. The secure-Admin page says that default is the local interface, and that binding `0.0.0.0:8001` can expose full control of the gateway. `enforce_rbac` defaults to off, so a reachable Admin API does not ask for `Kong-Admin-Token`.
- **The Compose example undoes that bind.** It sets Admin listen addresses to `0.0.0.0` and publishes 8001 and 8444 on the host. It also publishes Kong Manager on 8002 and 8445. The sample database password is `kong`. The sample GUI password is `handyshake`.
- **Manager is not loopback even in the default config.** `admin_gui_listen` defaults to `0.0.0.0:8002` and `0.0.0.0:8445`. A host firewall is what keeps that port private unless Manager authentication is configured.
- **Proxy ports are meant to be public.** `proxy_listen` defaults to `0.0.0.0:8000` and `0.0.0.0:8443`. Those ports forward consumer traffic. They are a different surface from Admin and Manager.

## Sources

- [Secure the Admin API](https://developer.konghq.com/gateway/secure-the-admin-api/) — accessed 2026-12-18
- [Kong Gateway ports reference](https://developer.konghq.com/gateway/network/) — accessed 2026-12-18
- [Kong Gateway configuration reference](https://developer.konghq.com/gateway/configuration/) — accessed 2026-12-18
- [Install Kong Gateway using Docker Compose](https://developer.konghq.com/gateway/install/docker/) — accessed 2026-12-18
