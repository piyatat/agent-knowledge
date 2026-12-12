---
id: qodo-platform
title: Qodo — hosted pull-request review and Agentic Toolbox
kind: service
tags: [qodo, review, github, skills]
status: active
updated: 2026-12-12
when_to_use: Adding Qodo review on a pull request, where a trial workspace stops at 100 reviews a day until a paid plan removes that cap
---

## Summary

**Qodo** is a hosted code-review product plus the **Agentic Toolbox**, which exposes the same review and codebase tools to a local coding agent. It is a separate reviewer from CodeRabbit ([`coderabbit-review`](../practices/coderabbit-review.md)), Greptile ([`greptile-review`](../practices/greptile-review.md)), and Copilot code review ([`github-copilot-code-review`](../practices/github-copilot-code-review.md)).

## Notes

- **Git review.** Install from the Qodo portal. GitHub Cloud multi-tenant is the fastest path; single-tenant covers GitHub Cloud and GitHub Enterprise Server, and on-prem covers a self-hosted GitHub Enterprise Server. The feature table also covers GitLab, Bitbucket Cloud, Bitbucket Data Center, Azure DevOps, and Gerrit. On a PR, `/agentic_review` is the main review, `/agentic_describe` summarizes, and `/ask` answers questions about the diff. `/generate_labels` is GitHub, GitLab, and Gerrit (hashtags on Gerrit), not Bitbucket or Azure DevOps. `/checks` (CI failures) is GitHub only. `@qodo` starts a thread. GitHub and GitLab can also answer a question in a PR comment with no mention. Asking Qodo to fix a finding starts a remediation agent that **opens a pull request**. Applying a suggestion commits onto the current pull request on GitHub and GitLab.
- **Agentic Toolbox.** Local skills for review-before-PR, resolving findings, codebase context, and review standards. The CLI page is where it is installed. Node.js 20 or later is required. On-prem uses the command from that portal's Home page. You can install without an account; **managed skills require Qodo sign-in**. The installer replaces a deprecated **Qodo Command** CLI (`@qodo/command`). Qodo Gen CLI is also deprecated. This note does not repeat the installer.
- **Auth and tenancy.** The portal login is the admin path. An account has one workspace, and that workspace is the billing boundary.
- **Pricing.** Every workspace starts with a **14-day** trial of the full product. During the trial the workspace can run at most **100 code reviews a day** across all repositories. The count resets at 00:00 UTC. Choosing a plan removes that daily cap. When the trial ends, usage stops unless billing is on. **Pro Teams** and **Enterprise** share one credit pool per workspace (unlimited users, no per-seat price). Included credits renew monthly. Overage uses the same per-credit rate, up to a monthly spending cap. There is no annual self-serve option. Dollar amounts are on Qodo's pricing page, not in this note. The billing page in the portal is marked beta.
- **Alternatives.** CodeRabbit or Greptile when you want a different hosted reviewer and already evaluated their forge coverage. Copilot code review when the seat is already GitHub-native. The toolbox when the coding agent should review locally with the same engine before the PR exists.
- **Caveats.** A remediation request creates a PR; do not treat a Qodo comment as a merge gate. A trial that looks idle may have hit the 100-review daily cap. Skills and MCP from the toolbox are another supply chain ([`malicious-skills-supply-chain`](../failure-modes/malicious-skills-supply-chain.md)).

## Sources

- [Qodo](https://www.qodo.ai/) — accessed 2026-12-10
- [Qodo app](https://app.qodo.ai/) — accessed 2026-12-10
- [Install Qodo on GitHub](https://docs.qodo.ai/install-qodo/github) — accessed 2026-12-12
- [Git provider feature support](https://docs.qodo.ai/install-qodo/git-provider-feature-support) — accessed 2026-12-12
- [Pull request command reference](https://docs.qodo.ai/code-review/pr-command-and-interaction-reference) — accessed 2026-12-12
- [Install the Agentic Toolbox CLI](https://docs.qodo.ai/agentic-toolbox/cli) — accessed 2026-12-12
- [Qodo pricing and usage](https://docs.qodo.ai/pricing-and-usage) — accessed 2026-12-12
