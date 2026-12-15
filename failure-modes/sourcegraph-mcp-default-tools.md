---
id: sourcegraph-mcp-default-tools
title: Sourcegraph MCP lists Deep Search by default, and a write scope can publish
kind: knowledge
tags: [sourcegraph, mcp, search, reliability]
status: active
updated: 2026-12-15
when_to_use: A Sourcegraph MCP client started Deep Search from the default URL, or a write-scoped credential published a batch change
---

## Summary

Sourcegraph’s MCP docs and the default endpoint now agree: `/.api/mcp` lists every tool the user can use, including Deep Search. The older matrix that hid `deepsearch` on that URL is gone. The sharper mistake is the beta Agentic Batch Changes endpoint, whose write scope can publish, and revoking the token does not stop an agent that already started ([`sourcegraph`](../practices/sourcegraph.md)).

## Notes

- **Default URL.** `/.api/mcp` includes `deepsearch`, `deepsearch_read`, and `deepsearch_list` when Deep Search is enabled and the user may use it. `/.api/mcp/all` is the same list. `/.api/mcp/deepsearch` is Deep Search only. Call the live tool list after connect. `mcp.tools.disabled` removes a name from every endpoint.
- **Write scope.** `/.api/mcp/abc` is beta and on by default. It advertises `mcp` and `mcp:write`. Search endpoints advertise only `mcp`. Write tools that start agents, steer them, or approve publication need `mcp:write` or `user:all`, plus the user’s batch-change permission. A credential is not confined to the endpoint that minted it. The page says a `mcp:write` credential can approve publication for that user’s own agents. Asking the person first is guidance to the client, not a check on the server.
- **What does not stop.** Unattended starts stay off until an admin sets `batchChanges.agenticBatchChanges.unattended.enabled`. Turning that off does not stop agents already running and does not remove standing publication approvals. Revoking the OAuth app or deleting the token also leaves those agents and approvals in place. Stopping the agents does not clear standing approvals.
- **Read path.** An existing grant with only `mcp` keeps read access. A refresh does not add `mcp:write`. Reconnecting a client that now requests both scopes can fail with `invalid_scope` before consent, and some clients drop the old grant first. Pin `mcp` when the client should stay read-only.
- **Cost.** Deep Search uses the instance quota and can take minutes. Code Finder is metered too. A file over 500 lines or 128KB returns the first 500 lines, also capped at 128KB.

## Sources

- [Sourcegraph MCP server](https://sourcegraph.com/docs/api/mcp) — accessed 2026-12-15
- [MCP authentication](https://sourcegraph.com/docs/api/mcp/authentication) — accessed 2026-12-15
