---
id: cursor-browser
title: Cursor Agent browser — native MCP webview
tags: [cursor, browser, computer-use, security]
status: active
updated: 2026-12-06
when_to_use: Letting the Grok Build desktop agent drive its built-in browser, or setting an enterprise origin allowlist
---

## Summary

**Browser** in the Grok Build Agents Window is a built-in tool surface: a workspace-isolated webview plus MCP tools (navigate, click, type, scroll, screenshot, console, network). There is no separate browser install. The desktop app that contains it is at `links.get`. This is not Playwright MCP ([`playwright-mcp-containment`](../practices/playwright-mcp-containment.md)) and not Cloud Agent remote desktop ([`cursor-cloud-pr-artifacts`](../practices/cursor-cloud-pr-artifacts.md)). The Browser subagent ([`cursor-custom-subagents`](../practices/cursor-custom-subagents.md)) wraps the same tools.

## Notes

- Tools: navigate / history / refresh; click / dblclick / right-click / hover; type into fields; scroll; screenshot (fed to the file reader as images); console logs and network (network still Agent-panel-first). Logs go to files the agent greps — do not expect a full dump after every action. `@browser` attaches the pane. Agent is prompted to reuse a running dev server port.
- Persistence is **per workspace**: cookies, `localStorage` / `sessionStorage`, IndexedDB survive across Agent sessions in that project. Different repos do not share the profile. Session tokens regenerate per browser session; tabs get random IDs.
- Approvals (Agent Settings): manual (default), allow-listed actions, or auto-run. Allow and block lists are under Settings, Agents, Auto-Run, and are best-effort against prompt injection. Never auto-run on untrusted sites or untrusted code. Enterprise turns browser on under MCP Configuration with the “browser features” toggle. The origin allowlist appears only after the account team enables it. An empty list allows every origin. It restricts `browser_navigate` and MCP tools on an origin. A person can still navigate manually; agent tools then block. Link clicks, redirects, and `window.location` can still leave the list.
- Pair with [`computer-use-containment`](../practices/computer-use-containment.md). Self-hosted Linux desktop sharing is a different product ([`cursor-self-hosted-computer-use`](../practices/cursor-self-hosted-computer-use.md)).

## Sources

- [Browser](https://docs.grok.com/build/agents-window/agent/tools/browser) — accessed 2026-12-06
- [Download the desktop app](https://cursor.com/download) — accessed 2026-12-06
