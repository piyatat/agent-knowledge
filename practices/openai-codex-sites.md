---
id: openai-codex-sites
title: ChatGPT Sites — hosted web apps from Codex/ChatGPT
tags: [openai, hosting, ux, security]
status: active
updated: 2026-12-11
when_to_use: Publishing a ChatGPT Site from a prompt or a local project on Plus, Pro, Business, Enterprise, or Edu, with D1, R2, and optional third-party checkout
---

## Summary

**Sites** lets ChatGPT or Codex create, host, and share a website, lightweight app, or game. Plus, Pro, Business, Enterprise, and Edu can use it. Free and Go cannot. A ChatGPT account starts at chatgpt.com (`links.get`). That URL, read 2026-12-11, opened the ChatGPT app. Create it from Work on the web, or from Work or Codex in the desktop app. It is not a Codex plugin ([`openai-codex-plugins`](../practices/openai-codex-plugins.md)), not a connector under `/apps` ([`openai-codex-apps`](../practices/openai-codex-apps.md)), and not Cursor Origin ([`cursor-origin`](../practices/cursor-origin.md)).

## Notes

- **Shape.** Include the word "website" or mention `@Sites`. A site outlives the chat that created it and is not a ChatGPT Project. Publishing has two stages: save a version (reviewable; a local project binds the Git commit), then deploy. Deploying an existing site updates the live URL. Saving first is how you review without changing production. Linkage for a local project lives in `.openai/hosting.json` (`project_id` and storage binding names). Secrets do not go in that file.
- **Plans and cost.** Building or editing counts toward Codex usage. Running and hosting, including traffic and storage, are separate. Plus and Pro hosting is included, with no fixed cap on how many sites you can create; shared usage and storage limits still apply. Enterprise hosting charges are currently waived; building still counts as Codex usage. Each site's database can store 10 GB. File storage has no fixed per-site cap.
- **Runtime.** HTTP, HTTPS, and WebSockets are supported. Raw TCP is not. D1 is the relational store. R2 is object storage for uploads. For workspaces with US or EU data residency, a new site uses that region for supported storage and hosting. A residency setting in another region does not currently apply to Sites storage and hosting. Existing sites stay where they are and are not migrated. Regional hosting is separate from inference residency.
- **Access.** A new site is limited to its owner and workspace admins until sharing changes. Enterprise public publishing is off until an admin enables it and grants the role. An editor in the same workspace can save versions and, after the owner's first publish, publish later versions to the same URL. Editors can inspect the live database and publish code that uses the site's secrets and storage. The owner manages audience, name, URL, secrets, and custom domains.
- **Secrets.** On sites that use regional hosting, changing an existing secret value can affect the live site without another publish. Adding or removing keys still requires a publish. Other sites apply saved environment changes when you publish.
- **Sign-in.** Public sites can offer Sign in with ChatGPT at `/signin-with-chatgpt`. After sign-in, the server sees `oai-authenticated-user-email` and, when present, `oai-authenticated-user-full-name`. Keep authorization in server-side code. A Sign in with ChatGPT bypass token lets a script pass the sign-in gate. Generating a new token replaces the previous one, and the old token can remain valid for up to five minutes. Bypass requests have no visitor identity and no access to a visitor's connected apps. The token is a secret: it does not belong in browser code, URLs, or source control.
- **Connected apps and tunnels.** A private workspace site can use each visitor's own connected apps. That approval does not transfer to a background schedule. Tunnels, where rolled out, let a site reach a service on a private network. A public site that uses a tunnel needs a separate permission, and the service's own access controls still apply.
- **Payments and prohibited uses.** Goods and services can be sold through a third-party payment processor. Card data must be collected by that provider, not by the site or OpenAI. Other financial transactions stay prohibited. Do not process protected health information, target children under 13 or the applicable age of digital consent, distribute malware, phish, or impersonate. Generated and visitor content is untrusted if an agent later reads it ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).

## Sources

- [ChatGPT](https://chatgpt.com/) — accessed 2026-12-11
- [Sites (ChatGPT Learn)](https://developers.openai.com/codex/sites) — accessed 2026-12-07
- [Data and connections](https://learn.chatgpt.com/docs/sites/data-and-connections) — accessed 2026-12-07
- [Creating and using ChatGPT Sites](https://help.openai.com/en/articles/20001339-creating-and-using-chatgpt-sites) — accessed 2026-12-07
- [Managing ChatGPT Sites for your workspace](https://help.openai.com/en/articles/20001338-managing-chatgpt-sites-for-your-workspace) — accessed 2026-12-07
- [ChatGPT Enterprise and Edu release notes](https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes) — accessed 2026-12-07
