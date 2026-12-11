---
id: github-actions
title: GitHub Actions — workflows, fork tokens, and pull_request_target
tags: [github, ci, actions, security]
kind: service
category: ci-cd
product: GitHub
status: active
updated: 2026-12-11
when_to_use: Running tests or deploys from a GitHub Actions workflow, where a pull request from a fork gets no secrets and pull_request_target does
---

## Summary

**GitHub Actions** runs workflows checked in under `.github/workflows` when repository events fire. The quickstart is the place to turn a first workflow on; a repository can also have Actions disabled, in which case the Actions tab is missing. A `pull_request` from a fork gets a read-only `GITHUB_TOKEN` and no other secrets. `pull_request_target` gets the base repository's token and secrets, which is safe only while the job does not run the fork's code. That mix-up is [`github-actions-fork-secrets`](../failure-modes/github-actions-fork-secrets.md). GitLab CI ([`gitlab-ci`](../practices/gitlab-ci.md)) and CircleCI ([`circleci`](../practices/circleci.md)) are separate hosted runners. Dependabot ([`dependabot`](../practices/dependabot.md)) can open pull requests that then run Actions.

## Notes

- **Where to get it.** Actions is part of GitHub. The quickstart assumes a repository where you can add a workflow file and where Actions is enabled. Templates live in the product's starter-workflows list; the quickstart walks through adding one file and opening the Actions tab to read the log.
- **Fork pull requests.** `pull_request` runs the workflow from the pull request's merge commit. For a fork, that file is untrusted, so GitHub withholds secrets other than a read-only `GITHUB_TOKEN` and can require approval before the run. `pull_request_target` runs the workflow from the base repository's default branch and, by default, checks out that same trusted tree, so granting secrets is intentional. Pointing the checkout at the fork and then building or testing that tree runs the fork's code with those secrets.
- **Default policy.** For a public repository that does not already have an Actions event policy, GitHub adds a default policy that blocks `pull_request_target`. The security page, read on 2026-12-11, still describes that policy as evaluate mode (runs continue, and policy insights show what enforcement would block). The same page names 2026-12-02 as the enforcement date for repositories that were already on that default policy before general availability. The default policy does not apply to private or internal repositories, and it does not replace a policy you already set.
- **Cache.** A `pull_request_target` workflow can restore caches from the default branch but cannot write them unless the workflow opts into a write-capable cache mode. A failed cache save is a warning; the job continues.

## Sources

- [Quickstart for GitHub Actions](https://docs.github.com/en/actions/get-started/quickstart) — accessed 2026-12-11
- [Securely using pull_request_target](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target) — accessed 2026-12-11
