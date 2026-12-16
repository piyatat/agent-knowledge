---
id: pulumi
title: Pulumi — infrastructure code and encrypted stack state
tags: [pulumi, iac, secrets, cloud]
kind: tool
status: active
updated: 2026-12-10
when_to_use: Using a Pulumi DIY backend, where the passphrase is required and a resource id stays plaintext in state, instead of Terraform state that still stores sensitive values
---

## Summary

**Pulumi** is a CLI and Cloud service for declaring infrastructure in a general-purpose language. The install page on 2026-12-10 names CLI **3.280.0**. A new project prompts to sign in to Pulumi Cloud, which the install page describes as free for individuals and the default place state is kept. A local or object-storage backend encrypts secrets with a passphrase instead. It is not an app host such as Railway ([`railway`](../practices/railway.md)) or Fly.io ([`fly-io`](../practices/fly-io.md)). A missing passphrase, or a secret that is only a resource id, is the usual surprise ([`pulumi-passphrase-and-resource-id`](../failure-modes/pulumi-passphrase-and-resource-id.md)).

## Notes

- **Where to get it.** Sign up at the Pulumi Cloud page linked from `links.get`. The install page lists package managers and manual archives for macOS, Windows, and Linux. Minimums named there: macOS 13 or later, Windows 10 or Windows Server 2016 or later, or Linux, on x64 or arm64; 4 GB of RAM. The CLI does not send cloud credentials to Pulumi Cloud.
- **Secrets.** Values marked secret are encrypted in state. Pulumi Cloud holds a per-stack key. A stack on the Pulumi Cloud backend uses that provider by default. A stack on a local or object-storage backend uses the `passphrase` provider. `PULUMI_CONFIG_PASSPHRASE` is the value that generates the stack key; ciphertext uses AES-256-GCM. Other providers named on `pulumi new` include AWS KMS, Azure Key Vault, Google Cloud KMS, and HashiCorp Vault ([`hashicorp-vault`](../practices/hashicorp-vault.md)). Outputs derived from a secret are marked secret too. Inside an `apply` callback the value is plain text for that callback.
- **What stays readable.** A resource's physical `id` is always stored in plain text. Putting `id` in `additionalSecretOutputs` does not encrypt it. Decrypting a DIY-backend stack requires the passphrase or the cloud key that created the ciphertext. Pulumi Cloud keys are available only to users who can read the stack.
- **Alternatives.** Railway ([`railway`](../practices/railway.md)) or Fly.io ([`fly-io`](../practices/fly-io.md)) when the job is to run an app, not to declare the cloud resources under it. Google Cloud Run ([`google-cloud-run`](../practices/google-cloud-run.md)) when the workload is one container service.
- **Caveats.** See [`pulumi-passphrase-and-resource-id`](../failure-modes/pulumi-passphrase-and-resource-id.md).

## Sources

- [Sign up](https://app.pulumi.com/signup/) — accessed 2026-12-10
- [Download and install Pulumi](https://www.pulumi.com/docs/install/) — accessed 2026-12-10
- [pulumi new](https://www.pulumi.com/docs/iac/cli/commands/pulumi_new/) — accessed 2026-12-10
- [Secrets](https://www.pulumi.com/docs/iac/concepts/secrets/) — accessed 2026-12-10
- [Environment variables](https://www.pulumi.com/docs/iac/cli/environment-variables/) — accessed 2026-12-10
