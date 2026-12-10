---
id: claude-code-on-the-web
title: Claude Code on the web — cloud sessions, --cloud, and teleport
tags: [claude, hosting, session, git]
kind: service
status: active
updated: 2026-12-10
when_to_use: Starting a Claude Code cloud session on claude.ai/code, including Ultra, or pulling it local with teleport instead of Remote Control
---

## Summary

**Claude Code on the web** is a Claude Code session on Anthropic-managed infrastructure, or on an organization's self-hosted environment when the session is routed there. Open it in the browser at claude.ai/code, from the Code tab in the Claude mobile app, from the Desktop app with a Cloud environment, or with `claude --cloud`. Pro, Max, Ultra, and Team plans include it, as do Enterprise seats that include Claude Code. Custom roles also need the cloud-sessions permission. The cloud VM is not a separate charge; the session counts toward the same plan limits as other Claude and Claude Code use. Remote Control ([`claude-code-remote-control`](../practices/claude-code-remote-control.md)) steers a session that stays on your machine. A webhook from Slack that starts a web session is a different path ([`claude-code-slack`](../practices/claude-code-slack.md)).

## Notes

- **GitHub.** The Claude GitHub App, or `/web-setup` (which sends the local `gh` token), lets a cloud session clone and push. Auto-fix and project threads need the App on the repository. Team and Enterprise Quick setup is off by default; an Owner turns it on under Organization settings, Claude Code. Organizations with zero data retention or the HIPAA configuration cannot use `/web-setup` or other cloud-session features. Customer-managed encryption keys block starting a cloud session. GitHub Enterprise Server is supported on Team and Enterprise. A GitLab, Bitbucket, or other non-GitHub remote can be uploaded as a bundle, and that session cannot push back to that remote.
- **From the terminal.** `claude --cloud` with a task starts a new session from the current directory's GitHub remote at the current branch, so push first. `--remote` is a deprecated alias. `--cloud` is not `--remote-control`. The Desktop app's Code tab can send a local session onward with Continue in cloud; the CLI cannot push an existing terminal session. A follow-up is `claude -p` with the message and `--cloud` plus a session id or claude.ai/code URL: it queues and exits. `--cloud` plus an id, without `-p`, is refused. Bedrock, Google Cloud's Agent Platform, and other third-party provider configurations cannot start cloud sessions. A gateway set only with `ANTHROPIC_BASE_URL` is not that block, but the CLI still has to be signed in with `claude auth login`, and the organization's `allow_remote_sessions` policy has to be on.
- **Bundles.** With no git remote, or when the App is not installed (including after `/web-setup`), Claude Code uploads a git bundle: history plus uncommitted changes to tracked files, not untracked files, with a 100 MB cap and smaller fallbacks. `CCR_FORCE_BUNDLE=1` forces that upload. On macOS, Linux, and WSL, uncommitted changes to credential-like names (including `.env`, Terraform `*.tfvars`, and key files) and to Git LFS files stay on the machine. On native Windows, uncommitted changes to tracked files upload as they are. A line that starts with `Branch is not on GitHub` means the session still starts, from a pushed ancestor or the default branch, not from commits that exist only locally.
- **Teleport.** `claude --teleport`, `/teleport`, or `/tp` copies the cloud session into the terminal. The checkout must be clean, the same repository (not a fork), the cloud branch must be pushed, and the account must match. Further local work does not sync back. `--resume` is this machine's local history only. If the cloud session was compacted, the summarized messages are not copied.
- **In the session.** `/compact` and `/context` work. `/clear` starts a fresh conversation in the same cloud session. `/resume` does not. Commands that open a terminal picker need the value as an argument. The permission mode is a dropdown and is restored when an expired Anthropic-hosted environment is reopened. A cloud session can connect to a Mac or Linux computer through Claude Desktop (version v5.11492.5 or later) on Pro, Max, and Ultra, in a session you start yourself outside a project. That connection can reach files outside the folder you allow, and the session cannot be shared.
- **Idle and auto-fix.** Inactivity reclaims the VM, including while a session waits on an MCP approval. Reopening restores history and tracking of MCP tasks that were still running, not shell commands or subagents that were in flight. Auto-fix needs the GitHub App. Replies Claude posts on your behalf are labeled as Claude Code and can still fire comment-triggered automations such as Atlantis or Terraform Cloud.

## Sources

- [Use Claude Code in the cloud](https://code.claude.com/docs/en/claude-code-on-the-web) — accessed 2026-12-10
- [Claude Code on the web](https://claude.ai/code) — accessed 2026-12-09
