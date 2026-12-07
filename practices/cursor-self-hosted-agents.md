---
id: cursor-self-hosted-agents
title: Cloud Agents — managed VM vs My Machines vs Team Pools
tags: [cursor, ops, security, isolation]
status: active
updated: 2026-12-07
when_to_use: Deciding whether Cloud Agent tool calls stay on Cursor VMs or move to a worker you operate
---

## Summary

The **agent loop always runs in Cursor's cloud**. What you choose is where **tool calls** execute: Cursor-managed isolated VMs (default), **My Machines** (one user's worker), or Enterprise **Team Pools**. Prefer managed + private connectivity unless policy requires the checkout on your metal. Named routing, hibernation, default pool, and partner hosts are [`cursor-self-hosted-pools`](../practices/cursor-self-hosted-pools.md) / [`cursor-self-hosted-integrations`](../practices/cursor-self-hosted-integrations.md).

## Notes

- Use BYOM only if written policy keeps the checkout/tools inside the perimeter, private services are unreachable via Tailscale/PrivateLink/allowlists, or you need custom OS/hardware/persistent disk. Cursor-hosted agents are Ubuntu VMs; customize with a Dockerfile; ARM is account-team.
- **Managed:** Cursor provisions isolation, snapshots, artifacts, capacity. You own repos, secrets, and network policy. Cost is model pricing; no separate worker fleet bill. Private Git/APIs: AWS PrivateLink (preferred for GHES/GitLab), Cloudflare Tunnel, or Tailscale in the VM ([`cursor-cloud-secrets-network`](../practices/cursor-cloud-secrets-network.md)).
- **My Machines:** personal laptop/devbox/VM via `cursor-agent worker start` (the same program is also named `agent`) plus a user or personal API key. Multiple agents can share one machine. You own cleanup, deps, credentials, and uptime. Fine for local state; not an org fleet. The self-hosted page is where that CLI is installed; it is a shell installer, so follow the vendor’s page rather than copying it.
- **Team Pools:** service-account auth, durable named queues, labels, Kubernetes/controller autoscaling. Company hosts run terminal, edits, computer-use, and **stdio MCP**. HTTP/SSE MCP still originates from Cursor's backend. The self-hosted docs checked 2026-12-07 allow **10,000** workers per user and **10,000** per team. Week of 2026-10-19: a dropped machine waits **up to 10 minutes** to reconnect (or moves to another free pool machine); team admins can set a **Default pool** for unnamed self-hosted runs ([`cursor-self-hosted-pools`](../practices/cursor-self-hosted-pools.md)).
- **Live workspace** (Linux workers, Cursor **3.25+**): start with `--connect-workspace` (off by default) so the desktop app can open the agent's files, diffs, terminal, and forwarded ports. The worker downloads a signed server build from `downloads.cursor.com`, falling back to `cursor.blob.core.windows.net`, onto `127.0.0.1`; no inbound ports. Anyone who can open the agent — owner plus teammates when **Allow VM sharing** is on — gets a terminal **as the worker OS user**. macOS/Windows log that the flag needs Linux and start without it. IDE **3.25:** a Cloud Agent started on a **specific Self-Hosted Machine** **keeps that machine** after the agent list refreshes and when you **fork** it, so follow-ups do not hop to another worker. Unanswered forwarded-port connections close after **20s** instead of hanging; a second cloud workspace no longer breaks the first workspace’s ports.
- What leaves the worker: file contents, terminal output, diffs, screenshots, local MCP results, routing metadata, the desktop stream if sharing, and live-workspace traffic if enabled. Checkout, build cache, and machine-local creds stay. Artifacts upload to `agent-stores.s3.us-east-1.amazonaws.com` and (fallback) `cloud-agent-artifacts.s3.us-east-1.amazonaws.com` — block **both** to disable uploads.
- All three support Privacy Mode and secrets. Self-hosted workers have historically failed under **Privacy Mode (Legacy)** because enablement still hits cloud-agent APIs — use standard Privacy Mode ([`cursor-privacy-mode`](../practices/cursor-privacy-mode.md)).
- Docs still recommend managed for most teams. If the only need is private network reach, try allowlists/Tunnel/PrivateLink before standing up a pool.

## Sources

- [Self-hosted machines](https://docs.grok.com/build/agents-window/cloud-agent/self-hosted) — accessed 2026-12-07
- [Self-Hosted Machines](https://cursor.com/docs/cloud-agent/self-hosted) — accessed 2026-10-26
- [Team Pools](https://cursor.com/docs/cloud-agent/self-hosted/pool) — accessed 2026-10-26
- [Cursor IDE release notes](https://cursor.com/docs/release-notes/ide) — accessed 2026-11-03
- [Cloud Agents release notes](https://cursor.com/docs/release-notes/cloud-agents) — accessed 2026-11-03
- [Choose where Cloud Agents run](https://cursor.com/docs/cloud-agent/bring-your-own-machine/choose-runtime) — accessed 2026-10-26
- [Secrets & Network — private connectivity](https://cursor.com/docs/cloud-agent/security-network) — accessed 2026-10-26
