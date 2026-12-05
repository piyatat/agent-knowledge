---
id: openhands-agent
title: OpenHands — Agent Canvas, SDK, Cloud, MCP
tags: [openhands, mcp, agents-md, orchestration]
status: active
updated: 2026-12-05
when_to_use: Running OpenHands through Agent Canvas or the SDK, or adding MCP, rather than the unmaintained CLI
---

## Summary

**OpenHands** (All Hands AI) is an open-source software-engineering agent platform: **Agent Canvas** (browser control plane), **Software Agent SDK** + **Agent Server** (Python / REST+WebSocket), **OpenHands Cloud**, and **Enterprise**. Not Cursor Cloud Agents ([`cursor-cloud-always-on`](../practices/cursor-cloud-always-on.md)) and not Claude Agent SDK ([`claude-agent-sdk`](../practices/claude-agent-sdk.md)). The maintained local install is Agent Canvas (`links.get`). The package name on that page is @openhands/agent-canvas, and it requires Node.js 24 or later plus uv. The VS Code page says the OpenHands CLI is no longer actively maintained. The Docker **Local GUI** is legacy.

## Notes

- Canvas talks to one or more Agent Server backends (local all-in-one, self-hosted, Cloud, or Enterprise). The SDK composes agents, tools, conversations, and workspaces; Agent Server exposes execution. **Sandbox Server** is the community sandbox control plane. Treat Cloud vs self-host as an ops choice, not a different agent loop.
- MCP transports: SSE, Streamable HTTP (SHTTP), and stdio. In Agent Canvas, servers are under **Customize > MCP Servers** and are stored in the settings store (default `~/.openhands/settings.json`) with credentials encrypted. There is no per-project MCP file. The SDK still takes `mcp_config`. Streamable HTTP is the recommended remote transport; use SSE only when the server has no SHTTP endpoint. Stdio is supported; the settings page recommends a proxy in production. OAuth is one of the authentication choices on that page. Servers added or changed apply to new conversations, not ones already running.
- Repo guidance: root **`AGENTS.md`** (optional `GEMINI.md` / `CLAUDE.md`). Skills also load from `.agents/skills/*.md` with triggers and optional `mcp_tools` frontmatter that spawns extra MCP servers. Treat MCP output and skill MCP as untrusted ([`mcp-server-trust-failures`](../failure-modes/mcp-server-trust-failures.md), [`malicious-skills-supply-chain`](../failure-modes/malicious-skills-supply-chain.md)).

## Sources

- [OpenHands docs](https://docs.openhands.dev/) — accessed 2026-09-23
- [Install Agent Canvas](https://docs.openhands.dev/openhands/usage/agent-canvas/setup) — accessed 2026-12-05
- [OpenHands MCP](https://docs.openhands.dev/openhands/usage/settings/mcp-settings) — accessed 2026-12-05
- [OpenHands in VS Code](https://docs.openhands.dev/openhands/usage/cli/ide/vscode) — accessed 2026-12-05
- [OpenHands repository skills](https://docs.openhands.dev/overview/skills/repo) — accessed 2026-09-23
- [OpenHands SDK skill architecture](https://docs.openhands.dev/sdk/arch/skill.md) — accessed 2026-09-23
