---
id: pgvector
title: pgvector — vector search inside Postgres you already run
kind: tool
tags: [pgvector, postgres, vectors, retrieval]
status: active
updated: 2026-12-18
when_to_use: Storing embeddings in a Postgres you already run, where search stays exact until an HNSW or IVFFlat index is added, instead of a separate vector database
---

## Summary

**pgvector** is a Postgres extension for vector similarity search. The GitHub tags page lists **v1.0.0** (8 December 2026). The install notes say the current build supports **Postgres 15+**. Search is exact, with perfect recall, until an approximate index is added. After that, results can change ([`pgvector-approximate-index-recall`](../failure-modes/pgvector-approximate-index-recall.md)). PostgreSQL ([`postgresql`](../practices/postgresql.md)) is the server. Chroma ([`chroma`](../practices/chroma.md)), Qdrant ([`qdrant`](../practices/qdrant.md)), and Milvus ([`milvus`](../practices/milvus.md)) are separate vector servers. Pinecone ([`pinecone`](../practices/pinecone.md)) and Qdrant Cloud ([`qdrant-cloud`](../practices/qdrant-cloud.md)) are hosted.

## Notes

- **Where to get it.** The project repository is `links.get`. It documents a source build, and packages for Docker, Homebrew, PGXN, APT, Yum, and conda-forge. This note does not repeat those commands. The extension is enabled once per database. Creating it needs create privilege on that database, or a superuser.
- **Types and distance.** A `vector` column can be declared with a dimension, or without one. Distances include L2, inner product, cosine, L1, Hamming, and Jaccard. Inner product is returned negated, because Postgres index scans only support ascending order.
- **Exact until indexed.** With no index, nearest-neighbor search is exact. An HNSW or IVFFlat index trades recall for speed. HNSW can be built on an empty table. IVFFlat should be created after the table has data. `vector` indexes support up to **2,000** dimensions. `halfvec` goes to 4,000, and `bit` to 64,000.
- **Version 1.0 scan defaults.** pgvector 1.0 enables iterative index scans by default for HNSW. The upgrade notes say that can slow queries that filter on distance, because of the Postgres executor. IVFFlat’s default probe count is now the square root of the list count. Before 1.0, iterative scans had to be turned on.
- **Filters and tenants.** A selective filter can use a normal index. A filter on many values may need partitioning. Sharing one approximate index across tenants lets one tenant’s vectors change recall for another. The project recommends list partitioning or separate tables for tenant isolation. NULL vectors are not indexed. Zero vectors are not indexed for cosine distance.
- **Alternatives.** A dedicated vector server when the vectors should not live in the application database. A hosted vector service when you do not want to operate Postgres. pgvector when the rows, joins, and backups should stay in the Postgres you already run.

## Sources

- [pgvector repository](https://github.com/pgvector/pgvector) — accessed 2026-12-18
- [pgvector tags](https://github.com/pgvector/pgvector/tags) — accessed 2026-12-18
- [pgvector README v1.0.0](https://github.com/pgvector/pgvector/blob/v1.0.0/README.md) — accessed 2026-12-18
