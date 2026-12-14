---
id: etcd-no-auth-and-metrics
title: etcd accepted every client, or metrics stayed open after auth
tags: [etcd, auth, metrics, network]
kind: knowledge
status: active
updated: 2026-12-14
when_to_use: An etcd port accepted a put with no credentials, or /metrics still answered after auth was enabled
---

## Summary

etcd ([`etcd`](../practices/etcd.md)) leaves authentication and client TLS off, and it listens on localhost. Turning on a public listen without those controls exposes every key. Enabling RBAC does not close `/metrics` or `/health`.

## Notes

- **Localhost is not authentication.** The v3.7 configuration page listens for clients at `http://localhost:2379`. The security page says RBAC and transport authentication are off by default, and that a cluster without them exposes its data to any client. The install page’s container example binds every interface. Copying that example, or setting the listen URLs to a public address, removes the only default boundary. `--advertise-client-urls` stays `http://localhost:2379` until it is changed, so a remote client can be told to dial localhost on its own machine.
- **Auth does not cover the health URLs.** After `auth enable`, v3 get, put, delete, and watch require a user. The RBAC page says `/metrics` and `/health` use another handler and stay open. Client certificate authentication is a separate flag and defaults to false. Setting `--trusted-ca-file` turns client certificate checks on even when `--client-cert-auth` is left false. A non-empty host whitelist allows only the listed names, and the security page says loopback names are not added on their own.
- **A config file drops the flags.** If `--config-file` is set, the configuration page says every command-line flag and environment variable is ignored. An auth or listen flag next to that file does not apply.

## Sources

- [Configuration options (v3.7)](https://etcd.io/docs/v3.7/op-guide/configuration/) — accessed 2026-12-14
- [Transport security model (v3.7)](https://etcd.io/docs/v3.7/op-guide/security/) — accessed 2026-12-14
- [Role-based access control (v3.7)](https://etcd.io/docs/v3.7/op-guide/authentication/rbac/) — accessed 2026-12-14
- [Install etcd](https://etcd.io/docs/latest/install/) — accessed 2026-12-14
