---
id: graphiti
title: Graphiti — temporal knowledge graph you run yourself
kind: tool
tags: [graphiti, memory, neo4j, zep]
status: active
updated: 2026-12-08
when_to_use: Extracting temporal facts into a graph you run, instead of a hosted memory service that stores them for you
---

## Summary

**Graphiti** is the open-source library Zep publishes for a temporal knowledge graph in your process. The Python package is `graphiti-core` (3.10+). It sends each episode through an LLM, defaults to **OpenAI** for extraction and embeddings, and writes the graph to Neo4j, FalkorDB, or Amazon Neptune. It is not hosted Zep ([`zep`](../practices/zep.md)), not Mem0 ([`mem0`](../practices/mem0.md)), and not Cognee ([`cognee`](../practices/cognee.md)). Empty search and 429s: [`graphiti-index-and-concurrency`](../failure-modes/graphiti-index-and-concurrency.md).

## Notes

- **Install.** The quick start is `links.get`. FalkorDB support is the `falkordb` extra on the same package. The sample connects to Neo4j at `bolt://localhost:7687` and reads `NEO4J_URI`, `NEO4J_USER`, and `NEO4J_PASSWORD`. Set those; the sample’s fallback password is only a local desktop example. Aura uses `neo4j+s://` ([`neo4j-aura`](../practices/neo4j-aura.md)).
- **Indices.** `build_indices_and_constraints()` is required once before other calls. The quick start says it only needs to run once per graph. Search on that page is hybrid semantic similarity plus BM25, which depends on those indices.
- **Episodes.** `add_episode` takes `text`, `message` (`speaker: message` lines), or `json`. A JSON body must be a **string**, not a dict. `reference_time` is when the episode happened, not when you happened to call the API. `add_episode_bulk` is the batch path; the docs say that path resolves invalidated edges and extracts temporal dates before it saves.
- **Facts.** Search results expose `valid_at` and `invalid_at` when those fields are set. The bulk page says `add_episode_bulk` resolves invalidated edges and extracts temporal dates before it saves.
- **Concurrency and telemetry.** `SEMAPHORE_LIMIT` defaults to **20** concurrent operations. Lower it when the provider returns 429; raise it only when the provider allows more. Anonymous telemetry stays on unless `GRAPHITI_TELEMETRY_ENABLED` is `false`. Other providers (Azure OpenAI, Gemini, Anthropic, Groq, Ollama) are a configuration change, not the default.
- **Alternatives.** Zep when you want the hosted graph and a context block without operating Neo4j. Mem0 or Cognee when the product is a hosted memory API. Letta ([`letta`](../practices/letta.md)) when the memory should live inside a hosted agent.

## Sources

- [Graphiti quick start](https://help.getzep.com/graphiti/getting-started/quick-start) — accessed 2026-12-08
- [Adding episodes](https://help.getzep.com/graphiti/core-concepts/adding-episodes) — accessed 2026-12-08
