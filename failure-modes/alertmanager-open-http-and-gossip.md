---
id: alertmanager-open-http-and-gossip
title: Alertmanager accepted an HTTP call with no login, or gossip was open on every interface
tags: [alertmanager, prometheus, auth, alerts]
kind: knowledge
status: active
updated: 2026-12-15
when_to_use: An Alertmanager port returned status or reloaded config with no login, or cluster port 9094 answered without TLS
---

## Summary

Alertmanager ([`alertmanager`](../practices/alertmanager.md)) does not require basic authentication until `basic_auth_users` lists someone. The same HTTP server reloads its config on a POST to `/-/reload`. Cluster gossip listens on `0.0.0.0:9094` and is unencrypted until a TLS config is set.

## Notes

- **No users means no basic auth.** The HTTPS page says an empty `basic_auth_users` map means no basic authentication is required. TLS is a separate file passed with `--web.config.file` and is marked experimental. The high-availability page checks the cluster with a GET to port 9093 at `/api/v2/status` and shows no credential.
- **Reload is on that server.** The configuration page applies a new file on `SIGHUP` or on POST `/-/reload`. A bad file is rejected and logged. With basic auth unset, that POST is not behind a password.
- **Gossip is a second listener.** `--cluster.listen-address` defaults to `0.0.0.0:9094`. The high-availability page says cluster communication is unencrypted by default and uses TCP and UDP until `--cluster.tls-config` is set. Silences created on one member replicate to the others. A network partition sends a duplicate notification rather than dropping the alert.
- **Silences mute; they do not delete the alert.** The overview says a matching silence stops notifications for a time. The firing alert is still in the store until it resolves. Prometheus keeps sending it.

## Sources

- [HTTPS and authentication](https://prometheus.io/docs/alerting/latest/https/) — accessed 2026-12-15
- [High availability](https://prometheus.io/docs/alerting/latest/high_availability/) — accessed 2026-12-15
- [Configuration](https://prometheus.io/docs/alerting/latest/configuration/) — accessed 2026-12-15
- [Alertmanager](https://prometheus.io/docs/alerting/latest/alertmanager/) — accessed 2026-12-15
