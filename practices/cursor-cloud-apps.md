---
id: cursor-cloud-apps
title: Grok Build Apps — hosted web apps with Postgres and sign-in
tags: [cursor, hosting, security, ux]
kind: service
status: active
updated: 2026-12-11
when_to_use: Publishing a web app from a Grok Build Cloud Agent, with Postgres and sign-in, where an Editor can republish code that uses the app secrets
---

## Summary

**Apps** let a Grok Build Cloud Agent scaffold a web app, provision Postgres when the app needs a database, put private and team access behind Grok Build sign-in, and publish a URL after deterministic checks plus an AI security review. This is not available to a local agent. It is not an Origin marketplace app ([`cursor-origin-apps`](../practices/cursor-origin-apps.md)), not an in-chat canvas ([`cursor-canvases`](../practices/cursor-canvases.md)), and not a ChatGPT Site ([`openai-codex-sites`](../practices/openai-codex-sites.md)). Apps is available on paid plans that include Cloud Agents. On The X Subscription that is Premium and above, not Free or Plus.

## Notes

- **Start.** Say that you want an app, or ask to deploy a repo as an app. Starting from scratch creates a repository on Grok Build Origin ([`cursor-origin`](../practices/cursor-origin.md)). An existing repo path in the current doc is GitHub. A tray previews the app; you pick the URL, which can change later. Nothing is public until you publish and the checks pass. A failed check lists fixes; tell the agent to repair them and publish again.
- **Hosting and secrets.** Each team, or each person on an individual plan, gets a dedicated hosting account isolated from other teams. The agent never sees secret values. Team admins usually create team secrets in the Apps dashboard; someone with access can add personal secrets. Adding a saved secret to a published app starts a new deployment immediately. These are not the Cloud Agent VM secrets ([`cursor-cloud-secrets-network`](../practices/cursor-cloud-secrets-network.md)).
- **Who can open it.** Invite specific people, the whole team, or public (anyone with the link, no Grok Build sign-in). Public is off by default for Teams and Enterprise. An admin can turn it on. Turning it off moves existing public apps back to team visibility. A Viewer can open a private app. An Editor can open it and republish it, including code that uses the app's secrets and API keys. Only the owner changes settings. An Editor's dashboard page is read-only and hides secrets and access controls.
- **API keys.** Grok Bot, scripts, and CI cannot complete Grok Build sign-in. Send a Grok Build API key in the `x-cursor-app-token` header on every request. There is no query parameter and no cookie. Personal keys open apps the owner can open. Team keys open only the team apps they were granted. Public apps open for either. A denied key gets the sign-in redirect. Calls are marked automated and identify the key, not a person. Admins can disallow API-key access ([`cursor-grok-bot`](../practices/cursor-grok-bot.md)).
- **Checks.** Always on, even if the AI review is off: block secrets in app files, block credential files, never publish `.env` files, never publish source maps. Team admins can add review-prompt rules; they cannot remove the built-in checks. They can approve a blocked publish except for malicious code, hardcoded secrets, or exposed credentials; unpublish any app; and turn Apps on or off. On Enterprise, a retention period of 60 to 365 days unpublishes an app with no activity for that long. The owner is emailed 30 days before. An unpublished app's secrets and database cannot be recovered. Setting changes go to the team audit log ([`cursor-organization-audit-logs`](../practices/cursor-organization-audit-logs.md)).
- **Hosting terms.** The apps page says hosting is separate from the product services and may be revoked for acceptable-use, account, or legal reasons. Treat a generated app as untrusted if another agent later calls it ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).

## Sources

- [Apps](https://docs.grok.com/build/agents-window/cloud-agent/apps) — accessed 2026-12-11
- [What can Cloud Agents do?](https://docs.grok.com/build/agents-window/help/ai-features/cloud-agents) — accessed 2026-12-11
