---
id: cockroachdb
title: CockroachDB — SQL you run, open on every interface if started insecure
tags: [cockroachdb, sql, auth, self-hosted]
kind: tool
category: databases
status: active
updated: 2026-12-16
when_to_use: Running CockroachDB yourself, where an insecure start has no passwords and listens on every interface, instead of CockroachDB Cloud
---

## Summary

**CockroachDB** is a distributed SQL database you can run yourself. The Linux install page refers to **v26.4**. A start without `--insecure` expects certificates. An insecure start skips TLS and passwords, and the default listen address is every interface on port **26257**, with the DB Console on port **8080** ([`cockroachdb-insecure-all-interfaces`](../failure-modes/cockroachdb-insecure-all-interfaces.md)). CockroachDB Cloud ([`cockroachdb-cloud`](../practices/cockroachdb-cloud.md)) is the hosted service.

## Notes

- **Where to get it.** The Linux install page is `links.get`. It points at a Releases archive and names v26.4 on that page. This note does not repeat the extract or copy steps. The same page's spatial check starts a temporary in-memory cluster with the demo command. Docker's `latest` tag moves to new major versions; the page says that tag is not the production choice, and `latest-v26.4` stays on that major version.
- **Insecure is a flag, and the default listen is wide.** `--insecure` defaults to false. When it is set, the start-single-node page says the cluster has no TLS and no authentication, any client that can reach a node can connect, any user including `root` can log in with no password, and a connection as `root` can read or write any data. `--listen-addr` defaults to every address on port `26257`. `--http-addr` defaults to that same address on port `8080`. The troubleshooting page's single-node suggestion is an insecure start with no listen address, so it uses those defaults. The secure example on the start-single-node page pins both addresses to localhost and uses a certificate directory.
- **Single-node is not a production cluster.** The start-single-node page says a single node disables replication and is for development, not production or performance testing. Flags are not stored; a restart has to pass them again. The certificate directory defaults to `~/.cockroach-certs/` when you are not in insecure mode.
- **Alternatives.** CockroachDB Cloud when the cluster should start with an organization login and the hosted MCP. PostgreSQL ([`postgresql`](../practices/postgresql.md)) when one node that trusts local sockets and listens on localhost is enough. Neon ([`neon`](../practices/neon.md)) when hosted Postgres should suspend while idle.

## Sources

- [Install CockroachDB on Linux](https://www.cockroachlabs.com/docs/stable/install-cockroachdb-linux) — accessed 2026-12-16
- [cockroach start-single-node](https://docs.cockroachlabs.com/docs/stable/cockroach-start-single-node) — accessed 2026-12-16
- [Troubleshoot self-hosted setup](https://docs.cockroachlabs.com/docs/stable/cluster-setup-troubleshooting) — accessed 2026-12-16
