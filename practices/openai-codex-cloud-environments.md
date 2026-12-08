---
id: openai-codex-cloud-environments
title: Codex Cloud environments — publish, secrets, and VPN
tags: [openai, sandbox, ops, orchestration]
status: active
updated: 2026-12-08
when_to_use: Creating a reusable Codex Cloud environment, sharing it in a workspace, or contrasting it with local CLI sandbox
---

## Summary

A Codex **Cloud environment** is the **published filesystem recipe** for ChatGPT Codex Cloud tasks: repos, install/start, env/secrets, network, optional VPN/OIDC. Each **new task** gets an isolated workspace from that snapshot; an **existing task** keeps its own files (including uncommitted work). Not the local CLI sandbox ([`openai-codex-permissions`](../practices/openai-codex-permissions.md)) and not Cursor `.cursor/environment.json`. **Codex Cloud (Legacy)** still backs some Code Review / Linear / GitHub flows and is slated for deprecation.

## Notes

- Create on web or desktop: Work in → Cloud → Create environment (or Settings → Codex Cloud → Environments). Sign in with a ChatGPT account (`links.get`). Codex inspects the selected repositories, installs dependencies, and tests with you. **Save** writes config; **Publish** freezes the prepared filesystem for new tasks. **Republish** after edits; an existing task keeps its files. Sharing is who can use the setup, not someone else’s task files. A desktop project’s automatic setup uses GitHub.com repositories only. GitLab.com is available when it shows in the repository picker, on a reusable environment. **GitHub Enterprise Server is not supported.** Skills in the **repo** travel; personal local skills do not.
- Install script vs **Start skill**: recorded from the setup conversation. You do not have to hand-write them. Browser Use and Computer Use, when the task has them, drive the cloud computer without a Playwright install. They are not offered on every task. Playwright is a separate choice and has to be installed in the environment. Default VM: Plus and Edu Plus are 2 vCPU / 8 GiB / 8 GiB disk. Pro, Business, Enterprise, Edu, and Edu Pro are 4 / 16 GiB / 32 GiB. Enterprise can request larger VMs from the OpenAI account team. Saved VM state is recoverable for up to **7 days** after the last turn or resume.
- Secrets: **environment variables** (the process can read them) vs **network secrets** (HTTPS on port 443; programs see a placeholder and the proxy substitutes). Saving an environment-owned network secret also allowlists its domains. Personal values do not. **Personal vault** holds per-user values; a value for one environment beats the default for all environments. Agent-visible env can leak in transcripts. Prefer network secrets for registry tokens.
- Network: Agent Security in Enterprise workspaces stacks with the environment allowlist. **Tailscale** is the supported VPN (Reusable and Ephemeral auth keys). Private IPv4 routes, split DNS, and MagicDNS work. Databases and SSH go through the environment HTTP CONNECT proxy at `proxy:8088`; those tunnels do not inject network secrets or intercept TLS. **OIDC** is attached under Advanced on the saved environment. The identity’s permissions apply; personal cloud IAM does not transfer. The compatibility table supports AWS CLI, S3, ECR, EKS, and Bedrock Nova Micro, and not RDS IAM database login. Google Cloud `gcloud`, Artifact Registry, and GKE are supported; Cloud SQL IAM login is not. Azure CLI is supported; Blob Storage and Container Registry are not yet.
- Start tasks from the same published environment on web, mobile, or desktop. In an Enterprise workspace with Cloud delegation, Slack or Teams `@ChatGPT` can pick a shared environment. Contrast Agents API hosted sandboxes ([`openai-agents-api`](../practices/openai-agents-api.md)).

## Sources

- [Cloud environments](https://learn.chatgpt.com/docs/environments/cloud-environments) — accessed 2026-12-08
- [ChatGPT](https://chatgpt.com/) — accessed 2026-12-08
