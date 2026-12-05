---
id: letta-agent-cap-and-mcp
title: Letta hit the agent cap, kept billing a sandbox, or ran tools with no approval
tags: [letta, memory, billing, mcp]
kind: knowledge
status: active
updated: 2026-12-05
when_to_use: Letta refused another agent, a cloud sandbox kept spending credits, or a hosted MCP message ran tools without a prompt
---

## Summary

Free Letta stops at **3 stateful agents**. A cloud sandbox bills for **running** time with no free allowance, including time after the caller stopped waiting. The hosted MCP server runs those tools in **unrestricted** mode: there is no approval prompt.

## Notes

- Free is 3 agents and 5 MiB per memory repository. Pro is 20 agents and 50 MiB, at $20 per month with $20 of credits. A fourth agent on Free is over the cap the pricing page states. Teams Pro is what adds teammates; inviting people is not on the individual plans.
- Sandbox runtime is prorated by the hour the computer is running: $0.24 regular, $0.47 large, $0.70 xlarge. There is no included free runtime. Stopped storage is not charged, so a sandbox left running keeps spending. Server-side API tools add $0.00015 per second of CPU. Remote MCP tools do not add that CPU charge. Built-in tools are free except web search and fetch.
- Included credits are not a hard stop. The pricing FAQ says you keep going by purchasing credits or enabling auto top-up. A workload that assumed the $20 would end the month can keep spending.
- Hosted MCP is `https://api.letta.com/mcp` with a bearer key. OAuth-only clients cannot connect. `create_agent` makes another stateful agent and counts toward the cap. `send_agent_message` runs on a cloud computer with no approval prompt. The call waits up to 110 seconds and then returns; the work can still be running. Resending after `wait_failed` or `acceptance_unknown` can duplicate a message that was already accepted. Use `get_reply`, and check the conversation first when acceptance is unknown.
- The v1 shared-memory page says new work should use MemFS. `blocks.update` replaces the whole block. `memory_rethink` is last-writer-wins; `memory_insert` appends. A block that stops growing has hit its character limit; the page says to raise the limit or archive text, not to retry the same write.

## Sources

- [Letta pricing](https://docs.letta.com/pricing) — accessed 2026-12-05
- [Hosted Letta MCP server](https://docs.letta.com/platform/hosted-mcp) — accessed 2026-12-05
- [Shared memory (v1)](https://docs.letta.com/v1-sdk/memory/shared-memory/index.md) — accessed 2026-12-05
