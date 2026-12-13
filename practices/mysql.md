---
id: mysql
title: MySQL Community Server — the database you run
tags: [mysql, database, sql]
kind: tool
status: active
updated: 2026-12-13
when_to_use: Running MySQL yourself, where the server listens on every interface and an empty local root password is a superuser with no password
---

## Summary

**MySQL Community Server** is the relational database you run. The download page's package row is **26.10.0.1**, and that page also links the 9.7 LTS, 8.4 LTS, and 8.0 manuals. The 26.10 manual's version list still labels 9.7 "current". Facts below are from the 26.10 manual. The server listens on every interface, port 3306, and the only initial account is `root`@`localhost` ([`mysql-open-bind-and-root`](../failure-modes/mysql-open-bind-and-root.md)). PlanetScale ([`planetscale`](../practices/planetscale.md)) hosts Vitess and Postgres. PostgreSQL ([`postgresql`](../practices/postgresql.md)) is the other server you run. This entry is MySQL Community Server.

## Notes

- **Where to get it.** The Community Server download page is `links.get`. It asks you to check MD5 checksums and GnuPG signatures on the packages. The same page links installation and release notes for the innovation line and the LTS lines.
- **Where it listens.** `bind_address` defaults to `*`. The 26.10 variables page says that value accepts TCP connections on all IPv4 interfaces and, when the host supports IPv6, on all IPv6 interfaces. The setting is global and not dynamic: it is fixed at startup. `port` defaults to **3306**. A remote client still needs an account whose host matches it. The initial account is only `root`@`localhost`.
- **The initial account.** Installation creates one superuser, `root`@`localhost`, with all privileges. `mysqld --initialize` generates a random password, marks it expired, and writes it to the error log. Until that password is replaced, the account can only choose a new password. `mysqld --initialize-insecure` leaves the password empty. The securing page says an empty root password means anyone can connect as `root` without a password and receive all privileges. Windows MSI, macOS, RPM, and Debian packages may set or prompt for a password during install; a manual insecure initialize does not.
- **How passwords are stored.** The 26.10 security FAQ says the default authentication plugin since MySQL 8.0 is `caching_sha2_password`. `mysql_native_password`, the default before 8.0, is deprecated. A client that can only speak the old plugin will not authenticate against the default. The same FAQ says TLS 1.0 and 1.1 support is removed as of 8.0.28, so a client that offers only those versions cannot negotiate a connection.
- **Alternatives.** PlanetScale when the MySQL-compatible database should be hosted Vitess. PostgreSQL when the server you run should be Postgres. MySQL when the data directory should stay on a machine you operate and clients already speak this protocol.

## Sources

- [Download MySQL Community Server](https://dev.mysql.com/downloads/mysql/) — accessed 2026-12-13
- [Server system variables (26.10)](https://dev.mysql.com/doc/refman/26.10/en/server-system-variables.html) — accessed 2026-12-13
- [Securing the initial MySQL account (26.10)](https://dev.mysql.com/doc/refman/26.10/en/default-privileges.html) — accessed 2026-12-13
- [MySQL 26.10 security FAQ](https://dev.mysql.com/doc/refman/26.10/en/faqs-security.html) — accessed 2026-12-13
