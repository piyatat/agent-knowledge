---
id: prometheus-open-http-and-retention
title: Prometheus answered with no login, or a graph stopped at 15 days
tags: [prometheus, metrics, security, retention]
kind: knowledge
status: active
updated: 2026-12-13
when_to_use: A Prometheus port returned every series with no credentials, or a query had no samples older than the default retention
---

## Summary

Prometheus ([`prometheus`](../practices/prometheus.md)) serves the whole time-series database to anyone who can open its HTTP port, and it deletes samples older than 15 days unless retention is set. An agent that treats a fresh server as private or as a long archive will be wrong on both.

## Notes

- **No login is the starting point.** The security model says untrusted users with access to the HTTP endpoint can read all time series and a variety of operational detail. It tells operators not to expose that port, `/metrics`, or the Go debug endpoint on a public network. TLS and basic authentication are available and are not on until they are configured. The admin API that deletes series, and the lifecycle endpoints that reload or quit the process, stay disabled unless the matching flags are set. Enabling them makes those paths available to the same HTTP clients.
- **Fifteen days, then the block is eligible.** The storage page says that when neither retention time nor retention size is set, the time default is 15 days. Cleanup runs in the background and can take up to two hours after a block has fully expired. Size-based retention is off until it is set. Local storage is not replicated. A backup that skips the snapshot can miss the samples since the last two-hour block, and a copy that omits the write-ahead log drops that recent window on purpose so the files stay consistent.
- **A query that returns empty is not a scrape failure.** A series that stopped appearing after two weeks on an untouched server is the retention default, not a target that went down. Raising retention does not bring back blocks that were already removed.

## Sources

- [Security model](https://prometheus.io/docs/operating/security/) — accessed 2026-12-13
- [Storage](https://prometheus.io/docs/prometheus/latest/storage/) — accessed 2026-12-13
