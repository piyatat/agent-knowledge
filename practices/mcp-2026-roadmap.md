---
id: mcp-2026-roadmap
title: MCP 2026 roadmap — five priority areas
tags: [mcp, roadmap, identity, transport]
status: active
updated: 2026-12-05
when_to_use: Deciding whether a missing MCP feature shipped in 2026-07-28 or waits for the 2027-03-30 release
---

## Summary

The MCP roadmap page was last updated **2026-11-16**. It is direction, not a ship date. The next specification release is targeted for **2027-03-30**, which replaces the earlier December 2026 target. SEPs inside five priority areas get expedited review. Do not implement a custom agent-identity scheme, and do not assume DPoP or workload identity are in 2026-07-28. Dates and freeze rules are in [`mcp-release-cycle`](../practices/mcp-release-cycle.md).

## Notes

- **Already in 2026-07-28**, from the changelog rather than the roadmap page: stateless core (SEP-2575 / SEP-2567), required `server/discover`, list caching with `ttlMs` and `cacheScope` (SEP-2549), Tasks as the `io.modelcontextprotocol/tasks` extension (SEP-2663), multi-round-trip requests (SEP-2322), and auth hardening (`iss`, issuer-bound credentials, client ID metadata documents). The roadmap does not list Server Cards.
- **Release mechanics on the roadmap page.** This is the first release on the six-month cycle and uses planning finished in August 2026. Core Maintainer review closes at the soft freeze, 2.5 months before publish. SEP pull requests opened before the cycle stay valid, but before the next formal review each needs a working-group or Core Maintainer sponsor and an entry in the review queue. Proposals already accepted stay accepted and must be Final and merged by the soft freeze to ship. Planning for September 2027 starts in late January 2027.
- **1. Agentic messaging.** Compose Tasks, `subscriptions/listen`, and progress. This period: server-initiated events (channels and webhooks) so clients stop polling, and a composition review of primitives such as Tasks and Triggers. Further Tasks work aims at eventually moving the extension into the core.
- **2. HTTP-native transport.** One binding: Streamable HTTP also over stdio, using HTTP/2 for multiplex. Extend caching with ETags for primitive results, including tool calls. Also in view: shared error handling, capability scoping for tool lists after SEP-2575, and a secure way to pass server configuration.
- **3. Agent identity.** Today’s authorization assumes a person with a browser. This period: finalize DPoP (the working group is forming), and an opinionated agent path via Workload Identity Federation (SEP-1933), the Identity Assertion JWT Authorization Grant used by Enterprise-Managed Authorization, and RFC 8693 token exchange. Human-presence attestation is under discussion, not committed.
- **4. Improved primitives.** One `tools/call` result shape, progressive discovery so catalogs are not dumped up front, and a decision on content annotations (SEP-2200): adopt them or deprecate them. The Core Primitives working group is forming. File uploads continue as their own working group.
- **5. SDK developer experience.** An extension contract (which role binds, what SDKs must implement, how extensions are packaged, auth as its own area) and an experiment that generates a Tier 1 SDK and quickstarts from the spec plus the conformance suite.

## Sources

- [MCP development roadmap](https://modelcontextprotocol.io/development/roadmap) — accessed 2026-12-05
- [MCP 2026-07-28 changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog) — accessed 2026-12-05
