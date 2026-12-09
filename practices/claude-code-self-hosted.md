---
id: claude-code-self-hosted
title: Claude Code self-hosted environments — org runners for cloud sessions
tags: [claude, ops, isolation, hosting]
status: active
updated: 2026-12-09
when_to_use: Running Claude Code cloud sessions on hosts you operate, with Anthropic, Bedrock, or Agent Platform inference, instead of Anthropic-managed machines
---

## Summary

A **self-hosted environment** (public beta, Team and Enterprise, off by default) executes cloud Claude Code sessions on runners you operate. The control plane and queue stay at `api.anthropic.com`. Model calls use the Anthropic API unless every runner in the environment is configured for Amazon Bedrock or Google Cloud's Agent Platform (formerly Vertex AI). Session prompts, responses, and tool results still go to Anthropic either way, and server-managed settings from claude.ai do not reach a runner that sends models to your cloud account. Not Remote Control ([`claude-code-remote-control`](../practices/claude-code-remote-control.md)), not Cursor Team Pools ([`cursor-self-hosted-agents`](../practices/cursor-self-hosted-agents.md)), and not a substitute for a local CLI or IDE session.

## Notes

- An Owner turns on **Allow self-hosted environments** on the Cloud environments admin page, which requires cloud sessions. The environment key is shown once at creation. The current pages do not restate a 365-day expiry. Sessions from claude.ai/code, the mobile and desktop apps, cloud scheduled tasks, `claude --cloud` or `--environment`, and Claude Tag can route here. Claude Tag cannot use Access bundles in these sessions yet. **Claude Security** and **Code Review** still do not. Checkouts are GitHub or GitHub Enterprise Server; a session started with `--environment` can use another git host. Windows is not a supported runner host. Authoritative flags are on the reference page.
- A runner locks to the first session's **owner** (the user, or the Claude Tag agent) and then serves only that owner, up to `--capacity` (default 1). Use the same capacity and base directory on every runner in the environment. Default `--drain-grace-sec 0` exits when work finishes so an orchestrator can restart with a clean disk. `--retire-at` is for a host that dies without a signal. A missed poll lapses the lease after about 60 seconds; the service can then take minutes, sometimes longer, to requeue the session.
- `--release-idle-session-min` defaults to off (`0`). When set, it frees a slot after that many minutes once a turn finishes or the session is waiting on the user. A turn in progress, a background task that never finishes, and an in-tool approval do not count as idle, so pair it with `--kill-session-after-min`. `--hold-idle-file` (Claude Code 2.1.311 or later) keeps an idle session only while a process outside the session keeps changing a file the session cannot write. `--max-hold-min` defaults to 1440 minutes. A cap at or below the idle-release time holds nothing. `0` turns the hold off.
- Anthropic never connects inbound. Egress is outbound HTTPS to `api.anthropic.com`, plus git and any proxy. Organizations with Zero Data Retention or the HIPAA configuration cannot use this. Checkout and artifacts stay on your machines. Billing matches Anthropic-hosted cloud sessions. Claude Code 2.1.340 (2026-12-08) changes sessions so they use the cloud provider and sign-in command in `managed-settings.json`, and that usage is on the cloud bill. The changelog says to remove entries you do not want before updating.

## Sources

- [Self-hosted environments](https://code.claude.com/docs/en/self-hosted-environments) — accessed 2026-12-09
- [Self-hosted environments reference](https://code.claude.com/docs/en/self-hosted-environments-reference) — accessed 2026-12-09
- [Deploy self-hosted environments](https://code.claude.com/docs/en/self-hosted-environments-deploy) — accessed 2026-12-09
- [Customize sessions](https://code.claude.com/docs/en/self-hosted-environments-configuration) — accessed 2026-12-09
- [Claude Code changelog](https://code.claude.com/docs/en/changelog) — accessed 2026-12-09
