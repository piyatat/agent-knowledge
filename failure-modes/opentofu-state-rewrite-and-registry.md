---
id: opentofu-state-rewrite-and-registry
title: OpenTofu rewrote Terraform state, or init missed a Terraform-registry provider
tags: [opentofu, terraform, state, registry]
kind: knowledge
status: active
updated: 2026-12-12
when_to_use: OpenTofu showed an unexpected plan, or apply rewrote state created by Terraform 1.5.x or earlier
---

## Summary

OpenTofu ([`opentofu`](../practices/opentofu.md)) can read Terraform state from the 1.5.x line, then rewrite it on apply. Init also switches provider downloads to the OpenTofu registry. An unexpected plan is the signal to stop.

## Notes

- **State generation.** The FAQ limits that promise to state created by Terraform 1.5.x and earlier. State from a newer Terraform is outside what that page says will work. Back up the local state files or the remote backend before the first OpenTofu command.
- **Apply rewrites state.** The migration guide says to apply even when the plan is empty, because that updates the state format. After that write, pointing Terraform at the same state without restoring the backup is how a rollback goes wrong. Restore first, then plan with Terraform ([`terraform`](../practices/terraform.md)).
- **Unexpected plan.** A plan that wants to replace or change resources is not a migration to apply. The guide says to investigate and roll back. Sensitive values already stored in Terraform state are a separate problem ([`terraform-sensitive-state-and-lock`](../failure-modes/terraform-sensitive-state-and-lock.md)); OpenTofu does not remove them.
- **Registry.** Init fetches providers from the OpenTofu registry. The FAQ says those are the current Terraform providers, published separately from the Terraform registry. A provider that does not resolve, or resolves a different build, shows up as a failed init or a plan that does not match the last Terraform plan.

## Sources

- [OpenTofu migration guide](https://opentofu.org/docs/intro/migration/migration-guide/) — accessed 2026-12-12
- [OpenTofu FAQ](https://opentofu.org/faq/) — accessed 2026-12-12
- [Migrating to OpenTofu from Terraform](https://opentofu.org/docs/intro/migration/) — accessed 2026-12-12
