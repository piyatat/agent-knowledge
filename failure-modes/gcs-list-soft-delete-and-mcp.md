---
id: gcs-list-soft-delete-and-mcp
title: A Cloud Storage list or soft delete billed, or MCP wrote or deleted an object
kind: knowledge
tags: [gcp, storage, billing, mcp]
status: active
updated: 2026-12-05
when_to_use: A Cloud Storage bill grew after listings or deletes, Always Free did not cover the bucket, or an agent wrote or removed an object
---

## Summary

Cloud Storage bills a list like a Class A write, keeps soft-deleted objects on the storage bill, and charges a retrieval fee plus a minimum duration on Nearline, Coldline, and Archive. Always Free covers three US regions only. The remote MCP server writes text up to 8 MiB and is allowed to delete buckets and objects ([`google-cloud-storage`](../practices/google-cloud-storage.md)).

## Notes

- **A list is a Class A operation.** `storage.objects.list` and `storage.buckets.list` are Class A. On a single-region Standard bucket that is $0.005 per 1,000 operations with a flat namespace, and $0.0065 with a hierarchical namespace. `storage.objects.get` is Class B ($0.0004 per 1,000 on flat Standard). `storage.buckets.delete` and `storage.objects.delete` are free. Opening a bucket in the console lists objects and also fetches bucket metadata. Responses that are 307, 4xx, or 5xx are generally not charged. The exception is a 404 from a bucket with website configuration whose `NotFoundPage` is a public object in that bucket. Tag operations are outside Always Free.
- **Deleted data can keep billing.** Soft delete is on by default for new buckets that support it, for 7 days. The retention can be 7 to 90 days, or 0 to turn it off. Zonal buckets that use Rapid Bucket are the documented exception that does not get the default. Soft-deleted objects and buckets cannot be hard-deleted during that window, and they accrue storage charges until they are permanently deleted. Pausing hard deletions keeps them, and the charges, with no end date. Early-deletion charges for a cold class wait until the object is eligible for permanent deletion. Time spent soft-deleted still counts toward the 30, 90, or 365 day minimum. Restoring a soft-deleted object is a Class A Standard operation and does not add a retrieval fee. Changing a cold object’s class by rewriting it does add early deletion, unless lifecycle management or Autoclass did the change.
- **Colder classes are not cheaper to read.** Nearline, Coldline, and Archive retrieval is $0.01, $0.02, and $0.05 per GiB of data actually read, copied, moved, or rewritten, including metadata. Autoclass turns that retrieval fee off. A bucket outside `US-WEST1`, `US-CENTRAL1`, and `US-EAST1` gets none of the Always Free quota, and usage in those three regions is one combined meter. Rapid storage is excluded. The product page’s 5 GiB and 100 GiB wording is not the pricing page’s 5 GB-month and 100 GB table.
- **MCP can write and delete.** `read_object` accepts text and binary up to 8 MiB. `write_text` accepts text only, also up to 8 MiB. The overview says the server can create and delete buckets and delete object data. The documented tools include `list_buckets`, `list_objects`, `read_object`, `create_bucket`, and `write_text`. There is no API-key login. A read-only OAuth scope still cannot create objects. Public access prevention, when enforced, makes `allUsers` and `allAuthenticatedUsers` fail with 401 or 403 even if the grant is still on the policy, and adding those members fails with 412. Signed URLs are not covered by that block.

## Sources

- [Cloud Storage pricing](https://cloud.google.com/storage/pricing) — accessed 2026-12-05
- [Cloud Storage](https://cloud.google.com/storage) — accessed 2026-12-05
- [Soft delete](https://docs.cloud.google.com/storage/docs/soft-delete) — accessed 2026-12-05
- [Public access prevention](https://docs.cloud.google.com/storage/docs/public-access-prevention) — accessed 2026-12-05
- [Use the Cloud Storage MCP server](https://docs.cloud.google.com/storage/docs/use-cloud-storage-mcp) — accessed 2026-12-05
