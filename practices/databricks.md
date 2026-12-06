---
id: databricks
title: Databricks — SQL warehouses, Unity Catalog, and a SQL MCP server
kind: service
tags: [databricks, warehouse, sql, mcp]
status: active
updated: 2026-12-06
when_to_use: Querying Unity Catalog with a Databricks SQL warehouse, or letting an agent run that SQL through the Databricks MCP
---

## Summary

**Databricks** is a lakehouse account: SQL warehouses query Unity Catalog tables, and a managed MCP server can run that SQL. Data warehousing starts at $0.22 per DBU. Storage and cloud infrastructure are billed by the cloud provider, not by that DBU rate. Sign-up is `links.get`. The signup page offers a work path and a personal path. The trial docs describe a 14-day express trial that starts from an email, with no dollar amount printed for the credits. Use Databricks when the tables already live there. Use Snowflake ([`snowflake`](../practices/snowflake.md)) or BigQuery ([`google-bigquery`](../practices/google-bigquery.md)) when the warehouse is already in those accounts.

## Notes

- **Trial.** Express setup needs an email, not an existing cloud account, and creates a serverless workspace. Credits last 14 days from the start. The pricing FAQ says the credit amount, if any, is decided after the account is created and that the trial ends when the credits are exhausted. It also says the account is then subscribed to the plan in use and may need a payment method. The express-setup page says you must add a payment method to keep using Databricks, and that notebooks, jobs, and dashboards are deleted 60 days after an unupgraded trial ends. It also says some generated data, for example AI Search indexes, may be deleted as soon as the trial expires. A personal-email trial is capped at one SQL warehouse per workspace and 50 DBUs per hour, with no GPUs. A business email is what the trial page says avoids those limits. Choosing automatic user provisioning lets anyone with the same email domain into the workspace. If a card or an AWS Marketplace subscription is already attached, the free-trial page says the account becomes pay-as-you-go unless compute is terminated and the card is removed before you cancel. Some trial limits can remain after an upgrade. Details: [`databricks-trial-and-mcp-write`](../failure-modes/databricks-trial-and-mcp-write.md).
- **Price.** Data warehousing starts at $0.22 per DBU. Data engineering on the same page starts at $0.15 per DBU, and interactive workloads start at $0.40 per DBU. A DBU is Databricks’ processing unit, not a cloud VM hour. Prices vary by region and cloud. Your own cloud account is billed for compute, storage, and networking even during the trial.
- **SQL MCP.** The current server is `https://<workspace-host>/ai-gateway/mcp-services/system.ai.dbsql` with OAuth scope `ai-gateway`. It is beta. An account admin must enable the Enhanced Unity Gateway preview. If that preview is off, the call returns HTTP 400 and the message says the MCP service is administratively suspended. The older workspace URL `https://<workspace-host>/api/2.0/mcp/sql` (scope `sql`) is still documented as Public Preview and bypasses Unity Gateway tracing, MCP grants, policies, and guardrails. `execute_sql` can write. Writes stop only when `disallow_writes` is true on the `system.ai.dbsql_policy` policy. `execute_sql_read_only` is the read tool. Results are asynchronous: poll `poll_sql_result` until the state leaves `PENDING` or `RUNNING`. Omitting `warehouse_id` lets the server pick a warehouse. Large results are truncated. The page does not print the row cap. The server does not resolve business terms. Natural-language questions belong on Genie One, not on this SQL server. Internal calls to managed SQL MCP servers are limited to 10 per second per workspace.
- **Alternatives.** Snowflake ([`snowflake`](../practices/snowflake.md)) when Cortex tools and a Snowflake account are the system of record. BigQuery ([`google-bigquery`](../practices/google-bigquery.md)) when the tables are already in Google Cloud. ClickHouse Cloud ([`clickhouse-cloud`](../practices/clickhouse-cloud.md)) when the job is columnar event analytics rather than a Unity Catalog lakehouse.

## Sources

- [Databricks sign-up](https://login.databricks.com/signup?l=en-US) — accessed 2026-12-06
- [Sign up for Databricks for free](https://docs.databricks.com/aws/en/getting-started/free-trial) — accessed 2026-12-06
- [Express setup](https://docs.databricks.com/aws/en/getting-started/express-setup) — accessed 2026-12-06
- [Databricks pricing](https://www.databricks.com/product/pricing) — accessed 2026-12-06
- [Databricks SQL MCP server](https://docs.databricks.com/aws/en/agents/mcp-tools/databricks-sql) — accessed 2026-12-06
- [Resource limits](https://docs.databricks.com/aws/en/resources/limits) — accessed 2026-12-06
