---
id: google-drive-mcp
title: Google Drive MCP — remote Drive tools for agents
tags: [google, drive, mcp, workspace]
kind: service
status: active
updated: 2026-12-07
when_to_use: Letting an agent search or change Google Drive files through Google's remote MCP, where a client without form elicitation cannot share files or list shared drives
---

## Summary

**Google Drive MCP** is Google’s remote MCP server for Drive. Agents search files, read content, and, on the primary endpoint, share, comment, and trash. The primary URL is `https://drivemcp.googleapis.com/mcp/v1` (Streamable HTTP, OAuth). A Google Cloud project has to enable the Drive API and the Drive MCP API. User OAuth clients must be marked “Use this client for an AI-powered agent.” Sign-up for Google Cloud is `links.get`. It is not Cloud Storage ([`google-cloud-storage`](../practices/google-cloud-storage.md)) and not Notion ([`notion-mcp`](../practices/notion-mcp.md)).

## Notes

- **Two toolsets.** `/mcp/v1` is for clients that can show MCP form-elicitation approvals. `/mcp/v1self` is the fallback when the client cannot. The tools list marks `share_file`, `list_shared_drives`, `request_access`, `upload_file_revision`, comment replies, and resolving a comment thread as `/mcp/v1` only. Self-mode still includes search, read, create, copy, update, trash, and download, limited to items that do not need an approval prompt ([`google-drive-mcp-elicitation-and-injection`](../failure-modes/google-drive-mcp-elicitation-and-injection.md)).
- **Auth.** Personal setup can create the project, APIs, and OAuth client on one page. A web client that does not ask for offline access gets a fresh sign-in about every hour, because Google only issues a refresh token the first time offline access is granted. Service accounts with domain-wide delegation are not rejected for the AI-agent checkbox; unattended calls can only do actions that do not need an interactive approval.
- **What the model reads.** `read_file_content` returns text, and that text is untrusted. Google’s own warning is indirect prompt injection: a file can ask the agent to change or delete other Drive data. The configure page points at Model Armor or another screen the operator documents ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).
- **Neighbours.** Cloud Storage when the bytes are buckets, not Drive files. Notion when the corpus is Notion pages.

## Sources

- [Configure the Google Drive MCP server](https://developers.google.com/workspace/drive/api/guides/configure-mcp-server) — accessed 2026-12-07
- [Drive MCP reference](https://developers.google.com/workspace/drive/api/reference/mcp) — accessed 2026-12-07
- [Workspace MCP server tools](https://developers.google.com/workspace/guides/mcp-server-tools) — accessed 2026-12-07
- [Google Drive for developers](https://developers.google.com/workspace/drive) — accessed 2026-12-07
- [Google Cloud sign-up](https://console.cloud.google.com/freetrial) — accessed 2026-12-07
