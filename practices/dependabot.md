---
id: dependabot
title: Dependabot — GitHub dependency pull requests and their workflow secrets
tags: [dependabot, dependencies, supply-chain, github]
kind: service
category: secrets-security
product: GitHub
status: active
updated: 2026-12-10
when_to_use: Opening GitHub dependency pull requests with Dependabot, where five open version updates block more and those workflows cannot read Actions secrets
---

## Summary

**Dependabot** is GitHub's dependency updater. Version updates open pull requests for newer releases and are available on all GitHub repositories once a `dependabot.yml` file is on the default branch. Security updates open pull requests for known vulnerabilities. Version updates wait three days after a release by default; security updates do not. Five open version-update pull requests stop further version updates, and ten open security-update pull requests stop further security updates. The two limits are separate. A workflow triggered by Dependabot on `push` or `pull_request` gets a read-only `GITHUB_TOKEN` and cannot read Actions secrets, only Dependabot secrets. Mend Renovate ([`renovate`](../practices/renovate.md)) is the other hosted updater, with its own onboarding pull request and one automerge per target branch ([`renovate-automerge-one-branch`](../failure-modes/renovate-automerge-one-branch.md)). The limit and the secret split are [`dependabot-pr-limit-and-secrets`](../failure-modes/dependabot-pr-limit-and-secrets.md).

## Notes

- **Where to turn it on.** The quickstart is the enable page: repository Settings, Advanced Security, then Enable under Dependabot for alerts, security updates, and version updates. Enabling version updates writes a `dependabot.yml` you commit. Alerts are available for user-owned and organization-owned repositories. If the dependency graph is off, GitHub turns it on with Dependabot. Forks do not start version updates from an inherited `dependabot.yml` until someone enables Dependabot on the fork.
- **Version versus security.** Version updates follow semver and, by default, ignore a release for three days (`cooldown` changes that). Security updates are not in that cooldown. Insights, Dependency graph, Dependabot is where version-update status shows. Maintainers who stop interacting with Dependabot pull requests get updates paused until they come back.
- **Open pull requests.** The default version-update cap is five open pull requests (`open-pull-requests-limit`; `0` disables version updates for that ecosystem). Security updates have a fixed cap of ten, which that option does not change. At either cap, Dependabot reports `Dependabot cannot open any more pull requests` and opens nothing else in that group until a pull request is merged or closed. Open version updates do not consume the security-update cap.
- **Workflows.** Runs triggered by Dependabot from `push`, `pull_request`, `pull_request_review`, or `pull_request_review_comment` are treated like a fork: read-only `GITHUB_TOKEN`, and no Actions secrets. Secrets those runs need have to be stored as Dependabot secrets. A manual rerun keeps the privileges the original run had. Agent Package Manager manifests are one ecosystem this updater already covers ([`agent-package-manager-apm`](../practices/agent-package-manager-apm.md)).
- **Alternatives.** Renovate when the policy should live in `renovate.json` and automerge should wait for checks. Socket ([`socket`](../practices/socket.md)) when a confirmed-malicious release should fail at install time instead of arriving as a pull request.

## Sources

- [Dependabot quickstart guide](https://docs.github.com/en/code-security/getting-started/dependabot-quickstart-guide) — accessed 2026-12-10
- [Dependabot version updates](https://docs.github.com/en/code-security/concepts/supply-chain-security/dependabot-version-updates) — accessed 2026-12-10
- [Configuring Dependabot version updates](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/secure-your-dependencies/configure-version-updates) — accessed 2026-12-10
- [Dependabot errors](https://docs.github.com/en/code-security/reference/supply-chain-security/troubleshoot-dependabot/dependabot-errors) — accessed 2026-12-10
- [Troubleshooting Dependabot on GitHub Actions](https://docs.github.com/en/code-security/reference/supply-chain-security/troubleshoot-dependabot/dependabot-on-actions) — accessed 2026-12-10
