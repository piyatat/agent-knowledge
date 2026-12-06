---
id: azure-blob-storage-anonymous-and-list
title: An Azure Blob list bills, or a public container still returns 401
kind: knowledge
tags: [azure, blob, storage, billing]
status: active
updated: 2026-12-06
when_to_use: A Blob bill jumped after listings, a container marked public still 401s, or a copied price does not match the pricing page
---

## Summary

Azure Blob bills list and create-container calls, leaves anonymous access off until both the account and the container allow it, and failed anonymous reads use 401, 409, or 404 depending on the service version. The static pricing table did not show dollar rates. Plan against the pages cited in Azure Blob Storage ([`azure-blob-storage`](../practices/azure-blob-storage.md)).

## Notes

- **Lists are billed operations.** List and Create Container are priced per 10,000 operations. Delete is free. A job that lists a large account to check that an upload landed spends those operations the same way the portal does. The per-GB and per-operation dollar cells on the pricing page rendered as placeholders on 2026-12-06. Do not fill them in from memory. Azure’s GB on that page is 2^30 bytes.
- **Two switches, not one.** A new Resource Manager storage account disallows anonymous access. A container also starts private. Setting the container to Blob or Container does not make it public while the account still disallows anonymous access. The account setting overrides the container. Disallowing it later closes containers that were already public.
- **The error code depends on the service version.** An anonymous read succeeds only when the account allows it, the container allows it, and the request is a read. A request that sends an `Authorization` header is authorized as that credential instead. With service version 2019-12-12 or newer, a refused anonymous read is 401. An older version returns 409 when the account disallows anonymous access, and 404 when the account allows it but the container does not. A 404 here is not proof that the blob is missing.
- **The free-account page did not print a Blob allowance.** The account offer is $200 for 30 days, one per new customer, and a card is required for verification. The product list on that page did not name a Blob free amount. Do not budget a new account as if a 5 GB Blob line were printed there.

## Sources

- [Azure Blob Storage pricing](https://azure.microsoft.com/en-us/pricing/details/storage/blobs/) — accessed 2026-12-06
- [Remediate anonymous read access](https://learn.microsoft.com/en-us/azure/storage/blobs/anonymous-read-access-prevent) — accessed 2026-12-06
- [Create your Azure account](https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account) — accessed 2026-12-06
- [Azure free account](https://azure.microsoft.com/en-us/free/) — accessed 2026-12-06
