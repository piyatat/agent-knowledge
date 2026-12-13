---
id: elastic-cloud
title: Elastic Cloud — hosted Elasticsearch, with an Agent Builder MCP server
kind: service
tags: [elastic, elasticsearch, search, mcp]
status: active
updated: 2026-12-04
when_to_use: Searching or storing data in hosted Elasticsearch, or letting an agent query an Elastic project
---

## Summary

**Elastic Cloud** hosts Elasticsearch as a deployment or as Serverless projects for search, vectors, observability, and security. A new organization starts a 14-day trial. When it ends, projects are suspended and then deleted after 30 days if you do not subscribe. Serverless bills ingest, search, machine learning, storage, and egress separately, and search compute keeps a baseline while you are idle. Agent Builder exposes an MCP server on the project’s Kibana URL. `execute_api` can call mutating Elasticsearch and Kibana APIs. Sign-up is `links.get`. Use Elastic when the data is already Elasticsearch. Use Algolia ([`algolia`](../practices/algolia.md)), Typesense Cloud ([`typesense-cloud`](../practices/typesense-cloud.md)), or Meilisearch Cloud ([`meilisearch-cloud`](../practices/meilisearch-cloud.md)) for a catalog search product. OpenSearch ([`opensearch`](../practices/opensearch.md)) is the Apache-2.0 engine you run yourself.

## Notes

- **Access.** Create the organization at `links.get` (email, Google, or Microsoft). The organization page says that starts a 14-day trial: one hosted deployment and three Serverless projects. The hosted page says the trial starts when a cluster is created. Plan the 14 days from the organization page, and do not assume a cluster created on day 13 gets a fresh 14. Adding a card converts the trial and starts billing from that moment; the billing FAQ says to add it at the end if you want the free days. The Elasticsearch Service signup page says the direct trial needs no card. After expiry the deployment and projects are suspended. Subscribing within 30 days resumes them and the data. After 30 days the deployment, the projects, and the ingested data are deleted. Trial hosted nodes are 4 GB RAM per availability zone, up to two zones. Trial Elasticsearch Serverless caps Search Power at 100. LLM token limits stay restricted for up to 24 hours after you upgrade.
- **Serverless price.** The Elasticsearch Serverless page prints floors, not a single rate: ingest as low as $0.14 per VCU-hour, search $0.09, machine learning $0.07, storage $0.047 per GB-month, egress $0.05 per GB. A VCU is 1 GB of RAM. Those compute and storage floors took effect on 1 December 2024. Ingest and retention are metered on uncompressed, normalized, enriched volume, which is larger than the bytes on the wire. Vector profiles include 50 GB of egress. Search Power defaults to Performant. A baseline of search VCUs stays up so the first query after idle is not a cold start; idle search is billed at a reduced rate tied to the searchable data and the Search Power setting. On-demand lowers that baseline and makes latency more variable. Ingest VCUs scale to zero when nothing is indexing. The managed LLM used by AI Playground, Agent Builder, and AI Assistant is $4.50 per million input tokens and $21 per million output tokens. Support above the included Standard level is a percentage of consumption chosen at signup: Gold 5%, Platinum 10%, Enterprise 15%.
- **Agent Builder and MCP.** The server is `{KIBANA_URL}/api/agent_builder/mcp`, or `/s/{SPACE_ID}/api/agent_builder/mcp` in another space. For OAuth, use the URL shown on the OAuth client. Building a different space’s URL fails. OAuth is Serverless only. Tokens refresh until revoked, and a connection unused for 30 days or more has to be made again. An API key works on Stack and Serverless, is one shared identity, and keeps the permissions it had when it was created until it expires or is revoked. Stack MCP is preview in 9.2; Serverless MCP is generally available. In 9.2 through 9.5 the server does not drop built-in tools. On current Serverless it omits tools that only chat can render; the tools reference marks those, including most cases tools.
- **What an agent can change.** HTTP API tools are on every agent, do not appear on the Tools page, and stay when Elastic capabilities are turned off. `execute_api` calls an Elasticsearch or Kibana operation with the current user or API key. If that operation can change or delete data, the tool asks for confirmation unless the agent’s Auto-approved APIs list includes it. A run with nobody to answer, such as a workflow `ai.agent` step or a subagent, declines those operations unless they were approved ahead of time. Workflow tools can also execute a saved or inline workflow. Agent Builder on Elasticsearch Serverless includes 1,000 executions, then as low as $0.025. One execution is a completed round. Each further 50,000 input tokens is another execution. A round that errors and returns nothing is not metered. Those Agent Builder and Workflow prices (10,000 workflow executions, then as low as $0.0108) took effect on 1 May 2026. Details: [`elastic-trial-and-mcp-write`](../failure-modes/elastic-trial-and-mcp-write.md).
- **Alternatives.** Algolia ([`algolia`](../practices/algolia.md)) when the job is keyword search over a product or content catalog and the MCP must stay read-only. Typesense Cloud ([`typesense-cloud`](../practices/typesense-cloud.md)) or Meilisearch Cloud ([`meilisearch-cloud`](../practices/meilisearch-cloud.md)) for a dedicated search cluster. OpenSearch ([`opensearch`](../practices/opensearch.md)) when the engine should be Apache-2.0 on hosts you run.

## Sources

- [Sign up](https://www.elastic.co/docs/deploy-manage/deploy/elastic-cloud/create-an-organization) — accessed 2026-12-04
- [Elastic Cloud Hosted](https://www.elastic.co/docs/deploy-manage/deploy/elastic-cloud/cloud-hosted) — accessed 2026-12-04
- [Elastic Cloud registration](https://cloud.elastic.co/registration) — accessed 2026-12-04
- [Elasticsearch Service signup](https://www.elastic.co/cloud/elasticsearch-service/signup) — accessed 2026-12-04
- [Add your billing details](https://www.elastic.co/docs/deploy-manage/cloud-organization/billing/add-billing-details) — accessed 2026-12-04
- [Billing FAQ](https://www.elastic.co/docs/deploy-manage/cloud-organization/billing/billing-faq) — accessed 2026-12-04
- [Elasticsearch Serverless pricing](https://www.elastic.co/pricing/serverless-search) — accessed 2026-12-04
- [Elastic Agent Builder MCP server](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/mcp-server) — accessed 2026-12-04
- [Elastic Agent Builder built-in tools reference](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/tools/builtin-tools-reference) — accessed 2026-12-04
- [Elastic Cloud](https://www.elastic.co/cloud) — accessed 2026-12-04
