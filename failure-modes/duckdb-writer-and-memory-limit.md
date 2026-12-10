---
id: duckdb-writer-and-memory-limit
title: A second process could not write a DuckDB file, or a new process forgot the memory limit
tags: [duckdb, concurrency, memory, files]
kind: knowledge
status: active
updated: 2026-12-10
when_to_use: A second process could not write a DuckDB file, or a query hit the memory limit after a new process forgot the previous setting
---

## Summary

DuckDB ([`duckdb`](../practices/duckdb.md)) keeps a read-write database inside one process. Another process cannot be a second writer of that native file. `memory_limit` defaults to 80% of RAM and is not stored in the file, so a new process starts from the default even if the last one had lowered it.

## Notes

- **Writers.** Read-write mode is one process. Threads in that process may append, and may update different rows. Two threads that edit the same row can fail; the concurrency page quotes `Transaction conflict: cannot update a table that has been altered!` and says to rerun the transaction. Several processes may open the file only when every one of them is read-only. Multi-process writes go through Quack, or through DuckLake with a PostgreSQL catalog. A file on a network share or a filesystem shared across operating systems is called out as a lock hazard.
- **Memory.** The configuration reference lists `memory_limit` / `max_memory` with a default of 80% of RAM, in the global section of that table. The SET page says a global setting applies to the current instance, is not written to the database file, and is gone when every connection closes and a new instance starts. Set it again on the new process. `max_temp_directory_size` defaults to 90% of the free space on the drive that holds the temporary files.

## Sources

- [Concurrency](https://duckdb.org/docs/2.0/connect/concurrency) — accessed 2026-12-10
- [Configuration](https://duckdb.org/docs/2.0/configuration/overview) — accessed 2026-12-10
- [SET and RESET](https://duckdb.org/docs/2.0/sql/statements/set) — accessed 2026-12-10
