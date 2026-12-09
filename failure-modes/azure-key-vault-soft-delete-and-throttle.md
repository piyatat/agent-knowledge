---
id: azure-key-vault-soft-delete-and-throttle
title: Azure Key Vault kept a deleted name, or returned 429 on a write burst
tags: [azure, key-vault, soft-delete, throttle]
kind: knowledge
status: active
updated: 2026-12-09
when_to_use: A new Azure Key Vault or secret failed because the name is still soft-deleted, or secret creates returned 429 inside a 10-second window
---

## Summary

Azure Key Vault ([`azure-key-vault`](../practices/azure-key-vault.md)) keeps a deleted vault, and a deleted secret name inside a vault, for the retention window. The default is 90 days, chosen only when the vault is created, and soft-delete cannot be turned off afterward. Separately, creating secrets faster than the shared 300-per-10-seconds bucket returns throttling. A vault is not a high-rate database.

## Notes

- **The name is still taken.** A soft-deleted vault cannot be recreated in the same location until retention ends. An object cannot be created again while a deleted object of that name is still in the vault. Retention is 7 to 90 days. Changing it later is not supported. Listing or recovering deleted objects needs the extra permission the soft-delete page describes. A purge needs a privileged role such as Key Vault Purge Operator. With purge protection on, even that purge waits out the retention period.
- **Recovery is not a full restore.** Bringing the vault back does not bring back the RBAC assignments or Event Grid subscriptions that were deleted with it. Those have to be created again. Purge and recover themselves count as billable operations. An HSM key used in the prior 30 days can keep its monthly HSM charge while deleted.
- **429 on writes.** Create secret, import certificate, and import key share 300 transactions per 10 seconds per vault per region. One hundred of each in the same window is already the cap. Other operations allow 4,000 in that window. The subscription cap is five times the per-vault number. The limits page says crossing the line throttles. Failed requests that the service has already rejected are not a reason to retry in a tight loop.
- **Backup will not thin versions.** One object can be backed up only up to 500 versions, and previous versions cannot be deleted. A vault that "fills up" on backup is a version pile, not a secret-count quota. The limits page does not cap how many secrets, keys, or certificates a vault may store.

## Sources

- [Key Vault soft-delete](https://learn.microsoft.com/en-us/azure/key-vault/general/soft-delete-overview) — accessed 2026-12-09
- [Key Vault service limits](https://learn.microsoft.com/en-us/azure/key-vault/general/service-limits) — accessed 2026-12-09
