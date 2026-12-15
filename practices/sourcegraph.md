---
id: sourcegraph
title: Sourcegraph — code search and MCP for agents
kind: service
category: app-search
tags: [sourcegraph, mcp, search, code]
status: active
updated: 2026-12-15
when_to_use: Letting a coding agent search a private multi-repo codebase through Sourcegraph MCP, where the default URL lists Deep Search and a write scope can publish batch changes
---

## Summary

**Sourcegraph** is a code-intelligence platform: keyword and semantic search, history, navigation, and Deep Search across repositories an instance has indexed. Agents reach it through the instance’s **MCP** server. The default URL now lists every tool the user can use, including Deep Search. A separate beta endpoint can start and publish batch changes ([`sourcegraph-mcp-default-tools`](../failure-modes/sourcegraph-mcp-default-tools.md)). This is the search backend, not Amp ([`amp-agent`](../practices/amp-agent.md)), which is Sourcegraph’s coding agent.

## Notes

- **Access.** Enterprise, including single-tenant Sourcegraph Cloud. The pricing page still starts at **$16k** minimum annual contract and includes AI credits, Deep Search, and MCP. Credits are pooled for the contract term. Included credits do not roll over at renewal. Purchased buckets do. Exceeding the allowance does not block use. A trial is requested from the contact page in `links`. The public instance at sourcegraph.com indexes open-source code only. MCP is supported on Enterprise plans. The endpoint is `https://<instance>/.api/mcp`.
- **Auth.** OAuth 2.0 or a Sourcegraph access token. Dynamic client registration is on by default. DCR clients cannot request `user:all`. The `mcp` scope is search, Deep Search, and read tools. Write tools need `mcp:write` or `user:all` as well as the user’s own permissions. A credential is not limited to the endpoint that issued it. Access tokens expire after **one hour**. Each refresh returns a new one-time refresh token. Token clients send `Authorization: token <access token>`. `MCP#ACCESS` is on the built-in User role unless an admin removes it. Repository permissions still apply. `mcp.enabled` defaults to true. False makes `/.api/mcp` return 404.
- **Tools.** Search, file read, repo and ref listing, commit and diff search, a sandboxed Lua `evaluator`, Code Finder, and Deep Search, including `deepsearch_list`. Files over **500 lines or 128KB** return the first **500 lines**, and that preview is also capped at 128KB. A requested range larger than 128KB is an error. `list_files` caps at **1000** entries. Code Finder is synchronous and metered. Deep Search spends the instance’s Deep Search quota. Admins remove tools for every endpoint with `mcp.tools.disabled`.
- **Which URL.** `/.api/mcp` lists every tool that instance and user can use. `/.api/mcp/all` is the same set, kept for older clients. `/.api/mcp/deepsearch` is Deep Search only. `/.api/mcp/abc` is Agentic Batch Changes (beta, on by default) and advertises both `mcp` and `mcp:write`. The November 2026 split, where the docs matrix omitted `deepsearch` from the default URL, is no longer on the MCP page.
- **Alternatives.** Serena ([`serena`](../practices/serena.md)) for symbol tools on a repo you have checked out. Copilot code search ([`github-copilot-code-search`](../practices/github-copilot-code-search.md)) when the code already lives on GitHub. Amp when the job is a coding thread, not a search API.
- **Caveats.** A client on `/.api/mcp` can start Deep Search when that user is allowed to. That call spends quota and can run for minutes. A write scope can publish batch changes, and the instruction to ask a person first is not a server check ([`sourcegraph-mcp-default-tools`](../failure-modes/sourcegraph-mcp-default-tools.md)). Treat file and search text as untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).

## Sources

- [Sourcegraph MCP server](https://sourcegraph.com/docs/api/mcp) — accessed 2026-12-15
- [MCP authentication](https://sourcegraph.com/docs/api/mcp/authentication) — accessed 2026-12-15
- [Sourcegraph pricing](https://sourcegraph.com/pricing) — accessed 2026-12-15
