---
id: jina-keyless-and-embed-task
title: Jina calls with no key, or embeddings on the wrong task
kind: knowledge
tags: [jina, rate-limit, embeddings, retrieval]
status: active
updated: 2026-12-06
when_to_use: Calling Jina with no key, or embedding queries and documents on the default text-matching task
---

## Summary

Jina ([`jina`](../practices/jina.md)) will read a URL with no API key, at a low per-IP limit, and will refuse search, embeddings, and rerank until a key is sent. An embeddings call that leaves the task at the default does not build a query-and-passage index.

## Notes

- **No key.** On the reader pricing table checked 2026-12-06, `r.jina.ai` allows 20 requests per minute with no key, tracked per IP. The same table blocks `s.jina.ai`, `POST /v1/embeddings`, and `POST /v1/rerank` when no key is sent. A free key raises reader to 500 RPM and opens search at 100 RPM, embeddings and rerank at 100 RPM and 100,000 tokens per minute. A paid key keeps reader and search at those rates and raises embeddings and rerank to 500 RPM and 2,000,000 TPM. Premium is the higher column on that table (reader 5000 RPM, search 1000 RPM). Either the request limit or the token limit returns 429. Sending a key moves the counter from the IP to the key. A paid key does not fetch sites that block Jina. It only changes throughput.
- **Search cost.** Each search request spends a fixed token amount that starts at 10,000. A token-budget header, which rejects a reader call that would cost too much, is ignored on search.
- **Task.** Embeddings v5 defaults the task to `text-matching`. Retrieval needs `retrieval.query` on the query and `retrieval.passage` on the documents. Using one task for both, or leaving the default, puts the vectors in a space that is not the retrieval pair. `truncate` defaults to false, so an input past the model maximum is an error rather than a shortened vector. Code-embedding models on the same API use their own query and passage task names. Check the model’s request shape before mixing them in one index.
- **EU hosts.** The default hosts are not the EU hosts. The API reference names `eu.r.jina.ai` and `eu.s.jina.ai` for processing that stays in the EU. A flag on the product page is a per-request residency switch. An agent that must keep processing in the EU has to use that path on purpose.

## Sources

- [Reader API](https://jina.ai/reader/) — accessed 2026-12-06
- [Jina Reader API reference](https://r.jina.ai/docs) — accessed 2026-12-06
- [Jina AI API reference](https://docs.jina.ai/api.md) — accessed 2026-12-06
