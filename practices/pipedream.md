---
id: pipedream
title: Pipedream Connect — app MCP and a workflow product that is shutting down
kind: service
tags: [pipedream, mcp, workflows, connect]
status: active
updated: 2026-12-08
when_to_use: Calling Pipedream Connect or its MCP for an app account, where development caps users and Workflows shut down on 31 March 2027
---

## Summary

**Pipedream Connect** is hosted authentication and an MCP server for Pipedream's catalog (the MCP page says 3,000+ apps and 10,000+ pre-built tools). Credentials stay on Pipedream's side. **Pipedream Workflows** and **String** are a different surface: the pricing article says both shut down on **31 March 2027**, and that Connect is not part of that shutdown. A self-hosted visual workflow product is n8n ([`n8n`](../practices/n8n.md)). A session tool router is Composio ([`composio`](../practices/composio.md)). Code that has to survive a crash mid-step is Inngest ([`inngest`](../practices/inngest.md)). Development versus production, and the credit meter, are [`pipedream-development-and-credits`](../failure-modes/pipedream-development-and-credits.md).

## Notes

- **Account.** On 2026-12-08, `https://pipedream.com/auth/signup` and the marketing site returned HTTP 503. The Connect app at `connect.pipedream.com` responded with the Pipedream Connect title. The docs describe a free workspace for development and say a paid plan is what turns on production. The JavaScript client package named in the environments sample is `@pipedream/sdk`.
- **Two environments.** `development` and `production` do not share connected accounts. Development allows all Connect features on any plan, with at most 10 external user ids, and the person connecting an account must be signed in to pipedream.com in that browser. The environments page says development is for your own accounts, not for real end users. Production has no that user cap and does not require the end user to be signed in to pipedream.com. Turning it on is a paid plan.
- **Credits.** An action run, an MCP tool call, a deployed trigger's emitted event, and a Connect proxy request each cost 1 credit per 30 seconds of compute. Listing apps, accounts, and configuration does not. External users are billed separately from credits: one person with several connected apps counts once. The free plan has a daily credit limit; the pricing article does not print the number. Using the hosted MCP for your own accounts is described as free. Using it so your app calls tools for your users is free in development and paid in production. The docs send end users to `mcp.pipedream.com`; a direct request to that host also returned 503 the same day.
- **Workflows until 31 March 2027.** Test events in the builder are free. A deployed workflow pays 1 credit per 30 seconds at 256 MB, and memory steps of 256 MB multiply that. A public-registry source attached to a workflow does not add a source credit. A private custom source does, including its first 30 seconds. Building a new workflow now means planning the shutdown date. Connect remains the supported path after that date.

## Sources

- [Pipedream Connect app](https://connect.pipedream.com/) — accessed 2026-12-08
- [MCP servers](https://pipedream.com/docs/connect/mcp) — accessed 2026-12-08
- [Plans and pricing](https://pipedream.com/docs/pricing) — accessed 2026-12-08
- [Environments](https://pipedream.com/docs/connect/managed-auth/environments) — accessed 2026-12-08
