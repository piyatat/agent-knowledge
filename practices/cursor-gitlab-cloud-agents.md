---
id: cursor-gitlab-cloud-agents
title: Cursor GitLab — Cloud Agents and Bugbot (Premium+)
tags: [cursor, gitlab, automations, orchestration]
status: active
updated: 2026-12-09
when_to_use: Connecting GitLab Premium or Ultimate so Cursor Cloud Agents and Bugbot can open merge requests, including self-hosted GitLab on a Cursor Teams plan
---

## Summary

The **GitLab** integration is the SCM connect so Cloud Agents, Bugbot, and Automations can clone GitLab repos and open merge requests. That is not `@cursor` on GitHub ([`cursor-github-cloud-agents`](../practices/cursor-github-cloud-agents.md)) and not Codex GitLab ([`openai-codex-gitlab`](../practices/openai-codex-gitlab.md)). Mentions and saved Automations are separate features on the same connection.

## Notes

- GitLab.com and self-hosted both need a **paid GitLab plan (Premium or Ultimate)**. Project access tokens do not exist on GitLab Free. Cursor admin plus GitLab maintainer for the connect flow. Self-hosted also needs a **Cursor Teams or Enterprise** plan.
- GitLab.com: Dashboard → Integrations → GitLab → install → **Sync Repos**. Disconnect with **Disconnect personal** on that row. Self-hosted: instance-level GitLab application (`Trusted` and `Confidential`, scopes `api` and `write_repository`, redirect `https://cursor.com/gitlab-connected`), then Dashboard → Advanced → GitLab Self-Hosted with Application ID and Secret. If agents should use a different hostname, such as a load balancer, set **External Host**. API calls, OAuth token requests, and git clones go there; the browser sign-in page still uses the instance hostname. Token and token-check URLs may redirect only within the same scheme, host, and port, and only up to five hops. Any other redirect is refused.
- **Allowlist.** The GitLab page opened on 2026-12-09 lists **24** IPv4 addresses. Copy that list from the page rather than hard-coding an older one. Inbound Cursor access plus outbound webhooks. Enterprise private options on that page are **AWS PrivateLink** and a **Cloudflare Tunnel** that Grok Build creates (you run `cloudflared` outbound and do not need a Cloudflare account). Delete Instance removes OAuth credentials, the webhook secret, service-account and user tokens, and Cursor-created webhooks. Bugbot settings and learned rules survive a same-hostname reconnect.
- **Commit author.** Cloud Agents commit as the bot user of the project access token Grok Build creates for that project, so push rules that require a GitLab user still pass. Creating the token needs Maintainer on the project. If the token or the bot identity is missing, commits fall back to `Cursor Agent <cursoragent@cursor.com>` and those push rules reject them.
- **Protected Git Scopes** lock a GitLab group or namespace to one Cursor org (GitLab Owner). After connect, enable Bugbot and Cloud Agents per repo. Automations on GitLab get the core source-control triggers (draft opened, PR opened, pushed, merged, push to branch, top-level comment) plus merge-request label changes and approvals ([`cursor-automations`](../practices/cursor-automations.md)). Fork merge requests do not run those triggers, except merged. MR and issue text is untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)). Do not treat the App install as "agents are on."

## Sources

- [GitLab (Cursor docs)](https://cursor.com/docs/integrations/gitlab) — accessed 2026-12-09
- [GitLab (Grok Build docs)](https://docs.grok.com/build/agents-window/integrations/gitlab) — accessed 2026-12-12
- [Grok Build Automations](https://docs.grok.com/build/agents-window/cloud-agent/automations) — accessed 2026-12-09
