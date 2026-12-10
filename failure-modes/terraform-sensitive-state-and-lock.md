---
id: terraform-sensitive-state-and-lock
title: Terraform kept a sensitive value in state, or a force-unlock let two writers in
tags: [terraform, state, secrets, lock]
kind: knowledge
status: active
updated: 2026-12-10
when_to_use: Terraform stored a sensitive value in state, or a state lock blocked an apply until someone force-unlocked the wrong lock
---

## Summary

Terraform ([`terraform`](../practices/terraform.md)) redacts values marked `sensitive` in the CLI and in the HCP Terraform UI. Those values are still stored in state and in the plan. A backend lock is what stops a second writer; clearing it while the first writer is still running can corrupt state.

## Notes

- **Sensitive flag.** The sensitive-data page says `sensitive = true` hides a variable or output in command output and in the HCP UI, and that Terraform still records the value in state and plan files. `terraform output -json` and `terraform output -raw` print it in plain text. A local state file is plaintext on disk. Remote backends differ: HCP Terraform encrypts state at rest, the S3 backend encrypts only when `encrypt` is enabled, and other backends document their own method.
- **Omitting the value.** On Terraform 1.10 or later, `ephemeral = true` on a variable or a child-module output keeps the value out of state and plan. A root-module output cannot be ephemeral. On 1.11 or later, a provider write-only argument (typically a `_wo` argument plus `_wo_version`) passes a value for that operation and does not store it. Ephemeral values cannot be used in ordinary resource arguments.
- **Lock.** The locking page says a supporting backend locks state for every operation that could write it, and Terraform does not continue if the lock fails. `force-unlock` requires the lock id from the failed unlock. HashiCorp says to use it only for your own lock after automatic unlock failed. Unlocking a lock another process still holds allows multiple writers.

## Sources

- [Manage sensitive data](https://developer.hashicorp.com/terraform/language/manage-sensitive-data) — accessed 2026-12-10
- [State locking](https://developer.hashicorp.com/terraform/language/state/locking) — accessed 2026-12-10
