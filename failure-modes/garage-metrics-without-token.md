---
id: garage-metrics-without-token
title: Garage served metrics with no token, or a single node had no second copy
tags: [garage, s3, metrics, auth]
kind: knowledge
status: active
updated: 2026-12-16
when_to_use: A Garage metrics port answered with no token, or a single-node cluster was the only copy of the objects
---

## Summary

Garage's admin API is not open just because `admin_token` is empty, but `/metrics` is, unless a metrics token is set or the server is told to require one. A quick-start single node also keeps one copy, on disks the example places under `/tmp` ([`garage`](../practices/garage.md)).

## Notes

- **Metrics.** The configuration reference says that if `metrics_token` is unset, and `metrics_require_token` is not true, the Prometheus endpoint can be read with no credential. `metrics_require_token` exists since **v2.0.0**. Setting it makes `/metrics` require the metrics token or a dynamic admin token whose scope includes Metrics. The admin API is different: before **v2.0**, an unset `admin_token` disabled those endpoints; since **v2.0**, an unset master token means only dynamically created tokens work. A configured `admin_token` is full scope and does not expire.
- **Where it listens.** The quick-start file binds S3, the website endpoint, and admin on `[::]` ports **3900**, **3902**, and **3903**. The container example publishes those ports, plus the RPC port, on the host. Anyone who can reach **3903** and who has the admin token can use the GUI added in **v2.6.0**.
- **One copy, temporary disks.** That same file sets replication to **1** and puts metadata and objects under `/tmp`. The page says this deployment should not be used in production because it has no redundancy, and `/tmp` is cleared on reboot. The container example does not add volumes, so the cluster disappears when the container does. Without `--single-node`, a new node stays `NO ROLE ASSIGNED` until a layout version is applied, and it does not take data.
- **What S3 clients still cannot do.** The quick start says ACL and bucket policy are not implemented. A new key has no buckets until one is allowed.

## Sources

- [Configuration file format](https://garagehq.deuxfleurs.fr/documentation/reference-manual/configuration/) — accessed 2026-12-16
- [Quick Start](https://garagehq.deuxfleurs.fr/documentation/quick-start/) — accessed 2026-12-16
- [Garage releases](https://garagehq.deuxfleurs.fr/_releases.html) — accessed 2026-12-16
