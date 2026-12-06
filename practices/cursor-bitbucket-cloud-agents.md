---
id: cursor-bitbucket-cloud-agents
title: Cursor Bitbucket — Cloud vs Data Center identities
tags: [cursor, git, automations, orchestration]
status: active
updated: 2026-12-06
when_to_use: Connecting Bitbucket Cloud to Cloud Agents and Bugbot, or Bugbot on Data Center with a service account and application link
---

## Summary

**Bitbucket Cloud** (`bitbucket.org`, public beta) supports **Cloud Agents and Bugbot**. **Bitbucket Data Center** supports **Bugbot only**, on a Grok Build Teams or Enterprise plan, and not Cloud Agents. The docs call the product Grok Build. In Bitbucket the installed app is still named Cursor. Security Reviewer and Vulnerability Scanner support Bitbucket Cloud and do not support Data Center. Automations source-control triggers cover Bitbucket Cloud, not Server or Data Center ([`cursor-automations`](../practices/cursor-automations.md)). Two Cloud identities: the **workspace Cursor app** (Bugbot comments, statuses, and Cloud Agent progress comments) and the **connected user** (clone, push, commits, and pull requests).

## Notes

- Cloud setup is two roles. Each developer connects their own Bitbucket account so clones, pushes, and pull requests run as that user. A Bitbucket workspace admin installs the Cursor app. A Grok Build team admin then chooses Connect to Cursor from Bitbucket workspace settings, Forge Apps. Install events can take a few minutes. A personal connection alone does not make Bugbot comments appear as the Cursor app. A team uses one Bitbucket workspace at a time. Switching workspace disconnects the app from the current workspace so its repos and Bugbot comments stop, and leaves the app installed in Bitbucket until a workspace admin removes it.
- Cloud permissions: Account, Repositories, Pull requests (read and write), Webhooks. Disconnecting the account removes that person’s OAuth connection. Unlinking the app detaches the workspace from the team. To stop workspace events, uninstall the Cursor app in Bitbucket.
- Data Center needs a dedicated service account, an HTTP access token, repository admin on each reviewed repo, and an incoming application link with Repositories Write plus the client id and secret from that link. The instance stays off until both the token and the application link are set. While it is off, repos are not listed, Bugbot does not run, and webhook deliveries are dropped. Personal Data Center instances are not supported. A team admin registers the instance. Bugbot comments, webhooks, and build statuses use the service account. Listing repos uses the member’s own linked Bitbucket account, not the service account. Comment commands such as `bugbot run` and `cursor review` do not run on Data Center; the product replies on the comment to say so. Bugbot Autofix is not supported there; if it is enabled, Bugbot skips it and says so in the review.
- The Data Center page publishes its own inbound IP allowlist and an optional outbound URL when API and Git traffic use a different host from the browser URL. Enterprise private paths are AWS PrivateLink or Cloudflare Tunnel, and a reverse-proxy tunnel for sites with no inbound access. Google Private Service Connect is not supported. Comment and pull-request text is untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).

## Sources

- [Bitbucket (Grok Build docs)](https://docs.grok.com/build/agents-window/integrations/bitbucket) — accessed 2026-12-06
- [Cloud Agent Automations](https://docs.grok.com/build/agents-window/cloud-agent/automations) — accessed 2026-12-06
