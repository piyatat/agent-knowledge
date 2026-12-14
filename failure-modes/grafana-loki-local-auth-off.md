---
id: grafana-loki-local-auth-off
title: Loki from the local config skipped the tenant check, or still sent usage reports
tags: [loki, grafana, auth, logs]
kind: knowledge
status: active
updated: 2026-12-14
when_to_use: A Loki process started from the local config answered without a tenant header, or usage reports were still enabled
---

## Summary

The local config that the Loki install page points at sets `auth_enabled` to false. That is not the built-in default. With the check off, a client does not send `X-Scope-OrgID`, and there is still no username and password on the process. Usage reports stay on unless the analytics block is turned off.

## Notes

- **The sample file disables the tenant check.** Loki ([`grafana-loki`](../practices/grafana-loki.md)) 3.7.11's `loki-local-config.yaml` sets `auth_enabled: false` and HTTP port 3100. The configuration reference default is `auth_enabled: true`. False means every request is the single tenant `fake` (the `no_auth_tenant` default) and the header is not required.
- **True is still not a login.** With the check on, a missing `X-Scope-OrgID` is HTTP 401 and the message `no org id`. The authentication page describes that header as a tenant id and says the process has no username and password layer. A 401 here is a missing tenant, not a rejected password. Mutual TLS checks a client certificate and does not fill in the header.
- **Reports leave the machine.** `reporting_enabled` defaults to true. The reference sends them to `https://stats.grafana.org/loki-usage-report`. The local file's comment says to uncomment the analytics block to stop that. Leaving the file as published keeps the reports on.

## Sources

- [loki-local-config.yaml (v3.7.11)](https://github.com/grafana/loki/blob/v3.7.11/cmd/loki/loki-local-config.yaml) — accessed 2026-12-14
- [Loki configuration parameters](https://grafana.com/docs/loki/latest/reference/loki-config-ref/) — accessed 2026-12-14
- [Manage authentication](https://grafana.com/docs/loki/latest/operations/authentication/) — accessed 2026-12-14
- [Install Grafana Loki locally](https://grafana.com/docs/loki/latest/setup/install/local/) — accessed 2026-12-14
