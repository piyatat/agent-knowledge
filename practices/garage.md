---
id: garage
title: Garage — S3 storage you run, metrics open until a token is set
tags: [garage, s3, storage, self-hosted]
kind: tool
category: storage-media
status: active
updated: 2026-12-16
when_to_use: Storing S3 objects on Garage you run, where metrics stay open until a token is set and a single-node start keeps no second copy, instead of frozen MinIO community
---

## Summary

**Garage** is the S3-compatible object store from Deuxfleurs that you run. The releases list's newest entry on 2026-12-16 is **v2.6.0** (2026-11-24). The quick start's container example names that same tag. A node with no layout has no role, so it does not store data. The Prometheus metrics endpoint stays open unless a metrics token is set or metrics are required to present one ([`garage-metrics-without-token`](../failure-modes/garage-metrics-without-token.md)). MinIO ([`minio`](../practices/minio.md)) is the other server you run; its community edition is frozen. Amazon S3 ([`amazon-s3`](../practices/amazon-s3.md)) and Cloudflare R2 ([`cloudflare-r2`](../practices/cloudflare-r2.md)) are hosted.

## Notes

- **Where to get it.** The download page is `links.get`. It points at the release builds, container images, and development builds. The quick start also says a distribution package may already exist. This note does not repeat those commands. The server looks for `/etc/garage.toml` unless the process is told otherwise.
- **What a start opens.** The quick-start configuration binds the S3 API on `[::]:3900`, the web endpoint on `[::]:3902`, and the admin API on `[::]:3903`. That IPv6 any-address form accepts connections on every interface. The same example stores metadata and data under `/tmp`, which a reboot clears, and it sets replication to one copy. The page says that single-node shape is not for production because there is no second copy. `--single-node` assigns the layout for you. Without it, `garage status` shows `NO ROLE ASSIGNED` until a layout is applied, and capacity on a one-node layout is ignored. Since **v2.6.0** the admin GUI is on port 3903 and asks for the admin token from the config file.
- **Tokens.** Since **v2.0**, an unset `admin_token` does not leave the admin API open. Only tokens created in the cluster work, and those can expire and can be limited to a subset of calls. If `admin_token` is set, it is a full-scope token that does not expire. The metrics endpoint is the exception: if `metrics_token` is unset and `metrics_require_token` is not true, `/metrics` needs no credential. The quick-start configuration sets both tokens. A container publish of ports 3900 through 3903, as in that page's example, exposes them on the host's interfaces.
- **S3 gaps.** Keys and buckets are separate. A key cannot use a bucket until it is allowed. The quick start says ACL and bucket policy are not implemented. The region string in that example is `garage`, not an AWS region name.
- **Alternatives.** MinIO ([`minio`](../practices/minio.md)) when the client already speaks that server's API and a current AIStor build is acceptable. Amazon S3 ([`amazon-s3`](../practices/amazon-s3.md)) or Cloudflare R2 ([`cloudflare-r2`](../practices/cloudflare-r2.md)) when the objects should not live on disks you operate.
- **Caveats.** `--default-bucket` (since **v2.3.0**) creates a key and a bucket from environment variables and implies the default access key. The Docker example on the quick start does not mount persistent volumes, so stopping the container drops the data.

## Sources

- [Download Garage](https://garagehq.deuxfleurs.fr/download/) — accessed 2026-12-16
- [Garage releases](https://garagehq.deuxfleurs.fr/_releases.html) — accessed 2026-12-16
- [Quick Start](https://garagehq.deuxfleurs.fr/documentation/quick-start/) — accessed 2026-12-16
- [Configuration file format](https://garagehq.deuxfleurs.fr/documentation/reference-manual/configuration/) — accessed 2026-12-16
