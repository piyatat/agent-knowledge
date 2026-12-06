---
id: cursor-azure-devops
title: Cursor Azure DevOps — Cloud Agents and Bugbot (public beta)
tags: [cursor, git, review, automations]
status: active
updated: 2026-12-06
when_to_use: Connecting Azure DevOps Services to Cloud Agents or Bugbot, where Automations and Security Review still need GitHub
---

## Summary

The **Azure DevOps** integration (public beta) connects **Azure DevOps Services** (`dev.azure.com`) to **Cloud Agents and Bugbot**. The docs call the product Grok Build; sign-in stays on cursor.com. **Azure DevOps Server is not supported.** Automations, Bugbot autofix, and Security Review and Vulnerability Remediation still do not support Azure DevOps; those features work with GitHub today. Cloud Agents act as the connected user. Bugbot uses a tenant **Entra service principal** (the docs still call it the Cursor service principal).

## Notes

- Connect from the dashboard integrations page with the Microsoft account that uses Azure DevOps, approve the Entra OAuth screen, then pick repos. URLs must be `https://dev.azure.com/{org}/{project}/_git/{repo}`. If the org still uses `*.visualstudio.com`, copy the `dev.azure.com` URL from Azure DevOps. Repos are listed as `{project}/{repository}` under the org. A Cloud Agent started from a local checkout whose remote is SSH (`ssh.dev.azure.com` or `vs-ssh.visualstudio.com`) or a `*.visualstudio.com` URL is converted to the `dev.azure.com` form.
- Cloud Agents clone, branch, and open pull requests as the connected Azure DevOps user. They cannot use Automations on this provider yet ([`cursor-automations`](../practices/cursor-automations.md)).
- Bugbot is for team repositories, not personal-scope repos. A Project Collection Administrator turns a repo on under Bugbot in Automations, which provisions the service principal. That needs one-time Entra consent from a Global, Application, or Cloud Application Administrator. A project admin then adds the principal to **Project Administrators** so it can install service hooks. The product requests a **Basic** access level for the principal. If no Basic seat is free, free one or assign one under Organization settings, Users. Permission changes can take minutes. An organization backed only by a personal Microsoft account cannot host the service principal; connect it to Entra first. Consent covers the permissions granted at that time. If permissions were added later, reconnecting does not refresh the grant; an admin has to consent again. Do not paste Entra consent URLs into chats.
- These Bugbot behaviors are unavailable on Azure DevOps: auto-enable for new repos, Automatically Learn Rules, personal Bugbot settings, and Autofix. Comment triggers (`cursor review` / `bugbot run`) fire only when the commenter’s Azure DevOps sign-in address matches a Grok Build account on the owning team. Two addresses for the same person count as two people. Automatic reviews have no such limit. Author filters take sign-in addresses, not usernames. The build status context is `cursor-bugbot/review`. A required branch policy must **Reset status whenever there are new changes**, or an older green status keeps satisfying the policy.
- Repos enabled before August 2026 used per-repo webhooks. Migration is: connect as an organization admin, then turn the repo on again in Bugbot in Automations. If the old hooks are not removed, delete the Web Hooks subscriptions that deliver to `https://api2.cursor.sh/azure_devops_webhook`, then turn the repo on again. The new setup still needs Entra consent, a Basic seat, and Project Administrators membership. PR and comment text is untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).

## Sources

- [Azure DevOps (Grok Build docs)](https://docs.grok.com/build/agents-window/integrations/azure-devops) — accessed 2026-12-06
- [Cloud Agent Automations](https://docs.grok.com/build/agents-window/cloud-agent/automations) — accessed 2026-12-06
