---
id: cockroachdb-cloud
title: CockroachDB Cloud — distributed SQL, Continuum pricing, and a write-capable MCP
kind: service
tags: [cockroach, sql, database, mcp]
status: active
updated: 2026-12-04
when_to_use: Hosting multi-region SQL on CockroachDB Cloud, where provisioned compute bills while idle and the MCP can insert rows, instead of a single-node server you run
---

## Summary

**CockroachDB Cloud** is Cockroach Labs’ managed distributed SQL. A new organization since 15 September 2026 is on **Cockroach Continuum**: Standard on shared infrastructure or Mission Critical on dedicated hosts, with a 30-day trial and $400 of credit. The hosted MCP server at `https://cockroachlabs.cloud/mcp` can list schemas and insert rows. Sign-up is `links.get`. A server you run is CockroachDB ([`cockroachdb`](../practices/cockroachdb.md)). Use Neon ([`neon`](../practices/neon.md)) or PlanetScale ([`planetscale`](../practices/planetscale.md)) when you want a single-region Postgres that can idle cheaply. Use Cockroach when the requirement is multi-region SQL.

## Notes

- **Access.** Register at `links.get` with email and a password, or with GitHub, Google, or Microsoft. An organization can also use its own OIDC or SAML sign-in. Cockroach Labs recommends SSO with MFA. The MCP guide is `links.docs`. OAuth is the recommended MCP login: the browser asks for read, write, or both, and a person in several organizations must pick one. A service-account API key is a bearer token. The secret is shown when the account is created. If the key is active there is no second consent step; the key’s cluster roles are the permission. Cluster Admin, Cluster Operator, or Cluster Data Accessor is what the guide requires on the clusters the connection should see.
- **Price, new organizations.** The pricing page applies Continuum to anyone starting or adding deployments on or after 15 September 2026. Standard is shared infrastructure on AWS and GCP, usage-based storage, and a 99.99% SLA. The card’s AWS us-east-1 compute rate is $0.092 per vCPU-hour. A comparison row says Standard starts at $0.057 per vCPU-hour; that is a floor across regions, not the us-east-1 card. Mission Critical is dedicated infrastructure on AWS, GCP, and Azure, provisioned storage (usage-based storage is a single-region preview), and $0.162 per vCPU-hour on the same us-east-1 card, with a 99.999% SLA when the cluster is multi-region. Compute is the vCPUs you provision, metered by the minute, including while the cluster is idle. Data transfer is extra. An edition is fixed on the cluster; moving means a new cluster plus backup and restore. Managed backups keep billing after the cluster is deleted until their retention ends.
- **Trial.** Every new Cloud organization gets 30 days and $400. Standard does not require a card. Mission Critical does, because it uses dedicated infrastructure. The trial ends at 30 days or when the credit is gone. The pricing FAQ then pauses the clusters and gives 30 days to add a payment method before they are deleted. Older Cloud docs still describe Basic, Standard, and Advanced, a throttled grace period, and a $15 monthly Basic allowance. Those names collide with Continuum Standard. Details: [`cockroach-continuum-and-mcp-write`](../failure-modes/cockroach-continuum-and-mcp-write.md).
- **MCP.** The URL is `https://cockroachlabs.cloud/mcp` (a request with no credential returns 401). One connection can see every cluster that principal may access. An `mcp-cluster-id` header pins one cluster, and a tool call that names another cluster id fails. Read tools include `select_query`. Write tools include `create_database`, `create_table`, and `insert_rows`.
- **Alternatives.** Neon ([`neon`](../practices/neon.md)) when the database should suspend at idle. PlanetScale ([`planetscale`](../practices/planetscale.md)) for hosted Postgres or Vitess with branch databases. MongoDB Atlas ([`mongodb-atlas`](../practices/mongodb-atlas.md)) when the data is documents.

## Sources

- [CockroachDB Cloud pricing](https://www.cockroachlabs.com/pricing/) — accessed 2026-12-04
- [Create a CockroachDB Cloud account](https://docs.cockroachlabs.com/docs/cockroachcloud/create-an-account) — accessed 2026-12-04
- [Try CockroachDB Cloud for free](https://docs.cockroachlabs.com/docs/cockroachcloud/free-trial) — accessed 2026-12-04
- [Plan a CockroachDB Basic cluster](https://docs.cockroachlabs.com/docs/cockroachcloud/plan-your-cluster-basic) — accessed 2026-12-04
- [Connect to the CockroachDB Cloud MCP server](https://docs.cockroachlabs.com/docs/cockroachcloud/connect-to-the-cockroachdb-cloud-mcp-server) — accessed 2026-12-04
- [CockroachDB Cloud sign-up](https://cockroachlabs.cloud/signup) — accessed 2026-12-04
- [Cockroach Labs](https://www.cockroachlabs.com/) — accessed 2026-12-04
