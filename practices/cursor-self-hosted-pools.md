---
id: cursor-self-hosted-pools
title: Cursor Team Pools — named routing, any-repo, hibernation
tags: [cursor, ops, isolation, orchestration]
status: active
updated: 2026-12-09
when_to_use: Routing Cloud Agents to a named Enterprise worker fleet you operate, where the agent loop stays in Grok Build and the worker runs tools
---

## Summary

A **pool** is a named queue: Cloud Agent requests wait until a Self-Hosted Machines worker claims them. The agent loop, including inference, stays in Grok Build's cloud. The worker runs terminal commands, file edits, and other tools on hosts you operate. Enterprise and a **service account** API key are required. User, personal, team, and organization keys cannot start pool workers. Managed Cloud Agents are the documented default when the only requirement is private network access.

## Notes

- The current pools page names the worker binary `cursor-agent`. Start it from the workspace, or from an any-repo directory, and pass `--pool` with a name. Omitting the name joins `default`. One session claims one worker. Self-Hosted Machines allow up to 200 workers per user and 1,000 per team.
- **Repo-backed** pools match `repo=` labels from git remotes (up to 20 `--worker-dir` roots; first root is primary). **Any-repo** pools match on pool name only and appear under Any repo. Default any-repo does **not** clone; `--clone-git-repos` (implies `--mint-github-token`) is opt-in and only on a named non-`default` any-repo pool.
- `--idle-release-timeout` (default 3600s, env `CURSOR_WORKER_IDLE_RELEASE_TIMEOUT`) keeps the process up for follow-ups, then exits 0 so a supervisor can recycle. Pass `0` to disable. After idle release, a restart lands on a **fresh** machine unless hibernation is configured. **Release a claim** (`POST /v0/private-workers/claims/{id}/release`) is a separate API: it drops the routing binding, returns a waiting follow-up to the pool queue, and tells the worker CLI to exit. While a turn is using the worker, release returns HTTP **400 `Worker in use`** and changes nothing — retry after the turn ends. A second claim while a live claim exists is rejected; release first.
- Hibernation: set `workerReadyTimeoutSeconds` on the pool (API `POST /v0/private-workers/pools`; default `0` = reacquire immediately). Snapshot on idle, then on `claimed_offline` restore and start with the same `CURSOR_AGENT_WORKER_ID`.
- Controller: `cursor-agent worker controller` with `--spawn` watches pending requests and claims. Warm mode (`--warm-idle`) is one controller per pool. Custom controllers use `/v0/private-workers/*` (paths still say `private-workers`).
- Triggers: Slack/GitHub `pool=<name>` or `self_hosted=true`; Linear `pool=` / `[pool=]`. GitHub only honors OWNER/COLLABORATOR for self-hosted opt-in on public repos. API: `env.type: "pool"` + `env.name`.
- **Default pool** (week of 2026-10-19 / Team Pools docs): team admins pick a Default pool in Cloud Agents → Self-Hosted (appears once Allow Self-Hosted Machines is on). Applies to self-hosted runs that name **no** pool or machine. Order: named `pool=`/`worker=`/`machine=` → default pool if it serves the repo → another team pool that served the repo in the last 30 days → default pool if it is **any-repo** → previous routing. A default-taken run waits a limited time for that pool and **does not** fall back to My Machines. Slack team/channel default pools are separate and win for `@Cursor` mentions. Repo access checks still apply. Linux workers can also take `--connect-workspace` ([`cursor-self-hosted-agents`](../practices/cursor-self-hosted-agents.md)). A dropped machine waits up to **10 minutes** to reconnect, then moves to another free pool machine.
- CLI **v2026.10.08** any-repo + `--clone-git-repos`: tools, shells, rules, skills, and subagents run **inside the claimed checkout**, then return to the worker directory. The worker **refuses to reuse** a checkout that still has untracked rules, skills, or `AGENTS.md` from an earlier agent, and logs the blocking files. A worker that registers **more repos than allowed** now **exits** with the count, the limit, and how many folders to remove — it no longer reconnects forever. Cloud Agents week of 2026-10-05: any-repo pools also ignore leftover untracked rules/instructions; a Project worker targeted at **one named machine** uses **that machine’s** repo/folder ([`cursor-projects`](../practices/cursor-projects.md)); targeting a **pool** for that path errors.
- `sessionStart` / `sessionEnd` **do** run on these workers (managed Cloud Agents skip them). Prompt-based and Tab hooks still do not. stdio MCP runs on the worker; HTTP/SSE MCP stays on Cursor’s backend.

## Sources

- [Pools](https://docs.grok.com/build/agents-window/cloud-agent/self-hosted/pool) — accessed 2026-12-09
- [Self-Hosted Machines](https://cursor.com/docs/cloud-agent/self-hosted) — accessed 2026-10-26
- [CLI Changelog](https://cursor.com/docs/cli/changelog) — accessed 2026-10-26
- [Cloud Agents release notes](https://cursor.com/docs/release-notes/cloud-agents) — accessed 2026-10-26
- [Self-hosted machines (changelog)](https://cursor.com/changelog/self-hosted-machines) — accessed 2026-09-02
- [Cloud Agents API](https://cursor.com/docs/cloud-agent/api/endpoints) — accessed 2026-10-07
