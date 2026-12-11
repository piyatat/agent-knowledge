---
id: codespaces-idle-and-twelve-hour-stop
title: A GitHub Codespace kept billing after the editor closed, or stopped at 12 hours
tags: [github, codespaces, idle, billing]
kind: knowledge
status: active
updated: 2026-12-11
when_to_use: A GitHub Codespace was still billed after the browser closed, a dev server never went idle, or an active codespace stopped at 12 hours
---

## Summary

Closing a GitHub Codespaces ([`github-codespaces`](../practices/github-codespaces.md)) editor does not stop the virtual machine. Compute is billed until the idle timeout or until you stop it. Terminal output resets that timeout, and a separate 12-hour lifetime stops the codespace even while someone is using it. Storage continues until the codespace is deleted.

## Notes

- **Close is not stop.** The lifecycle page says a codespace keeps running if you leave the browser tab or the desktop editor without stopping it. Only a running codespace incurs CPU charges. A stopped one incurs storage only. If no payment method is on file, GitHub blocks further use once the included quota is spent. Free personal accounts include 120 compute hours and 15 GB-months; Pro includes 180 hours and 20 GB-months. Organization plans include neither.
- **What counts as idle.** The default is 30 minutes. Personal settings allow 5 to 240 minutes for codespaces created after the change. Keyboard and mouse activity reset it. So does terminal output. A web app whose requests print to the terminal never goes idle. Sharing a port does not, by itself, reset the timer if the terminal stays quiet. An organization cap applies only when that organization pays, and the shorter of your setting and their policy is the one that runs.
- **Twelve hours.** The cap applies even during active use and even if the idle timeout is longer. GitHub warns, saves, and stops the codespace. Start it again to continue. The stop does not delete the disk. Storage accrues until deletion. Inactive stopped codespaces are deleted after 30 days unless retention is changed. A rebuild keeps `/workspaces` and clears files outside it.

## Sources

- [Understanding the codespace lifecycle](https://docs.github.com/en/codespaces/about-codespaces/understanding-the-codespace-lifecycle) — accessed 2026-12-11
- [Setting your timeout period](https://docs.github.com/en/codespaces/setting-your-user-preferences/setting-your-timeout-period-for-github-codespaces) — accessed 2026-12-11
- [GitHub Codespaces billing](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces) — accessed 2026-12-11
