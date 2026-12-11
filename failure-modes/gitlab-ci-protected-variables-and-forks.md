---
id: gitlab-ci-protected-variables-and-forks
title: A GitLab CI job missed a protected variable, or a fork pipeline saw all of them
tags: [gitlab, ci, variables, forks]
kind: knowledge
status: active
updated: 2026-12-11
when_to_use: A GitLab CI job could not see a protected variable, or a merge request pipeline from a fork suddenly could see every parent variable
---

## Summary

GitLab CI ([`gitlab-ci`](../practices/gitlab-ci.md)) injects a protected variable only for pipelines on protected branches or protected tags. A pipeline that starts from a fork cannot see the parent project's CI/CD variables at all. Running that merge request pipeline inside the parent project removes the restriction and exposes every parent variable, protected ones included once that pipeline is allowed to see them.

## Notes

- **Protected and missing.** A variable marked Protect variable is left out of pipelines on unprotected branches and tags. A merge request pipeline or a merged-results pipeline sees protected variables only when that access has been turned on. Masked is the default visibility for a new variable; masking hides the value in the job log and does not change which pipelines receive it.
- **Forks.** By default, a pipeline from a forked project cannot read the CI/CD variables of the parent. If a maintainer runs a merge request pipeline in the parent project for a merge request that came from a fork, all of the parent's variables become available to that pipeline. The variables page tells reviewers not to run that pipeline when the merge request changes the CI configuration, because the job can then read both masked and protected values.
- **Minutes are a separate stop.** A Free namespace on GitLab.com has 400 compute minutes a month on instance runners. Larger GitLab-hosted Linux runners multiply that usage. Group and project runners do not draw on the quota. Running out is enforced against the namespace; it is not the same failure as a missing variable.

## Sources

- [CI/CD variables](https://docs.gitlab.com/ci/variables/) — accessed 2026-12-11
- [Compute minutes](https://docs.gitlab.com/ci/pipelines/compute_minutes/) — accessed 2026-12-11
- [Compute minutes administration](https://docs.gitlab.com/administration/cicd/compute_minutes/) — accessed 2026-12-11
