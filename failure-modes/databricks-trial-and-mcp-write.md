---
id: databricks-trial-and-mcp-write
title: A Databricks trial ends the workspace, or SQL MCP writes without a warehouse pin
kind: knowledge
tags: [databricks, warehouse, mcp, billing]
status: active
updated: 2026-12-06
when_to_use: A Databricks trial suspended or deleted notebooks, SQL MCP returned administratively suspended, or an agent wrote through execute_sql
---

## Summary

A Databricks express trial does not print a credit amount, deletes workspace assets 60 days after an unupgraded trial ends, and the SQL MCP server writes unless a policy turns writes off. The beta gateway URL fails closed until a preview is enabled. Read Databricks ([`databricks`](../practices/databricks.md)) before pointing an agent at a warehouse.

## Notes

- **Three pages describe the end of the trial differently.** Express setup says credits last 14 days, a payment method is required to continue, and notebooks, jobs, and dashboards are deleted 60 days after an unupgraded trial ends. Some generated data may be deleted as soon as the trial expires. The pricing FAQ says that at the end of the trial you are subscribed to the plan you were using and may need a payment method. The free-trial page says a Marketplace subscription or a card on file converts the account to pay-as-you-go when credits run out, unless compute is terminated and the card is removed first. Plan an express trial with no card against the express-setup page. Plan a trial that already has a card or Marketplace billing against the cancel steps.
- **Personal-email caps.** A trial created with a personal email is limited to one SQL warehouse per workspace, 50 DBUs per hour, and no GPUs. The trial page says a business email avoids those limits. Automatic user provisioning grants the whole professional email domain access to the workspace.
- **The beta SQL MCP is off until a preview is enabled.** `system.ai.dbsql` returns HTTP 400 and says the MCP service is administratively suspended until an account admin enables Enhanced Unity Gateway. The workspace path `/api/2.0/mcp/sql` still runs, and it bypasses Unity Gateway tracing, MCP grants, policies, and guardrails. New integrations are told to use `system.ai.dbsql`.
- **Writes are the default, and the warehouse may be chosen for you.** `execute_sql` runs statements that write. Read-only behavior is `disallow_writes` set true on `system.ai.dbsql_policy`, or the separate `execute_sql_read_only` tool. A call with no `warehouse_id` uses a warehouse the server selects. The statement is not finished when the first response says `PENDING` or `RUNNING`. Poll `poll_sql_result`. `FAILED` and `CANCELED` are terminal. Internal SQL MCP traffic is capped at 10 queries per second per workspace. The tool does not apply Genie business terms, and large results are truncated with no row count printed on the page.

## Sources

- [Sign up for Databricks for free](https://docs.databricks.com/aws/en/getting-started/free-trial) — accessed 2026-12-06
- [Express setup](https://docs.databricks.com/aws/en/getting-started/express-setup) — accessed 2026-12-06
- [Databricks pricing](https://www.databricks.com/product/pricing) — accessed 2026-12-06
- [Databricks SQL MCP server](https://docs.databricks.com/aws/en/agents/mcp-tools/databricks-sql) — accessed 2026-12-06
- [Resource limits](https://docs.databricks.com/aws/en/resources/limits) — accessed 2026-12-06
