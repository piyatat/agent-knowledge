---
id: elastic-trial-and-mcp-write
title: An Elastic trial suspended the project, or MCP called a mutating API
kind: knowledge
tags: [elastic, elasticsearch, billing, mcp]
status: active
updated: 2026-12-04
when_to_use: An Elastic Cloud trial stopped the project, search billed while idle, or an agent called a write API
---

## Summary

An Elastic Cloud organization trial lasts 14 days, then suspends the deployment and Serverless projects. Data is deleted 30 days after expiry if you do not subscribe. Adding a card ends the trial immediately. Serverless search compute keeps billing at a reduced rate while idle, and Agent Builder’s `execute_api` tool can change or delete data when the call is confirmed or pre-approved ([`elastic-cloud`](../practices/elastic-cloud.md)).

## Notes

- **The trial clock and the card.** The organization page starts the 14 days when the organization is created: one hosted deployment and three Serverless projects. The hosted page says the trial starts when a cluster is created. A cluster made late in the organization trial does not get its own 14 days if you follow the organization page. Putting a credit card on the account converts the trial at that moment and bills from then, including usage until you delete the deployment. Trial LLM token caps can remain for up to 24 hours after the upgrade. Trial Elasticsearch Serverless also caps Search Power at 100, so a workload that needs more memory or compute can fail before the 14 days are over.
- **Suspended, then deleted.** At expiry the deployment and projects are suspended until you subscribe. Subscribing within 30 days resumes them and the ingested data. After those 30 days the deployment, the Serverless projects, and the ingested data are permanently deleted. A marketplace upgrade can preserve them only while that retention window is still open.
- **Idle search still costs, and ingest is larger than the file.** Search VCUs stay provisioned so the project stays queryable. Active search bills the resources used; idle search bills a lower rate based on the searchable data size and Search Power. Performant is the default. On-demand lowers the baseline and allows more variable latency. Ingest VCUs do scale to zero. The meter for ingest and retention is the uncompressed, normalized, enriched volume, not the compressed size you uploaded. The published VCU and storage figures are “as low as” floors (ingest $0.14, search $0.09, storage $0.047 per GB-month on the Elasticsearch Serverless page).
- **MCP is not query-only.** The server is `{KIBANA_URL}/api/agent_builder/mcp`. An OAuth client works only with the URL shown in that client’s details, and only on Serverless. Leave it unused for 30 days or more and the person has to connect again. An API key is one shared identity with the permissions captured when the key was created. `execute_api` is on every agent, hidden from the Tools page, and still there if Elastic capabilities are turned off. It uses the caller’s privileges. A mutating or deleting operation asks for confirmation unless that operation is on the agent’s Auto-approved APIs list. Unattended runs decline it unless it was approved in advance. The tools reference marks some chat-only tools, including most cases tools, as unavailable through MCP. It does not mark `execute_api` that way. Stack releases 9.2 through 9.5 exclude no built-in tools. Workflow tools can run a workflow. One Agent Builder execution on Elasticsearch Serverless is a completed round; each extra 50,000 input tokens counts as another, after 1,000 included executions. A round that errors with no response is free. The managed LLM is a separate meter at $4.50 per million input tokens and $21 per million output tokens.

## Sources

- [Sign up](https://www.elastic.co/docs/deploy-manage/deploy/elastic-cloud/create-an-organization) — accessed 2026-12-04
- [Elastic Cloud Hosted](https://www.elastic.co/docs/deploy-manage/deploy/elastic-cloud/cloud-hosted) — accessed 2026-12-04
- [Elastic Cloud registration](https://cloud.elastic.co/registration) — accessed 2026-12-04
- [Add your billing details](https://www.elastic.co/docs/deploy-manage/cloud-organization/billing/add-billing-details) — accessed 2026-12-04
- [Billing FAQ](https://www.elastic.co/docs/deploy-manage/cloud-organization/billing/billing-faq) — accessed 2026-12-04
- [Elasticsearch Serverless pricing](https://www.elastic.co/pricing/serverless-search) — accessed 2026-12-04
- [Elastic Agent Builder MCP server](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/mcp-server) — accessed 2026-12-04
- [Elastic Agent Builder built-in tools reference](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/tools/builtin-tools-reference) — accessed 2026-12-04
