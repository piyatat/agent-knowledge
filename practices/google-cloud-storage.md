---
id: google-cloud-storage
title: Google Cloud Storage — objects, classes, and a remote MCP
kind: service
tags: [gcp, storage, objects, mcp]
status: active
updated: 2026-12-05
when_to_use: Storing blobs in Google Cloud, or letting an agent read and write a Cloud Storage bucket
---

## Summary

**Cloud Storage** is Google Cloud’s object store. You pay for the bytes stored, the requests, retrieval on colder classes, and data transferred out. The product page’s free line is 5 GiB of Standard storage, 5,000 Class A and 50,000 Class B operations, and 100 GiB of outbound transfer, plus $300 in credits for a new customer. The pricing page’s Always Free table uses GB and only three US regions. Sign-up is the Google Cloud free trial (`links.get`). Use Cloud Storage when the rest of the app is already on Google Cloud. Use Amazon S3 ([`amazon-s3`](../practices/amazon-s3.md)) on AWS, and Cloudflare R2 ([`cloudflare-r2`](../practices/cloudflare-r2.md)) when internet egress must be free.

## Notes

- **Access.** The product page’s free-trial button is `links.get`. It redirects to a Google account sign-up whose continue URL is that same trial link. Callers use IAM. The remote MCP server is `https://storage.googleapis.com/storage/mcp` (Streamable HTTP, global endpoint only). It turns on with the Cloud Storage API and turns off only when that API is disabled. It does not accept API keys. OAuth scopes are `https://www.googleapis.com/auth/devstorage.read_only` and `https://www.googleapis.com/auth/devstorage.read_write`. Tool calls also need `roles/mcp.toolUser`. Reading needs Storage Object Viewer; `write_text` needs Storage Object Creator; deleting objects needs Storage Object User or Admin; creating or deleting buckets needs Storage Admin.
- **Price.** The product page lists starting rates of $0.02, $0.01, $0.004, and $0.0012 per GiB-month for Standard, Nearline, Coldline, and Archive. The pricing page’s region table is per GiB-hour: $0.000027397, $0.000013699, $0.000005479, and $0.000001644. A dual-region bills both underlying regions; the Iowa-and-Oregon Standard example is $0.022 per GB-month on each region’s SKU. Storage is prorated per object and follows the object’s class, including noncurrent and soft-deleted objects. Nearline, Coldline, and Archive have minimum durations of 30, 90, and 365 days. Reading them adds $0.01, $0.02, or $0.05 per GiB on top of the operation. Standard has no retrieval fee and no minimum duration. Retrieval is charged on the bytes served, not the whole object. Autoclass adds $0.0025 per 1,000 objects per 30 days and skips objects under 128 KiB. A bucket tag is $0.005 per month and is outside Always Free.
- **Free allowance.** The pricing page’s Always Free line is 5 GB-months of Standard, 5,000 Class A operations, 50,000 Class B operations, and 100 GB of North America egress to each Google Cloud transfer destination except Australia and China. It applies only to `US-WEST1`, `US-CENTRAL1`, and `US-EAST1` combined, during and after the trial, and not to Rapid storage. The product page prints 5 GiB, 55,000 operations, and 100 GiB, and says new customers also get $300 in credits. Plan the monthly allowance against the pricing page ([`gcs-list-soft-delete-and-mcp`](../failure-modes/gcs-list-soft-delete-and-mcp.md)).
- **Limits that surprise agents.** Listing objects or buckets is a Class A operation. Deletes are free. Soft delete is on by default for seven days and still bills. The MCP server writes text only, at most 8 MiB, and can delete buckets and objects. Details: [`gcs-list-soft-delete-and-mcp`](../failure-modes/gcs-list-soft-delete-and-mcp.md).
- **Alternatives.** S3 ([`amazon-s3`](../practices/amazon-s3.md)) when the stack is already on AWS. R2 ([`cloudflare-r2`](../practices/cloudflare-r2.md)) when egress to the internet should be $0. BigQuery ([`google-bigquery`](../practices/google-bigquery.md)) when the data is warehouse tables, not blobs.

## Sources

- [Cloud Storage](https://cloud.google.com/storage) — accessed 2026-12-05
- [Cloud Storage pricing](https://cloud.google.com/storage/pricing) — accessed 2026-12-05
- [Soft delete](https://docs.cloud.google.com/storage/docs/soft-delete) — accessed 2026-12-05
- [Public access prevention](https://docs.cloud.google.com/storage/docs/public-access-prevention) — accessed 2026-12-05
- [Use the Cloud Storage MCP server](https://docs.cloud.google.com/storage/docs/use-cloud-storage-mcp) — accessed 2026-12-05
- [Google Cloud free-trial sign-up](https://console.cloud.google.com/freetrial?redirectPath=/storage) — accessed 2026-12-05
