---
id: atlassian-rovo-mcp
title: Atlassian Rovo MCP — Jira, Confluence, Bitbucket, and Loom
tags: [atlassian, jira, confluence, mcp]
kind: service
status: active
updated: 2026-12-07
when_to_use: Reading or updating Jira, Confluence, Bitbucket, or Loom from any MCP client on Atlassian's server, where a gateway that cannot call discover needs the full tool list
---

## Summary

**Atlassian Rovo MCP** is Atlassian’s hosted MCP server for Jira, Confluence, Jira Service Management, Bitbucket Cloud, Loom, and the Teamwork Graph. The endpoint is `https://mcp.atlassian.com/v2/mcp`. OAuth 2.1 is the recommended sign-in, and every call stays inside the permissions that person already has. It is not the Cursor Jira app ([`cursor-jira`](../practices/cursor-jira.md)) and not Copilot’s Jira assignment flow ([`github-copilot-jira`](../practices/github-copilot-jira.md)). Sign-up for an Atlassian Cloud site is `links.get`. Jira Free is up to 10 users with no card; the editions page says Rovo is not on Free.

## Notes

- **What the client sees.** The server returns a small primary set and expects the client to call `discover` for the rest, then `executeRead`, `executeWrite`, or `executeDestructive`. A gateway that needs the whole catalog at connect time uses `https://mcp.atlassian.com/v2/mcp?tools=all`. The exact tools depend on scopes, admin permission groups, and whether the client used OAuth or an API token ([`atlassian-rovo-mcp-discover-and-token`](../failure-modes/atlassian-rovo-mcp-discover-and-token.md)).
- **API tokens.** An admin has to enable them. A personal token is Basic auth of `email:token` with `agent-interface` scopes. A service account uses a Bearer key. Tokens are not bound to one cloud id, so tools that need `cloudId` must be given it. Code search, Teams, and Jira Align are OAuth 2.1 only. Jira project administration tools are off until an admin enables that group.
- **Credits and plan.** Some calls spend Rovo credits. The getting-started page says most enriched Teamwork Graph calls are 1–10 credits. The supported-tools page says semantic `search` may use up to 10. The Jira editions page says Rovo starts on paid plans (25 credits per user on Standard, 70 on Premium, 150 on Enterprise) and an admin on a verified business domain has to turn it on.
- **Other limits.** Loom tools only see Loom workspaces linked to the Atlassian site. Whiteboard and attachment tools need `api.media.atlassian.com` and `*.frontend.public.atl-paas.net` if the agent’s network is locked down. Treat page and issue text as untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).
- **Neighbours.** Linear ([`linear-mcp`](../practices/linear-mcp.md)) when the tracker is Linear. Notion ([`notion-mcp`](../practices/notion-mcp.md)) when the pages are not Confluence.

## Sources

- [Atlassian Rovo MCP](https://developer.atlassian.com/cloud/rovo-mcp/) — accessed 2026-12-07
- [Getting started](https://developer.atlassian.com/cloud/rovo-mcp/guides/getting-started/) — accessed 2026-12-07
- [Supported tools](https://developer.atlassian.com/cloud/rovo-mcp/guides/supported-tools/) — accessed 2026-12-07
- [Authentication via API token](https://developer.atlassian.com/cloud/rovo-mcp/guides/configuring-authentication-via-api-token/) — accessed 2026-12-07
- [Jira plans](https://www.atlassian.com/software/jira/guides/more/jira-editions) — accessed 2026-12-07
- [Atlassian Cloud sign-up](https://www.atlassian.com/try/cloud/signup) — accessed 2026-12-07
