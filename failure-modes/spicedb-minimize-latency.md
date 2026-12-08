---
id: spicedb-minimize-latency
title: A SpiceDB check answered from cache, or missed a CockroachDB write
kind: knowledge
tags: [spicedb, authzed, authorization, consistency]
status: active
updated: 2026-12-08
when_to_use: A SpiceDB check allowed or denied after a relationship write, or fully_consistent still missed the write
---

## Summary

Permission checks in SpiceDB default to the cache. `fully_consistent` skips that cache and still does not mean read-after-write on CockroachDB. Read SpiceDB ([`spicedb`](../practices/spicedb.md)) before an agent treats a check as the latest tuple.

## Notes

- **The default check is minimize_latency.** Schema reads and writes, and relationship writes and deletes, default to `fully_consistent`. Every other API, including Check, defaults to `minimize_latency`. The consistency page says that mode picks data likely to be in cache, and that using it alone leaves a window where a changed relationship is not visible yet (the New Enemy problem). A check that runs immediately after `WriteRelationships`, without the ZedToken from that write, can still return the old answer.
- **fully_consistent is not the CockroachDB fix.** That mode loads a snapshot at the start of the call and ignores writes that land while the call runs. On CockroachDB, SpiceDB chooses the node and then reads `cluster_logical_timestamp()`. Nodes can disagree by up to `max_offset`, default **500ms**, so a fully consistent read can miss a commit that another node already accepted. The overlap strategy does not close that gap. The page says to pass the write’s ZedToken with `at_least_as_fresh` when the next check must see that write.
- **Exact snapshots expire.** `at_exact_snapshot` fails with Snapshot Expired after the datastore GC window (`--datastore-gc-window`). Use it for a short pagination loop, not as a token you store for later.
- **latest is not a production image.** The Docker install page says not to run the `latest` tag. Pin a release tag. Copy the image into your own registry if a Docker Hub limit would take the service down.

## Sources

- [Consistency](https://authzed.com/docs/spicedb/concepts/consistency) — accessed 2026-12-08
- [Installing SpiceDB with Docker](https://authzed.com/docs/spicedb/getting-started/install/docker) — accessed 2026-12-08
