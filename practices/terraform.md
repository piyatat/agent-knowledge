---
id: terraform
title: Terraform — HCL infrastructure, state locks, and sensitive values
tags: [terraform, iac, state, secrets]
kind: tool
status: active
updated: 2026-12-10
when_to_use: Declaring cloud resources in Terraform, where marking a value sensitive still stores it in state and a stuck lock blocks other writers
---

## Summary

**Terraform** is HashiCorp's CLI for declaring infrastructure in HCL and recording the result in state. The install page on 2026-12-10 offers CLI **1.17.3** for macOS, Windows, and Linux. A local state file is plaintext. Marking a variable or output `sensitive` hides it in the CLI and in HCP Terraform's UI, and still writes it into state and plan files. `terraform output` with `-json` or `-raw` prints those values in plain text. A backend that supports locking holds the state for every operation that could write it, and stops if the lock cannot be acquired. Pulumi ([`pulumi`](../practices/pulumi.md)) is the general-purpose-language alternative, with its own passphrase and resource-id rules ([`pulumi-passphrase-and-resource-id`](../failure-modes/pulumi-passphrase-and-resource-id.md)). The usual surprise here is a secret that was only marked sensitive, or a force-unlock of someone else's lock ([`terraform-sensitive-state-and-lock`](../failure-modes/terraform-sensitive-state-and-lock.md)).

## Notes

- **Where to get it.** The install page lists package-manager channels and signed binary archives. It is the page a person uses to install the CLI. HCP Terraform is the hosted backend that runs remote operations and stores state; it is optional. The CLI does not require an HCP account for a local backend.
- **Sensitive is not omitted.** `sensitive = true` on a variable or output (Terraform 0.15 or later) redacts the CLI log and the HCP UI. Expressions that reference that value are treated as sensitive too. The value is still in the state and plan. Anyone who can read those files can read it. Local state is a plaintext file. Remote state is held in memory while a command runs; encryption at rest depends on the backend. HCP Terraform encrypts state at rest, can use your own keys, and uses TLS in transit. The S3 backend can encrypt at rest when `encrypt` is set. The GCS backend can use customer-supplied or customer-managed keys.
- **Leaving state out.** Terraform 1.10 or later can mark a variable or a child-module output `ephemeral`, which omits the value from state and plan. Root-module outputs cannot be ephemeral. Terraform 1.11 or later adds write-only arguments on managed resources where the provider defines them, often named with a `_wo` suffix and a `_wo_version`. Ephemeral values can be referenced from provider configuration, write-only arguments, and a few other contexts, not from ordinary resource arguments. The CLI on the install page is new enough for both.
- **Locking.** When the backend supports it, locking is automatic and silent. `-lock=false` disables it and HashiCorp says not to. If unlocking fails, `force-unlock` needs the lock id Terraform printed. Unlocking a lock someone else still holds allows two writers. Not every backend locks; the backend's own page says whether it does.
- **Alternatives.** Pulumi when the stack should be a general-purpose language and secrets on a DIY backend are encrypted with a passphrase. A single container host ([`google-cloud-run`](../practices/google-cloud-run.md)) when there is no multi-resource state to keep.

## Sources

- [Install Terraform](https://developer.hashicorp.com/terraform/install) — accessed 2026-12-10
- [Manage sensitive data](https://developer.hashicorp.com/terraform/language/manage-sensitive-data) — accessed 2026-12-10
- [State locking](https://developer.hashicorp.com/terraform/language/state/locking) — accessed 2026-12-10
- [Terraform](https://developer.hashicorp.com/terraform) — accessed 2026-12-10
