---
id: cursor-service-accounts
title: Cursor service accounts — Enterprise automation keys
tags: [cursor, identity, auth, ops]
status: active
updated: 2026-12-11
when_to_use: Giving the Cloud Agents API, a service-account Project, or Team Pool workers a seat-free Enterprise identity
---

## Summary

A Cursor **service account** is an Enterprise, seat-free identity for automations. The plan is sales-led: the enterprise page (`links.get`), read 2026-12-11, describes per-seat pricing, SSO, and SCIM, and is not a self-serve form for this key. The key is created in the dashboard after the organization is on Enterprise. It can call the Cloud Agents API, open chats in a Project, and authenticate Team Pool workers. It is not a user API key, not OIDC ([`cursor-cloud-oidc-identity`](../practices/cursor-cloud-oidc-identity.md)), and not a personal My Machines login. Usage draws from the team pool. Admins can see every run the account starts. Headless Grok Build TUI runs in CI use `XAI_API_KEY`, not this key ([`cursor-cli-headless`](../practices/cursor-cli-headless.md)).

## Notes

- Create under Grok Dashboard → Settings → API Keys → Service Accounts. The key is shown **once**. Each key has its own permissions (members, usage and spend, audit logs, settings, repositories, Bugbot, security findings, Cloud Agents). **Run Cloud Agents** is selected by default. Rotate invalidates the old key. **Suspend** (pause) stops every key on that account without revoking them; resume (play) restores the same keys. **Archive** revokes all keys and keeps the record (Show Archived). Rename and description edits do not rotate keys. Name accounts by purpose, not by a person.
- **Repository scope** is per key: every repo from the team's connected Git providers, or a specific list. Change it later with Edit repository access. The GitHub App must be connected at the **team** level. A personal GitHub install is not enough. A key can start cloud agents only on repos in its scope that the team App has authorized.
- **Spend.** New accounts have no monthly spend limit. Edit monthly spend limit sets a cap for the billing period or leaves it unlimited. At the cap, requests fail with `Service account spend limit reached` until an admin raises it or the period resets. The limit counts included-pool usage, not only on-demand. **Bugbot** is billed on the Bugbot subscription and is not blocked by this cap.
- **API.** `Authorization: Bearer` or Basic `-u KEY:` on `https://api.cursor.com`. The endpoints reference creates with `POST /v1/agents` (`prompt.text`, `repos[].url`) and is in public beta ([`cursor-cloud-agents-api`](../practices/cursor-cloud-agents-api.md)). The service-accounts page still shows a sample that `POST`s `/agents` with a `repo` string; that shape is the legacy v0 surface. Private-worker pool endpoints stay on `/v0/private-workers` and **require** this key type. User, personal, and team keys are rejected.
- **Projects.** In a person's team Project, the owner turns on Service Accounts in the invite menu before this key can open chats. A service account can also create a Project it owns, with no switch. Chat endpoints require the service-account key (`403 service_account_required` for a user key). One account can keep 25 open chats per Project by default; the error `chat_limit_reached` names the team's limit. Joining, inviting, and changing access need a user key (`403 user_required`).
- **Pool workers.** The service-accounts page starts a pool worker with `cursor-agent worker --pool start`, which reads `CURSOR_API_KEY`. Personal and team API keys cannot start pool workers. That page also shows a shell installer; this note does not repeat it. Do not put the key in Cloud Agent `envVars` (names cannot start with `CURSOR_`).
- Treat the key as a secret: rotate on a schedule, one account per workflow, monitor team analytics, archive unused. Do not commit it.

## Sources

- [Cursor for Enterprise](https://cursor.com/enterprise) — accessed 2026-12-11
- [Service Accounts](https://cursor.com/docs/account/enterprise/service-accounts) — accessed 2026-12-09
- [Cloud Agents API](https://cursor.com/docs/cloud-agent/api/endpoints) — accessed 2026-12-09
- [Grok Build TUI headless](https://docs.grok.com/build/cli/headless-scripting) — accessed 2026-12-08
