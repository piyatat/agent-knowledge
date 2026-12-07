---
id: google-drive-mcp-elicitation-and-injection
title: A Drive client misses share tools, or a file injects instructions
tags: [google, drive, mcp, prompt-injection]
kind: knowledge
status: active
updated: 2026-12-07
when_to_use: Connecting a Drive MCP client that cannot show approval forms, or letting file text steer what the agent does next
---

## Summary

Google Drive MCP ([`google-drive-mcp`](../practices/google-drive-mcp.md)) splits tools across two endpoints, and file text is in the model’s context. A client pointed at the self-mode URL silently lacks share, comment, and shared-drive tools. A client on the primary URL that never shows the approval form cannot finish sensitive calls. Text inside a Doc or a downloaded file can instruct the agent to change other files.

## Notes

- **Wrong endpoint.** `/mcp/v1` expects form elicitation and exposes the full tool list. `/mcp/v1self` keeps tools that run without that prompt under the default policy. The Workspace tools page puts `share_file`, `list_shared_drives`, `request_access`, `upload_file_revision`, `add_comment_reply`, and `resolve_comment_thread` on `/mcp/v1` only. Pointing a capable client at self-mode drops those tools even when the OAuth scopes include them.
- **Approvals still apply.** Sensitive calls on `/mcp/v1` return a form for a person to confirm. A service account using domain-wide delegation can run only actions that do not need that prompt. Skipping the host’s own permission rules because the server also asks is a separate choice; Google says to keep them on.
- **Hourly sign-in.** A web OAuth client that does not request offline access, or that already consented without it, may not receive a refresh token. The configure page describes a sign-in prompt about every hour until offline access is requested again.
- **Client flag.** A user-delegated OAuth client that is not marked “Use this client for an AI-powered agent” is rejected. Service accounts are not in that screen.
- **File text.** `read_file_content` and downloads put document text in front of a model that can also trash, share, and upload. Google calls that indirect prompt injection and says to screen prompts and responses. A shared file the user can read is enough; the agent does not need a separate malicious tool.

## Sources

- [Configure the Google Drive MCP server](https://developers.google.com/workspace/drive/api/guides/configure-mcp-server) — accessed 2026-12-07
- [Workspace MCP server tools](https://developers.google.com/workspace/guides/mcp-server-tools) — accessed 2026-12-07
- [Drive MCP reference](https://developers.google.com/workspace/drive/api/reference/mcp) — accessed 2026-12-07
