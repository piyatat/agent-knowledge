---
id: pipedream-development-and-credits
title: Pipedream development was used for real users, or an MCP call spent credits
kind: knowledge
tags: [pipedream, mcp, credits, development]
status: active
updated: 2026-12-08
when_to_use: A Pipedream Connect call worked in development and failed for a customer, or an MCP read burned credits
---

## Summary

Pipedream ([`pipedream`](../practices/pipedream.md)) development is not a quiet production mode. It stops at 10 external users, and the person connecting an account must already be signed in to pipedream.com in that browser. An MCP tool call spends credits on the same meter as an action run. Workflows built on the same account are on a shutdown date that does not apply to Connect.

## Notes

- **Ten users and a pipedream.com login.** The environments page caps development at 10 unique external user ids. Past that, new users require deleting existing ones. Connecting an account in development requires a pipedream.com session in the same browser. The page says this mode is for personal testing, not for customers. Production removes that cap and that login requirement, and it requires a paid plan. Accounts saved in one environment are not visible in the other.
- **Tool calls are metered.** The pricing article charges 1 credit per 30 seconds of compute for an MCP tool call, an action execution, a deployed trigger emit, and a Connect proxy request. Listing apps or accounts does not. A read that goes through a tool is still a tool call. The free plan's daily credit limit cannot be exceeded; the article does not publish the count. End users are a second bill: unique people who connect at least one account, not the number of apps each person connects.
- **Workflows end; Connect does not.** The same pricing article says Workflows and String shut down on 31 March 2027 and that Connect stays. A workflow that is only exercised with test events is free today and still ends on that date. A private custom source pays for its compute, including the first 30 seconds, unlike a public-registry source attached to a workflow.

## Sources

- [Environments](https://pipedream.com/docs/connect/managed-auth/environments) — accessed 2026-12-08
- [Plans and pricing](https://pipedream.com/docs/pricing) — accessed 2026-12-08
- [MCP servers](https://pipedream.com/docs/connect/mcp) — accessed 2026-12-08
