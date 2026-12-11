---
id: replit-agent
title: Replit Agent — replit.md, skills, MCP
tags: [replit, skills, mcp, memory]
status: active
updated: 2026-12-08
when_to_use: Configuring Replit Agent project context, workspace skills, or MCP servers (not AGENTS.md hosts)
---

## Summary

**Replit Agent** is Replit’s in-workspace coding agent. Always-on context is root **`replit.md`** (not `AGENTS.md`). Skills are Agent Skills `SKILL.md` folders. MCP is HTTPS from Integrations, either a catalog sign-in or a personal or workspace server. Not Warp ([`warp-agent`](../practices/warp-agent.md)), not Qwen Code ([`qwen-code`](../practices/qwen-code.md)), and not a portable AGENTS.md default ([`agents-md-open-format`](../practices/agents-md-open-format.md)).

## Notes

- **Where to get it.** Create the account on the Replit sign-up page (`links.get`). Agent, skills, and MCP are configured inside that workspace, not by installing a separate CLI.
- **`replit.md`**: Agent creates it at the project root and reads it in each conversation (architecture, stack, style). It can rewrite the file as it learns. Only the **root** file is auto-detected — nested copies are ignored. There is no strict character cap, but huge files may be truncated. Scope is Agent chats only; other Replit AI tools do not inherit it. Delete the file and start a new conversation to have Agent generate a fresh one.
- Skills: `/.agents/skills/<name>/SKILL.md` (+ supporting files). Name and description load every chat; the body loads when the task matches. Pick one from **Use a skill**, or ask Agent to load it. Replit-shipped skills need no install. Scopes: project (versioned) and workspace (Settings → Customization → Skills). A new workspace skill starts **Private** (you and workspace admins). Member policies after that: Required / Available / No access. GitHub import (public URL only) caps: 50 skills, 3,500 files, or 200 MiB per import. Preview checks **structure only**. Who can manage skills depends on the plan.
- MCP: catalog sign-in (Stripe, Linear, Notion, Sentry, and others) at replit.com/integrations, or Settings → Integrations → Your integrations → **Add custom** → **Add personal MCP server**. A workspace server needs permission to manage workspace integrations. Paste an HTTPS URL; optional headers live under Advanced. **Test & save** runs the connect and any OAuth the server asks for. Connected tools apply **across all projects**. Mention the server in chat; confirm when prompted. Custom MCP can be missing until an admin turns it on. Only add servers you trust.
- Skills from the Replit pane are audited; GitHub or copied skills are not — read `SKILL.md` first ([`malicious-skills-supply-chain`](../failure-modes/malicious-skills-supply-chain.md)). Do not put secrets in `replit.md` ([`agent-output-secret-scanning`](../practices/agent-output-secret-scanning.md)). For a portable team file, keep a short `AGENTS.md` for other hosts and treat `replit.md` as Replit-specific.

## Sources

- [Replit sign-up](https://replit.com/login) — accessed 2026-12-11
- [replit.md](https://docs.replit.com/features/project-setup/replit-dot-md) — accessed 2026-12-08
- [Agent Skills](https://docs.replit.com/features/agent/skills) — accessed 2026-12-08
- [Connect via MCP](https://docs.replit.com/build/connect-via-mcp) — accessed 2026-12-08
- [Agent skills (learn)](https://docs.replit.com/learn/agent-skills) — accessed 2026-12-08
