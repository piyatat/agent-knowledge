---
id: openai-codex-slack
title: ChatGPT in Slack and Codex in Linear — cloud tasks from chat and issues
tags: [openai, slack, linear, orchestration]
status: active
updated: 2026-12-06
when_to_use: Starting repository work from Slack with @ChatGPT, or assigning a Linear issue to Codex cloud
---

## Summary

Slack coding tasks now start from **@ChatGPT**, not from a mention of @Codex. A workspace admin installs the Slack app. If Cloud delegation is on and a published environment is shared with the workspace, @ChatGPT can send repository work to a separate Codex Cloud task and post the result in the thread. Personal Cloud environments are not part of that flow. **Codex in Linear** is still a separate integration: assign the issue to Codex or mention @Codex, on paid plans. Neither path is the local Linear MCP, Claude in Slack ([`claude-code-slack`](../practices/claude-code-slack.md)), or Cursor Slack or Linear ([`cursor-slack-cloud-agents`](../practices/cursor-slack-cloud-agents.md), [`cursor-linear-cloud-agents`](../practices/cursor-linear-cloud-agents.md)).

## Notes

- **Slack setup.** A ChatGPT workspace owner or admin connects Slack from the admin console and creates one surface per Slack workspace, including each workspace in an Enterprise Grid org. A Slack admin approves the app. If an older ChatGPT Slack app is already installed, a Slack admin must approve the extra permissions; existing installs do not stop immediately. Channel limits do not block direct messages. At launch, @ChatGPT does not include memory and does not use a person’s ChatGPT memories. Availability depends on features enabled for the workspace.
- **Starting work.** Mention @ChatGPT in an enabled public or private channel inside the organization, and name the repository. Slack Connect channels shared with another organization are not supported. If you previously used @Codex, start new requests with @ChatGPT after the admin enables the ChatGPT app. When the app asks you to connect an account, finish that link and mention @ChatGPT again in the same thread. Follow-ups in that thread can continue the same coding task when they use the same account. Another account may start a separate task. Name the repository or the shared environment. Start a new conversation when you need a different environment.
- **Which environment.** Cloud delegation uses a workspace-shared environment that has a published version. Personal Cloud environments are excluded. Where Codex Cloud role-based access control is on, both the Slack surface’s service account and the requesting user need Codex Cloud access. The service account finds environments and does not need its own GitHub connection. The coding task runs as the requesting user, who still needs access to the environment and to any repository that requires authentication. Sharing an environment does not grant repository access and does not share personal credential values. Environment-owned values and prepared files can be available to people who use that environment.
- **What the channel sees.** A private approval card can offer Allow and Deny. The card does not make the later channel reply private. People who can read the channel can read the posted result. Follow along and Cancel, when the deployment shows them, are for the requester. Keep secrets out of the Slack prompt.
- **Linear.** Paid plans. On Enterprise, an admin turns on Codex cloud chats and the Linear connector. Install Codex for Linear from Codex settings, then mention @Codex on an issue or assign the issue to Codex. Follow-ups in the thread continue the same chat. Linear suggests a repository; Codex picks the best-matching environment, or the one you used most recently if the request is ambiguous. The chat uses the default branch of the first repository in that environment’s repo map. Triage rules can Delegate to Codex; those chats run as the issue creator. Missing connections get a reconnect reply. Review the diff before merging.
- **Local Linear is different.** The CLI, IDE, and desktop app can talk to the Linear MCP server at `https://mcp.linear.app/mcp`. That path does not start a Codex cloud chat ([`openai-codex-mcp`](../practices/openai-codex-mcp.md)).

## Sources

- [Use ChatGPT in Slack](https://learn.chatgpt.com/docs/third-party/slack) — accessed 2026-12-06
- [Set up and manage @ChatGPT in Slack and Microsoft Teams](https://learn.chatgpt.com/docs/enterprise/chatgpt-slack-and-teams) — accessed 2026-12-06
- [Use Codex in Linear](https://learn.chatgpt.com/docs/third-party/linear) — accessed 2026-12-06
