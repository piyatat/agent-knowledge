---
id: traefik
title: Traefik — the router for containers and Kubernetes
tags: [traefik, proxy, docker, kubernetes]
kind: tool
category: hosting
status: active
updated: 2026-12-14
when_to_use: Routing containers with Traefik, where the Docker quick start publishes the API on port 8080 with no login and mounts the Docker socket
---

## Summary

**Traefik** is the HTTP router from Traefik Labs. GitHub lists **v3.8.2** (10 December 2026) as the latest release. The API and dashboard are off until `api` is enabled, and `api.insecure` defaults to false. The Docker quick start is a different shape: image `traefik:v3.8`, `--api.insecure=true`, ports **80** and **8080** published, and the Docker socket mounted. That dashboard has no login ([`traefik-insecure-api-and-docker-socket`](../failure-modes/traefik-insecure-api-and-docker-socket.md)). nginx ([`nginx`](../practices/nginx.md)) and Caddy ([`caddy`](../practices/caddy.md)) are servers you configure by file. The install page points at a Helm path for Kubernetes and a Docker path.

## Notes

- **Where to get it.** The install page is `links.get`. It sends Kubernetes installs to the Helm quick start and Docker installs to the Docker quick start. Release archives for v3.8.2 are on the GitHub release.
- **API defaults.** `api` defaults to false. Setting it true also turns `api.dashboard` on. `api.insecure` defaults to false and is incompatible with a custom `api.basePath`. The API page says that turning the API and dashboard on exposes configuration, including sensitive data, and that production should add authentication and keep that port off the public network. Insecure mode cannot attach an authentication middleware. The dashboard path is `/dashboard/` and the trailing slash is required.
- **What the Docker quick start publishes.** The compose and the CLI example both set insecure mode, publish 8080, and mount `/var/run/docker.sock`. The page says the dashboard is then reachable at `http://localhost:8080/dashboard/` with no authentication, and it says not to enable that flag in production. The image tag in that guide is `traefik:v3.8`, while the latest release tag is v3.8.2. The Helm sample on the API page uses a basic-auth secret whose password is the placeholder `changeme` and tells you to replace it.
- **Alternatives.** nginx when the routes live in `nginx.conf` on a host you operate. Caddy when the admin API on localhost is the control plane. Traefik when Docker or Kubernetes should register routes, and the insecure API from the Docker quick start is left off.

## Sources

- [Install Traefik](https://doc.traefik.io/traefik/getting-started/install-traefik/) — accessed 2026-12-14
- [Docker quick start](https://doc.traefik.io/traefik/getting-started/docker/) — accessed 2026-12-14
- [API and dashboard](https://doc.traefik.io/traefik/reference/install-configuration/api-dashboard/) — accessed 2026-12-14
- [Traefik v3.8.2](https://github.com/traefik/traefik/releases/tag/v3.8.2) — accessed 2026-12-14
