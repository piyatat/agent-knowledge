---
id: dependabot-pr-limit-and-secrets
title: Dependabot stopped opening pull requests, or its workflow could not read Actions secrets
tags: [dependabot, pull-requests, secrets, github-actions]
kind: knowledge
status: active
updated: 2026-12-10
when_to_use: Dependabot stopped opening pull requests at the open-request limit, or a workflow it triggered could not read Actions secrets
---

## Summary

Dependabot ([`dependabot`](../practices/dependabot.md)) stops opening version-update pull requests once five are still open, and stops opening security-update pull requests once ten are still open. A GitHub Actions run that Dependabot triggers does not receive Actions secrets.

## Notes

- **Caps.** The errors page states the message `Dependabot cannot open any more pull requests`. Security updates stop at 10 open pull requests. Version updates stop at 5, unless `open-pull-requests-limit` sets another integer. Setting that option to `0` disables version updates for that package ecosystem. The security cap is fixed and is not changed by the option. The two caps are independent, so a pile of version updates does not block a security update. Merging or closing a pull request frees a slot. The job log for a stuck version update is under the repository dependency graph, on the Dependabot tab.
- **Cooldown.** Version updates also wait three days after a release before they consider it, unless `cooldown` says otherwise. That wait does not apply to security updates. A repository whose maintainers stop interacting with Dependabot pull requests has version updates paused.
- **Secrets.** The Actions troubleshooting page says runs Dependabot triggers from `push`, `pull_request`, `pull_request_review`, or `pull_request_review_comment` are treated as if they came from a fork. The `GITHUB_TOKEN` is read-only, and Actions secrets are not available. Only Dependabot secrets are injected into `secrets` for those runs. A workflow that also runs for human pull requests needs the same secret name stored in both places, or a condition that picks the name. Re-running the workflow keeps the original run's privileges.

## Sources

- [Dependabot errors](https://docs.github.com/en/code-security/reference/supply-chain-security/troubleshoot-dependabot/dependabot-errors) — accessed 2026-12-10
- [Dependabot options reference](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference) — accessed 2026-12-10
- [Dependabot version updates](https://docs.github.com/en/code-security/concepts/supply-chain-security/dependabot-version-updates) — accessed 2026-12-10
- [Troubleshooting Dependabot on GitHub Actions](https://docs.github.com/en/code-security/reference/supply-chain-security/troubleshoot-dependabot/dependabot-on-actions) — accessed 2026-12-10
