---
id: milvus
title: Milvus — a vector database you run, open until authorization is turned on
tags: [milvus, vectors, auth, self-hosted]
kind: tool
category: vector-retrieval
status: active
updated: 2026-12-16
when_to_use: Running Milvus yourself, where authorization is off and the Docker install publishes ports on every address, instead of Zilliz Cloud
---

## Summary

**Milvus** is a vector database you run. GitHub's latest release is **v3.0.8** (16 December 2026); the release note on that tag was still empty. User authentication is off until `common.security.authorizationEnabled` is set, and the Docker install page publishes the client, metrics, and etcd ports with no host address ([`milvus-auth-off-and-published-ports`](../failure-modes/milvus-auth-off-and-published-ports.md)). Zilliz Cloud ([`zilliz-cloud`](../practices/zilliz-cloud.md)) is the managed service.

## Notes

- **Where to get it.** The Docker install page is `links.get`. It tells you to download a shell script from the repository's master branch and to inspect the image tag before starting it. This note does not repeat that script. The page says the script's image can differ from the **v3.0.7** tag it still discusses, and that an upgrade command does not check a supported version path. The quickstart, for a local library rather than that server, pins PyMilvus **3.0.4** and Milvus Lite **3.2.2**.
- **What the Docker script exposes.** It publishes ports **19530**, **9091**, and **2379** without a host address, so those ports listen on every host address. The embedded etcd file in that setup listens on `0.0.0.0:2379`. The page says the script starts the container without the default seccomp profile, and that a later start reuses the first container's port options. The WebUI example is `http://127.0.0.1:9091/webui/`. Milvus 3.0 images run as the non-root `milvus` user; a root-owned data directory fails at startup.
- **Authorization is off.** Troubleshooting says `common.security.authorizationEnabled` defaults to false. The authenticate page shows turning it on, then connecting as `root` with password `Milvus`. Changing `defaultRootPassword` later does not change a root user that already exists. `adminAuthEnabled` defaults to false, so port 9091's management routes, log level, event log, profiler, and web console do not require a login. Health probes stay open even after admin auth is on, and that port stays plain HTTP. `enablePublicPrivilege` defaults to true.
- **Other defaults that surprise a first cluster.** In Milvus 3.0, `etcd.auth.enabled` defaults to true with the user and password `etcdadmin`. Embedded etcd cannot use that auth and turns it off with a warning. Object storage defaults include address `localhost:9000`, TLS off, and bucket name `a-bucket`. Memory protection for writes defaults to on.
- **A page addressed to coding assistants.** The quickstart ends with a short section that tells coding assistants to install a Milvus skill. This note does not repeat that request.
- **Alternatives.** Zilliz Cloud when the cluster should start with a vendor login. Qdrant ([`qdrant`](../practices/qdrant.md)) when a single process and an API key are enough. Chroma ([`chroma`](../practices/chroma.md)) when the server is the smaller one that also has no built-in login.

## Sources

- [Run Milvus in Docker](https://milvus.io/docs/install_standalone-docker.md) — accessed 2026-12-16
- [Authenticate user access](https://milvus.io/docs/authenticate.md) — accessed 2026-12-16
- [Milvus troubleshooting](https://milvus.io/docs/troubleshooting.md) — accessed 2026-12-16
- [Milvus quickstart](https://milvus.io/docs/quickstart.md) — accessed 2026-12-16
- [Milvus v3.0.8](https://github.com/milvus-io/milvus/releases/latest) — accessed 2026-12-16
