---
id: atlassian-rovo-mcp-discover-and-token
title: Atlassian tools stay hidden, or an API token cannot call code search
tags: [atlassian, mcp, oauth, scopes]
kind: knowledge
status: active
updated: 2026-12-07
when_to_use: Calling an Atlassian tool that was not in the first list, or using an API token for code search, Teams, or Jira Align
---

## Summary

Atlassian Rovo MCP ([`atlassian-rovo-mcp`](../practices/atlassian-rovo-mcp.md)) does not hand every tool to the client at connect time, and an API token cannot call every group that OAuth can. A client that only looks at the first `tools/list` will miss most of the catalog. A headless token will fail on code search, Teams, and Jira Align even when the scopes look broad.

## Notes

- **Discovery.** The default endpoint advertises primary tools and a `discover` tool. Deferred tools run through `executeRead`, `executeWrite`, or `executeDestructive`. Clients and gateways that cannot do that use `https://mcp.atlassian.com/v2/mcp?tools=all` for a paginated flat list. Adding tools on Atlassian’s side does not require a reconnect on the default endpoint.
- **Token gaps.** API-token auth has to be turned on by an org admin. The token guide says code search and Teams cannot be selected on a personal token or a service-account key and need OAuth 2.1. The tools page marks Jira Align read and write as OAuth 2.1 only as well. A missing `agent-interface` scope fails the call; the token has to be recreated, not edited.
- **No cloud binding.** Unlike an OAuth access token, an API token is not tied to one site. Tools that take `cloudId` need it in the arguments. Token calls are also outside redirect-domain allowlists and follow the site IP allowlist instead.
- **Admin groups.** Jira space administration (create a space, edit workflows and screens) is disabled until an admin enables that permission group. A token with `manage:jira:agent-interface` still does nothing while the group is off.
- **Rovo search.** Semantic search may spend up to 10 Rovo credits, and the Jira editions page says the Free plan has no Rovo. A search that works on a paid site can fail or stay empty on Free.

## Sources

- [Supported tools](https://developer.atlassian.com/cloud/rovo-mcp/guides/supported-tools/) — accessed 2026-12-07
- [Getting started](https://developer.atlassian.com/cloud/rovo-mcp/guides/getting-started/) — accessed 2026-12-07
- [Authentication via API token](https://developer.atlassian.com/cloud/rovo-mcp/guides/configuring-authentication-via-api-token/) — accessed 2026-12-07
- [Jira plans](https://www.atlassian.com/software/jira/guides/more/jira-editions) — accessed 2026-12-07
