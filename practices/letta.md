---
id: letta
title: Letta — hosted stateful agents and memory
tags: [letta, memory, mcp, sandbox]
kind: service
status: active
updated: 2026-12-05
when_to_use: Hosting stateful Letta agents with a cloud sandbox and in-context memory, separate from the Letta Code CLI
---

## Summary

**Letta** hosts stateful agents whose memory stays across conversations. The sign-up page is the platform account (`https://app.letta.com/signup`), which creates an account or signs in an existing one. This is the hosted API and cloud sandbox, not the Letta Code terminal ([`letta-code`](../practices/letta-code.md)). Mem0 ([`mem0`](../practices/mem0.md)) and Zep ([`zep`](../practices/zep.md)) are retrieval-style memory stores; Letta keeps memory on the agent and can run tools in a sandbox you pay for while it runs ([`letta-agent-cap-and-mcp`](../failure-modes/letta-agent-cap-and-mcp.md)).

## Notes

- **Plans.** Free is $0, up to 3 stateful agents, 5 MiB per memory repository, and your own model keys or an external coding plan. Pro is $20 per month, includes $20 of credits, raises the cap to 20 agents, and allows 50 MiB per memory repository. Adding teammates requires Teams Pro. Enterprise is volume pricing plus SSO. Credits are the meter: 1,000 credits equal $1. Model calls spend credits at the provider’s price. When included credits run out, the pricing FAQ says you continue by buying more or turning on auto top-up.
- **Sandbox.** Free accounts can buy runtime credits without Pro. Regular is $0.24 per running hour, large $0.47, xlarge $0.70, prorated, with no included free runtime. Stopped sandbox storage is not charged. Server-side tools on the API bill CPU at $0.00015 per second. Remote MCP tools bill at the MCP provider, not as Letta CPU. Built-in tools are free except web search and fetch. Client-side tools, such as shell tools in Letta Code, run on your machine and do not spend credits. Bringing your own key sends model usage to that provider instead of Letta credits.
- **Hosted MCP.** `https://api.letta.com/mcp` takes a bearer API key. OAuth-only clients are not supported yet. Tools include `list_agents`, `list_models`, `create_agent`, `send_agent_message`, `get_run`, and `get_reply`. An agent keeps memory across conversations; each conversation has its own history. `send_agent_message` with only an agent id starts a conversation. Messages run on a cloud computer in unrestricted permission mode: tools run without an approval prompt. A call waits up to 110 seconds. Longer work stays running; use `get_reply` instead of sending the message again. `acceptance_unknown` means the message may have been accepted.
- **Memory blocks.** The v1 shared-memory page says blocks may be deprecated and tells new work to use shared memory repositories (MemFS). `blocks.update` replaces the whole value. `memory_insert` appends and is the concurrent-safe write. `memory_rethink` is last-writer-wins. A block that stops growing has hit its character limit; the page says to raise the limit or archive text.

## Sources

- [Letta sign-up](https://app.letta.com/signup) — accessed 2026-12-05
- [Letta pricing](https://docs.letta.com/pricing) — accessed 2026-12-05
- [Hosted Letta MCP server](https://docs.letta.com/platform/hosted-mcp) — accessed 2026-12-05
- [Shared memory (v1)](https://docs.letta.com/v1-sdk/memory/shared-memory/index.md) — accessed 2026-12-05
