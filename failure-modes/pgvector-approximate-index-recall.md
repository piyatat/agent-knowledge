---
id: pgvector-approximate-index-recall
title: A pgvector query returned fewer or different neighbors after an approximate index
kind: knowledge
tags: [pgvector, postgres, vectors, recall]
status: active
updated: 2026-12-18
when_to_use: A Postgres vector query returned fewer neighbors after an HNSW or IVFFlat index, or a distance filter got slower on pgvector 1.0
---

## Summary

pgvector ([`pgvector`](../practices/pgvector.md)) searches exactly until an approximate index exists. An HNSW or IVFFlat index can return different neighbors, and it can return fewer rows than the limit. Version **1.0** turns iterative HNSW scans on by default, which the upgrade notes say can slow a query that filters on distance.

## Notes

- **Exact search is the default.** The project README says that with no index, nearest-neighbor search has perfect recall. Adding an approximate index means later queries can return different rows. That change is expected, not a failed insert.
- **HNSW can stop early.** Results are limited by `hnsw.max_scan_tuples` and by memory (`work_mem` times `hnsw.scan_mem_multiplier`). Before 1.0, a short result set was a reason to enable iterative scans. On 1.0 those scans are already the HNSW default.
- **IVFFlat needs data before the index.** An index built on too little data, for the number of lists, returns poor recall. The README says to drop that index until the table has more data. Probe count also limits results. Version 1.0 sets the default probes to the square root of the list count. The older default was 1.
- **Distance filters on 1.0.** A query that filters with a distance comparison and also orders by that distance can regress after the 1.0 upgrade. The upgrade notes say to put the ordered neighbor query in a materialized CTE and apply the distance filter outside it, or to turn iterative scans off for that database.
- **Dimensions and empty vectors.** A `vector` index supports up to 2,000 dimensions. NULL vectors are not indexed, and zero vectors are not indexed for cosine distance. A query that expects those rows back from the index will miss them.

## Sources

- [pgvector repository](https://github.com/pgvector/pgvector) — accessed 2026-12-18
- [pgvector README v1.0.0](https://github.com/pgvector/pgvector/blob/v1.0.0/README.md) — accessed 2026-12-18
- [pgvector tags](https://github.com/pgvector/pgvector/tags) — accessed 2026-12-18
