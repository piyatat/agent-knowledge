---
id: cursor-cloud-agents-api
title: Cursor Cloud Agents API — durable agent plus runs
tags: [cursor, api, sdk, orchestration]
status: active
updated: 2026-12-09
when_to_use: Launching Cloud Agents over the v1 HTTPS API, steering a running turn, or scripting saved environments
---

## Summary

`https://api.cursor.com/v1/agents` is a **public-beta HTTP API**: a durable `agent` (`bc-…`) plus per-prompt `run`s. Saved Cloud Agent environments are a separate **`/v1/environments`** surface (same auth). It is not [`cursor-sdk`](../practices/cursor-sdk.md) (Python `Agent.create`) and not the CLI. Auth is a user or service-account API key (Basic or `Authorization: Bearer`). v1 agent webhooks are still described as coming soon. The legacy v0 API still sends them.

## Notes

- `POST /v1/agents` creates an agent and enqueues the first run. Body: `prompt.text` (required), optional `prompt.images` (max 5, 15 MB each, png/jpeg/gif/webp, either inline bytes or an http(s) URL), `model.id` from `GET /v1/models`, optional `model.params`, `name` (max 100 characters), `autoCreatePR`, `skipReviewerRequest`, `mode` (`agent` default, or `plan`), `customSubagents` (max 20; names must not collide with `explore` / `debug` / `shell` / `computerUse`). Repository URLs may be GitHub (cloud or Enterprise Server), GitLab (cloud or self-hosted), Bitbucket Cloud, or Azure DevOps.
- Placement: `repos[]` (max **500**; each needs `url`; optional `startingRef` or `prUrl`) **or** a named cloud `env`. Omit both for a no-repo agent. `env.type: "pool"` without `repos` targets an any-repo pool; an unknown pool name is `400`. On a self-hosted target, only a named any-repo pool accepts more than one repository. A machine, the default pool, or a repo-backed pool that receives several returns `400`. `workOnCurrentBranch: true` pushes to the starting ref instead of `cursor/…`.
- `envVars` (max 50) cannot combine with a client-supplied `agentId`. Each name is letters, digits, and underscores, does not start with a digit, must not start with `CURSOR_`, and must not contain `CURSOR_SANDBOX` in any case. Each value is non-empty and at most 4096 UTF-8 bytes. If the field is not enabled for the account it is **silently ignored**. On self-hosted targets the variables reach only pool workers started with secret sync while a team admin has that sync on. Idempotent create: pass `agentId` as `bc-…` — a replay returns `409 agent_id_conflict`.
- Follow-up: `POST /v1/agents/{id}/runs`. Without `delivery`, one active run per agent (`409 agent_busy` while the run is creating, running, or waiting on background work). `delivery: "steer"` adds the prompt to the running turn instead, and the body may contain only `prompt` and `delivery`. A valid steer returns `202` with `delivery` of `steered` or `queued`. Extra fields return `400` even when steering is not enabled for the account; a valid steer on an account without the feature returns `403`. Optional `mcpServers` on an ordinary follow-up **replace** create-time inline MCP for that run. Agent lifecycle: `ACTIVE` (keep the VM), `IDLE` (hibernatable; recoverable errors also report IDLE), `ARCHIVED` (terminal). List items are identity-only — `GET /v1/agents/{id}` for repos/flags; run status is on the run, not the agent.
- Inline `mcpServers` (max 50): `http`/`sse` + `url` (no userinfo in URL) or `stdio` + `command` inside the VM. Private-worker pool endpoints stay on **`/v0/private-workers`** and require the pool’s service-account key.
- Saved environments: `POST /v1/environments` body `owner` (`personal` | `team`), `name` (unique per owner, up to 255 characters; `409 environment_name_conflict` can include `environmentId`), `repos[]` (required; max **500**; empty array = no-repo). Send `environmentJson` as a JSON-encoded string matching `.cursor/environment.json` ([`cursor-environment-json`](../practices/cursor-environment-json.md)), or point `repoFile` at a file in one of `repos`. Sending both, or neither, returns `400 validation_error`. List `GET /v1/environments` (personal + team the key can see; team admins / service-account keys see every team env; drafts/deleted omitted). GET/PATCH/DELETE `/v1/environments/{id}`; `GET …/history`; secrets `GET/PUT /v1/environments/{id}/secrets`. Builds: `POST …/builds`, GET `…/builds/{buildId}`, GET `…/builds/active` ([`cursor-environment-builds`](../practices/cursor-environment-builds.md)).

## Sources

- [Cloud Agents API](https://docs.grok.com/build/agents-window/cloud-agent/api/endpoints) — accessed 2026-12-09
- [Cloud Agents API webhooks](https://docs.grok.com/build/agents-window/cloud-agent/api/webhooks) — accessed 2026-12-09
- [Cloud Agents](https://docs.grok.com/build/agents-window/cloud-agent) — accessed 2026-12-09
