---
id: cursor-jetbrains-acp
title: Cursor in JetBrains — ACP Registry agent
tags: [cursor, acp, interoperability, ux]
status: active
updated: 2026-12-06
when_to_use: Running the Grok Build agent inside a JetBrains IDE, where the ACP registry still lists that agent as Cursor
---

## Summary

The **Grok Build** agent runs inside JetBrains IDEs over ACP: JetBrains AI Chat is the client, and Grok Build is the server. The ACP registry still lists the agent as **Cursor**. You stay in IntelliJ, PyCharm, WebStorm, or another JetBrains IDE. This is a host integration, not the `agent acp` wire-protocol note ([`cursor-acp-extensions`](../practices/cursor-acp-extensions.md)) and not JetBrains’ own AI subscription. Install it from the registry on the page at `links.get`.

## Notes

- Prerequisites on the vendor page: a **paid Grok Build plan**, and a JetBrains IDE with the **AI Assistant** plugin enabled (**2025.1+**). Open **AI Chat**, choose **Add Agent from Registry**, search for **Cursor**, install it, then select **Grok Build** as the provider. Edits land in the JetBrains editor. Shell runs in the IDE terminal. ACP usage bills like other agent usage on the Grok Build plan.
- Same ACP session as `agent acp`: project/user `mcp.json` only — **team-dashboard MCP is not loaded**. Modes/permissions follow the CLI/ACP client ([`cursor-acp-extensions`](../practices/cursor-acp-extensions.md), [`agent-client-protocol-acp`](../glossary/agent-client-protocol-acp.md)). Debug mode from the Cursor desktop app is **not** documented on the JetBrains page.
- Third-party JetBrains/ACP write-ups cite **2025.3.2+** for the Registry UI, no JetBrains AI premium required, and **WSL unsupported** for ACP agents. Prefer the JetBrains ACP docs when those details matter; Cursor’s own page does not list them.
- Do not confuse this with Copilot-in-JetBrains or Codex-in-JetBrains (separate Registry agents). For embedding Cursor in a *custom* IDE, implement the stdio `cursor/*` methods instead of this install path.

## Sources

- [JetBrains (Grok Build)](https://docs.grok.com/build/agents-window/integrations/jetbrains) — accessed 2026-12-06
- [ACP protocol overview](https://agentclientprotocol.com/protocol/overview) — accessed 2026-09-06
