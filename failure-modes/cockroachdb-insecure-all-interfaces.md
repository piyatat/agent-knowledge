---
id: cockroachdb-insecure-all-interfaces
title: CockroachDB accepted a client with no password from another machine
tags: [cockroachdb, sql, auth, insecure]
kind: knowledge
status: active
updated: 2026-12-16
when_to_use: A CockroachDB port accepted a SQL login with no password, or the DB Console was open on port 8080
---

## Summary

CockroachDB ([`cockroachdb`](../practices/cockroachdb.md)) does not start insecure unless `--insecure` is set. When it is set, and the listen flags are left at their defaults, SQL and the DB Console listen on every interface with no TLS and no password. CockroachDB Cloud ([`cockroachdb-cloud`](../practices/cockroachdb-cloud.md)) does not start in that mode.

## Notes

- **The troubleshooting example omits the listen address.** The self-hosted troubleshooting page suggests `cockroach start-single-node --insecure` when a single node will not start. `--listen-addr` then defaults to every address on port `26257`, and `--http-addr` follows that address on port `8080`. The secure and insecure examples on the start-single-node page that pin localhost are a different command.
- **root is not a password.** The flag description says an insecure cluster accepts any user, including `root`, with no password, and a connection as `root` can read or write any data. Client connections have to be insecure as well. There is no network authentication.
- **A restart drops the flags.** The start-single-node page says flags are not remembered. A later start that forgets `--insecure` looks for certificates in `~/.cockroach-certs/` instead. A later start that keeps `--insecure` and still omits the listen flags is open again.
- **One node does not replicate.** That command disables replication. The page says it is not a production cluster. The demo command on the Linux install page is a temporary in-memory cluster for a spatial-library check, not this server.

## Sources

- [cockroach start-single-node](https://docs.cockroachlabs.com/docs/stable/cockroach-start-single-node) — accessed 2026-12-16
- [Troubleshoot self-hosted setup](https://docs.cockroachlabs.com/docs/stable/cluster-setup-troubleshooting) — accessed 2026-12-16
- [Install CockroachDB on Linux](https://www.cockroachlabs.com/docs/stable/install-cockroachdb-linux) — accessed 2026-12-16
