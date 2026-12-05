---
id: amazon-dynamodb
title: Amazon DynamoDB — key-value tables on AWS
kind: service
tags: [aws, dynamodb, database, nosql]
status: active
updated: 2026-12-04
when_to_use: Storing key-value or document items on AWS, or choosing DynamoDB instead of a hosted document API
---

## Summary

**Amazon DynamoDB** is AWS’s managed key-value and document database. On-demand capacity is the default: throughput is billed per request, and an idle table is not charged for it. The standing free allowance is 25 write and 25 read capacity units plus 25 GB, and it applies to provisioned Standard tables per Region per payer account, so a default on-demand table does not spend those units. Sign-up is an AWS account (`links.get`). Use DynamoDB for key lookups on AWS; use MongoDB Atlas ([`mongodb-atlas`](../practices/mongodb-atlas.md)) or Firebase ([`firebase`](../practices/firebase.md)) when the agent should query a hosted document API, and Neon ([`neon`](../practices/neon.md)) for Postgres.

## Notes

- **Access.** Create the account at `links.get`. Callers use IAM. There is no hosted DynamoDB data-plane MCP URL. AWS Labs publishes a local MCP server for data-model design: it drafts a model, validates it by creating tables in DynamoDB Local, reads a source database (MySQL, PostgreSQL, SQL Server, or Oracle), converts the model to schema JSON, generates Python data-access code and a CDK app, and estimates cost. That server does not replace the DynamoDB API. The developer guide is `links.docs`.
- **Capacity.** On-demand is the default and the recommended mode. A new on-demand table can sustain up to 4,000 writes per second and 12,000 reads per second, then up to double its previous peak. Traffic that exceeds double the previous peak within 30 minutes can be throttled. The default table quota is 40,000 read request units and 40,000 write request units per second; requests above it are throttled until the quota is raised. You can also set a per-table maximum that throttles on purpose. Switching a table from provisioned to on-demand is limited to four times in a rolling 24 hours. Switching the other way is unrestricted. Provisioned mode has a separate account quota of 80,000 read capacity units and 80,000 write capacity units per Region.
- **Price.** The pricing page’s US East (N. Virginia) on-demand examples use $0.6250 per million writes of a 1 KB item and $0.125 per million strongly consistent reads of a 1 KB item on the Standard class, and $0.25 per GB-month after the first 25 GB. The Standard-IA example on the same page charges every gigabyte at $0.10 and uses $0.780 per million writes and $0.155 per million reads, with no 25 GB waiver in that example. Provisioned Standard capacity in the examples is $0.00065 per write-capacity-unit hour and $0.00013 per read-capacity-unit hour, and the free 25 units of each reduce that bill. Other Regions are not given those same sentences. A write is billed in 1 KB increments and a read in 4 KB increments. Eventually consistent reads are half the read units of a strong read; transactional reads and writes are double. Details: [`dynamodb-ondemand-free-tier-and-size`](../failure-modes/dynamodb-ondemand-free-tier-and-size.md).
- **Free allowance.** Per Region, per payer account, each month, on the Standard class: 25 write capacity units, 25 read capacity units, 25 replicated write capacity units for global tables in two Regions, 25 GB of storage, and 2.5 million DynamoDB Streams read requests. Data transfer out includes 1 GB (15 GB during the first 12 months), aggregated across AWS services. The pricing page also says the AWS Free Tier can add up to $200 of credits for up to 6 months. The same page says this allowance uses provisioned capacity. The on-demand Standard examples still waive the first 25 GB of storage. Plan request units against a provisioned table.
- **Reads and item size.** Eventually consistent is the default for table and index reads. A write that returned HTTP 200 is durable, but an eventually consistent read can still miss it. Strong reads set `ConsistentRead` to true, cost twice an eventual read, and are rejected on a global secondary index or a stream. Global tables default to multi-Region eventual consistency. An item, including attribute names, cannot exceed 400 KB. DynamoDB counts 1 KB as 1,024 bytes. A local secondary index caps each partition-key item collection at 10 GB.
- **Alternatives.** MongoDB Atlas ([`mongodb-atlas`](../practices/mongodb-atlas.md)) or Firebase ([`firebase`](../practices/firebase.md)) for a document store with a remote or local query MCP. Neon ([`neon`](../practices/neon.md)), Supabase ([`supabase`](../practices/supabase.md)), or PlanetScale ([`planetscale`](../practices/planetscale.md)) for Postgres. Amazon S3 ([`amazon-s3`](../practices/amazon-s3.md)) when the objects are larger than a few hundred kilobytes.

## Sources

- [What is Amazon DynamoDB?](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html) — accessed 2026-12-04
- [Amazon DynamoDB pricing](https://aws.amazon.com/dynamodb/pricing/) — accessed 2026-12-04
- [DynamoDB on-demand capacity mode](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html) — accessed 2026-12-04
- [Quotas in Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ServiceQuotas.html) — accessed 2026-12-04
- [Constraints in Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Constraints.html) — accessed 2026-12-04
- [DynamoDB read consistency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html) — accessed 2026-12-04
- [Local secondary indexes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LSI.html) — accessed 2026-12-04
- [Amazon DynamoDB MCP server](https://awslabs.github.io/mcp/servers/dynamodb-mcp-server) — accessed 2026-12-04
- [Amazon DynamoDB](https://aws.amazon.com/dynamodb/) — accessed 2026-12-04
- [AWS account sign-up](https://signup.aws.amazon.com/billing/signup) — accessed 2026-12-04
