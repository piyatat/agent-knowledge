---
id: spicedb
title: SpiceDB — Zanzibar checks on a server you run
kind: tool
tags: [spicedb, authzed, authorization, zanzibar]
status: active
updated: 2026-12-08
when_to_use: Checking Zanzibar relationships on a server you run, where the default check can miss a write that just committed
---

## Summary

**SpiceDB** is Authzed’s open-source Zanzibar database. You store relationships and ask whether a subject has a relation on a resource. Check, and every API other than relationship writes and schema reads or writes, defaults to **`minimize_latency`**, which can answer from cache after a write. It is not OpenFGA ([`openfga`](../practices/openfga.md)), which is a different engine you also run, and not Cerbos ([`cerbos`](../practices/cerbos.md)), which evaluates a policy. Authzed’s docs include a migration path off OpenFGA. Stale allows: [`spicedb-minimize-latency`](../failure-modes/spicedb-minimize-latency.md).

## Notes

- **Install.** The Docker page is `links.get`. Images are `authzed/spicedb`, `ghcr.io/authzed/spicedb`, and `quay.io/authzed/spicedb`. That page says production should not use the `latest` tag; pin a release, or use the operator. A debug image adds `-debug` to the tag. The Docker instructions are marked for open source and enterprise installs, not for Authzed Cloud or Dedicated.
- **Consistency.** `WriteRelationships`, `DeleteRelationships`, `ReadSchema`, and `WriteSchema` default to `fully_consistent`. Everything else, including permission checks, defaults to `minimize_latency` (cache first). That window is the New Enemy problem: a check can still allow or deny from the cache after the relationship changed. Pass a ZedToken with `at_least_as_fresh` when the check must see a write you just made. `fully_consistent` skips the cache and is slow; on CockroachDB it is still not read-after-write, because SpiceDB picks a timestamp that can lag another node by `max_offset` (default **500ms**). Use a ZedToken there too. `at_exact_snapshot` can fail once the datastore GC window (`--datastore-gc-window`) has passed.
- **Tokens.** Check and write APIs return a ZedToken. Store it next to the resource when the next check must be causally tied to that write. Workloads that can tolerate staleness can ignore tokens and set `--datastore-revision-quantization-interval`.
- **Alternatives.** OpenFGA when you already run that server and its model. Auth0 FGA ([`auth0-fga`](../practices/auth0-fga.md)) when the same style of check should be hosted. Cerbos when the decision is a versioned policy rather than tuples.

## Sources

- [Installing SpiceDB with Docker](https://authzed.com/docs/spicedb/getting-started/install/docker) — accessed 2026-12-08
- [Consistency](https://authzed.com/docs/spicedb/concepts/consistency) — accessed 2026-12-08
