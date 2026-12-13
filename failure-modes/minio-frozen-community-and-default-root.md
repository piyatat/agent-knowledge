---
id: minio-frozen-community-and-default-root
title: A MinIO community server had no patches, or root was minioadmin
tags: [minio, s3, storage, credentials]
kind: knowledge
status: active
updated: 2026-12-13
when_to_use: A MinIO process was a frozen community build, or an S3 client signed in with the published minioadmin root pair
---

## Summary

MinIO ([`minio`](../practices/minio.md)) no longer maintains the AGPLv3 community edition, and the community quickstart's unconfigured server still starts with a published root pair. An agent that installs "MinIO" from an old binary, or that treats `minioadmin` as a private password, will store data on an unpatched server with a known root credential.

## Notes

- **The community line is frozen.** The pricing FAQ says the AGPLv3 codebase receives no new features, bug fixes, or security patches, and that AIStor is the maintained product. The community quickstart still describes a source build and says legacy precompiled binaries will not receive updates. A binary from those historical locations is not a current server. AIStor Free covers one node. A multi-node deployment is an Enterprise Lite or Enterprise subscription, and the Free build may not be redistributed.
- **Published root credentials.** The community quickstart says that when the root user and root password are unset, the server uses the access key `minioadmin` and the secret `minioadmin`. Anything that can reach the API can then act as root. Setting those values is a separate step from starting the process. The quickstart's API example listens on port 9000. It also says the console port is random unless one is set, so a console URL copied from another machine is not reliable.
- **Two vendor pages disagree about updates.** The quickstart recommends a source build for security updates. The pricing FAQ says the community codebase is frozen. Plan on the pricing FAQ: a community process does not get patches. AIStor is the line that does.

## Sources

- [AIStor subscriptions and pricing](https://www.min.io/pricing) — accessed 2026-12-13
- [MinIO community quickstart](https://charts.min.io/) — accessed 2026-12-13
