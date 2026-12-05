---
id: amazon-s3-list-and-public-block
title: An S3 list or unfinished upload bills, or a new bucket stays private
kind: knowledge
tags: [aws, s3, storage, billing]
status: active
updated: 2026-12-04
when_to_use: An S3 bill jumped after listings or an aborted upload, a public object 403s, or the free allowance was not the 5 GB line
---

## Summary

Amazon S3 charges a LIST like a Standard PUT, keeps incomplete multipart parts on the bill until they are aborted, and creates new buckets with public access blocked. The FAQ’s older 5 GB monthly allowance and the Free Tier credit plan describe different offers. Plan the new account against the Free Tier site ([`amazon-s3`](../practices/amazon-s3.md)).

## Notes

- **Lists are writes on the bill.** LIST requests for every storage class use the S3 Standard PUT, COPY, and POST price. DELETE and CANCEL are free. Opening the console and paging through a prefix spends the same GET and LIST charges as an SDK loop. A job that lists a large bucket to “see if the upload worked” can cost more than the PUTs that stored the objects.
- **Unfinished multipart uploads stay stored.** After `CreateMultipartUpload`, S3 keeps every uploaded part until you complete or abort the upload, and bills storage, bandwidth, and requests for those parts. Aborting removes the artifacts and has no early-delete charge. A lifecycle rule with `AbortIncompleteMultipartUpload` is what clears uploads a client never finishes. Parts headed for Glacier Flexible Retrieval or Glacier Deep Archive are not billed as those archive classes while the upload is still open: staging storage is billed at Standard rates, and only `CompleteMultipartUpload` uses the archive request rate.
- **A new bucket is not public.** All four Block Public Access settings start enabled. A `CreateBucket` that tries to set a public ACL fails. To allow a public policy you create the bucket first, then call `DeletePublicAccessBlock`, which needs `s3:PutBucketPublicAccessBlock`. Account and organization Block Public Access still win over a looser bucket setting: S3 applies the most restrictive combination. A 403 on a public URL is often this block, not a missing object.
- **Two free-tier stories.** The S3 FAQ still says new customers get 5 GB of Standard, 20,000 GETs, 2,000 PUTs, and 100 GB of transfer out each month for one year, except GovCloud, with no rollover. The same FAQ says that from 15 July 2025 a new account gets up to $200 in credits, picks a free or paid plan, and that the free plan lasts 6 months, with credits usable for 12 months from account creation. The Free Tier site says the free plan starts with $100, can earn up to $100 more, closes at 6 months or when credits run out, and does not charge unless you convert to paid or enable a paid-only service. Do not budget a new free-plan account as if the 5 GB monthly line were still a separate hard allowance.

## Sources

- [Amazon S3 pricing](https://aws.amazon.com/s3/pricing/) — accessed 2026-12-04
- [Amazon S3 FAQs](https://aws.amazon.com/s3/faqs/) — accessed 2026-12-04
- [AWS Free Tier](https://aws.amazon.com/free/) — accessed 2026-12-04
- [CreateBucket](https://docs.aws.amazon.com/AmazonS3/latest/API/API_CreateBucket.html) — accessed 2026-12-04
- [Creating a general purpose bucket](https://docs.aws.amazon.com/AmazonS3/latest/userguide/create-bucket-overview.html) — accessed 2026-12-04
- [Blocking public access to your Amazon S3 storage](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html) — accessed 2026-12-04
- [Uploading and copying objects using multipart upload](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html) — accessed 2026-12-04
