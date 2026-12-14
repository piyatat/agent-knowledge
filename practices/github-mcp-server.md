---
id: github-mcp-server
title: GitHub MCP server — hosted GitHub tools for agents
kind: service
tags: [github, mcp, git, auth]
status: active
updated: 2026-12-14
when_to_use: Giving a coding agent GitHub issues, pull requests, and repository tools through GitHub's hosted MCP server
---

## Summary

The **GitHub MCP server** is GitHub’s own MCP endpoint for repos, issues, pull requests, Actions, and related APIs. The hosted server at `https://api.githubcopilot.com/mcp/` is the path GitHub recommends. A local Docker server exists when you must customize the process or when the host is GitHub Enterprise Server. It is not the Copilot coding agent itself ([`github-copilot-coding-agent`](../practices/github-copilot-coding-agent.md)); the remote server can *call* that agent.

## Notes

- **Access.** Any GitHub account can connect. A tool that wraps a paid feature still needs that feature — Copilot cloud-agent tools need a paid Copilot license. Copilot Business and Enterprise also need the **MCP servers in Copilot** policy. Point an HTTP MCP client at `https://api.githubcopilot.com/mcp/`. VS Code can install it from the MCP registry (`@mcp github`). The Visual Studio section of the setup page still labels that remote URL’s type as HTTP/SSE.
- **Auth.** OAuth is the default: the host obtains a GitHub token; the remote server does not log you in by itself. Approve only the scopes the task needs. A PAT works as `Authorization: Bearer <token>` and is also what org policy allows. Enterprise Managed Users have PATs off unless an admin enables them. For OAuth app restrictions, each MCP host’s OAuth app must be allowed, except Visual Studio Code and Visual Studio. A classic PAT (the `ghp_` prefix) filters the tool list at startup to that token’s scopes. OAuth asks for a missing scope when a tool needs it. Other tokens show every tool, and the API enforces permission. If scope detection fails, the server continues with every tool. Do not commit the token ([`mcp-server-trust-failures`](../failure-modes/mcp-server-trust-failures.md)).
- **Tool surface.** With no extra configuration, the server-configuration page says the default toolsets are `context`, `issues`, `pull_requests`, `repos`, and `users`. The GitHub Docs toolset page instead names only `repos`, `issues`, and `pull_requests`. The bare URL is that default set, not every tool. `/x/all` is every toolset. A path names one toolset; several names go in `X-MCP-Toolsets`, and unknown names are ignored. `X-MCP-Tools` fails startup on an unknown name. `X-MCP-Exclude-Tools` removes a tool even when its toolset or an explicit tool list includes it. Append `/readonly` or set `X-MCP-Readonly` to true. For that header, and for lockdown and insiders, an empty value or false, f, no, n, 0, or off means false. `/insiders` or `X-MCP-Insiders` is early access. The repo’s remote-only toolset table is `copilot_spaces` and `github_support_docs_search`. The Docs page also calls `copilot` remote-only. `create_pull_request_with_copilot` is a remote-only tool.
- **MCP Apps and lockdown.** MCP Apps is on for a host that advertises the UI capability. `get_me`, `issue_write`, `create_pull_request`, and `update_pull_request` can show a view; the three write tools can open a form before the write. The feature `mcp_apps_disable_form_deferral` (header `X-MCP-Features`) keeps the views and runs those writes directly. Lockdown hides public content from users without push access. It is a best-effort filter, not an authorization boundary: the same credential can still reach that content through another tool or the GitHub API. Content from `github-actions[bot]` and `copilot` is treated as safe. A client header cannot turn off lockdown the operator already enabled.
- **Local server.** Image `ghcr.io/github/github-mcp-server`, stdio via `docker run -i --rm`. `GITHUB_PERSONAL_ACCESS_TOKEN` takes precedence over the container’s OAuth login. GitHub Enterprise Server does not host the remote server; the local server docs also cover Enterprise Cloud with data residency (`ghe.com`).
- **Alternatives.** `gh` in the sandbox when the agent already has a GitHub CLI credential and you do not want another tool list. Copilot Spaces ([`github-copilot-spaces`](../practices/github-copilot-spaces.md)) when the task is a curated context bundle, not the GitHub API.
- **Caveats.** `X-MCP-Lockdown` hides public issue bodies from users without push access. GitHub describes lockdown as a best-effort content filter, not a security boundary, and a client header cannot turn off lockdown the operator already enabled. Default and `all` toolsets are broader than most tasks. The remote server is updated from this repo on GitHub’s schedule, not at the moment you pull the image.

## Sources

- [Setting up the GitHub MCP Server](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/customize-copilot/extend-copilot-with-tools-and-context/set-up-the-github-mcp-server) — accessed 2026-12-14
- [Configuring toolsets](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/customize-copilot/extend-copilot-with-tools-and-context/configure-toolsets) — accessed 2026-12-14
- [Remote GitHub MCP Server](https://github.com/github/github-mcp-server/blob/main/docs/remote-server.md) — accessed 2026-12-14
- [Server configuration](https://github.com/github/github-mcp-server/blob/main/docs/server-configuration.md) — accessed 2026-12-14
- [GitHub MCP server README](https://github.com/github/github-mcp-server) — accessed 2026-11-16
- [Host integration](https://github.com/github/github-mcp-server/blob/main/docs/host-integration.md) — accessed 2026-11-16
