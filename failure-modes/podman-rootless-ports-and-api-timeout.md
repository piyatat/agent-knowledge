---
id: podman-rootless-ports-and-api-timeout
title: A rootless Podman port publish failed, or the API socket closed after idle
tags: [podman, rootless, docker, api]
kind: knowledge
status: active
updated: 2026-12-13
when_to_use: A rootless container could not publish a low host port, two containers could not reach each other, or a Podman API socket disappeared after a few seconds
---

## Summary

Podman ([`podman`](../practices/podman.md)) in rootless mode is not a drop-in for a rootful Docker daemon. Low host ports, container-to-container traffic, and a short-lived API socket are the three failures that show up when an agent points a Docker client at it.

## Notes

- **Ports below 1024.** The rootless document says Podman cannot create containers that bind host ports under 1024. The kernel does not give an unprivileged process `CAP_NET_BIND_SERVICE`. The container can still listen on port 80 inside its own namespace. Publishing that as host port 80 fails. The same page says `net.ipv4.ip_unprivileged_port_start` can lower the floor (the example uses 443), which then applies to every unprivileged process on the machine. A proxy in front of a high host port avoids that sysctl.
- **Containers cannot see each other.** Since Podman 5.0, pasta is the default rootless network and copies the host's main address. Connections from a container to that address do not work. On a host with one interface, two containers cannot reach each other unless a pasta configuration is passed or they share a network namespace in a pod. Rootless bridge port forwarding uses `rootlessport` by default. The `podman-run` page says UDP, loopback, and same-host clients typically see a rewritten source address. Switching the forwarder to pasta is marked experimental and needs a passt build that ships `pesto`.
- **API socket.** `podman system service` defaults to a 5-second idle timeout. Without systemd socket activation, or without a time of 0, the process exits and the socket is gone. The rootless socket lives under the user's runtime directory, not `/var/run/docker.sock` or `/run/podman/podman.sock` (that path is the rootful service). The compatibility API is Docker v1.40, and the server does not reject an unsupported version, so a newer Docker client can look connected while a call no-ops or misbehaves. The API can execute anything as the user who owns the socket. A TCP bind without mutual TLS exposes that to the network. On macOS and Windows the host CLI is a client of a Podman machine; `podman system service` is not the command on that host.
- **Identity map.** If `/etc/subuid` and `/etc/subgid` are missing for the user, Podman commands fail. A default map covers 65536 ids. An image that needs a higher uid will not build or run. NFS home directories fail because the server does not understand the user namespace.

## Sources

- [Shortcomings of Rootless Podman](https://github.com/containers/podman/blob/main/rootless.md) — accessed 2026-12-13
- [podman-system-service](https://docs.podman.io/en/latest/markdown/podman-system-service.1.html) — accessed 2026-12-13
- [podman-run](https://docs.podman.io/en/latest/markdown/podman-run.1.html) — accessed 2026-12-13
- [Podman installation](https://podman.io/docs/installation) — accessed 2026-12-13
