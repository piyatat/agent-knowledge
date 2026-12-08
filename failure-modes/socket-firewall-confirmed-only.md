---
id: socket-firewall-confirmed-only
title: Socket Firewall Free warned and still installed the package
tags: [socket, supply-chain, npm, malware]
kind: knowledge
status: active
updated: 2026-12-08
when_to_use: A package Socket flagged as risky still installed under Socket Firewall Free
---

## Summary

Socket Firewall Free ([`socket`](../practices/socket.md)) blocks only human-confirmed malware, and only when the package manager actually downloads it. An AI warning, an unscanned version, or a warm cache all still install.

## Notes

- **What is not a block.** AI-detected malware prints a warning and the download continues. Unknown or not-yet-scanned versions are not blocked. There is no allow-list to tighten that. Private registries are unsupported, so traffic that never goes to a public registry is outside the wrapper.
- **Cache.** The firewall sees network requests for artifacts. A tarball already in the npm, pip, uv, or cargo cache is not requested, so a known-bad version already on disk is not stopped. Clearing the cache is the firewall page's own remedy, and this note does not repeat the commands.
- **Offline and telemetry.** With no network, Firewall Free cannot check Socket's API and does not function. Telemetry cannot be disabled on the free wrapper. It can include the GitHub organization name taken from git remotes.
- **Paid firewall.** Custom block policy, unscanned-package behavior, and registry mode are Enterprise features on the pricing table. The free wrapper staying silent is not evidence the package was reviewed.

## Sources

- [Socket Firewall Free](https://docs.socket.dev/docs/socket-firewall-free) — accessed 2026-12-08
- [Socket pricing](https://socket.dev/pricing) — accessed 2026-12-08
