---
id: clickhouse
title: ClickHouse — the columnar server you run
tags: [clickhouse, analytics, olap, sql]
kind: tool
category: data-warehouses
status: active
updated: 2026-12-14
when_to_use: Running ClickHouse yourself, where the default user has an empty password and a listen address beyond loopback accepts that user from anywhere
---

## Summary

**ClickHouse** is the columnar SQL server you run. GitHub’s latest stable release on 2026-12-14 is **v26.11.19.9-stable** (13 December 2026). The install page is the menu of Cloud, a local CLI, Linux packages, and Kubernetes. In the 26.11 server config, HTTP is port **8123** and the native protocol is port **9000**. The shipped user `default` has an empty password, networks `::/0`, and access management on. `listen_host` is commented out; the comment calls localhost the default. Opening a non-loopback address without a password is the failure ([`clickhouse-default-user-and-listen`](../failure-modes/clickhouse-default-user-and-listen.md)). ClickHouse Cloud ([`clickhouse-cloud`](../practices/clickhouse-cloud.md)) is the hosted service. DuckDB ([`duckdb`](../practices/duckdb.md)) is the in-process engine.

## Notes

- **Where to get it.** The install page is `links.get`. It sends production installs to packages or binaries, and local experiments to the CLI. The release tag above is the stable build the GitHub releases page listed, not a version printed on the install page. The official image is `clickhouse/clickhouse-server`. Tags without a suffix have no shell. The image needs x86-64-v3 on amd64.
- **Who can connect.** In `users.xml` for v26.11.19.9, `default` has an empty `<password>`, `<ip>::/0</ip>`, and `<access_management>1</access_management>`. A client that sends no user name is that user. The comment says to set a password before the server listens beyond localhost, or the server records the condition in `system.warnings`. In `config.xml` the `listen_host` lines for `::1` and `127.0.0.1` are inside a comment that calls them the default. The Docker page says a server started without the image entrypoint listens only on loopback unless the configuration sets `listen_host`.
- **The image entrypoint changes both knobs.** With no password, the container listens on loopback inside the container and `default` can connect only from localhost. Setting `CLICKHOUSE_PASSWORD` makes the server listen on `::` and `0.0.0.0`, and that user can connect from any host. `CLICKHOUSE_SKIP_USER_SETUP=1` skips that setup and, with the stock users, allows network connections as `default` with no password. A mounted file that leaves `default` with an empty password keeps the server on loopback even if `CLICKHOUSE_PASSWORD` is set.
- **Alternatives.** ClickHouse Cloud when the table should be hosted and an agent should stay read-only. DuckDB when one process should query local files. ClickHouse when the columnar server should stay on hosts you operate and the listen address stays loopback until `default` has a password.

## Sources

- [Installation instructions](https://clickhouse.com/docs/install) — accessed 2026-12-14
- [Install ClickHouse using Docker](https://clickhouse.com/docs/get-started/setup/self-managed/docker) — accessed 2026-12-14
- [ClickHouse v26.11.19.9-stable](https://github.com/ClickHouse/ClickHouse/releases/tag/v26.11.19.9-stable) — accessed 2026-12-14
- [config.xml (v26.11.19.9-stable)](https://github.com/ClickHouse/ClickHouse/blob/v26.11.19.9-stable/programs/server/config.xml) — accessed 2026-12-14
- [users.xml (v26.11.19.9-stable)](https://github.com/ClickHouse/ClickHouse/blob/v26.11.19.9-stable/programs/server/users.xml) — accessed 2026-12-14
