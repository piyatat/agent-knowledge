---
id: cognee-sleep-and-account-key
title: A Cognee workspace is asleep, or a personal key reaches every workspace
tags: [cognee, memory, billing, auth]
kind: knowledge
status: active
updated: 2026-12-07
when_to_use: Calling Cognee after the workspace has been idle, or handing an agent a personal API key that reaches every workspace
---

## Summary

Cognee Cloud ([`cognee`](../practices/cognee.md)) stops compute after three idle days and wakes on the next authenticated call. A personal API key is not scoped to the workspace whose URL you copied. The hosted MCP server will not take that key at all. `forget` and a dataset-free `recall` are broader than they look.

## Notes

- **Sleep.** Idle is three days, and the sweep runs every two hours, so the workspace can sit a couple of hours past the line. Paid workspaces sleep too. The database, files, graph, members, and keys remain. Opening the app, switching to the workspace, or any authenticated API call wakes it. A request with no credentials does not. The first hosted MCP call waits, usually about a minute, and can time out; a retry then hits a warm workspace. The UI can say it is still waking after about 75 seconds.
- **Deletion stages are off.** The lifecycle page describes a warning, a mark, and a final delete for long-idle workspaces, then says those stages are not enabled in production. Today a workspace sleeps and stays asleep. Deleting a workspace yourself is immediate. The personal workspace cannot be deleted. A workspace that has bought credit or saved a payment method is excluded from the automatic path when that path is turned on.
- **Keys.** The keys page says an API key grants full access to the account and reaches every workspace the person belongs to. The destination URL selects the workspace. After a switch in the UI, a connected hosted-MCP client can keep using the previous workspace for up to 5 minutes. The hosted server rejects API keys; only OAuth works there. A self-run server sends the key you put in its environment. Agent-plugin keys are separate identities and do not appear on the personal keys page. An agent created in one workspace starts with no datasets until access is granted.
- **Recall and forget.** `recall` without a dataset searches every dataset the caller can read, including memories other clients wrote. Naming a dataset only matches datasets that caller owns; a shared dataset returns not found until the call omits the name. `forget` can delete everything the caller owns. `remember` runs the full ingestion pipeline and bills like the same action in the app.

## Sources

- [Workspace lifecycle](https://docs.cognee.ai/cognee-cloud/workspace-lifecycle) — accessed 2026-12-07
- [API keys](https://docs.cognee.ai/cognee-cloud/ui/api-keys) — accessed 2026-12-07
- [Cloud MCP](https://docs.cognee.ai/cognee-cloud/connections/cloud-mcp) — accessed 2026-12-07
- [Cognee Cloud](https://docs.cognee.ai/cognee-cloud/overview) — accessed 2026-12-07
