---
id: google-bigquery
title: Google BigQuery — warehouse SQL, with a remote MCP server that can write
kind: service
tags: [bigquery, gcp, warehouse, mcp]
status: active
updated: 2026-12-04
when_to_use: Querying warehouse tables that already live in Google Cloud, or letting an agent run BigQuery SQL
---

## Summary

**BigQuery** is Google Cloud’s warehouse. On-demand queries bill the bytes scanned: the first 1 TiB each month is free per billing account, then $6.25 per TiB. The first 10 GiB of storage each month is free. A project with no billing account uses the sandbox, which is not the same cap. The remote MCP server at `https://bigquery.googleapis.com/mcp` lists datasets and runs SQL. `execute_sql` can change data; `execute_sql_readonly` cannot. The product page’s sign-up link is `links.get`. Use BigQuery when the tables are already in Google Cloud. Use Snowflake ([`snowflake`](../practices/snowflake.md)) or ClickHouse Cloud ([`clickhouse-cloud`](../practices/clickhouse-cloud.md)) when they are not.

## Notes

- **Access.** The BigQuery page links new customers to `links.get`. The sandbox needs a Google account and no card: open `https://console.cloud.google.com/bigquery` and create a project. The remote MCP server is on when the BigQuery API is on, which new projects enable automatically. Callers use Google OAuth. The scope `https://www.googleapis.com/auth/bigquery` is view and manage, not read-only. The docs ask for `roles/mcp.toolUser`, `roles/bigquery.jobUser`, and `roles/bigquery.dataViewer` to call tools and query. A separate identity for the agent is what the docs recommend. `tools/list` does not require authentication. Jobs started through MCP are tagged `goog-mcp-server:true`.
- **Sandbox versus free tier versus credits.** The product page gives every customer 10 GiB of storage and up to 1 TiB of on-demand queries a month, and says that allowance is not charged against the $300 of credits new customers get. The same FAQ also prints “10 GB” and “1 TB.” Plan the units against the pricing page (GiB and TiB). The sandbox doc is stricter: storage is a lifetime 10 GiB and is not returned when you delete data; every table, view, and partition expires after 60 days; streaming, DML, continuous queries, Data Transfer Service, and edition-only features return `billingNotEnabled`. The product FAQ says the sandbox stays inside the free tier and does not restate those limits. Plan a sandbox against the sandbox doc.
- **What MCP runs.** `execute_sql` is the only tool the MCP page says is not read-only. It can run DML, DDL, and Python UDFs. `execute_sql_readonly` refuses those and also refuses Graph Query Language. Both tools cancel a query still running after three minutes, return at most 3,000 rows, and cannot query Google Drive external tables. A deny policy can block `execute_sql`. The server has no quota of its own; the underlying `jobs.query` quotas still apply. The local MCP server and the `run_bq_command` tool on the Google Cloud CLI MCP server are different processes.
- **Query price.** On-demand is the default and is shared by the billing account, not by the project. You pay for the columns you read. A `LIMIT` does not shrink that. Charges round up to the next MB, with a minimum of 10 MB per table the query references and 10 MB per query. A query that errors, or one served from cache, is not charged. Canceling a running job can still cost as much as letting it finish. The querier pays for shared data; the owner does not. On-demand projects generally get up to 2,000 concurrent slots, shared by every query in the project, with temporary bursts and with fewer slots when the location is busy. Capacity reservations (Standard, Enterprise, Enterprise Plus) bill slot-hours instead, with a one-minute minimum unless that reservation opts into fluid scaling. Reservations do not cover storage or streaming inserts. Details: [`bigquery-scan-and-mcp-write`](../failure-modes/bigquery-scan-and-mcp-write.md).
- **Storage and loads.** Active logical storage on the pricing table is $0.000031507 per GiB-hour. The product page prints logical storage “starting at $0.01 per GiB” and physical “starting at $0.02 per GiB.” A table or partition that is not modified for 90 days moves to long-term storage at about half the price, and editing that partition starts the 90 days again. Batch load jobs on the shared pool are free of a per-byte load charge. Storage Write API REST streaming is $0.01 per 200 MiB of successfully inserted rows, with a 1 KB minimum per row. The gRPC Storage Write API includes the first 2 TiB a month, then $0.025 per GiB. Plan the scan and the hourly storage rate against the pricing page.
- **Alternatives.** Snowflake ([`snowflake`](../practices/snowflake.md)) when the warehouse, the roles, and the MCP server should stay in one Snowflake account. ClickHouse Cloud ([`clickhouse-cloud`](../practices/clickhouse-cloud.md)) or Tinybird ([`tinybird`](../practices/tinybird.md)) for columnar queries outside Google Cloud. Airbyte ([`airbyte`](../practices/airbyte.md)) when the job is loading data in rather than scanning it. Pub/Sub ([`google-cloud-pubsub`](../practices/google-cloud-pubsub.md)) when the job is to fan a message out, including into a BigQuery subscription, rather than to query a table.

## Sources

- [BigQuery](https://cloud.google.com/bigquery) — accessed 2026-12-04
- [BigQuery pricing](https://cloud.google.com/bigquery/pricing) — accessed 2026-12-04
- [Try BigQuery using the sandbox](https://cloud.google.com/bigquery/docs/sandbox) — accessed 2026-12-04
- [Use the BigQuery MCP server](https://docs.cloud.google.com/bigquery/docs/use-bigquery-mcp) — accessed 2026-12-04
- [Google Cloud free trial and free tier](https://cloud.google.com/free) — accessed 2026-12-04
- [BigQuery free-trial sign-up](https://console.cloud.google.com/freetrial?redirectPath=/bigquery) — accessed 2026-12-04
