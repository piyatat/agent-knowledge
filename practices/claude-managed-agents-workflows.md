---
id: claude-managed-agents-workflows
title: Claude Managed Agents multiagent — workflows, subagents, advisor
tags: [claude, orchestration, workflows, api]
status: active
updated: 2026-12-09
when_to_use: Enabling multiagent_20261001 on a hosted Managed Agent, or using coordinator because Bedrock rejects that type
---

## Summary

**Managed Agents** `multiagent.type: multiagent_20261001` (beta, header `managed-agents-2026-04-01`) lets the session agent **delegate to subagents**, **write a dynamic workflow** the server runs in the background, and optionally **consult an advisor** mid-turn. The same header on Amazon Bedrock accepts only the older `coordinator` type. That type can delegate to agents you list, and it cannot start workflow runs or define subagents itself. Advisor models are not available on Bedrock. This is the hosted harness ([`claude-managed-agents`](../practices/claude-managed-agents.md)), not Claude Code `/workflows` ([`claude-code-workflows`](../practices/claude-code-workflows.md)) and not Copilot `extension.mjs` workflows ([`github-copilot-dynamic-workflows`](../practices/github-copilot-dynamic-workflows.md)).

## Notes

- Defaults with this type: `subagents` and `workflows` **enabled** (inline agents on); `advisor` **disabled**. Set `{"type": "disabled"}` to turn one off. Sending `null` restores the default (so it **turns workflows/subagents back on**). A session copies the block at create — later agent edits do not change an existing session.
- **Subagents:** the lead delegates and can follow up on a persistent thread. One level only (listing another multiagent agent is `400`). Max **25** child threads at a time (idle included; primary / advisor / workflow-run threads do not count). Each list (`subagents.predefined_agents`, `workflows.predefined_agents`) holds up to **20** unique agents. Entries: `{type, id, version?}`, a bare `id`, or `{type: "self"}`. Disable `inline_agents` to allow **only** the listed set (empty list then `400`).
- **Workflows:** the lead writes a program; the server runs it as `wrun_…`. No extra API call and **no approval gate** before start (prompt the agent to plan-and-wait if you need one). Permissions apply to tools the run’s agents call, not to starting the run. Inline workflow agents use the lead’s model; list predefined agents to use other models. `workflow_run.created` / `status_running` / `status_idle` / `phase_*` / `status_ended` / `error` arrive on the **session** stream (not webhooks). End `result`: `completed` (the program finished; threads may still have failed), `stopped`, or `error` (`timeout_error`, `program_error`, `thread_limit_error`, `unknown_error`). The client does not see the workflow source or the tool calls that start the run. A run or phase name is shortened to 64 characters and a description to 256.
- Limits (docs, re-checked 2026-12-09): **64** threads working at once in one run (not an API guarantee); **1,000** agents started over a run’s life (`thread_limit_error`; a retry can create more than 1,000 threads); lifetime **24h** unless the agent sets another, and pause time still counts (`timeout_error`; no event says which lifetime was set); **10** open runs per session (`max_workflow_runs_error`; idle counts). Runs do not nest, and a run’s thread cannot be stopped by id or archived while the run is open. A model rate limit or overload on a thread is `session.error` of type `model_rate_limited_error` or `model_overloaded_error`; `retry_status` `retrying` means the server is still trying, and `exhausted` means that thread failed. Set a **session budget at create** — it cannot be added later. Runs pause at the cap and resume when you raise or remove it, unless an interrupt also paused them.
- **Advisor:** `{"type": "enabled", "model": "…"}`. Primary thread only; billed at the advisor model, including against the session budget. Reserves name `anthropic.advisor`. Advice arrives as `agent.thread_message_received` (no `agent.tool_use`), and that event is not guaranteed to arrive before the advisor thread goes idle. The advisor must meet a minimum capability, and the lead must not be more capable than the advisor; equal capability is allowed. A bad pair is a 400 when the agent is saved and again when a session is created. A pair that later becomes invalid fails that consultation and the session continues. Some advisor models, including the newest Opus, deliver only a redacted placeholder on the event stream while the agent still reads the advice. A failed consultation does not fail the turn.
- Shared sandbox/vaults; MCP is **per agent definition** (inline agents inherit the lead). A `limited` environment rejects listed agents whose MCP host is not in `allowed_hosts` unless `allow_mcp_servers: true`. Do not name custom tools `ant__*`. Pin `inference_geo` consistently or omit it on every listed agent.

## Sources

- [Multiagent orchestration](https://platform.claude.com/docs/en/managed-agents/multiagent-orchestration) — accessed 2026-12-09
- [Workflow runs](https://platform.claude.com/docs/en/managed-agents/workflow-runs) — accessed 2026-12-09
- [Session threads](https://platform.claude.com/docs/en/managed-agents/session-threads) — accessed 2026-10-22
- [Claude Managed Agents overview](https://platform.claude.com/docs/en/managed-agents/overview) — accessed 2026-10-22
- [Claude Platform](https://platform.claude.com/) — accessed 2026-12-08
