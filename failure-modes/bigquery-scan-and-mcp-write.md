---
id: bigquery-scan-and-mcp-write
title: A small BigQuery query scanned a full column, or MCP changed the table
kind: knowledge
tags: [bigquery, gcp, billing, mcp]
status: active
updated: 2026-12-04
when_to_use: A small BigQuery query scanned far more than the rows returned, the sandbox rejected DML, or MCP changed a table
---

## Summary

BigQuery on-demand billing follows bytes scanned, not rows returned. A query has a 10 MB minimum per referenced table, a `LIMIT` does not reduce it, and the remote MCP tool `execute_sql` can run DML and DDL. The sandbox’s 10 GiB is a lifetime cap that deletes do not refill, which is a different rule from the monthly free tier ([`google-bigquery`](../practices/google-bigquery.md)).

## Notes

- **A lookup still has a floor.** On-demand charges the columns the query reads, rounded up to the next megabyte, at least 10 MB for the query and 10 MB again for each table it names. `LIMIT 10` does not change that. `SELECT *` reads every column. A query that returns an error, or a result served from cache, is not charged. Canceling a job that already started can cost as much as finishing it. The first 1 TiB each month is free for the whole billing account, then $6.25 per TiB. The product FAQ’s “10 GB” and “1 TB” are the same allowance; plan against the pricing page’s GiB and TiB.
- **The sandbox is not the monthly free tier.** Without a billing account, storage is a lifetime 10 GiB and is not returned when rows are deleted. Tables, views, and partitions expire after 60 days. Streaming, DML, continuous queries, Data Transfer Service, and edition-only features fail with `billingNotEnabled`. The product FAQ says the sandbox stays inside the free tier and does not restate the lifetime cap or the 60-day expiry. After you attach billing, the monthly 10 GiB storage free tier applies, and the product page says that free tier is not drawn from the $300 of new-customer credits.
- **MCP can write, and it cuts queries off.** The endpoint `https://bigquery.googleapis.com/mcp` uses the `bigquery` OAuth scope, which the docs describe as view and manage. `execute_sql` is the tool that is not read-only: DML, DDL, and Python UDFs run. `execute_sql_readonly` refuses those and refuses Graph Query Language. Both tools cancel work still running at three minutes and return at most 3,000 rows, so a console query can succeed after the same SQL from MCP has been canceled. A canceled job can still be billed. Drive external tables are unsupported. The server adds no extra rate limit; `jobs.query` quotas still apply. A deny policy is what removes `execute_sql`. List the jobs tagged `goog-mcp-server:true` when the scan came from an agent.
- **Reservations do not replace every meter.** Slot reservations bill at least one minute unless that reservation uses fluid scaling, and they do not cover storage or streaming inserts. REST streaming inserts bill $0.01 per 200 MiB and count each successful row as at least 1 KB. Editing any row in a long-term partition (unchanged for 90 days, about half price) makes that partition active again.

## Sources

- [BigQuery pricing](https://cloud.google.com/bigquery/pricing) — accessed 2026-12-04
- [BigQuery](https://cloud.google.com/bigquery) — accessed 2026-12-04
- [Try BigQuery using the sandbox](https://cloud.google.com/bigquery/docs/sandbox) — accessed 2026-12-04
- [Use the BigQuery MCP server](https://docs.cloud.google.com/bigquery/docs/use-bigquery-mcp) — accessed 2026-12-04
