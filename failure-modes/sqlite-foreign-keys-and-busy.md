---
id: sqlite-foreign-keys-and-busy
title: SQLite accepted an orphan row, or a second writer got SQLITE_BUSY
tags: [sqlite, foreign-keys, locking, wal]
kind: knowledge
status: active
updated: 2026-12-14
when_to_use: A SQLite insert ignored a foreign key, or a second connection failed at once with SQLITE_BUSY
---

## Summary

SQLite ([`sqlite`](../practices/sqlite.md)) parses foreign keys and then does not enforce them until that connection asks. A lock from another process returns `SQLITE_BUSY` immediately. An agent that treats a declared foreign key as enforced, or that retries a busy error with no timeout, is using a different database than the one the file implements.

## Notes

- **Enforcement is per connection and defaults off.** The foreign-key page says the default is off for compatibility, and that a future release might change it. The pragma that turns enforcement on has to run on each connection. Inside a multi-statement transaction the same pragma does nothing and does not return an error. A row that violates a declared foreign key is stored.
- **WAL is not the default, and it sticks.** The journal mode starts as `DELETE`. Setting `WAL` writes that choice into the file. Later connections, including other processes, open it in WAL mode. The automatic checkpoint runs when a commit grows the log to 1000 pages or more, or when the last connection closes. A crash before that checkpoint leaves the log for the next open to recover.
- **Busy is immediate.** The FAQ says the default when another process holds the file is `SQLITE_BUSY`. The busy-timeout API sleeps only after the connection sets a positive timeout. Zero or less removes the handler. The pragma page says one connection has a single busy handler, so a later setting replaces the earlier one.

## Sources

- [SQLite foreign key support](https://sqlite.org/foreignkeys.html) — accessed 2026-12-14
- [PRAGMA statements](https://sqlite.org/pragma.html) — accessed 2026-12-14
- [Write-ahead logging](https://sqlite.org/wal.html) — accessed 2026-12-14
- [SQLite FAQ](https://sqlite.org/faq.html) — accessed 2026-12-14
- [sqlite3_busy_timeout](https://sqlite.org/c3ref/busy_timeout.html) — accessed 2026-12-14
