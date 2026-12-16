---
id: victorialogs-open-listen-and-seven-days
title: VictoriaLogs answered on every interface, and lines older than seven days were dropped
tags: [victorialogs, logs, auth, retention]
kind: knowledge
status: active
updated: 2026-12-16
when_to_use: A VictoriaLogs port 9428 accepted a query with no password, or an insert older than seven days never showed up
---

## Summary

VictoriaLogs with no flags listens on `0.0.0.0:9428` and does not check a password while `-httpAuth.username` is empty. It also refuses log lines outside the last seven days ([`victorialogs`](../practices/victorialogs.md)).

## Notes

- **No login.** The security page says authentication is disabled when `-httpAuth.username` is empty. The quick start's no-argument start is that mode, and the log line is `http://0.0.0.0:9428/`. The Web UI at `/select/vmui` and the query API are on that same port. Publishing **9428** in Docker publishes the host interfaces. The page's recommendation is to keep the process on a trusted network and terminate untrusted clients at `vmauth` over HTTPS. Basic auth on the process itself still sends the password on each request, so the page says not to use it over plain HTTP.
- **Keys that replace the password.** If `-metricsAuthKey` or another `*AuthKey` flag is set, that endpoint accepts the `authKey` query argument and ignores `-httpAuth` credentials. The security page says to use HTTPS when that argument is in the URL. A password given on the command line can appear in the process list and on the debug cmdline endpoint. A file path is the documented alternative.
- **Seven days.** Ingest keeps timestamps in `[now-7d, now]` and drops the rest. A line that looks accepted and then never queries back can be outside that window. This is a shorter default than VictoriaMetrics ([`victoriametrics`](../practices/victoriametrics.md)), which keeps samples for a month, and it is not Loki's local tenant switch ([`grafana-loki`](../practices/grafana-loki.md)).
- **A health check is not a login check.** `-healthcheck` succeeds when the process accepts a connection. It does not read `/health`, so a shutting-down process can still pass.

## Sources

- [VictoriaLogs quick start](https://docs.victoriametrics.com/victorialogs/quickstart/) — accessed 2026-12-16
- [VictoriaLogs security and load balancing](https://docs.victoriametrics.com/victorialogs/security-and-lb/) — accessed 2026-12-16
