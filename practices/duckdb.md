---
id: duckdb
title: DuckDB — in-process analytical SQL
tags: [duckdb, sql, analytics, local]
kind: tool
status: active
updated: 2026-12-16
when_to_use: Querying local files with in-process DuckDB, where one process owns read-write access and the memory limit resets when that process exits
---

## Summary

**DuckDB** is an in-process SQL engine for analytical queries over local files and its own database file. The installation page's current long-term release is **2.0.1**. It is not a server you share among writers. Hosted DuckDB is MotherDuck ([`motherduck`](../practices/motherduck.md)). A local OLTP file is SQLite ([`sqlite`](../practices/sqlite.md)). A second process that tries to write the same file, or a new process that inherits the default memory cap, is the usual failure ([`duckdb-writer-and-memory-limit`](../failure-modes/duckdb-writer-and-memory-limit.md)).

## Notes

- **Where to get it.** The installation page (`links.get`) lists long-term release **2.0.1** and also **1.5.6**, the CLI, the Python package `duckdb`, and clients for other languages. It offers a shell installer. This note does not repeat that installer. Windows needs the Microsoft Visual C++ redistributable named on that page. There is no account.
- **One writer process.** In-process read-write mode is one process, with multiple threads inside it. Appends do not conflict. Two threads that update or delete the same row can fail with a transaction conflict; the documented message is `Transaction conflict: cannot update a table that has been altered!` Read-only mode (`access_mode = 'READ_ONLY'`) lets several processes read and none write. Writing the native file from more than one process is the Quack remote protocol, or DuckLake with a PostgreSQL catalog. DuckDB 2.0 ships Quack, and DuckLake 1.1 shipped with that release. File locks are the concurrency mechanism; the concurrency page says to be careful with a database file on a shared or network directory.
- **Memory.** `memory_limit` (also `max_memory`) defaults to **80% of RAM**. It is a global setting for the current instance. Global settings are not written into the database file and are not kept when that instance exits. `max_temp_directory_size` defaults to **90% of available disk space**.
- **Alternatives.** MotherDuck ([`motherduck`](../practices/motherduck.md)) when several agents must share one DuckDB organization. ClickHouse Cloud ([`clickhouse-cloud`](../practices/clickhouse-cloud.md)) or BigQuery ([`google-bigquery`](../practices/google-bigquery.md)) when the warehouse is already hosted.
- **Caveats.** A second process writing the same file, and a memory limit that disappears with the process, are covered in [`duckdb-writer-and-memory-limit`](../failure-modes/duckdb-writer-and-memory-limit.md).

## Sources

- [Installation](https://duckdb.org/docs/2.0/installation/) — accessed 2026-12-10
- [Install DuckDB](https://duckdb.org/install/) — accessed 2026-12-16
- [Configuration](https://duckdb.org/docs/2.0/configuration/overview) — accessed 2026-12-10
- [SET and RESET](https://duckdb.org/docs/2.0/sql/statements/set) — accessed 2026-12-10
- [Concurrency](https://duckdb.org/docs/2.0/connect/concurrency) — accessed 2026-12-10
