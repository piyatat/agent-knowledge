---
id: renovate-automerge-one-branch
title: Renovate automerge left a green pull request open, or merged with no tests
tags: [renovate, automerge, dependencies, checks]
kind: knowledge
status: active
updated: 2026-12-10
when_to_use: Renovate automerge left a green pull request open, or it merged an update that had no tests because ignoreTests was on
---

## Summary

Mend Renovate ([`renovate`](../practices/renovate.md)) does not automerge unless the config says so. When it does, it still waits for status checks, merges at most one branch into a target branch per run, and does not merge a pull request in the run that created it. `ignoreTests: true` removes the check requirement. A repository with no tests and that flag set can merge dependency updates that nothing exercised.

## Notes

- **Why a green pull request sits.** Automerge looks for passing checks and a branch that is up to date with the base. The automerge page says to allow about two hours, because commits landing on the default branch keep removing that gap. After one merge, Renovate recalculates other branches. It automerges one branch per target per run, then waits for the next run. It also skips merging in the creating run, even when `prCreation` is `status-success`, because the new pull request's checks may not be reported yet. The pull request body says whether automerge is enabled. "Automerge: Disabled by config" means the package rule did not turn it on.
- **Platform automerge.** `platformAutomerge` defaults to on. Renovate enables the host's automerge when it opens the pull request, so GitHub or GitLab can merge without Renovate's next run. GitHub merge queue with that default needs "Allow auto-merge". With `platformAutomerge` false, Renovate merges on a later run, or adds the pull request to the queue itself once checks pass. GitLab merge trains need GitLab 17.11 or later for the platform path. Branch automerge (`automergeType` `branch`) cannot push to a protected base branch. Renovate logs a warning and opens a pull request instead.
- **No tests.** The default is to refuse automerge until status checks pass. `ignoreTests: true` is the switch that automerges anyway. Required reviews, a CODEOWNERS rule, or an allowed-committer list that omits Renovate also stop the merge. The onboarding pull request is a separate gate: dependency pull requests do not start until that request is merged. Closing it without merging turns Renovate off for the repository.

## Sources

- [Renovate automerge](https://docs.renovatebot.com/key-concepts/automerge/) — accessed 2026-12-10
- [Installing and onboarding Renovate](https://docs.renovatebot.com/getting-started/installing-onboarding/) — accessed 2026-12-10
