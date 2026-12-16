---
id: amazon-s3
title: Amazon S3 — object storage on AWS
kind: service
tags: [aws, s3, storage, objects]
status: active
updated: 2026-12-05
when_to_use: Storing blobs in Amazon S3, where a new bucket blocks public access and ACLs stay off, instead of R2 with no egress fee or a MinIO server you run
---

## Summary

**Amazon S3** is AWS object storage. You pay for storage, requests, retrieval, and data transfer, with no minimum charge, and the rates depend on the bucket’s Region and storage class. A new bucket starts with all four Block Public Access settings on and with ACLs disabled. Sign-up is an AWS account (`links.get`). Use S3 when the app already runs on AWS. Use Cloudflare R2 ([`cloudflare-r2`](../practices/cloudflare-r2.md)) when internet egress must be free.

## Notes

- **Access.** Create the account at `links.get`. The user guide is `links.docs`. Callers use IAM (a user, a role, or temporary credentials). A bucket policy can grant more, and Block Public Access can refuse a public grant even when the policy allows it. Creating a bucket with all four Block Public Access settings on needs only `s3:CreateBucket`. Turning any of them off needs `s3:PutBucketPublicAccessBlock`. The default object-ownership setting is `BucketOwnerEnforced`, so ACLs stay off until you change that.
- **Price.** There is no setup fee and no minimum. Storage, requests, retrieval, transfer, and management features are billed separately, and the numbers differ by Region and class. LIST requests for any class are charged at the same rate as S3 Standard PUT, COPY, and POST. DELETE and CANCEL requests are free. Browsing the console makes the same GET and LIST calls as the API. Intelligent-Tiering can store objects under 128 KB, but auto-tiering only watches objects of at least 128 KB; smaller ones stay on the Frequent Access rate with no monitoring charge. Copying an object inside one Region does not add a data-transfer charge. A copy across Regions does, and that charge is billed to the source bucket owner. There is no data-transfer charge between S3 and another AWS service in the same Region.
- **Free plan.** The S3 FAQ still prints two offers for new customers. One is 5 GB of Standard storage, 20,000 GET requests, 2,000 PUT requests, and 100 GB of data transfer out each month for one year, unused amounts do not roll over, and GovCloud is excluded. The same answer also says that from 15 July 2025 new accounts get up to $200 in Free Tier credits, choose a free plan or a paid plan at sign-up, and that the free plan lasts 6 months. Credits must be used within 12 months of account creation. The Free Tier site says a new free-plan account starts with $100, can earn up to $100 more, closes at 6 months or when the credits run out, and is not charged unless you convert to a paid plan or turn on a paid-only service. S3 is listed on both plans. Plan against the Free Tier site for an account opened under that program, and do not assume the 5 GB monthly line still applies ([`amazon-s3-list-and-public-block`](../failure-modes/amazon-s3-list-and-public-block.md)).
- **Limits that surprise agents.** A new bucket rejects a public ACL. Incomplete multipart uploads are stored, and billed, until you abort them or a lifecycle rule does. Details: [`amazon-s3-list-and-public-block`](../failure-modes/amazon-s3-list-and-public-block.md).
- **Alternatives.** R2 ([`cloudflare-r2`](../practices/cloudflare-r2.md)) when egress to the internet should be $0 and an S3-compatible API is enough. Google Cloud Storage ([`google-cloud-storage`](../practices/google-cloud-storage.md)) when the blobs should sit next to BigQuery or Pub/Sub. Supabase Storage ([`supabase`](../practices/supabase.md)) when the files belong next to that project’s Postgres. Cloudinary ([`cloudinary`](../practices/cloudinary.md)) when delivery should resize images.

## Sources

- [What is Amazon S3?](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html) — accessed 2026-12-04
- [Amazon S3 pricing](https://aws.amazon.com/s3/pricing/) — accessed 2026-12-04
- [Amazon S3 FAQs](https://aws.amazon.com/s3/faqs/) — accessed 2026-12-04
- [AWS Free Tier](https://aws.amazon.com/free/) — accessed 2026-12-04
- [Creating a general purpose bucket](https://docs.aws.amazon.com/AmazonS3/latest/userguide/create-bucket-overview.html) — accessed 2026-12-04
- [CreateBucket](https://docs.aws.amazon.com/AmazonS3/latest/API/API_CreateBucket.html) — accessed 2026-12-04
- [Blocking public access to your Amazon S3 storage](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html) — accessed 2026-12-04
- [Uploading and copying objects using multipart upload](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html) — accessed 2026-12-04
- [Amazon S3](https://aws.amazon.com/s3/) — accessed 2026-12-04
- [AWS account sign-up](https://signup.aws.amazon.com/billing/signup) — accessed 2026-12-04
