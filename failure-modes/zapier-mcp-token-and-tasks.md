---
id: zapier-mcp-token-and-tasks
title: A Zapier MCP call stopped at the task limit, or a connection token was reused
tags: [zapier, mcp, tasks, tokens]
kind: knowledge
status: active
updated: 2026-12-10
when_to_use: A Zapier MCP call failed after the task allowance was spent, or a connection token was reused outside the client that created it
---

## Summary

Zapier MCP ([`zapier`](../practices/zapier.md)) spends the same task allowance as Zaps. A connection token is not a short-lived login: anyone who has it can run that server's tools. Successful calls are free of tasks only until 5 January 2027 at 12:00 ET.

## Notes

- **Tasks.** From 23 November 2026 at 12:00 ET until 5 January 2027 at 12:00 ET, a successful MCP tool call uses no tasks. After that instant, each successful call uses one task. Failed calls never count. Free By Zapier apps never count. Priced actions still charge their own rate during the free window. A bulk call that writes many rows is one task; the same rows one at a time are many tasks. Asking which tools exist, authenticating, and viewing history do not count. A published Zap's later runs are Zap usage, not MCP calls: each action and each Proxy API call in a run uses one task.
- **The limit.** The MCP screen does not show the balance. When the plan allowance is spent and pay-per-task billing is off, calls stop and the error says the account reached its task limit. The server and its app connections stay. Tasks used by a server that was later deleted still count for that billing period. A test call is a successful call.
- **Tokens.** The quickstart says a connection token is long-lived, bound to one server, and grants running that server's tools and reading their results. A URL that embeds the token is the same secret. Do not put it in a repo, a shared prompt, or a second client you do not control.

## Sources

- [Usage and billing](https://docs.zapier.com/mcp/overview/usage) — accessed 2026-12-10
- [Zapier MCP quickstart](https://docs.zapier.com/mcp/get-started/quickstart) — accessed 2026-12-10
