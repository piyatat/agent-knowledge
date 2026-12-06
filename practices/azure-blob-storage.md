---
id: azure-blob-storage
title: Azure Blob Storage — private-by-default object storage
kind: service
tags: [azure, blob, storage, objects]
status: active
updated: 2026-12-06
when_to_use: Storing blobs in Azure when the rest of the stack is already there, with anonymous access off unless a container is opened on purpose
---

## Summary

**Azure Blob Storage** is object storage on an Azure storage account. A new Resource Manager account disallows anonymous access, and a container stays private until someone changes both settings. You pay for stored data, operations, retrieval, and transfer. The static pricing table did not render per-GB dollar rates. Sign-up is an Azure account at `links.get`, the same account as Azure Functions ([`azure-functions`](../practices/azure-functions.md)). Use Blob when the app already runs on Azure. Use Amazon S3 ([`amazon-s3`](../practices/amazon-s3.md)) or Google Cloud Storage ([`google-cloud-storage`](../practices/google-cloud-storage.md)) when the blobs should sit in those clouds.

## Notes

- **Account.** The free account is one per new customer, needs a phone number and a credit or debit card (a temporary authorization hold may appear), and includes $200 of credit for 30 days. Services disable if you do not move to pay-as-you-go when the credit is used or the 30 days end. Some services have a 12-month free amount and others are always free. The account page opened on 2026-12-06 did not print a Blob-specific free amount in its product list. Sovereign clouds (US Government, Azure China, Azure Germany) are outside that free offer.
- **Price shape.** Cost is stored volume, operation type, transfer, and the redundancy option. Azure’s GB on the pricing page is 2^30 bytes. Tiers shown include Premium, Turbo, Hot, Cool, Cold, and Archive. Turbo is N/A on some redundancy tables. List and Create Container operations are billed per 10,000. Delete is free. The dollar cells in the static pricing table rendered as placeholders, so do not copy a rate from a cached snippet. Cool, Cold, and Archive retrieval is a separate meter. Hot retrieval is listed as free on that table.
- **Anonymous access is two switches.** The account setting defaults to disallow. A container also defaults to private. Allowing anonymous access on the account does nothing until a container is set to Blob (blobs only) or Container (the container and its blobs). The account setting wins: disallowing it blocks every container, including ones that were public. A read with no `Authorization` header succeeds only when the account allows anonymous access, the container allows it, and the request is a read. Failure codes depend on the service version: 401 when the bearer challenge is supported (2019-12-12 and newer); 409 when it is not and the account disallows anonymous access; 404 when it is not and the account allows anonymous access but the container does not. Details: [`azure-blob-storage-anonymous-and-list`](../failure-modes/azure-blob-storage-anonymous-and-list.md).
- **No hosted Blob MCP on these pages.** The Blob overview, pricing, and anonymous-access pages do not name a hosted MCP URL. An agent that should not make a container public needs the account setting left disallowed. Changing `AllowBlobPublicAccess` needs permission to write storage accounts (Owner, Contributor, or Storage Account Contributor include that action).
- **Alternatives.** S3 ([`amazon-s3`](../practices/amazon-s3.md)) when the stack is already on AWS. Cloud Storage ([`google-cloud-storage`](../practices/google-cloud-storage.md)) when the blobs should sit next to BigQuery. Cloudflare R2 ([`cloudflare-r2`](../practices/cloudflare-r2.md)) when internet egress should be free.

## Sources

- [Create your Azure account](https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account) — accessed 2026-12-06
- [Azure free account](https://azure.microsoft.com/en-us/free/) — accessed 2026-12-06
- [Azure Blob Storage pricing](https://azure.microsoft.com/en-us/pricing/details/storage/blobs/) — accessed 2026-12-06
- [Remediate anonymous read access](https://learn.microsoft.com/en-us/azure/storage/blobs/anonymous-read-access-prevent) — accessed 2026-12-06
