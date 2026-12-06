---
id: descope-grace-and-mcp-elevation
title: A Descope free plan stops after a grace, or MCP writes the wrong region
kind: knowledge
tags: [descope, auth, mcp, billing]
status: active
updated: 2026-12-06
when_to_use: Descope login stopped after the free cap, MCP could not see the project, or an agent changed flows after a write elevation
---

## Summary

Descope Free Forever does not bill overages, then may cut the app off after a warning and a grace period. The hosted MCP is regional, starts read-only, and cannot be used from a headless client. The plan cards and the pricing FAQ do not agree on Pro’s included users. Read Descope ([`descope`](../practices/descope.md)) before an agent manages a project.

## Notes

- **Free is a cap, not a meter.** The Free card says no overages and that an upgrade is required past 7,500 monthly active users, 10 active tenants, or 3 SSO connections. The FAQ says the app is not stopped at the moment the cap is crossed: a warning email and a grace period come first, and access may end after that. The grace length is not printed. SMS and voice that use Descope’s connector stop at 100 deliveries in the month. That block is immediate for those channels. Email through Descope is capped per day (1,000 on Free).
- **Do not take the FAQ’s Pro example as the included count.** The Pro card includes 10,000 monthly active users and then charges overages. The FAQ example says Pro includes 7,500 and that 500 more at $0.05 is $25. 7,500 is the Free card. The comparison grid also marks paid-card features as included on Free. Plan the included counts and the feature gates against the plan cards.
- **The MCP host is the region.** US, EU, UK, Sydney, Singapore, Canada, and São Paulo are different URLs. A company in one region does not appear on another host. Private cloud has no public MCP URL unless support turns it on. There is no client-credentials login. A job without a browser cannot connect.
- **Read-only until elevation, then the write tools are live.** Searching users and reading flows works immediately. Creating a project, importing a flow, creating an access key, or editing users needs elevation. The window closes by itself, and the page does not say how long it stays open. The setup guide tells the agent to reuse a project id already in the app before it calls `CreateProject`. Documentation search does not change the project. Do not paste a management key into the chat.

## Sources

- [Descope pricing](https://www.descope.com/pricing) — accessed 2026-12-06
- [Descope MCP server](https://docs.descope.com/mcp/mcp-server) — accessed 2026-12-06
- [Descope sign-up](https://www.descope.com/sign-up) — accessed 2026-12-06
