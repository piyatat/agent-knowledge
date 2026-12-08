---
id: socket
title: Socket — dependency firewall and GitHub dependency scans
kind: service
tags: [socket, supply-chain, npm, github]
status: active
updated: 2026-12-08
when_to_use: Blocking confirmed-malicious npm, PyPI, or Cargo downloads at install time, or scanning GitHub dependencies, instead of GitHub's enterprise npm proxy
---

## Summary

**Socket** scans open-source dependencies for malicious behavior and can block a download before it lands. **Socket Firewall Free** is a local wrapper (`sfw` on npm, or the unsigned binaries on the firewall page) with no API key. The **GitHub app** and dashboard need an account at `links.get`. GitHub's own enterprise npm proxy is a different product ([`github-package-firewall`](../practices/github-package-firewall.md)). Firewall Free does not block AI-flagged packages, unknown versions, or artifacts already in the local cache. That gap is [`socket-firewall-confirmed-only`](../failure-modes/socket-firewall-confirmed-only.md).

## Notes

- **Firewall Free.** Prefix a package-manager command. Supported managers: npm, yarn, and pnpm (others are not guaranteed), pip, uv, and cargo. It follows transitive dependencies. It blocks only malware a human has confirmed. AI-detected malware warns and still downloads. Unknown or unscanned versions are not blocked. There is no allow-list, no private or custom registry, no dashboard feed, and no way to turn telemetry off. Telemetry includes a per-machine id, package names and versions that were blocked or allowed, latency, errors without local paths, and the GitHub organization name from remotes — not repository names, source, or commit history. It needs a network. A package already in the package-manager cache is not fetched, so nothing is blocked until that cache misses. Enterprise firewall adds Go, Java, Ruby, and .NET, private registries, policy, and registry mode. The pricing table marks custom firewall policy, self-hosted deployment, and custom registries as Enterprise only. The install page lists the npm package `sfw` and unsigned release binaries. This note does not repeat those commands. macOS may quarantine an unsigned binary. The license named on the page is PolyForm Shield 1.0.0.
- **Account plans, read 2026-12-08.** Free is $0, 1 dev seat, 1,000 scans a month, 14-day scan retention, 10,000 tracked dependencies, 2 attack campaigns, 1 repository label. Team is $25 per dev seat per month, from 5 seats, 5,000 scans, 30-day retention. Business is $50 per dev seat, from 20 seats, unlimited scans, 90-day retention. Enterprise is custom, 365-day retention. A dev seat is someone who committed to a scanned repository in the past 90 days. People who only view the dashboard are free. Public and private repositories are unlimited on every listed plan. Yearly billing saves up to 20%. The pricing page says source code stays on the machine or in CI, and Socket receives the dependency list. The same page's headline cards and comparison table disagree on API quota: cards show Team 2,500 and Business 10,000, while the table shows Free and Team 500 per hour and Business 1,000 per hour. Plan against the table's per-hour figures until Socket reconciles them. MCP and AI code agents are marked included on every column of that table. GitHub is on every plan. GitLab, Bitbucket, and Azure DevOps are Enterprise.

## Sources

- [Create a Socket account](https://socket.dev/auth/signup) — accessed 2026-12-08
- [Socket pricing](https://socket.dev/pricing) — accessed 2026-12-08
- [Socket Firewall Free](https://docs.socket.dev/docs/socket-firewall-free) — accessed 2026-12-08
- [Socket](https://socket.dev/) — accessed 2026-12-08
