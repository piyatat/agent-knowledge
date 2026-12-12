---
id: azure-pipelines-fork-secrets
title: An Azure Pipelines fork build saw secrets, or the free hosted job never started
tags: [azure, ci, forks, secrets]
kind: knowledge
status: active
updated: 2026-12-12
when_to_use: An Azure Pipelines job from a GitHub fork received secrets, or a new organization has no Microsoft-hosted job because billing is not linked
---

## Summary

Azure Pipelines ([`azure-pipelines`](../practices/azure-pipelines.md)) withholds pipeline secrets from GitHub.com fork pull requests until someone enables that option. GitHub Enterprise Server pipelines grant those secrets by default. A Microsoft-hosted job also never starts until the organization is linked to an Azure subscription.

## Notes

- **Secrets on a fork.** The GitHub repositories page lists the withheld items: a token for the GitHub repository, service-connection credentials, files from the secure files library, and variables marked secret. **Make secrets available to builds of forks** turns that off. Even then, the fork build’s token is narrower than a normal build until **Make fork builds have the same permissions as regular builds** is enabled. The page’s own warning is not to enable the secrets checkbox when the repository is public or when people you do not trust can open pull requests that trigger builds.
- **Which default is on.** The same page says a new pipeline triggers fork pull requests automatically, then says Sprint 229 defaults new projects and organizations to disabling those builds, then says new organizations since September 2023 default to **Securely build pull requests from forked repositories**. Securely build blocks secrets, blocks the same permissions as a normal build, and requires a comment before the run. Existing organizations can still have the control off. Read the organization setting before assuming a fork will or will not run.
- **The agent.** Microsoft-hosted machines are deleted when the job finishes. A self-hosted agent that also stores secrets, or that runs other builds which use secrets, is the path the page says not to use for untrusted fork pull requests.
- **No free hosted lane.** The parallel-jobs page says the self-hosted free job appears on its own, and the Microsoft-hosted free job appears only after billing links a valid Azure subscription. Until then a hosted run has no parallel job to start. The free hosted job still ends at 60 minutes and at 1,800 minutes in the month.

## Sources

- [Build GitHub repositories](https://learn.microsoft.com/en-us/azure/devops/pipelines/repos/github?view=azure-devops) — accessed 2026-12-12
- [Configure and pay for parallel jobs](https://learn.microsoft.com/en-us/azure/devops/pipelines/licensing/concurrent-jobs?view=azure-devops) — accessed 2026-12-12
- [Microsoft-hosted agents](https://learn.microsoft.com/en-us/azure/devops/pipelines/agents/hosted?view=azure-devops) — accessed 2026-12-12
