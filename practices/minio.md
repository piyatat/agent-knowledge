---
id: minio
title: MinIO — community object store is frozen; AIStor is the maintained server
tags: [minio, s3, storage, objects]
kind: tool
status: active
updated: 2026-12-13
when_to_use: Storing objects on a MinIO server you run, where the AGPLv3 community edition is frozen and AIStor Free is single-node
---

## Summary

**MinIO** is S3-compatible object storage you run. The pricing FAQ says the original AGPLv3 community edition is end of life: the codebase is frozen, with no new features, bug fixes, or security patches. **AIStor** is the maintained, commercially licensed line. AIStor Free is a single-node deployment at no charge, and redistribution is prohibited. Multi-node starts at Enterprise Lite ([`minio-frozen-community-and-default-root`](../failure-modes/minio-frozen-community-and-default-root.md)). Amazon S3 ([`amazon-s3`](../practices/amazon-s3.md)) and Cloudflare R2 ([`cloudflare-r2`](../practices/cloudflare-r2.md)) are hosted object stores. This entry is the server.

## Notes

- **Where to get the maintained server.** The AIStor download page is `links.get`. It lists packages for Kubernetes, Linux, Windows, and macOS, and it asks for a license key. The pricing page's Free tier is single-node, self-supported, and free of charge. Enterprise Lite is the multi-node tier below 400 TiB. Enterprise is the tier above that, with the paid support terms on that page. AIStor is commercially licensed. Redistribution of the Free build is prohibited.
- **The community edition.** The pricing FAQ says MinIO OSS is no longer maintained and tells existing users to evaluate alternatives or move to AIStor. The community quickstart disagrees in one sentence: it still recommends a source build for features and security updates. Treat the pricing FAQ as the product status. That quickstart also says precompiled community binaries are no longer shipped or maintained, names historical download locations, and says a source build needs Go 1.24. It says production use of a binary you compiled is at your own risk and that AGPLv3 provides no warranty.
- **Default root on the community quickstart.** That page says a deployment started from the source build uses the root access key `minioadmin` and the secret `minioadmin`. The API example on the quickstart is port **9000**. The same page says the console port is chosen at random unless a console address is set.
- **Alternatives.** S3 when the objects should live in AWS. R2 when the objects should live on Cloudflare and egress fees are the reason. Garage ([`garage`](../practices/garage.md)) when the disks should stay on machines you operate and the cluster should be the current Garage release rather than a frozen community binary. AIStor when the disks should stay on machines you operate and a current MinIO build is required.

## Sources

- [AIStor subscriptions and pricing](https://www.min.io/pricing) — accessed 2026-12-13
- [AIStor Server download](https://www.min.io/download/aistor-server) — accessed 2026-12-13
- [MinIO community quickstart](https://charts.min.io/) — accessed 2026-12-13
