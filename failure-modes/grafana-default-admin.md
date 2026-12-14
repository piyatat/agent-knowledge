---
id: grafana-default-admin
title: Grafana was still admin with password admin after the first start
tags: [grafana, auth, dashboards, sqlite]
kind: knowledge
status: active
updated: 2026-12-14
when_to_use: A Grafana sign-in succeeded as admin with password admin, or a config edit left that password in place
---

## Summary

Grafana ([`grafana`](../practices/grafana.md)) creates an admin named `admin` with password `admin` on first start, and it stores that password in its own database. A later edit to `admin_password` in the ini file does not replace it. Anyone who can open the HTTP port can sign in with that pair until a person changes it in Grafana.

## Notes

- **The password is applied once.** The configure page says `admin_password` is set on first run and defaults to `admin`. `admin_user` defaults to `admin`. `disable_initial_admin_creation` defaults to false. The download page tells you to log in with that pair. Changing the ini after the first start leaves the stored password alone.
- **The database is local SQLite.** Users and dashboards default to `sqlite3` inside the Grafana binary. Write-ahead logging for that file defaults to off, so a crash can lose the newest writes to that file. A query that finds the database locked is not retried. That database is the Grafana server’s own state, not the metrics it graphs.
- **Usage statistics are a different switch.** Anonymous usage statistics default to on and go to `stats.grafana.org`. They do not turn off the login. Anonymous access, which skips login, is a separate setting on the anonymous-authentication page.

## Sources

- [Configure Grafana](https://grafana.com/docs/grafana/latest/setup-grafana/configure-grafana/) — accessed 2026-12-14
- [Download Grafana](https://grafana.com/grafana/download) — accessed 2026-12-14
- [Anonymous authentication](https://grafana.com/docs/grafana/latest/setup-grafana/configure-access/configure-authentication/anonymous-auth/) — accessed 2026-12-14
