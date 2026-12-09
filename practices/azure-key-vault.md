---
id: azure-key-vault
title: Azure Key Vault — keys and secrets with soft-delete
tags: [azure, secrets, keys, vault]
kind: service
status: active
updated: 2026-12-09
when_to_use: Storing keys and secrets in Azure Key Vault, where a deleted vault name stays reserved through soft-delete and a burst of writes returns 429
---

## Summary

**Azure Key Vault** stores keys, secrets, and certificates for an Azure subscription. New vaults have soft-delete on, and it cannot be turned off later. A deleted vault name cannot be reused until the retention window ends ([`azure-key-vault-soft-delete-and-throttle`](../failure-modes/azure-key-vault-soft-delete-and-throttle.md)). The account page is the Azure free or pay-as-you-go sign-up. AWS Secrets Manager ([`aws-secrets-manager`](../practices/aws-secrets-manager.md)) is the AWS store. HashiCorp Vault ([`hashicorp-vault`](../practices/hashicorp-vault.md)) is the store you run. Doppler ([`doppler`](../practices/doppler.md)) is a hosted config product.

## Notes

- **Account.** The Azure account page opened on 2026-12-09 offers a free account or pay-as-you-go. A free account needs a phone number and a card for verification. Key Vault is created inside a subscription after that account exists. This note does not copy portal steps.
- **Soft-delete.** On for a new vault, and it cannot be disabled once enabled. Retention is chosen only at creation, from 7 to 90 days, default 90. The same interval applies to purge protection. Purge protection itself is optional and off unless you turn it on. With it on, a deleted vault or object cannot be purged until retention passes. Recovering a vault does not restore RBAC role assignments or Event Grid subscriptions that were removed with the vault.
- **Throughput.** Limits are per vault per region, over 10 seconds. Creating a secret, importing a certificate, and importing a key share one bucket of 300. Other transactions allow 4,000. A subscription-wide cap is five times the per-vault limit. RSA 4096-bit HSM GET operations allow 250 in that window. Past the cap, requests throttle. There is no limit on how many secrets a vault may hold. A backup of one object allows 500 versions, and previous versions cannot be deleted.
- **HSM.** Premium is the tier for HSM-protected keys. The soft-delete page says an HSM key that was used in the last 30 days can still carry the monthly HSM charge while it is in the deleted state. The pricing page separates software-key transactions from HSM keys. This note does not copy prices that did not render as numbers.

## Sources

- [Create an Azure account](https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account) — accessed 2026-12-09
- [Key Vault soft-delete](https://learn.microsoft.com/en-us/azure/key-vault/general/soft-delete-overview) — accessed 2026-12-09
- [Key Vault service limits](https://learn.microsoft.com/en-us/azure/key-vault/general/service-limits) — accessed 2026-12-09
