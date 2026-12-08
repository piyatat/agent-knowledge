---
id: gel-restore-and-secret-key
title: Gel restore refused a database that already had data
tags: [gel, database, backup, auth]
kind: knowledge
status: active
updated: 2026-12-08
when_to_use: A Gel Cloud restore failed, or the app cannot connect because the secret key or instance name is wrong
---

## Summary

Gel Cloud ([`gel`](../practices/gel.md)) restores only into an empty database, and the cloud docs connect the app with a secret key plus an `org/name` instance, not with a Postgres URL.

## Notes

- **Restore.** The cloud docs say restoring works only to an empty database. A dump of an instance that already has schema or rows will not load over that data. The documented backup is a full dump to a local directory.
- **Credentials.** Production needs `GEL_SECRET_KEY` from the instance's secret-key pane or the CLI, and `GEL_INSTANCE` set to `org/name`. CLI login is GitHub through the browser. A SQL connection string from another host does not substitute for those two variables on the pages that describe Cloud.
- **Free disk.** The free tier is 1 GB of disk and a quarter compute unit. Pro includes 10 GiB and then $0.50 per GiB, and 100 GiB of transfer and then $0.10 per GiB, on the aws-us-east-2 prices.

## Sources

- [Using Gel Cloud](https://docs.geldata.com/cloud) — accessed 2026-12-08
- [Gel pricing](https://www.geldata.com/pricing) — accessed 2026-12-08
