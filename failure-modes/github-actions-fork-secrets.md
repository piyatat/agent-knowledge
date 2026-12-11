---
id: github-actions-fork-secrets
title: A fork pull request had no secrets, or pull_request_target ran the fork's code
tags: [github, actions, secrets, forks]
kind: knowledge
status: active
updated: 2026-12-11
when_to_use: A fork pull request could not read repository secrets, or a pull_request_target job ran the fork's code with the base repository's token
---

## Summary

GitHub Actions ([`github-actions`](../practices/github-actions.md)) treats `pull_request` from a fork as untrusted: the token is read-only and other secrets are withheld. `pull_request_target` is the opposite trust. It is safe only while the job executes the workflow from the default branch and does not run code taken from the fork.

## Notes

- **Missing secrets.** A workflow triggered by `pull_request`, `pull_request_review`, or `pull_request_review_comment` from a fork runs the workflow file from the pull request. GitHub gives that job a read-only `GITHUB_TOKEN`, withholds other secrets, and can hold the run for approval. A job that worked on a branch inside the repository will fail the same way on a fork if it expected a registry token or a write to the repository.
- **The unsafe direction.** `pull_request_target` loads the workflow, and a checkout that does not name a ref, from the base repository's default branch, and it receives that repository's token and secrets. Checking out the pull request head (or its merge commit, or the fork repository) does not by itself execute the fork. The next step that builds, tests, or otherwise runs that tree does. The security page calls that a pwn request. The same shape exists on any event that already has secrets, including `issue_comment` and `workflow_run`, if that job then fetches and runs a fork's code. Artifacts uploaded by another workflow are untrusted for the same reason.
- **What does not make it safe.** `actions/checkout` refuses fork pull request refs unless the workflow sets the input that opts out of that check, and that opt-out does not cover a later `git fetch` or a downloaded artifact. Cache writes from `pull_request_target` fail closed (read-only) unless the workflow explicitly asks for a write-capable cache mode. On a public repository, a default event policy targets `pull_request_target`; the page read on 2026-12-11 still calls that policy evaluate mode and names 2026-12-02 as its enforcement date.

## Sources

- [Securely using pull_request_target](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target) — accessed 2026-12-11
- [Quickstart for GitHub Actions](https://docs.github.com/en/actions/get-started/quickstart) — accessed 2026-12-11
