---
id: github-package-firewall
title: GitHub package firewall — npm proxy for agents and CI
tags: [github, security, supply-chain, sandbox]
status: active
updated: 2026-12-09
when_to_use: Pointing a coding agent, Actions runner, or laptop npm at GitHub’s enterprise package firewall instead of registry.npmjs.org
---

## Summary

**GitHub package firewall** is still a **public preview** (announced **2026-10-20**, editor's note **2026-10-21**) for GitHub Enterprise Cloud, including data residency. It is an **enterprise npm registry proxy**. Endpoints (Actions, coding agents, developer machines) must be **configured** to use it; enabling the policy does not rewrite traffic by itself. The docs exception form says the ecosystem is **npm only**. The preview is free; general availability is planned to meter usage the way Actions does. It is not Copilot cloud-agent egress allowlisting ([`github-copilot-coding-agent`](../practices/github-copilot-coding-agent.md)) and not Dependabot's job proxy. A local wrapper that also covers PyPI and Cargo, and is not limited to GitHub Enterprise, is Socket ([`socket`](../practices/socket.md)).

## Notes

- Policy (enterprise **Policies → Package firewall**): **Block known malware** (Advisory Database; default on); **Block vulnerability advisories** (default Critical only; High / Medium / Any); **Block attestation downgrades** (prior SLSA attestations missing on the requested version; default on); **Block newly-introduced install scripts** (`preinstall` / `postinstall`; default on); **Minimum package age** 1–365 days, or **0** to disable (default **1**). Applies to metadata **and** tarball downloads.
- Endpoint: user `.npmrc` registry `https://package-firewall.githubapp.com/npm/enterprises/{slug}` plus an auth token. Token: enterprise member (user or bot) with **read public repos** only — store as a CI secret, never commit. Experimental **Artifactory** remote of that URL, then a virtual repo that **excludes** a direct npmjs remote (otherwise the firewall is bypassed). Artifactory can also serve a cached package without a new firewall request.
- Overrides are text patterns, not semantic version ranges. An exact version such as `1.2.3` matches that text. `*` is the only wildcard, so `1.*` matches version text that begins with `1.`. Caret, tilde, `1.x`, and compound ranges are matched as literal characters, not as ranges. The same matching applies to manual exceptions and approved bypass requests. A blocked npm or CI log includes a bypass URL under the enterprise package-firewall bypass-requests path. Reviewers (enterprise admin / security manager, or a custom role with **Edit enterprise-level package firewall policy**) approve from **Security and quality → Package firewall bypass**. Overrides live on the policy page and can be removed.
- A package can still install after a policy change or a removed exception when npm or Artifactory serves a copy and no new request reaches the firewall ([troubleshooting](https://docs.github.com/en/code-security/reference/supply-chain-security/troubleshooting-github-package-firewall)). Direct `registry.npmjs.org` still bypasses every control. Do not treat this as a sandbox for shell or MCP. Point Copilot cloud-agent, CLI, or another coding agent's npm at the firewall **and** keep the Copilot internet allowlist ([`github-copilot-coding-agent`](../practices/github-copilot-coding-agent.md)).

## Sources

- [GitHub package firewall in public preview](https://blog.github.com/changelog/2026-10-20-github-package-firewall-in-public-preview/) — accessed 2026-12-09
- [Protecting endpoints with GitHub package firewall](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/secure-your-dependencies/protecting-endpoints-with-package-firewall) — accessed 2026-12-09
- [Troubleshooting GitHub package firewall](https://docs.github.com/en/code-security/reference/supply-chain-security/troubleshooting-github-package-firewall) — accessed 2026-12-09
