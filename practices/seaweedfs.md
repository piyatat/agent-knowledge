---
id: seaweedfs
title: SeaweedFS — S3 storage you run, open until the first credential
kind: tool
tags: [seaweedfs, s3, storage, self-hosted]
status: active
updated: 2026-12-18
when_to_use: Storing objects on SeaweedFS you run, where S3 stays in Allow All mode until the first credential and the Admin UI has no login, instead of Garage or MinIO
---

## Summary

**SeaweedFS** is object, file, and S3-compatible storage you run. The latest GitHub release on 2026-12-18 is **4.58**. `weed mini` starts master, volume, filer, S3, WebDAV, and the Admin UI in one process. With no S3 credential, the gateway stays in Allow All mode ([`seaweedfs-allow-all-s3`](../failure-modes/seaweedfs-allow-all-s3.md)). Garage ([`garage`](../practices/garage.md)) is the other S3 server you run, with metrics open until a token is set. MinIO ([`minio`](../practices/minio.md)) is the community object store whose AGPL edition is frozen.

## Notes

- **Where to get it.** Releases are on the GitHub releases page. The wiki quick start uses `weed mini` and the `chrislusf/seaweedfs` image, whose default command is `weed mini -dir=/data`. The image publishes S3 **8333**, filer **8888**, master **9333**, and Admin UI **12535**.
- **`weed mini` ports.** The quick start lists Master UI **9333**, volume **9340**, filer UI **8888**, S3 **8333**, WebDAV **7333**, and Admin UI **12535**. Iceberg REST is on **8181**. A multi-component `weed server -filer -s3` uses volume port **8080** instead of **9340**. `weed mini` runs a single master, with no Raft quorum.
- **S3 auth is off until a credential exists.** No config file, filer identity, Admin UI user, or `AWS_ACCESS_KEY_ID` plus `AWS_SECRET_ACCESS_KEY` means every S3 operation is allowed. The first identity switches the gateway to Authentication Required and that change is one-way: removing every credential later does not return to Allow All. Environment variables grant global admin and cannot be scoped to one bucket.
- **The Admin UI has no login by default.** The quick start says authentication on port 12535 is configurable and off until you set it. The filer UI on 8888 can upload files.
- **Write is not Read.** An identity with `Write` can upload, copy, and delete, and still cannot read. Since **4.49**, an upload that sets an ACL also needs `WriteAcp`.
- **Alternatives.** Garage when you want a smaller S3 layout with replication you set yourself. MinIO AIStor when that product's maintained server is the requirement. Amazon S3 ([`amazon-s3`](../practices/amazon-s3.md)) when the bucket should live in AWS.

## Sources

- [SeaweedFS wiki](https://github.com/seaweedfs/seaweedfs/wiki) — accessed 2026-12-18
- [Quick Start with weed mini](https://github.com/seaweedfs/seaweedfs/wiki/Quick-Start-with-weed-mini) — accessed 2026-12-18
- [S3 Credentials](https://github.com/seaweedfs/seaweedfs/wiki/S3-Credentials) — accessed 2026-12-18
- [seaweedfs 4.58](https://github.com/seaweedfs/seaweedfs/releases/latest) — accessed 2026-12-18
