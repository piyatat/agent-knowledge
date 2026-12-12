---
id: opentofu
title: OpenTofu — Terraform-compatible CLI with its own registry
tags: [opentofu, iac, terraform, state]
kind: tool
status: active
updated: 2026-12-12
when_to_use: Planning infrastructure with the OpenTofu CLI instead of Terraform, where init uses the OpenTofu registry and apply can rewrite state
---

## Summary

**OpenTofu** is the Linux Foundation CLI for Terraform-style infrastructure, forked after HashiCorp moved Terraform to the Business Source License. The command is `tofu`. The install page linked from this entry lists the OS packages and a container image on GitHub Container Registry ([`github-container-registry`](../practices/github-container-registry.md)). It reads providers from its own registry, and apply can rewrite state ([`opentofu-state-rewrite-and-registry`](../failure-modes/opentofu-state-rewrite-and-registry.md)). Terraform ([`terraform`](../practices/terraform.md)) is the HashiCorp CLI. Pulumi ([`pulumi`](../practices/pulumi.md)) is a different language and state model.

## Notes

- **Install.** The install page is the place to get the CLI. This note does not repeat package commands. `tofu version` is how the binary is checked. An OCI image is published for CI.
- **State.** The FAQ says OpenTofu works with state files created by Terraform **1.5.x** and earlier. The migration guide says to back up local `terraform.tfstate` (and the backup file) or the remote backend before the first `tofu` command. Init downloads providers and modules from the **OpenTofu registry**, not the Terraform registry. The providers themselves are the same Terraform providers. A plan that is not the empty plan you expected is a stop; the guide says not to apply it. Apply updates the state format even when no infrastructure changes. Configurations that pass data through `terraform_remote_state` need the separate interdependent-migration note on that site.
- **Rollback.** Stop using OpenTofu, restore the state backup if apply already wrote it, then run Terraform again and check the plan. A state OpenTofu has rewritten is not something to point Terraform at without that restore.
- **Caveats.** The FAQ does not promise state written by Terraform newer than 1.5.x. Do not treat a green `tofu plan` on a copy of state as proof the registry resolved the same provider builds Terraform did.

## Sources

- [Installing OpenTofu](https://opentofu.org/docs/intro/install/) — accessed 2026-12-12
- [Migrating to OpenTofu from Terraform](https://opentofu.org/docs/intro/migration/) — accessed 2026-12-12
- [OpenTofu migration guide](https://opentofu.org/docs/intro/migration/migration-guide/) — accessed 2026-12-12
- [OpenTofu FAQ](https://opentofu.org/faq/) — accessed 2026-12-12
