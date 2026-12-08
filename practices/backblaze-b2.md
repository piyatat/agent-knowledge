---
id: backblaze-b2
title: Backblaze B2 — S3-compatible object storage
kind: service
tags: [backblaze, b2, storage, s3]
status: active
updated: 2026-12-08
when_to_use: Storing objects with an S3-compatible API when egress is free up to three times average storage, unlike R2 or an AWS account
---

## Summary

**Backblaze B2** is always-hot object storage with an S3-compatible API and a native API. Pay-as-you-go storage on the pricing page starts at **$6.95 per TB per 30 days**, with the first **10 GB** free. Egress is free up to **3×** average monthly storage, then **$0.01 per GB**, unless the download goes through a listed partner. That is not Cloudflare R2 ([`cloudflare-r2`](../practices/cloudflare-r2.md)), which has no egress fee, and not Amazon S3 ([`amazon-s3`](../practices/amazon-s3.md)). The S3 gaps and the rate mismatch are [`backblaze-b2-egress-and-s3-gaps`](../failure-modes/backblaze-b2-egress-and-s3-gaps.md).

## Notes

- **Account.** The cloud-storage page links to the B2 sign-up at `https://www.backblaze.com/sign-up/cloud-storage`. That page stayed up on 2026-12-08 with the title Try B2 Cloud Storage. Overdrive is a quote, not that form.
- **Storage rate.** The pricing card is $6.95/TB/30-days, billed on byte-hours, monthly or as a 1- to 5-year capacity commit. No minimum file size and no minimum storage duration. The transaction-class page still says storage after the first 10 GB is **$0.005 per GB per month**. Those two pages do not print the same per-gigabyte rate. Plan storage against the pricing card until Backblaze reconciles them. Uploads are not charged as bandwidth. Class A, B, and C calls are free on pay-as-you-go, including `PutObject`, `GetObject`, `DeleteObject`, and `ListObjects`. Class D is event notification: the first **2,500** calls each day are free, then **$0.004 per 10,000**.
- **Egress.** Average monthly storage is byte-hours over the billing cycle. Egress above 3× that average is $0.01/GB. Downloads through the partners named on the pricing page are free without that cap: Fastly, Cloudflare, bunny.net, CacheFly, CoreWeave, Equinix Metal, Vultr, and phoenixNAP. **B2 Overdrive** starts at **$15 per TB per month**, includes unlimited egress to any destination, needs a multi-petabyte commitment, and is quoted.
- **S3 compatibility.** The S3-compatible API is a syntax layer over the same storage, not a full S3 clone. File and bucket names follow B2's rules, not AWS's. Object ACLs are not supported: Get Object ACL returns the bucket ACL (`private` or `public-read`). Put Bucket ACL accepts only those two values and only when they already match the bucket. Get Object Tagging returns an empty tag set. `x-amz-tagging` is rejected on Copy Object and Put Object. `x-amz-tagging-directive` is ignored. The unsupported list on the same page names ACLs, IAM roles, object tagging, website configuration, and browser uploads that POST to a pre-signed URL. Pre-signed GET and PUT are supported. The unsupported list and the ACL section disagree about whether any ACL call works. Treat object ACLs, tags, and IAM roles as absent.

## Sources

- [Try B2 Cloud Storage](https://www.backblaze.com/sign-up/cloud-storage) — accessed 2026-12-08
- [B2 Cloud Storage](https://www.backblaze.com/cloud-storage) — accessed 2026-12-08
- [B2 Cloud Storage pricing](https://www.backblaze.com/cloud-storage/pricing) — accessed 2026-12-08
- [Transaction pricing](https://www.backblaze.com/cloud-storage/transaction-pricing) — accessed 2026-12-08
- [S3-Compatible API](https://www.backblaze.com/docs/cloud-storage-s3-compatible-api) — accessed 2026-12-08
