---
id: gel
title: Gel Cloud — managed database from EdgeDB Inc.
kind: service
tags: [gel, edgedb, database, cloud]
status: active
updated: 2026-12-08
when_to_use: Hosting a managed Gel database, the EdgeDB Inc. product, on a small free tier instead of serverless SQL Postgres
---

## Summary

**Gel Cloud** is the managed database from Gel Data Inc., formerly EdgeDB Inc. The console is `https://cloud.geldata.com` (title Gel Cloud on 2026-12-08). Apps connect with a secret key and an instance name of the form `org/name`. It is not Neon ([`neon`](../practices/neon.md)), which is serverless Postgres that branches and suspends. A restore onto a database that already has data, or a missing secret key, is [`gel-restore-and-secret-key`](../failure-modes/gel-restore-and-secret-key.md).

## Notes

- **Plans, aws-us-east-2, read 2026-12-08.** Free is **$0**: 1/4 compute unit (1/2 GiB RAM, 1/16 vCPU), up to **1 GB** of disk, encryption at rest, community support. Pro **starts at $19.50 per month** for 1/2 compute unit (1 GiB RAM, 1/8 vCPU), **10 GiB** of storage then **$0.50 per GiB**, **100 GiB** of transfer then **$0.10 per GiB**, unlimited reads and writes, and email support. Enterprise is custom, including a deploy in your own AWS account. The pricing page says every listed price is for **aws-us-east-2**.
- **Connect.** The cloud docs say to create a secret key in the UI or with the CLI, then set `GEL_SECRET_KEY` and `GEL_INSTANCE` to `org/name`. `gel cloud login` opens a browser and signs in with GitHub. Creating an instance from the CLI uses that same `org/name`. The GUI path is Create new instance on the console. Client libraries reconnect, retry read-only queries, and use serializable transactions. TLS is required. The cloud marketing page says Auth (OAuth, email, magic links, passkeys) ships in open-source Gel and works on Cloud. This note does not repeat the CLI lines.
- **Restore.** `gel restore` in the cloud docs works only onto an **empty** database. `gel dump` is the full backup the same page shows. Upgrades are `gel instance upgrade` to a target version.
- **Peers.** Neon or Supabase when the app speaks SQL Postgres and you want branches. PlanetScale when you want that vendor's hosted Postgres.

## Sources

- [Gel Cloud console](https://cloud.geldata.com/) — accessed 2026-12-08
- [Gel Cloud](https://www.geldata.com/cloud) — accessed 2026-12-08
- [Gel pricing](https://www.geldata.com/pricing) — accessed 2026-12-08
- [Using Gel Cloud](https://docs.geldata.com/cloud) — accessed 2026-12-08
