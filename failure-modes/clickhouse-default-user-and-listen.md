---
id: clickhouse-default-user-and-listen
title: ClickHouse accepted the default user with an empty password from another host
tags: [clickhouse, auth, network, sql]
kind: knowledge
status: active
updated: 2026-12-14
when_to_use: A ClickHouse port off the loopback accepted a query with no password, or a Docker password opened every interface
---

## Summary

ClickHouse ([`clickhouse`](../practices/clickhouse.md)) ships the user `default` with an empty password and a network of `::/0`, and that user can create other users. That is contained only while the server listens on loopback. A listen address beyond localhost, or the Docker setting that skips user setup, lets any reachable client in as `default` with no password.

## Notes

- **The password is empty and the network is every address.** In `users.xml` for v26.11.19.9, `<password>` is empty, `<networks>` is `<ip>::/0</ip>`, and `<access_management>` is 1. A connection that does not name a user is `default`. The file says to set a password before listening beyond localhost, and that the server otherwise reports the condition in `system.warnings`. The warning does not close the port.
- **Loopback is the commented default, not a locked file.** In `config.xml` for that release, the `listen_host` entries for `::1` and `127.0.0.1` are commented, under a note that calls them the default. HTTP is **8123**. The native protocol is **9000**. The Docker page says a server started without the image entrypoint listens only on loopback unless `listen_host` is set. Uncommenting `::` or `0.0.0.0` without a password publishes the empty-password user.
- **A Docker password opens the interfaces.** `CLICKHOUSE_PASSWORD` makes the official image listen on `::` and `0.0.0.0`, and the user can connect from any host. `CLICKHOUSE_SKIP_USER_SETUP=1` listens on all interfaces and leaves the stock passwordless `default` in place. A mounted users file that still has an empty password for `default` keeps the server on loopback even when that environment variable is set.

## Sources

- [users.xml (v26.11.19.9-stable)](https://github.com/ClickHouse/ClickHouse/blob/v26.11.19.9-stable/programs/server/users.xml) — accessed 2026-12-14
- [config.xml (v26.11.19.9-stable)](https://github.com/ClickHouse/ClickHouse/blob/v26.11.19.9-stable/programs/server/config.xml) — accessed 2026-12-14
- [Install ClickHouse using Docker](https://clickhouse.com/docs/get-started/setup/self-managed/docker) — accessed 2026-12-14
