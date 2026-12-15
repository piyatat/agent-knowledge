---
id: victoriametrics-open-http-and-delete
title: VictoriaMetrics answered on every interface, and a delete needed no key
tags: [victoriametrics, metrics, auth, prometheus]
kind: knowledge
status: active
updated: 2026-12-15
when_to_use: A VictoriaMetrics port on 8428 answered with no password, or a delete call removed series without a delete key
---

## Summary

Single-node VictoriaMetrics ([`victoriametrics`](../practices/victoriametrics.md)) starts with HTTP basic auth off and listens on every interface. A client that can reach port 8428 can query vmui and, unless a delete key is set, POST a series deletion. Prometheus has the same class of open HTTP port ([`prometheus-open-http-and-retention`](../failure-modes/prometheus-open-http-and-retention.md)), with a shorter default retention.

## Notes

- **What a fresh process binds.** The quick start's start log is `http://0.0.0.0:8428/`. vmui is on that same port at `/vmui`. `-httpAuth.username` empty means basic auth is disabled. The security page says components should stay on a private network, with an auth proxy in front of anything that faces an untrusted network.
- **Delete is a POST on that port.** `/api/v1/admin/tsdb/delete_series` accepts POST. The single-server page says the handler checks `authKey` when `-deleteAuthKey` is set. With the flag unset, the post is not gated by that key. Storage for a deleted series is freed on a later merge, not at the moment of the call. Snapshot create and delete, and `/internal/force_merge`, are further POSTs on the same listener.
- **A month of samples, one index flag.** Default retention is one month (31 days). v1.158.0 writes either the per-day index or the global index (`-disablePerDayIndex=true`), and the release note says changing that flag later makes some or all data unsearchable.

## Sources

- [VictoriaMetrics quick start](https://docs.victoriametrics.com/victoriametrics/quick-start/) — accessed 2026-12-15
- [Single-node VictoriaMetrics](https://docs.victoriametrics.com/victoriametrics/single-server-victoriametrics/) — accessed 2026-12-15
- [Common HTTP flags](https://github.com/VictoriaMetrics/VictoriaMetrics/blob/master/docs/victoriametrics/victoria_metrics_common_flags.md) — accessed 2026-12-15
- [VictoriaMetrics v1.158.0](https://github.com/VictoriaMetrics/VictoriaMetrics/releases) — accessed 2026-12-15
