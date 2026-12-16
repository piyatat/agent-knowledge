---
id: apisix-default-admin-key
title: APISIX Admin API answered with the example key, and etcd had no authentication
kind: knowledge
tags: [apisix, admin, etcd, auth]
status: active
updated: 2026-12-16
when_to_use: An APISIX Admin API on port 9180 accepted the example key, or etcd on 2379 accepted a client with no authentication
---

## Summary

The Apache APISIX ([`apisix`](../practices/apisix.md)) Docker example publishes the Admin API and a fixed admin key, and it starts etcd with authentication off. A package install does not use that same key: an empty admin key is generated and written into the config. Either way, the Admin API listens on every interface unless the address is changed.

## Notes

- **The Docker key is public.** The example config sets the admin key to `edd1c9f034335f136f87ad84b625c8f1` and `allow_admin` to `0.0.0.0/0`. The viewer key `4054f7cf07e344346cd3f287985e76a2` can read configuration. The Compose file publishes **9180**, **9080**, **9091**, **9443**, **9092**, and etcd **2379**. The etcd service sets authentication off and listens on every interface inside the container.
- **Control and metrics.** The same example turns the control API on at `0.0.0.0:9092` and the Prometheus export at `0.0.0.0:9091`. The install guide says not to expose the control API, and to restrict metrics to the monitoring path.
- **A generated key is still on disk.** In the repository config example, `admin_key_required` is true and the admin key starts empty. APISIX generates a key for an empty admin-role entry and writes it back into the config file. That file is then the secret. Omitting `allow_admin` allows every address, even when a key is set.
- **What a key can do.** An `admin` key can read and change routes. A `viewer` key can read. Data-plane rate limits do not apply to the Admin API. etcd ([`etcd`](../practices/etcd.md)) in this example has no authentication of its own, so a client that can reach **2379** can read the stored routes without the Admin key.

## Sources

- [APISIX installation](https://apisix.apache.org/docs/apisix/installation-guide/) — accessed 2026-12-16
- [APISIX Admin API](https://apisix.apache.org/docs/apisix/admin-api/) — accessed 2026-12-16
- [APISIX Docker example config](https://github.com/apache/apisix-docker/blob/master/example/apisix_conf/config.yaml) — accessed 2026-12-16
- [APISIX Docker Compose example](https://github.com/apache/apisix-docker/blob/master/example/docker-compose.yml) — accessed 2026-12-16
