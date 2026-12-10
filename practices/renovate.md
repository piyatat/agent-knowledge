---
id: renovate
title: Mend Renovate — dependency update pull requests
tags: [renovate, dependencies, supply-chain, github]
kind: tool
status: active
updated: 2026-12-10
when_to_use: Opening dependency update pull requests with Mend Renovate, where automerge waits for checks and merges one branch per target each run
---

## Summary

**Mend Renovate** opens pull requests that bump dependencies. It does not scan a working tree for leaked credentials and it does not block a package at install time. Those jobs belong to Gitleaks ([`gitleaks`](../practices/gitleaks.md)), TruffleHog ([`trufflehog`](../practices/trufflehog.md)), and Socket ([`socket`](../practices/socket.md)). On GitHub the hosted install is the Mend Renovate app. Nothing else is updated until the onboarding pull request is merged. Automerge is off unless the config turns it on, and even then Renovate merges one branch per target branch per run ([`renovate-automerge-one-branch`](../failure-modes/renovate-automerge-one-branch.md)). The docs pages opened here say they match Mend Renovate 45.25.3.

## Notes

- **Where to get it.** The installing guide sends GitHub.com users to the Mend Renovate GitHub App and its Install button. The choice there is all repositories or a selected list. Renovate skips repositories with no recognized package files. Forks are skipped when the app is installed on all repositories, and processed when a fork is explicitly selected. The GitLab.com app was relaunched in July 2026 and, on that page, installs on a group only. A self-hosted run uses either `autodiscover` or a fixed repository list. A fixed list does not pick up a new repository until someone adds it.
- **Onboarding.** The first pull request is "Configure Renovate". Renovate does not change the repository or open dependency pull requests until that request is merged. Closing it without merging opts the repository out. Renaming the closed request, or committing a config file on the default branch, asks for onboarding again. The suggested file is `renovate.json` at the repository root. `package.json` configuration is deprecated on that page. Editing config on a branch named `renovate/reconfigure` makes Renovate comment with the expected effect. It still reads dependencies from the default branch, so other file edits on that branch are not part of the comment.
- **Automerge.** The default of `automerge` is false. When it is true, Renovate waits for required status checks. It does not merge a pull request in the same run that created it, because checks may not exist yet, unless `ignoreTests` is true. `platformAutomerge` defaults to on: Renovate turns on the host's automerge so the host can merge without waiting for Renovate's next run. Set it false to make Renovate merge on a later run. Only one branch per target branch is automerged per run. `automergeType` of `branch` pushes to the base branch when checks pass and opens a pull request when they fail. Branch protection that blocks that push needs pull-request automerge instead. Required reviews and CODEOWNERS can also block the merge. `ignoreTests: true` automerges when there are no checks. The maintainers tell you to keep tests in any repo that automerges.
- **Alternatives.** Socket when a confirmed-malicious release should fail the install. Trivy ([`trivy`](../practices/trivy.md)) when an image or lockfile should be scanned for known vulnerabilities. A manual pull request when one library needs a human to read the changelog. The automerge page says to leave automerge off for those updates.

## Sources

- [Installing and onboarding Renovate](https://docs.renovatebot.com/getting-started/installing-onboarding/) — accessed 2026-12-10
- [Mend Renovate GitHub App](https://github.com/apps/renovate) — accessed 2026-12-10
- [Renovate automerge](https://docs.renovatebot.com/key-concepts/automerge/) — accessed 2026-12-10
