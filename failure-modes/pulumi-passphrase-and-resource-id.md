---
id: pulumi-passphrase-and-resource-id
title: Pulumi could not decrypt stack secrets, or a secret still showed up as a resource id
tags: [pulumi, secrets, state, passphrase]
kind: knowledge
status: active
updated: 2026-12-10
when_to_use: Pulumi could not decrypt stack secrets, or a value marked secret still appeared as a resource id in state
---

## Summary

Pulumi ([`pulumi`](../practices/pulumi.md)) encrypts marked secrets in stack state. A DIY backend (local files or object storage) uses a passphrase, and that passphrase is not stored in the stack. A resource's physical id is never encrypted, even when the rest of the resource is marked secret.

## Notes

- **Passphrase.** `pulumi new` uses the Pulumi Cloud secrets provider for a pulumi.com backend and the `passphrase` provider for a local or object-storage backend. `PULUMI_CONFIG_PASSPHRASE` supplies the value that generates the stack key. The secrets page says decrypting DIY ciphertext requires that passphrase, or authentication to the cloud key (AWS KMS, Azure Key Vault, Google Cloud KMS, or HashiCorp Vault) chosen at stack creation. Pulumi Cloud fetches its own keys only for a user who can read the stack. A new machine or a CI job without the passphrase cannot read the secrets that are already in state.
- **Resource id.** The secrets page says the provider-assigned `id` output is always plain text in the state file. Adding `id` to `additionalSecretOutputs` has no effect, because `id` is not a regular output. Other properties derived from a secret are marked secret. Inside `apply` or `Output.all`, a secret is decrypted to plain text for the callback, so that callback can print it.
- **Config files.** The same page says ciphertext and the passphrase provider's `encryptionSalt` can be committed, because they are not the passphrase. `pulumi config refresh` rebuilds config from the last deployed stack when those files are absent.

## Sources

- [Secrets](https://www.pulumi.com/docs/iac/concepts/secrets/) — accessed 2026-12-10
- [pulumi new](https://www.pulumi.com/docs/iac/cli/commands/pulumi_new/) — accessed 2026-12-10
- [Environment variables](https://www.pulumi.com/docs/iac/cli/environment-variables/) — accessed 2026-12-10
