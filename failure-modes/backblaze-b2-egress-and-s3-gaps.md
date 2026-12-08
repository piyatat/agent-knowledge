---
id: backblaze-b2-egress-and-s3-gaps
title: B2 egress billed past 3x storage, or an S3 call was a no-op
tags: [backblaze, b2, storage, s3]
kind: knowledge
status: active
updated: 2026-12-08
when_to_use: A Backblaze B2 bill shows egress, or an S3 client set an object ACL, tags, or an IAM role
---

## Summary

Backblaze B2 ([`backblaze-b2`](../practices/backblaze-b2.md)) does not bill the same way as S3 or R2. Egress past three times average storage costs money, and several S3 calls succeed or fail without doing what the AWS call would do.

## Notes

- **Egress.** Free egress is 3× average monthly storage, measured in byte-hours, then $0.01/GB. Downloads through Fastly, Cloudflare, bunny.net, CacheFly, CoreWeave, Equinix Metal, Vultr, or phoenixNAP are outside that cap. Overdrive's unlimited egress is a separate quoted plan. Class A, B, and C API calls, including upload, download, list, and delete, are free. Class D event notifications are free for the first 2,500 calls each day, then $0.004 per 10,000.
- **Two storage rates.** The pricing card is $6.95 per TB per 30 days after 10 GB. The transaction-class page says $0.005 per GB per month after that same 10 GB. Do not multiply one page's rate and expect the other page's invoice.
- **S3 calls that do not match AWS.** Object ACLs are not stored. Get Object ACL returns the bucket ACL. Put Bucket ACL only toggles `private` and `public-read`, and only when the value already matches. Get Object Tagging returns no tags. A tagging header on put or copy is rejected. A tagging directive on copy is ignored. IAM roles, website configuration, and browser POST uploads to a pre-signed URL are on the unsupported list. Pre-signed GET and PUT still work. Names that S3 accepts can still be illegal on B2.

## Sources

- [B2 Cloud Storage pricing](https://www.backblaze.com/cloud-storage/pricing) — accessed 2026-12-08
- [Transaction pricing](https://www.backblaze.com/cloud-storage/transaction-pricing) — accessed 2026-12-08
- [S3-Compatible API](https://www.backblaze.com/docs/cloud-storage-s3-compatible-api) — accessed 2026-12-08
