---
id: cockroach-continuum-and-mcp-write
title: A Cockroach cluster billed while idle, or MCP inserted rows
kind: knowledge
tags: [cockroach, sql, billing, mcp]
status: active
updated: 2026-12-04
when_to_use: A CockroachDB bill continued with no queries, the trial cluster was paused or throttled, or an agent wrote through MCP
---

## Summary

A new CockroachDB Cloud organization is on Continuum pricing, which bills provisioned capacity while the cluster is idle and pauses clusters when the trial ends. Older docs still describe Basic request units that scale to zero and a grace period that throttles instead of pausing. The hosted MCP server can insert rows when the login granted write ([`cockroachdb-cloud`](../practices/cockroachdb-cloud.md)).

## Notes

- **Two products share the word Standard.** The pricing page says Continuum applies to organizations getting started or adding deployments on or after 15 September 2026. Continuum Standard is $0.092 per vCPU-hour on AWS us-east-1 (shared) and the feature table’s “from $0.057” is a lower regional floor, not that rate. Mission Critical is $0.162 per vCPU-hour on the same card. Billing follows what you provision and store, not how many queries ran, so an idle cluster still costs money. Scale it down or delete it to stop the compute charge. The docs page for Basic still prices that older plan at $0.20 per million request units and $0.50 per GiB, and request units do scale to zero when nothing runs. A pay-as-you-go Basic organization gets $15 a month (50 million request units and 10 GiB) only after a payment method is on the account. Hitting a Basic storage cap blocks writes. Hitting a request-unit cap disables the cluster until the cap is raised or the month resets. Annual contracts do not get the $15.
- **The trial does not end the same way on every page.** The pricing FAQ: 30 days or $400, whichever first; Standard needs no card and Mission Critical does; clusters are then paused; a payment method within 30 days resumes them; otherwise they are deleted. The free-trial doc still lists credits against Basic, Standard, and Advanced, says only the user’s first organization qualifies, and describes the post-trial grace as throttled (no scale or region changes) with charges during that window billed once a card is added. Clusters are deleted at the end of that grace and cannot be restored. For a signup on or after 15 September 2026, plan against the pricing FAQ. For an organization that already had Basic or Advanced clusters, plan against the free-trial doc and the Basic page.
- **MCP write is a grant, not a separate prompt per statement.** OAuth ends on an Authorize MCP Access modal that can include write. An API key skips that modal; the service account’s roles are the permission, and Cluster Admin can do more than read. Default scope is every cluster that principal can access. `insert_rows`, `create_table`, and `create_database` are published write tools next to `select_query`. Pin `mcp-cluster-id` when the agent must not switch clusters. A call that passes a different cluster id fails. Start on a staging cluster: the guide says the tools run as the signed-in principal.

## Sources

- [CockroachDB Cloud pricing](https://www.cockroachlabs.com/pricing/) — accessed 2026-12-04
- [Try CockroachDB Cloud for free](https://docs.cockroachlabs.com/docs/cockroachcloud/free-trial) — accessed 2026-12-04
- [Plan a CockroachDB Basic cluster](https://docs.cockroachlabs.com/docs/cockroachcloud/plan-your-cluster-basic) — accessed 2026-12-04
- [Connect to the CockroachDB Cloud MCP server](https://docs.cockroachlabs.com/docs/cockroachcloud/connect-to-the-cockroachdb-cloud-mcp-server) — accessed 2026-12-04
