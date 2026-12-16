---
id: surrealdb
title: SurrealDB — a database you run, with a root user frozen at first start
kind: tool
tags: [surrealdb, database, auth, docker]
status: active
updated: 2026-12-16
when_to_use: Running SurrealDB, where the Homebrew service starts as root with password root and unauthenticated mode treats every guest as that owner, instead of PocketBase
---

## Summary

**SurrealDB** is a database and query engine you run. A process on the host listens on `127.0.0.1:8000` and requires a user. The Homebrew background service starts that process as root with password `root`. The official Docker image listens on every interface inside the container, and the docs' sample root password is `secret`. Unauthenticated mode turns every guest into a root owner. PocketBase ([`pocketbase`](../practices/pocketbase.md)) is the single-file SQLite backend. SQLite ([`sqlite`](../practices/sqlite.md)) is the embedded file database.

## Notes

- **Where to get it.** The installation page names the current stable release as **v4.1.0** and is the download page for the `surreal` command and the database component. Homebrew's `surreal` formula installs the command-line tool without the database; `surreal-db` installs the database. The Docker page, updated the same day this note was checked, still describes the `latest` tag as SurrealDB **4.0**. Treat those two pages as disagreeing until you read them again.
- **Two binds.** `surreal db start` defaults to `127.0.0.1:8000`. Inside the official image, the server listens on port **8000** on every interface so a published port can reach it. Postgres and MySQL wire listeners stay off until you set a bind address.
- **Root is written once.** A username and password on a new datastore create a root user with the `OWNER` role, plus a default namespace and database named `main`. Starting again with different values does not change that user. An empty or whitespace-only username or password is refused. The Docker guide and the start-command examples use the sample pair `root` / `secret` and say you can omit it on later starts because it is already stored.
- **Homebrew's service password.** The `surreal-db` formula's background service starts the database with root user `root` and password `root`, and stores data under Homebrew's `var` directory. The install page says to change that password if anything other than your own machine can reach the server.
- **Unauthenticated mode.** Authentication is on unless you pass `--unauthenticated` (or set the matching environment variable). In that mode every guest has the same permissions as a root user with the `OWNER` role. The server logs a warning at startup for guest access, scripting, and network access to every target.
- **Docker paths and the Enterprise image.** The on-disk engine in 4.0 is SurrealKV. RocksDB was removed in 4.0. A relative storage path is resolved from the container's root directory, which the `nonroot` user (UID **65532**) cannot write, so the process fails to start. The Enterprise image is separate and checks a licence at start against the vendor's licence service unless you provide an offline licence file (from **4.0.1**). The CLI in the image includes an MCP stdio command.

## Sources

- [Install SurrealDB](https://surrealdb.com/docs/running/installation) — accessed 2026-12-16
- [SurrealDB Docker](https://surrealdb.com/docs/running/docker) — accessed 2026-12-16
- [surreal db start](https://surrealdb.com/docs/reference/cli/db/commands/start) — accessed 2026-12-16
