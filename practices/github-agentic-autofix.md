---
id: github-agentic-autofix
title: GitHub agentic autofix — assign CodeQL alerts to Copilot
tags: [github, security, orchestration, review]
status: active
updated: 2026-12-09
when_to_use: Assigning code scanning alerts to Copilot, enabling the Agentic autofix policy, or choosing it vs Copilot Autofix suggestions
---

## Summary

**Agentic autofix** (GA **2026-10-15**) assigns one or more **default-branch** code scanning alerts to Copilot. The session explores the repo, proposes a fix, re-runs CodeQL when it can, iterates, then opens a **draft PR**. It is not one-click Copilot Autofix suggestions, not AI Scan PR findings ([`github-code-scanning-ai-scan`](../practices/github-code-scanning-ai-scan.md)), and not a merge gate. No Copilot **license** is required. The GA changelog still says a Copilot **billing method** must be defined. Customers are GitHub Code Security and GitHub Advanced Security on GitHub Enterprise Cloud, including data residency.

## Notes

- Use it when Copilot should investigate **end to end**. Copilot Autofix is the cheaper alternative: one suggested patch to apply yourself, **no AI credits**, on by default wherever CodeQL runs unless an admin disables it. If agentic autofix is off, Autofix still works.
- Start from a default-branch alert (**Assign to Copilot**, replacing Generate Fix when enabled), from the alert list or a security campaign (**up to 25** alerts, one session, one PR, and the person who assigned them is added as a requested reviewer), or REST `assignees: ["github-agentic-autofix[bot]"]`. An editor's note on **2026-11-30** corrected that bot name on the GA post. PR-only and other-branch alerts cannot be assigned. A GitHub App installation token cannot assign an alert or start a session. Continue the session from the PR or the repo Agents tab.
- Access cascades. An enterprise owner or security manager **allows** organizations to configure the feature; allowing does not turn it on. An organization owner or security manager then enables it, which turns eligible repositories on by default, and a repository admin can opt out. A standalone organization skips the enterprise policy. An eligible public repository owned by a personal account can be enabled directly. **Not** available for user-owned repositories in an enterprise that uses Enterprise Managed Users. An organization that used the public preview must **enable it again**. Disabling the feature at enterprise or organization level stops a repository admin from turning it back on.
- Cost: **Code Security AI Credits** plus Actions minutes (shown as "Advanced Security" in AI usage). Copilot Autofix suggestions do not consume those credits. The draft PR still needs a review before merge.
- Validation is best-effort. Copilot re-runs CodeQL with the code scanning query suite and cannot confirm a fix for a custom CodeQL query, the `security-extended` suite, or a third-party tool, even though those alerts can still be assigned. Copilot honors applicable custom instructions ([`github-copilot-instructions`](../practices/github-copilot-instructions.md)). Treat alert text as untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).

## Sources

- [About autofix for code scanning](https://docs.github.com/en/code-security/concepts/code-scanning/autofix-for-code-scanning) — accessed 2026-12-09
- [Agentic autofix for code scanning alerts general availability](https://blog.github.com/changelog/2026-10-15-agentic-autofix-for-code-scanning-alerts-general-availability/) — accessed 2026-12-09
- [Resolving code scanning alerts](https://docs.github.com/en/code-security/how-tos/manage-security-alerts/manage-code-scanning-alerts/resolve-alerts) — accessed 2026-12-09
- [Managing access to agentic autofix for code scanning](https://docs.github.com/en/code-security/how-tos/manage-security-alerts/manage-code-scanning-alerts/managing-access-to-agentic-autofix-for-code-scanning) — accessed 2026-12-09
- [Fixing alerts in a security campaign](https://docs.github.com/en/code-security/how-tos/manage-security-alerts/remediate-alerts-at-scale/fixing-alerts-in-security-campaign) — accessed 2026-12-09
