---
id: claude-managed-agents
title: Claude Managed Agents — hosted harness, sessions, vaults
kind: service
tags: [claude, api, sandbox, orchestration]
status: active
updated: 2026-12-16
when_to_use: Calling Anthropic’s hosted agent REST/SDK instead of the Messages API or Claude Agent SDK, or running /claude-api managed-agents-secure
---

## Summary

**Claude Managed Agents** (beta, header `managed-agents-2026-04-01`) is Anthropic’s **hosted harness**: you define an agent, an environment, and a session; the platform runs tools, compaction, and a sandbox. It is separate from the Messages API (you own the loop), the Claude Agent SDK ([`claude-agent-sdk`](../practices/claude-agent-sdk.md)), and Claude Code cloud sessions ([`claude-code-on-the-web`](../practices/claude-code-on-the-web.md)). The hosted service is stateful by design. It is outside HIPAA BAA coverage, and it is outside Zero Data Retention except for self-hosted Managed Agents under Legacy ZDR, where you store that data yourself. Hosted access is enabled by default for Claude API accounts. MCP tunnels and dreaming stay in a narrower research preview that still has to be requested. Multiagent (`multiagent_20261001`) is a separate note ([`claude-managed-agents-workflows`](../practices/claude-managed-agents-workflows.md)).

## Notes

- Four objects: **Agent** (model, system prompt, tools, MCP, skills, optional `multiagent`); **Environment** (`config.type` `cloud` or self-hosted); **Session** (one agent + one environment; persist files and history); **Events** (you send `user.*` / `system.message`; stream `agent.*` / session status over SSE). Create the session, then send events — or pass `initial_events`. Open the stream **before** the first user event. Stop on `session.status_idle`. Webhooks use different names (`session.status_idled`).
- Built-in toolset `agent_toolset_20260401`: `bash`, `read`, `write`, `edit`, `glob`, `grep`, `web_fetch`, `web_search` (all on by default). `default_config.enabled: false` then enable only what you need. Custom tools run **in your app** (or the self-hosted worker); names must not start with `mcp__` / `ant__`. Tool output over ~100k characters is spilled to a sandbox file. MCP uses the connector, not a custom-tool wrapper, except inside a self-hosted network.
- Security guide (check with Claude Code **`/claude-api managed-agents-secure`** — read-only): prefer cloud unless tools must run on your hosts; set `networking.type: limited` + `allowed_hosts` on every create (omitting `networking` can yield `unrestricted`); keep vault credentials in request headers and scoped hosts; allowlist `web_fetch` / `web_search` domains; `permission_policy` `auto` for reversible sandbox tools, `always_ask` when you cannot undo; no `always_allow` write/shell tool on an agent that reads untrusted input; set a session `budget`. Self-hosted: you own isolation; env-var vault credentials are not supported; web tools still run on Anthropic.
- **Multiagent** (`type: multiagent_20261001`): subagents + background workflow runs + optional advisor. Defaults enable subagents/workflows. Details, limits, and `workflow_run.*` events: [`claude-managed-agents-workflows`](../practices/claude-managed-agents-workflows.md). Not Claude Code `.claude/workflows` scripts.
- Author with `ant apply` (version-controlled agent/environment YAML) or `client.beta.{agents,environments,sessions,vaults,deployments}.*`. MCP tunnels and dreaming are a narrower research preview. Delete sessions and uploaded files when you no longer need them.
- **Self-hosted service (2026-11-12).** Three placements: cloud sandboxes (Anthropic hosts sandboxes, service, and model), self-hosted sandboxes (you host sandboxes; Anthropic hosts the service), and self-hosted Managed Agents (you host sandboxes and the service; the model stays at Anthropic or a provider you choose: Amazon Bedrock, Claude on Google Cloud that Google manages, Microsoft Foundry, or your own gateway). The hosted product also runs on Amazon Bedrock, Claude Platform on AWS, and Claude on Google Cloud that Anthropic manages, and those platforms can differ in features and session behavior. Self-hosted download access is still requested from the account team. Each release archive includes an operator guide for that version. The server API matches the hosted service except for the gaps in [`claude-managed-agents-self-hosted-gaps`](../failure-modes/claude-managed-agents-self-hosted-gaps.md). Nothing, including session history, is copied from the hosted service. This is separate from Claude Code self-hosted runners ([`claude-code-self-hosted`](../practices/claude-code-self-hosted.md)).

## Sources

- [Claude Managed Agents overview](https://platform.claude.com/docs/en/managed-agents/overview) — accessed 2026-12-16
- [Secure your Managed Agents deployment](https://platform.claude.com/docs/en/managed-agents/secure-deployment) — accessed 2026-10-20
- [Managed Agents tools](https://platform.claude.com/docs/en/managed-agents/tools) — accessed 2026-10-20
- [Start a session](https://platform.claude.com/docs/en/managed-agents/sessions) — accessed 2026-10-20
- [Session event stream](https://platform.claude.com/docs/en/managed-agents/events-and-streaming) — accessed 2026-10-20
- [Multiagent orchestration](https://platform.claude.com/docs/en/managed-agents/multiagent-orchestration) — accessed 2026-10-22
- [v2.1.304 release notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.304) — accessed 2026-10-20
- [Self-hosted Claude Managed Agents](https://platform.claude.com/docs/en/managed-agents/self-hosted) — accessed 2026-12-16
