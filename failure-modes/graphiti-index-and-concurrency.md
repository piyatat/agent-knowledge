---
id: graphiti-index-and-concurrency
title: Graphiti search is empty, or ingestion hits the LLM rate limit
kind: knowledge
tags: [graphiti, memory, neo4j, quota]
status: active
updated: 2026-12-08
when_to_use: Graphiti search returns nothing, or episode ingestion fails with HTTP 429 from the model provider
---

## Summary

Graphiti will not search a graph that never had its indices built, and the default ingest fan-out is 20 LLM calls at once. The library also assumes an OpenAI key unless you configure another provider. Read Graphiti ([`graphiti`](../practices/graphiti.md)) before an agent writes episodes into a shared Neo4j.

## Notes

- **Indices first.** The quick start says `build_indices_and_constraints()` is required before other Graphiti calls, and that it only has to run once. Hybrid search on that page combines embeddings with BM25. A new database that skipped the call does not have those indices, so keyword search has nothing to hit. Run it against the same database the readers use.
- **20 at a time.** `SEMAPHORE_LIMIT` defaults to 20. The same page says the pipelines are built for high concurrency and that 429s are the signal to **lower** the limit, not to retry the same width. Raise it only after the provider’s quota can absorb it. Bulk `add_episode_bulk` still extracts with the LLM; it is not a way to skip the model bill. Invalidation of older edges is part of that bulk save.
- **OpenAI unless you say otherwise.** Extraction and embeddings default to OpenAI, and the sample reads `OPENAI_API_KEY`. A Gemini, Anthropic, Groq, or Ollama setup is a separate configuration. Pointing the graph at one provider and the embedder at another mixes vector spaces. The sample Neo4j password is a local fallback when the env var is unset. Do not leave that fallback on a reachable database.
- **Time is an argument.** `reference_time` is the episode’s own time. Passing “now” for an old document stores the fact as if it happened at ingest. JSON episodes must be a string. A dict will not follow the page’s contract.

## Sources

- [Graphiti quick start](https://help.getzep.com/graphiti/getting-started/quick-start) — accessed 2026-12-08
- [Adding episodes](https://help.getzep.com/graphiti/core-concepts/adding-episodes) — accessed 2026-12-08
