---
id: zapier
title: Zapier MCP — hosted actions across connected apps
tags: [zapier, mcp, saas, tasks]
kind: service
status: active
updated: 2026-12-10
when_to_use: Letting an agent act in connected apps through Zapier MCP, where a connection token runs that server and task billing starts on 5 January 2027
---

## Summary

**Zapier MCP** lets an MCP client call actions in apps already connected to a Zapier account. There is no separate MCP bill. Successful calls share the plan's task allowance with Zaps. From 23 November 2026 at 12:00 ET through 5 January 2027 at 12:00 ET those calls use no tasks; after that, each successful call uses one task. A connection token is a long-lived credential for one server ([`zapier-mcp-token-and-tasks`](../failure-modes/zapier-mcp-token-and-tasks.md)). It is not a toolkit you embed, such as Composio ([`composio`](../practices/composio.md)), Nango ([`nango`](../practices/nango.md)), or Pipedream ([`pipedream`](../practices/pipedream.md)).

## Notes

- **Where to get it.** Create an account at the sign-up page linked from `links.get`. That page starts a free account and mentions a trial of Pro features. The client must speak MCP over Streamable HTTP. An organization-managed client may need an admin to approve the connector. Signing in from a new client adds it to the default server, which Zapier creates the first time. Apps already connected on the account can be pre-enabled. A server with no apps starts empty.
- **Tokens.** A custom client uses a connection token created with the server. The quickstart says that token is long-lived, tied to one server, and lets the holder run that server's tools and read what they return. Do not distribute the token or a URL that contains it.
- **Tasks.** Failed calls do not use tasks. Calls to free By Zapier apps, such as Tables and Forms, do not use tasks during or after the free window. Actions that have their own price still use that price during the window: the usage page names AI by Zapier's model-tier rate and five tasks for each Zapier Lead Router lead. A batch call is one task no matter how many rows it touches. There is no per-session call cap and no cap on how many tools a server lists. Each client connects to one server at a time. The MCP dashboard does not show task counts; the billing Usage Insights tab does, for owners, admins, and super admins.
- **When the allowance is gone.** With pay-per-task billing off, or on a plan that does not include it, calls stop until the cycle resets, the plan changes, or pay-per-task is turned on. With it on, calls continue up to a usage cap and the extra tasks are charged. The error text says the account reached its task limit. Deleting a server deletes its logs; tasks already used still count. Test calls count as successful calls.
- **Alternatives.** Composio ([`composio`](../practices/composio.md)), Nango ([`nango`](../practices/nango.md)), or Pipedream ([`pipedream`](../practices/pipedream.md)) when the integration account should not be a Zapier plan. Treat the connected apps as untrusted tool output ([`mcp-server-trust-failures`](../failure-modes/mcp-server-trust-failures.md)).
- **Caveats.** See [`zapier-mcp-token-and-tasks`](../failure-modes/zapier-mcp-token-and-tasks.md).

## Sources

- [Sign up](https://zapier.com/sign-up) — accessed 2026-12-10
- [Zapier MCP quickstart](https://docs.zapier.com/mcp/get-started/quickstart) — accessed 2026-12-10
- [Usage and billing](https://docs.zapier.com/mcp/overview/usage) — accessed 2026-12-10
