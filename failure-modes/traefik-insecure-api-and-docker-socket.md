---
id: traefik-insecure-api-and-docker-socket
title: Traefik's dashboard had no login, or the Docker socket was mounted
tags: [traefik, api, docker, dashboard]
kind: knowledge
status: active
updated: 2026-12-14
when_to_use: A Traefik dashboard on port 8080 answered with no login, or the process was given the Docker socket
---

## Summary

Traefik ([`traefik`](../practices/traefik.md)) does not open the dashboard until `api` is turned on, and `api.insecure` defaults to false. The Docker quick start turns insecure mode on, publishes port 8080, and mounts the Docker socket. That combination is an API with no login plus a process that can talk to the Docker daemon.

## Notes

- **Insecure mode has no middleware.** The API reference says `api.insecure` exposes the API and dashboard on the entry point named `traefik`, and that this mode cannot take an authentication middleware. The Docker quick start sets `--api.insecure=true`, publishes **8080**, and says the dashboard at `http://localhost:8080/dashboard/` has no authentication. The same page says not to enable the flag in production.
- **The socket is part of that example.** Both the compose file and the `docker run` example mount `/var/run/docker.sock` so the Docker provider can see containers. A published dashboard and that mount are the same quick start.
- **A copied Helm secret can keep the sample password.** The API page's Helm example creates a basic-auth secret with the password `changeme` and says to replace it. `api` itself still defaults to false, so a process that never sets `api` or `api.insecure` does not open this port.

## Sources

- [Docker quick start](https://doc.traefik.io/traefik/getting-started/docker/) — accessed 2026-12-14
- [API and dashboard](https://doc.traefik.io/traefik/reference/install-configuration/api-dashboard/) — accessed 2026-12-14
