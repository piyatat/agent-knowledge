---
id: grafana
title: Grafana — the dashboard server you run
tags: [grafana, dashboards, metrics, observability]
kind: tool
category: app-observability
status: active
updated: 2026-12-14
when_to_use: Running Grafana yourself, where the first admin password is admin and a later config edit does not change it
---

## Summary

**Grafana** is the dashboard and alerting server you run. The download page read 2026-12-14 offers Grafana Enterprise and Grafana OSS. Enterprise is marked recommended, includes the OSS feature set, and can be used without buying the Enterprise add-ons. The Enterprise selection on that page was **13.4.0**, released 8 December 2026. The first admin is `admin` / `admin`, and that password is written once ([`grafana-default-admin`](../failure-modes/grafana-default-admin.md)). Grafana Cloud ([`grafana-cloud`](../practices/grafana-cloud.md)) is the hosted stack. Prometheus ([`prometheus`](../practices/prometheus.md)) is the metrics server this UI usually graphs.

## Notes

- **Where to get it.** The download page is `links.get`. It lists packages and archives for the edition and version you select, and it says to sign in as the admin user, default `admin` / `admin`. The configure page is the reference for the ini file, usually `/etc/grafana/grafana.ini` on Linux.
- **First admin.** `disable_initial_admin_creation` defaults to false, so the first start creates an admin. `admin_user` defaults to `admin`. `admin_password` defaults to `admin` and is set once on first run. `admin_email` defaults to `admin@localhost`. Editing the password in the file after that start does not replace the password already stored. The configure page shows `http_port` as 3000.
- **What it stores.** Users and dashboards default to the embedded `sqlite3` database. Write-ahead logging for that file defaults to off. A locked-database query retries zero times; a locked transaction retries five times. Anonymous usage statistics default to on and are sent to `stats.grafana.org`. That switch is not anonymous login. The anonymous-access page is how you turn login off; the download page’s first step is still the admin sign-in.
- **Alternatives.** Grafana Cloud when Prometheus, Loki, and Tempo should be one hosted stack. Sentry ([`sentry`](../practices/sentry.md)) when the job is application errors rather than a dashboard you operate. Grafana when the boards should stay on a host you run and the first admin password is changed before anyone else can reach port 3000.

## Sources

- [Download Grafana](https://grafana.com/grafana/download) — accessed 2026-12-14
- [Configure Grafana](https://grafana.com/docs/grafana/latest/setup-grafana/configure-grafana/) — accessed 2026-12-14
- [Anonymous authentication](https://grafana.com/docs/grafana/latest/setup-grafana/configure-access/configure-authentication/anonymous-auth/) — accessed 2026-12-14
