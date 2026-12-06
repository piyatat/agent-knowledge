---
id: descope
title: Descope — visual sign-in flows and a regional project MCP
kind: service
tags: [descope, auth, mcp, identity]
status: active
updated: 2026-12-06
when_to_use: Adding drag-and-drop sign-in with a free plan that does not bill overages, or managing one Descope project from an agent
---

## Summary

**Descope** is a hosted auth product: visual flows for sign-in, plus tenants, SSO, and a management MCP. Free Forever is $0 with hard caps and no overage charge. Pro starts at $249 per month billed annually and does bill overages. The hosted MCP starts read-only, needs a browser sign-in, and uses a regional URL. Sign-up is `links.get`. Use Descope when the login screens should be edited as flows. Use Clerk ([`clerk`](../practices/clerk.md)) or Auth0 ([`auth0`](../practices/auth0.md)) when that vendor’s workspace is already the system of record.

## Notes

- **Free Forever.** The plan card is $0, no overages, and an upgrade is required to pass the caps: 7,500 monthly active users, 10 monthly active tenants, 3 SSO connections, 1 federated OIDC app, 5 test users, 10,000 machine-to-machine exchanges, 2,000 monthly active consents, and 2,000 monthly active tokens. A monthly active user is someone who signs up or signs in that month. A tenant is active when it has at least two users and one of them logs in. The FAQ says crossing the free MAU or tenant cap sends a warning and a grace period, and that access may stop after the grace. It does not print the grace length. SMS and voice through Descope’s own connector stop at 100 deliveries a month on every column of the comparison table. Email through Descope is 1,000 a day on Free and 10,000 a day on the paid columns. Your own connector is listed as unlimited.
- **Paid cards versus the grid and the FAQ.** The Pro card starts at $249 per month, billed annually, with 10,000 MAU included, then overages. Growth starts at $799 per month with 25,000 MAU. The FAQ’s overage example calls a Pro plan’s included MAU 7,500, which is the Free card’s number, and prices 500 extra MAU at $0.05 each ($25). Plan included counts against the plan cards. The in-depth comparison marks several items Included on Free that the Pro card lists as additions (custom domain, Google One Tap, SOC 2 reports). Plan feature gates against the plan cards. A monthly active consent is one user consenting to any scope on one resource in a month, which is how Descope meters MCP authentication on an app you protect. A monthly active token is an outbound connection token used at least once that month.
- **Hosted MCP.** US is `https://mcp.descope.com`. EU, UK, Sydney, Singapore, Canada, and São Paulo each have their own host on the MCP page. A private-cloud deployment has no public regional URL unless support enables it. Sign-in is a browser OAuth flow, or Cross-App Access if the company configured it. Client credentials are not accepted, so a CI job with no browser cannot connect. The session starts read-only. Writes need an explicit elevation, and the write window closes on its own. The page does not print how long that window lasts. The agent should select an existing project before it creates one. `CreateProject`, flow import, and `CreateAccessKey` are writes. Documentation tools do not change the project. A management key does not belong in the chat. Details: [`descope-grace-and-mcp-elevation`](../failure-modes/descope-grace-and-mcp-elevation.md).
- **Alternatives.** Clerk ([`clerk`](../practices/clerk.md)) for organizations and a Clerk workspace MCP. Auth0 ([`auth0`](../practices/auth0.md)) for an Auth0 tenant. Stytch ([`stytch`](../practices/stytch.md)) when test and live hosts must stay separate. WorkOS ([`workos`](../practices/workos.md)) when the job is enterprise SSO in front of an app you already run.

## Sources

- [Descope sign-up](https://www.descope.com/sign-up) — accessed 2026-12-06
- [Descope pricing](https://www.descope.com/pricing) — accessed 2026-12-06
- [Descope MCP server](https://docs.descope.com/mcp/mcp-server) — accessed 2026-12-06
