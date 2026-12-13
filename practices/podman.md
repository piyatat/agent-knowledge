---
id: podman
title: Podman — rootless containers and a Docker-compatible API
tags: [podman, containers, rootless, docker]
kind: tool
status: active
updated: 2026-12-13
when_to_use: Running containers with Podman instead of a Docker daemon, where a rootless engine cannot publish host ports below 1024
---

## Summary

**Podman** runs containers, pods, and images without a Docker daemon. The project home page, read 2026-12-13, lists stable Podman **6.2.1** and Podman Desktop **1.31.0** under the Apache 2.0 license. On Linux it runs on the host. On macOS and Windows the CLI talks to a Linux guest called a Podman machine, and that machine also accepts Docker API clients. The rootless engine cannot publish host ports below 1024, and a hand-started API service exits after a few idle seconds ([`podman-rootless-ports-and-api-timeout`](../failure-modes/podman-rootless-ports-and-api-timeout.md)).

## Notes

- **Get it.** The installation page lists a package for each Linux distribution and installers for macOS and Windows. It marks the Homebrew package as not recommended. Mac and Windows need a Podman machine before containers start. The `podman system service` command is not available when the CLI on macOS or Windows is only a client of that remote machine.
- **Docker API.** `podman system service` answers a Docker v1.40 compatibility API and a Podman-native API. The server does not reject a request that names an unsupported API version. The rootful socket is `/run/podman/podman.sock`. The rootless socket is under `$XDG_RUNTIME_DIR/podman/podman.sock`, not the Docker socket path. The default `--time` is **5 seconds**; `0` means no idle exit. Started from systemd, the user unit activates on the socket and then applies that idle timeout. The man page says the API can run anything as the user who owns it, and it recommends against a TCP listener without mutual TLS.
- **Rootless.** The rootless document says Podman cannot bind host ports below 1024, because the kernel withholds `CAP_NET_BIND_SERVICE`. Lowering `net.ipv4.ip_unprivileged_port_start` changes that floor for the machine. Since Podman 5.0, pasta is the default rootless network. Pasta copies the main interface address, and containers cannot connect to that address, so two containers on a single-interface host cannot reach each other unless pasta is configured or they share a pod. Missing `/etc/subuid` and `/etc/subgid` entries make ordinary commands fail. A default mapping covers 65536 uids. Images are not easily shared with another user. An NFS home directory does not work.
- **Alternatives.** Docker Sandboxes ([`docker-sandboxes`](../practices/docker-sandboxes.md)) when the task is a coding-agent microVM rather than an OCI engine. A hosted sandbox such as E2B ([`e2b-sandboxes`](../practices/e2b-sandboxes.md)) or Daytona ([`daytona-sandboxes`](../practices/daytona-sandboxes.md)) when the machine should not run a container engine. Docker Hub ([`docker-hub`](../practices/docker-hub.md)) is a registry; Podman pulls through the `docker` transport by default and does not replace that registry's pull limits.

## Sources

- [Podman](https://podman.io/) — accessed 2026-12-13
- [Podman installation](https://podman.io/docs/installation) — accessed 2026-12-13
- [podman-system-service](https://docs.podman.io/en/latest/markdown/podman-system-service.1.html) — accessed 2026-12-13
- [podman-run](https://docs.podman.io/en/latest/markdown/podman-run.1.html) — accessed 2026-12-13
- [Shortcomings of Rootless Podman](https://github.com/containers/podman/blob/main/rootless.md) — accessed 2026-12-13
