---
id: mysql-open-bind-and-root
title: MySQL was reachable on every interface, or local root had no password
tags: [mysql, auth, network]
kind: knowledge
status: active
updated: 2026-12-13
when_to_use: A MySQL port answered on a non-local address, or a local client connected as root with an empty password and received every privilege
---

## Summary

MySQL Community Server ([`mysql`](../practices/mysql.md)) listens on every network interface by default, and an initial account created with an empty password is a local superuser with no password. Opening the port and leaving that password empty are different failures. An agent that treats either one as "the server is locked to localhost" will be wrong.

## Notes

- **The port is not localhost-only.** The 26.10 variables page defaults `bind_address` to `*`, which accepts TCP on all IPv4 interfaces and, when the host has IPv6, on all IPv6 interfaces. `port` defaults to 3306. The setting is not dynamic. A firewall is a separate step from installing the package.
- **The default account is still local.** Installation creates only `root`@`localhost`. A client on another machine is not that account. A remote login works only after someone creates an account whose host part matches the client. Combining `bind_address` `*` with an account for `%`, or with an empty password on an account that is not limited to localhost, is what makes the open port a superuser login.
- **An empty password is a full login.** The securing page says that if `root` has an empty password, anyone can connect as `root` without a password and be granted all privileges. That is the result of `mysqld --initialize-insecure`. `mysqld --initialize` instead writes a random expired password to the error log, and that account can only set a new password until it does. Package installers on Windows, macOS, RPM, and Debian may assign or prompt for a password; the insecure initialize path does not.
- **Old clients fail closed.** The 26.10 security FAQ says the default plugin since 8.0 is `caching_sha2_password`, and that TLS 1.0 and 1.1 are removed as of 8.0.28. A client that only offers `mysql_native_password`, or only TLS 1.0 or 1.1, does not get a session.

## Sources

- [Server system variables (26.10)](https://dev.mysql.com/doc/refman/26.10/en/server-system-variables.html) — accessed 2026-12-13
- [Securing the initial MySQL account (26.10)](https://dev.mysql.com/doc/refman/26.10/en/default-privileges.html) — accessed 2026-12-13
- [MySQL 26.10 security FAQ](https://dev.mysql.com/doc/refman/26.10/en/faqs-security.html) — accessed 2026-12-13
