---
id: etcd
title: etcd — the key-value store you run
tags: [etcd, key-value, kubernetes, auth]
kind: tool
status: active
updated: 2026-12-14
when_to_use: Running etcd yourself, where authentication and client TLS are off and the client port listens only on localhost
---

## Summary

**etcd** is the distributed key-value store. The install page says to take a release of **v3.7.0** or later. The GitHub release read 2026-12-14 is **v3.7.4**, published 19 November 2026. The install examples still print 3.7.0. A default process listens for clients at `http://localhost:2379` and for peers at `http://localhost:2380`, with authentication and client TLS off ([`etcd-no-auth-and-metrics`](../failure-modes/etcd-no-auth-and-metrics.md)). It is not Redis Cloud ([`redis-cloud`](../practices/redis-cloud.md)) and not a hosted document store.

## Notes

- **Where to get it.** The install page is `links.get`. It points at GitHub releases for the binaries and says operating-system packages are often outdated and not maintained by the project. A configuration file, when set, ignores command-line flags and environment variables. Durations in that file are integers in nanoseconds; the same fields on the command line accept strings such as `10m`.
- **Who can connect.** The v3.7 configuration page defaults `--listen-client-urls` to `http://localhost:2379`, `--listen-peer-urls` and `--initial-advertise-peer-urls` to `http://localhost:2380`, and `--advertise-client-urls` to `http://localhost:2379`. `--client-cert-auth` and `--peer-client-cert-auth` default to false. The security page says RBAC and transport authentication stay off on purpose, and that a cluster without them exposes its data to any client that can open the port. The install page’s container example listens on every interface. That is not the flag default. The configuration page prints `--host-whitelist` as `*`. The security page says that default is empty. An empty list and `*` both allow every hostname when the server is not using TLS. A non-empty list allows only the names on it, and loopback names are not added for you. `--cors` defaults to `*`.
- **After auth is on.** The RBAC page says the root user has to exist before `auth enable`. That switch covers v3 gRPC operations such as get, put, delete, and watch. `/metrics` and `/health` stay on a separate handler and are not covered. The simple auth token lasts **300** seconds. A user created with an empty password cannot sign in with a username and password. A quota flag of `0` means the low-space quota. Auto compaction retention of `0` disables compaction. `--unsafe-no-fsync` disables fsync and the page marks it as data loss.
- **Alternatives.** Redis Cloud or Valkey ([`valkey`](../practices/valkey.md)) when the data is a cache. A document store when the values are records an application queries. etcd when the cluster is a small strongly consistent key space you operate, including the one Kubernetes uses.

## Sources

- [Install etcd](https://etcd.io/docs/latest/install/) — accessed 2026-12-14
- [etcd v3.7.4 release](https://github.com/etcd-io/etcd/releases/tag/v3.7.4) — accessed 2026-12-14
- [Configuration options (v3.7)](https://etcd.io/docs/v3.7/op-guide/configuration/) — accessed 2026-12-14
- [Transport security model (v3.7)](https://etcd.io/docs/v3.7/op-guide/security/) — accessed 2026-12-14
- [Role-based access control (v3.7)](https://etcd.io/docs/v3.7/op-guide/authentication/rbac/) — accessed 2026-12-14
