---
id: openai-codex-security
title: Codex Security — plugin, CLI, SDK, and Daybreak
tags: [openai, plugins, security, review]
status: active
updated: 2026-12-08
when_to_use: Scanning a repository with the Codex Security plugin or CLI, or with Daybreak Defense Factory on a connected GitHub repo
---

## Summary

**Codex Security** scans application code and reports findings with evidence. Four surfaces share the name. **Daybreak Defense Factory** (Preview) is the cloud plugin for a connected GitHub repository, team review, and proposed fixes. The **Codex Security plugin** scans a local checkout inside Codex. The standalone package `@openai/codex-security` is the **CLI** (command `codex-security`, alias `cs`) and the **TypeScript SDK**. Updating that package does not update the marketplace plugin Codex uses. This is not `/review` ([`openai-codex-review`](../practices/openai-codex-review.md)) and not Guardian auto-review ([`openai-codex-auto-review`](../practices/openai-codex-auto-review.md)). The older name Codex Security Cloud is the Daybreak setup, not a separate product on the current overview.

## Notes

- **Where to start.** Install the local plugin from Plugins in the ChatGPT desktop app, or from `/plugins` in the Codex CLI, then start a new chat. A managed workspace can show Disabled by admin. Daybreak is a different marketplace plugin: personal GitHub connection only, not a workspace connection, and cloud scans run in Codex cloud ([`openai-codex-cloud-environments`](../practices/openai-codex-cloud-environments.md)). GitLab cloud review is still a different product ([`openai-codex-gitlab`](../practices/openai-codex-gitlab.md)).
- **Local plugin scan.** Desktop: Security sidebar, Scans, Codebase, deep scan off, whole repo or one folder, then confirm the branch and revision. The plugin page names `gpt-5.6-sol` with xhigh reasoning as the quality choice. CLI: ask for a Codex Security scan and leave the task running until it finishes. A completed scan can still defer areas. No findings does not mean every vulnerability was ruled out. Read source evidence, attacker prerequisites, validation, and remaining uncertainty. Validation can be source analysis without a running reproducer.
- **Artifacts.** Desktop scans stay in Scans. CLI scans land in the directory the conversation names. `report.md` is the readable result. `findings/` and `hardening/` are optional. `scan-manifest.json`, `findings.json`, and `coverage.json` sit beside them. Keep the directory together so links still resolve.
- **CLI and SDK.** Node.js 24 or 26, or Node.js 22 from 22.13.0, plus Python 3.10 or later (Python 3.10 also needs `tomli`). Sign in with a ChatGPT account, an API key, or another documented provider. Bedrock uses AWS credentials. Some cybersecurity requests and protected findings need Trusted Access for Cyber. Daybreak Blue on a scan is the model `gpt-5.6-sol` with program `daybreak_blue`. Put the results directory outside the Git worktree. Omitting it uses the CLI's persistent state directory. A dry run checks local inputs only: it does not start a scan, load credentials, or check the plugin's Python. The process runs with operating-system permissions, does not pause for approval, and can inherit the environment, so unrelated credentials should be removed first. Dashboard and logs can contain source or secrets. Exit 0 is the default even when findings exist, unless a severity policy is set (then 1). Exit 0 does not mean every file was reviewed. Input, execution, integrity, or required-output failures return 2.
- **Daybreak scans.** Repository scan (default branch, or listed paths), continuous monitoring of new commits, or a scheduled scan. Local desktop scans can target the checkout or uncommitted changes. Local findings stay in Overview on that device. A local scan can send code and prompts to the configured model provider. The welcome screen also offers importing findings from Snyk, Endor Labs, or Wiz, and pull-request reviews.

## Sources

- [Codex Security](https://learn.chatgpt.com/docs/security) — accessed 2026-12-08
- [Plugin quickstart](https://learn.chatgpt.com/docs/security/plugin) — accessed 2026-12-08
- [Set up Daybreak Defense Factory](https://learn.chatgpt.com/docs/security/setup) — accessed 2026-12-08
- [CLI quickstart](https://learn.chatgpt.com/docs/security/cli) — accessed 2026-12-08
