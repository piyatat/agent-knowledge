---
id: sqlite
title: SQLite — the SQL file library
tags: [sqlite, sql, database, local]
kind: tool
status: active
updated: 2026-12-14
when_to_use: Querying a local SQLite file, where foreign-key checks are off on each new connection and a lock returns busy immediately
---

## Summary

**SQLite** is the SQL database library in a file. The download page read 2026-12-14 lists **3.55.0** (filename encoding 3550000) for the amalgamation, the command-line tools, and the documentation bundle. Foreign-key enforcement is off on each new connection, the default journal is a rollback journal, and a locked file returns `SQLITE_BUSY` immediately unless that connection sets a busy timeout ([`sqlite-foreign-keys-and-busy`](../failure-modes/sqlite-foreign-keys-and-busy.md)). Turso ([`turso`](../practices/turso.md)) and Cloudflare D1 ([`cloudflare-d1`](../practices/cloudflare-d1.md)) host SQLite. DuckDB ([`duckdb`](../practices/duckdb.md)) is the in-process engine for analytical files.

## Notes

- **Where to get it.** The download page is `links.get`. It lists source, the amalgamation, and prebuilt tools per operating system. The macOS tool builds are unsigned. That page says the quarantine attribute has to be cleared before they run. There is no account.
- **Foreign keys.** The foreign-key page says enforcement is off by default, for compatibility, and a future release might turn it on. Each connection enables it itself with the `foreign_keys` pragma. Doing that in the middle of a multi-statement transaction has no effect and returns no error. The FAQ says the same default. A schema that declares a foreign key still accepts an orphan row until the connection turns enforcement on.
- **Journal and locks.** A connection defaults to `journal_mode=DELETE`, a rollback journal. `WAL` persists in the file and then applies to every connection. The WAL page checkpoints automatically when a commit grows the log to 1000 pages or more, or when the last connection closes. The FAQ says several processes may open one file, and the default when another process holds the lock is `SQLITE_BUSY`. A busy timeout is per connection. A timeout of 0 or less clears the handler. The pragma page caps a timeout at 2147483647 milliseconds.
- **Alternatives.** Turso when many hosted SQLite databases or sync are the job. D1 when the database is attached to a Worker. DuckDB when the query is analytical and one process owns the file. Postgres ([`postgresql`](../practices/postgresql.md)) when several writers need a server. SQLite when the data is one file on a machine you operate.

## Sources

- [SQLite download](https://sqlite.org/download.html) — accessed 2026-12-14
- [SQLite foreign key support](https://sqlite.org/foreignkeys.html) — accessed 2026-12-14
- [PRAGMA statements](https://sqlite.org/pragma.html) — accessed 2026-12-14
- [Write-ahead logging](https://sqlite.org/wal.html) — accessed 2026-12-14
- [SQLite FAQ](https://sqlite.org/faq.html) — accessed 2026-12-14
- [sqlite3_busy_timeout](https://sqlite.org/c3ref/busy_timeout.html) — accessed 2026-12-14
