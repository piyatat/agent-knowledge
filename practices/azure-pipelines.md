---
id: azure-pipelines
title: Azure Pipelines — Microsoft-hosted and self-hosted jobs
tags: [azure, ci, devops, secrets]
kind: service
status: active
updated: 2026-12-12
when_to_use: Running Azure Pipelines in Azure DevOps, where a new organization needs an Azure subscription and the free Microsoft-hosted job stops at 60 minutes and 1,800 minutes a month
---

## Summary

**Azure Pipelines** runs YAML or Classic pipelines on Microsoft-hosted or self-hosted agents inside Azure DevOps. The sign-up guide is the page where a person starts an account. A new organization needs an active Azure subscription. After billing is linked, the Microsoft-hosted free tier is one job of up to 60 minutes, and 1,800 minutes (30 hours) a month. A fork pull request on GitHub.com does not receive pipeline secrets unless that option is turned on; GitHub Enterprise Server pipelines have those secrets on by default ([`azure-pipelines-fork-secrets`](../failure-modes/azure-pipelines-fork-secrets.md)). GitHub’s own workflows are GitHub Actions ([`github-actions`](../practices/github-actions.md)). A self-hosted controller is Jenkins ([`jenkins`](../practices/jenkins.md)).

## Notes

- **Account.** The sign-up guide accepts a Microsoft account or a GitHub account. Creating an organization is manual in the web portal; the create-organization page says automated organization creation is not supported. The organization name uses English letters, digits, and hyphens, starts and ends with a letter or digit, and stays under 50 characters. New organizations include five free Basic users, unlimited private Git repos, 2 GiB of Azure Artifacts, one self-hosted parallel job, and the Microsoft-hosted grant described below.
- **Minutes.** The parallel-jobs page says the self-hosted free tier is granted automatically and has no time limit. Private projects also get one extra self-hosted job for each active Visual Studio Enterprise subscriber in the organization. The Microsoft-hosted free tier applies only after the organization is linked to an Azure subscription. That grant is one job, 60 minutes each time, 1,800 minutes a month. The paid tier is 360 minutes per job and has no monthly minute cap. Buying the first paid Microsoft-hosted job removes the time limits on the job you already have; a second job at the same time requires a second purchase. New organizations are capped at 25 Microsoft-hosted parallel jobs until support raises the cap. A run that is waiting for approval does not consume a parallel job. Public projects can no longer be created. Existing public projects keep their current grants until they convert to private in 2027.
- **YAML and Classic.** New pipelines are pointed at a versioned `azure-pipelines.yml` beside the app. Classic pipelines are edited in the portal. Parallel jobs are organization-wide: one project’s running jobs can hold the lane another project is waiting on.
- **Forks.** On GitHub.com, secret variables, secure files, and service-connection credentials are withheld from fork pull-request builds unless **Make secrets available to builds of forks** is enabled. GitHub Enterprise Server pipelines enable those secrets by default. The same GitHub page says a new pipeline is automatically triggered for fork pull requests, and also that Sprint 229 defaults new projects and organizations to **Disable building pull requests from forked repositories**. A later paragraph says the control is off for existing organizations and that, starting September 2023, new organizations have **Securely build pull requests from forked repositories** on. Check the organization setting. Securely build withholds secrets, withholds regular-build permissions, and requires a pull-request comment.

## Sources

- [Sign up for Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/user-guide/sign-up-invite-teammates?view=azure-devops) — accessed 2026-12-12
- [Create an organization](https://learn.microsoft.com/en-us/azure/devops/organizations/accounts/create-organization?view=azure-devops) — accessed 2026-12-12
- [Configure and pay for parallel jobs](https://learn.microsoft.com/en-us/azure/devops/pipelines/licensing/concurrent-jobs?view=azure-devops) — accessed 2026-12-12
- [Build GitHub repositories](https://learn.microsoft.com/en-us/azure/devops/pipelines/repos/github?view=azure-devops) — accessed 2026-12-12
- [Microsoft-hosted agents](https://learn.microsoft.com/en-us/azure/devops/pipelines/agents/hosted?view=azure-devops) — accessed 2026-12-12
