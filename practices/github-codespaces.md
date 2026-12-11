---
id: github-codespaces
title: GitHub Codespaces — hosted Linux dev containers with a 12-hour stop
tags: [github, codespaces, devcontainer, billing]
kind: service
product: GitHub
status: active
updated: 2026-12-11
when_to_use: Opening a repo in a GitHub-hosted Linux dev container, where closing the editor keeps compute billing on and the codespace stops after 12 hours even while in use
---

## Summary

**GitHub Codespaces** is a development environment GitHub hosts in a Linux container on a virtual machine. You open it from the browser, Visual Studio Code, or GitHub CLI. Machine types run from 2 cores, 8 GB RAM, and 32 GB storage up to 32 cores, 128 GB RAM, and 128 GB storage. The remote container is Linux even when your laptop is not. Closing the editor does not stop the VM. Compute is billed the whole time it is running, idle timeout is 30 minutes unless you change it, and a codespace stops after 12 hours even while you are using it. Stopped codespaces still accrue storage until they are deleted. The idle and lifetime mix-up is [`codespaces-idle-and-twelve-hour-stop`](../failure-modes/codespaces-idle-and-twelve-hour-stop.md).

## Notes

- **Where to get it.** Personal accounts can create a codespace without adding a payment method. The quickstart is `links.get`. A repository without a dev container uses the default Ubuntu image. Windows and macOS are not the remote operating system. You have limited access to the VM outside the container.
- **Quotas (billing page, 11 December 2026).** GitHub Free personal accounts include 15 GB-months of storage and 120 compute hours a month. GitHub Pro includes 20 GB-months and 180 hours. Organization and enterprise plans include no free Codespaces quota. With no payment method, usage stops when the quota is gone; you can still export unpushed work to a branch. Included compute resets each billing cycle. Storage is measured hourly and also resets as a charge at the start of the cycle, but a codespace that still exists keeps occupying storage.
- **Price shape.** Compute scales with cores: a 2-core hour is listed at $0.18 (included-usage multiplier 2) and a 32-core hour at $2.88 (multiplier 32). Storage is $0.07 per GB-month. A custom base image counts toward storage; the default image does not, even with dev-container features added. Prebuilds consume storage, and generating them also uses Actions minutes. A codespace from a fork is billed to you unless the parent organization has allowed you to bill them. Prebuild storage for that fork still draws your personal included storage.
- **Lifetime.** The default idle timeout is 30 minutes. A personal default can be 5 to 240 minutes and applies to codespaces you create after the change. Typing, mouse use, and terminal input or output all reset it, so a dev server that logs each request keeps the VM running. An organization maximum applies only to codespaces that organization pays for, and the shortest of the personal setting and that policy wins. The 12-hour cap ignores the idle setting. Data is saved and the codespace stops; start it again to continue. A stopped codespace is deleted after 30 days of inactivity unless you change retention. Rebuilding the container drops changes outside `/workspaces`.
- **Alternatives.** E2B ([`e2b-sandboxes`](../practices/e2b-sandboxes.md)) or Daytona ([`daytona-sandboxes`](../practices/daytona-sandboxes.md)) when the job is agent-written code in a sandbox, not a dev container tied to a GitHub repo. A Copilot custom environment ([`github-copilot-custom-environments`](../practices/github-copilot-custom-environments.md)) when the machine should be one you already operate.

## Sources

- [Quickstart for GitHub Codespaces](https://docs.github.com/en/codespaces/quickstart) — accessed 2026-12-11
- [What are GitHub Codespaces?](https://docs.github.com/en/codespaces/about-codespaces/what-are-codespaces) — accessed 2026-12-11
- [Understanding the codespace lifecycle](https://docs.github.com/en/codespaces/about-codespaces/understanding-the-codespace-lifecycle) — accessed 2026-12-11
- [Setting your timeout period](https://docs.github.com/en/codespaces/setting-your-user-preferences/setting-your-timeout-period-for-github-codespaces) — accessed 2026-12-11
- [GitHub Codespaces billing](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces) — accessed 2026-12-11
