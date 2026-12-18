---
id: dbos
title: DBOS — agent checkpoints in Postgres you operate
kind: tool
tags: [dbos, durability, orchestration, postgres]
status: active
updated: 2026-12-18
when_to_use: Checkpointing steps in Postgres or SQLite you run with DBOS, where a second worker cannot adopt a crashed run until Conductor is connected
---

## Summary

**DBOS Transact** is an open-source library that checkpoints workflow inputs and step outputs in a database you run. After a crash, the workflow function runs again and each finished step returns its checkpoint. Python defaults to SQLite; production and the TypeScript library use Postgres. **DBOS Conductor** is the optional control plane for multi-worker recovery, the console, and retention. A model or tool call that is not a step runs again ([`dbos-step-replay`](../failure-modes/dbos-step-replay.md)). Restate ([`restate`](../practices/restate.md)) and Temporal ([`temporal`](../practices/temporal.md)) keep that journal in their own server.

## Notes

- **Access.** The quickstart linked in `links` is the install page. The library needs no DBOS account. Documented languages are Python, TypeScript, Go, Java, and Rust. Agent wrappers exist for Pydantic AI, LlamaIndex, the OpenAI Agents SDK, Google ADK, and the Vercel AI SDK (`@dbos-inc/vercel-ai` requires DBOS v4.27+ or v5, AI SDK v7+, and Postgres). Conductor is a separate signup at the DBOS Console. Conductor sits off the execution path: workflows keep running while the websocket is down, and recovery resumes when it reconnects.
- **Auth.** Conductor API keys are created in the console, do not expire unless you revoke them, and the secret is shown once. The app name in configuration must match the name registered in Conductor. The key is `DBOS_CONDUCTOR_KEY` (or the language's conductor field). The enterprise package must match the Transact minor version; Rust requires the exact same version. Use one Conductor app per environment. Metadata-only mode (Teams and above) sends workflow metadata and withholds inputs and outputs; the app can force that mode itself. Conductor does not read your Postgres database.
- **Plans (pricing page, 2026-12-18).** Transact itself is free. Conductor is billed in checkpoints: one per workflow start (including an enqueue) and one per step, including sleeps, notifications, events, streams, and workflow-management calls made inside a workflow. **Pro** is **$99/month**: 2 seats, 3 apps, 2 workspaces, **1 million** checkpoints then **$50** per million, plus Conductor, distributed recovery, auto-upgrade, suspension, external checkpoint storage, workflow archiving to object storage, and an MCP server. **Teams** is **$499/month**: 10 seats then **$50** per seat, 10 apps then **$50** per app, 2 workspaces then **$100** per workspace, **10 million** checkpoints then **$40** per million, RBAC, audit logs, OpenMetrics, metadata-only mode, SOC 2 Type 2, and HIPAA. **Enterprise** adds sharded Postgres, SSO/SAML, and self-hosted Conductor. Self-hosted Conductor is a proprietary license; a trial key is for development, and production needs a paid key.
- **Where state lives.** Checkpoints stay in your system database. Conductor's hosted console receives workflow metadata over the websocket and, unless metadata-only mode is on, the inputs and outputs needed to draw the run. The vendor's privacy claim is that Conductor does not store application data. The architecture page says to keep large objects such as files out of workflow and step inputs and outputs.
- **Alternatives.** Restate when the journal should be a dedicated server or Restate Cloud. Temporal when you want its Cloud and Activity model. Inngest ([`inngest`](../practices/inngest.md)) when the steps should run on Inngest's runtime. LangGraph ([`langgraph`](../practices/langgraph.md)) when the loop is a graph you checkpoint yourself.
- **Caveats.** Custom tools and model calls that are not steps re-execute on replay ([`dbos-step-replay`](../failure-modes/dbos-step-replay.md)). A second worker does not adopt a crashed run until Conductor (or another coordinator) is connected. Python on the default SQLite file is a single-process store. Self-hosted Conductor with OAuth left off treats every caller as a local admin and does not check API keys on the websocket.

## Sources

- [DBOS AI quickstart](https://docs.dbos.dev/ai/ai-quickstart) — accessed 2026-12-18
- [DBOS architecture](https://docs.dbos.dev/architecture) — accessed 2026-12-18
- [DBOS quickstart](https://docs.dbos.dev/quickstart) — accessed 2026-12-18
- [Vercel AI SDK integration](https://docs.dbos.dev/integrations/vercel-ai) — accessed 2026-12-18
- [DBOS Conductor overview](https://docs.dbos.dev/conductor/overview) — accessed 2026-12-18
- [Self-hosting Conductor](https://docs.dbos.dev/conductor/self-hosting/hosting-conductor) — accessed 2026-12-18
- [DBOS pricing](https://www.dbos.dev/dbos-pricing) — accessed 2026-12-18
- [DBOS Console](https://console.dbos.dev/) — accessed 2026-12-18
