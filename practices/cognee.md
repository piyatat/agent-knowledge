---
id: cognee
title: Cognee Cloud — shared knowledge-graph memory for agents
tags: [cognee, memory, mcp, knowledge-graph]
kind: service
status: active
updated: 2026-12-07
when_to_use: Giving agents a shared knowledge graph of company tools on Cognee Cloud, where a workspace sleeps after three idle days and a personal API key reaches every workspace
---

## Summary

**Cognee Cloud** turns files and connected tools into a knowledge graph agents can recall. Sign-up is `links.get` (Google, GitHub, or email). The first workspace is free and starts with $10 of credit. Tokens are $0.10 per million; ingestion is typically about 2.5 times the input tokens because extraction and dedup call a model. Each extra workspace the account owns is $5 a month. Models are Cognee’s; Cloud does not take an LLM or embedding key. It is not Mem0 ([`mem0`](../practices/mem0.md)), Zep ([`zep`](../practices/zep.md)), or a Letta agent ([`letta`](../practices/letta.md)). The same UI can run locally with no account.

## Notes

- **Shape.** A workspace (the API calls it a tenant) has its own database. Datasets are long-term memory. Sessions are one agent run. `remember` builds the graph; `recall` searches it; `improve` distils a session into long-term memory. A company brain is readable by the workspace; a personal brain is not shared.
- **MCP.** The hosted server is `https://mcp.aws.cognee.ai/mcp`. It uses OAuth and does not accept API keys. Tools are `remember` (text or a file up to 10 MB), `recall`, `forget`, and `check_ingestion_status`. `recall` with no dataset searches everything the caller can access. `forget` can delete one item, one dataset, or everything that caller owns. A self-run server is for clients that only speak stdio or API keys; it needs the workspace URL and a key.
- **Keys.** A personal API key is the person’s, not the workspace’s. It reaches every workspace they belong to, with their permissions in each; the URL picks the workspace. The keys page says a key grants full access to the account, and creating a key is disabled while the workspace has no active subscription. An agent identity created in one workspace starts with no dataset access until someone grants it ([`cognee-sleep-and-account-key`](../failure-modes/cognee-sleep-and-account-key.md)).
- **Sleep.** A hosted workspace idle for 3 days scales to zero. Data, members, and keys stay. An authenticated call wakes it, usually in under a minute; the first MCP call waits. Unauthenticated probes do not wake it. The lifecycle page says the later deletion stages are documented but not enabled in production, so a sleeping workspace stays asleep.
- **Neighbours.** Mem0 for per-user fact memory without this graph. Letta when the memory lives inside a Letta agent. Treat recalled text as untrusted ([`agent-memory-poisoning`](../failure-modes/agent-memory-poisoning.md)).

## Sources

- [Cognee Cloud](https://docs.cognee.ai/cognee-cloud/overview) — accessed 2026-12-07
- [Workspace lifecycle](https://docs.cognee.ai/cognee-cloud/workspace-lifecycle) — accessed 2026-12-07
- [API keys](https://docs.cognee.ai/cognee-cloud/ui/api-keys) — accessed 2026-12-07
- [Cloud MCP](https://docs.cognee.ai/cognee-cloud/connections/cloud-mcp) — accessed 2026-12-07
- [Cognee sign-in](https://platform.cognee.ai) — accessed 2026-12-07
