---
id: seaweedfs-allow-all-s3
title: SeaweedFS S3 accepted unsigned requests, or the Admin UI had no login
kind: knowledge
tags: [seaweedfs, s3, auth, storage]
status: active
updated: 2026-12-18
when_to_use: A SeaweedFS S3 call succeeded with no signature, or the Admin UI on port 12535 opened with no login
---

## Summary

SeaweedFS ([`seaweedfs`](../practices/seaweedfs.md)) starts the S3 gateway in Allow All mode when no credential is configured. The Admin UI on port 12535 also has no authentication by default. An unsigned client can create buckets and write objects until the first identity exists.

## Notes

- **Allow All is the default.** The S3 credentials page and the `weed mini` quick start both say that with no config file, filer identity, Admin UI user, or AWS key pair, every S3 operation is permitted. The AWS CLI example for that state uses `--no-sign-request`.
- **The first credential turns auth on for good.** Adding any identity switches the gateway to Authentication Required. Removing every credential later does not restore Allow All. Starting with `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` enables auth from the first request. Those environment variables create a global admin and cannot be limited to one bucket.
- **Admin UI and filer UI are separate surfaces.** Port 12535 manages users and credentials and has no authentication by default. Port 8888 is the filer browser and can upload files. Closing S3 auth does not by itself lock those UIs.
- **A Write key is not a read key.** `Write` does not include `Read`. From 4.49, setting `x-amz-acl` on upload also needs `WriteAcp`. Some clients send `x-amz-acl: private` on every upload.

## Sources

- [Quick Start with weed mini](https://github.com/seaweedfs/seaweedfs/wiki/Quick-Start-with-weed-mini) — accessed 2026-12-18
- [S3 Credentials](https://github.com/seaweedfs/seaweedfs/wiki/S3-Credentials) — accessed 2026-12-18
- [seaweedfs 4.58](https://github.com/seaweedfs/seaweedfs/releases/latest) — accessed 2026-12-18
