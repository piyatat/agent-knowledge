---
id: gitlab-ci
title: GitLab CI — compute minutes and protected variables
tags: [gitlab, ci, variables, runners]
kind: service
category: ci-cd
status: active
updated: 2026-12-11
when_to_use: Running GitLab CI on GitLab-hosted runners, where a protected variable is missing off a protected branch and Free namespaces get 400 compute minutes
---

## Summary

**GitLab CI/CD** runs pipelines from a project's CI configuration on GitLab-hosted instance runners or on runners you register. Sign-up is the GitLab account page. On GitLab.com, a Free namespace gets **400 compute minutes** a month for those instance runners. A protected CI/CD variable is absent unless the pipeline runs on a protected branch or protected tag. A fork cannot see the parent project's variables unless someone runs the merge request pipeline in the parent, and then every variable is available. That pair of surprises is [`gitlab-ci-protected-variables-and-forks`](../failure-modes/gitlab-ci-protected-variables-and-forks.md). GitHub Actions ([`github-actions`](../practices/github-actions.md)) and CircleCI ([`circleci`](../practices/circleci.md)) meter usage differently.

## Notes

- **Where to get it.** Create an account on the GitLab sign-up page. CI is part of the project once it has a pipeline configuration. A project member with the Maintainer role adds project CI/CD variables. A project can hold 8,000 of them. New variable values default to Masked.
- **Compute minutes.** GitLab.com enables a quota on Free namespaces. Usage for a job is its running time in seconds, divided by 60, times a cost factor. Time spent created or pending does not count. Jobs that run at the same time each add their own minutes, so a pipeline can cost more minutes than its wall clock. The count belongs to the top-level namespace. It resets on the first day of the month. Purchased minutes are used only after the monthly quota and roll over if unused. Group runners and project runners are not part of the instance-runner quota. On GitLab.com the default Linux x86-64 small runner has cost factor 1; medium is 2, large is 3, xlarge is 6, and 2xlarge is 12. A public project in the GitLab for Open Source program uses cost factor 0.5.
- **Variables.** Store tokens in the CI/CD settings, not in the pipeline file. A protected variable is only injected for pipelines on protected branches or protected tags. The variables page says merged-results pipelines and merge request pipelines can optionally be allowed to see them. Pipelines from a fork cannot see the parent project's variables. Running the merge request pipeline in the parent project for a fork's merge request makes all of those variables available to that pipeline.

## Sources

- [Sign up](https://gitlab.com/users/sign_up) — accessed 2026-12-11
- [CI/CD variables](https://docs.gitlab.com/ci/variables/) — accessed 2026-12-11
- [Compute minutes](https://docs.gitlab.com/ci/pipelines/compute_minutes/) — accessed 2026-12-11
- [Compute minutes administration](https://docs.gitlab.com/administration/cicd/compute_minutes/) — accessed 2026-12-11
