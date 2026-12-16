---
id: apisix
title: Apache APISIX — an HTTP gateway you run, with a published Admin API
kind: tool
tags: [apisix, gateway, http, auth]
status: active
updated: 2026-12-16
when_to_use: Putting HTTP routes on Apache APISIX you run, where the Docker example publishes Admin port 9180 with a fixed key and opens etcd with no authentication, instead of Envoy
---

## Summary

**Apache APISIX** is an HTTP gateway you run in front of your own services. Routes are stored in etcd in the usual deployment, and an Admin API on port **9180** can create or change them. The Docker example the install guide points at publishes that Admin API, a control port, metrics, and etcd, and it ships a fixed Admin key. Envoy ([`envoy`](../practices/envoy.md)) is the proxy whose admin port stays off until you set an address. Traefik ([`traefik`](../practices/traefik.md)) is the label-based router.

## Notes

- **Where to get it.** The install guide lists Docker Compose, Helm, RPM, DEB, and a source build. Linux is the production platform. From APISIX **3.14.0**, RPM packages are built on UBI 9. The example Compose file defaults the image tag to `3.21.0-debian`.
- **What the Docker example opens.** It publishes **9180** (Admin API), **9080** (data plane), **9091** (Prometheus export), **9443**, and **9092** (control API). The bundled etcd image sets authentication off and publishes **2379**. The example config sets `allow_admin` to `0.0.0.0/0`, turns the control API on at `0.0.0.0:9092`, and exports metrics at `0.0.0.0:9091`. The install guide says that example is not safe on a shared network: bind those ports to loopback or drop the host mappings, and replace the example keys.
- **The example keys.** The Admin key in that config is `edd1c9f034335f136f87ad84b625c8f1` (role `admin`, read and write). The viewer key is `4054f7cf07e344346cd3f287985e76a2` (read only). Send the key in the `X-API-KEY` header. The Admin API does not take its protection from the data-plane rate-limit plugins.
- **A package install is different.** The config example in the APISIX repository leaves the admin key empty, requires a key by default, and listens on `0.0.0.0:9180` with `allow_admin` of `127.0.0.0/24`. An empty key on the admin role is generated at start and written back into the config file. If `allow_admin` is omitted, any address is allowed. A missing or unknown key does not match a request while key checks are on.
- **etcd.** Traditional and decoupled modes store config in etcd. The install guide says the bundled etcd is an isolated example, not a production store, and that a networked etcd needs authentication, TLS, and network isolation. Standalone file mode does not use etcd. See etcd ([`etcd`](../practices/etcd.md)).

## Sources

- [APISIX installation](https://apisix.apache.org/docs/apisix/installation-guide/) — accessed 2026-12-16
- [APISIX Admin API](https://apisix.apache.org/docs/apisix/admin-api/) — accessed 2026-12-16
- [APISIX Docker example config](https://github.com/apache/apisix-docker/blob/master/example/apisix_conf/config.yaml) — accessed 2026-12-16
- [APISIX Docker Compose example](https://github.com/apache/apisix-docker/blob/master/example/docker-compose.yml) — accessed 2026-12-16
