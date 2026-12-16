---
id: milvus-auth-off-and-published-ports
title: Milvus accepted a client with no login, or etcd was on every interface
tags: [milvus, vectors, auth, etcd]
kind: knowledge
status: active
updated: 2026-12-16
when_to_use: A Milvus port answered without a token, or the embedded etcd port was reachable from another machine
---

## Summary

Milvus ([`milvus`](../practices/milvus.md)) leaves user authorization off, and the Docker install publishes the client port, the metrics port, and etcd on every host address. The sample token `root:Milvus` is the default root password only after authorization is turned on. Zilliz Cloud ([`zilliz-cloud`](../practices/zilliz-cloud.md)) is the managed cluster.

## Notes

- **Off means the client port does not check a user.** Troubleshooting says `common.security.authorizationEnabled` defaults to false. Until it is true, a client does not need the `root:Milvus` token the quickstart shows. After it is true, that password is the initial root password, and editing `defaultRootPassword` does not rotate a root user that already exists.
- **Port 9091 is a second door.** `adminAuthEnabled` defaults to false. That port serves management routes, the log level, the event log, the profiler, and the web console. Turning admin auth on still leaves health probes open, still uses plain HTTP, and asks some clients for an extra header. The setting cannot be flipped through the management config endpoint.
- **The install publishes etcd.** The Docker page says the script maps ports 19530, 9091, and 2379 with no host address, and that embedEtcd.yaml listens on `0.0.0.0:2379`. A later start keeps the first container's publish options. Embedded etcd does not support the username and password that external etcd auth defaults to (`etcdadmin` / `etcdadmin`, auth enabled). Milvus turns that auth off when etcd is embedded.
- **The script is not a pinned release.** The same page still discusses image tag v3.0.7 while the GitHub latest tag is v3.0.8, and it says the script is taken from the master branch. Inspect the image the script selects before treating the cluster as that release.

## Sources

- [Run Milvus in Docker](https://milvus.io/docs/install_standalone-docker.md) — accessed 2026-12-16
- [Milvus troubleshooting](https://milvus.io/docs/troubleshooting.md) — accessed 2026-12-16
- [Authenticate user access](https://milvus.io/docs/authenticate.md) — accessed 2026-12-16
- [Milvus v3.0.8](https://github.com/milvus-io/milvus/releases/latest) — accessed 2026-12-16
