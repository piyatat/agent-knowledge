---
id: dynamodb-ondemand-free-tier-and-size
title: A DynamoDB table missed the free units, or a write was rejected or stale
kind: knowledge
tags: [aws, dynamodb, billing, limits]
status: active
updated: 2026-12-04
when_to_use: A new DynamoDB table was billed immediately, a put was rejected, or a read missed a write that just succeeded
---

## Summary

A default DynamoDB table is on-demand, so it does not consume the 25 write and 25 read capacity units in the free allowance. Those units apply to provisioned Standard tables. An item over 400 KB is rejected, a local secondary index stops accepting growth at 10 GB for one partition key, and an eventually consistent read can miss a write that already returned HTTP 200 ([`amazon-dynamodb`](../practices/amazon-dynamodb.md)).

## Notes

- **The free units are provisioned.** The pricing page says the allowance uses provisioned capacity and the Standard table class: 25 write capacity units and 25 read capacity units per Region per payer account, plus 25 GB, 2.5 million stream reads, and 25 replicated write units for a two-Region global table. On-demand Standard examples still waive the first 25 GB at $0.25 per GB after that, in US East (N. Virginia). The Standard-IA example charges the whole 1.2 TB at $0.10 per GB and does not apply that waiver. Its request rates in that example are $0.780 per million 1 KB writes and $0.155 per million 1 KB strong reads, versus $0.6250 and $0.125 on Standard. Provisioned capacity is billed every hour it is allocated, including when the table is idle. On-demand throughput is not billed at zero traffic. Storage above the waiver still is.
- **Size rounds up and then stops.** Attribute names count toward the 400 KB item limit, using 1 KB = 1,024 bytes. Writes consume one write request unit per 1 KB, or two for a transaction. Reads consume one unit per 4 KB for a strong read, half a unit for an eventual read, and two for a transactional read. A 10 KB strong read is 3 units; the same eventual read is 1.5. A global secondary index write is billed again. `ConsistentRead` true on a global secondary index returns `ValidationException`. Streams are always eventually consistent.
- **On-demand still throttles.** New tables are documented at up to 4,000 writes per second and 12,000 reads per second, then up to twice the previous peak. Crossing twice that peak inside 30 minutes can throttle. The default per-table quota is 40,000 read request units and 40,000 write request units per second. A configured maximum throughput throttles on purpose. You can leave on-demand for provisioned at any time, and return at most four times per 24 hours.
- **One hot partition key with a local secondary index.** Item collections are capped at 10 GB only when the table has a local secondary index. Past that, `ItemCollectionSizeLimitExceededException` refuses writes that grow the collection. Tables without a local secondary index, and global secondary indexes, do not have this cap. The local design MCP validates against DynamoDB Local, not the production table. Pointing its source-database analyzer at MySQL, PostgreSQL, SQL Server, or Oracle reads that database.

## Sources

- [Amazon DynamoDB pricing](https://aws.amazon.com/dynamodb/pricing/) — accessed 2026-12-04
- [DynamoDB on-demand capacity mode](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html) — accessed 2026-12-04
- [Quotas in Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ServiceQuotas.html) — accessed 2026-12-04
- [Constraints in Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Constraints.html) — accessed 2026-12-04
- [DynamoDB read consistency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html) — accessed 2026-12-04
- [Scan](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_Scan.html) — accessed 2026-12-04
- [Local secondary indexes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LSI.html) — accessed 2026-12-04
- [Amazon DynamoDB MCP server](https://awslabs.github.io/mcp/servers/dynamodb-mcp-server) — accessed 2026-12-04
