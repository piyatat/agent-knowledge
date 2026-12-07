---
id: azure-openai-deployment-and-filter
title: Azure OpenAI calls the deployment name, and a filter can 400 the prompt
kind: knowledge
tags: [azure, openai, content-filter, deployment]
status: active
updated: 2026-12-07
when_to_use: Pointing an OpenAI SDK at Azure and sending a public model id, or retrying a content-filter response as if it were a timeout
---

## Summary

Azure OpenAI ([`azure-openai`](../practices/azure-openai.md)) accepts the deployment name in the `model` field, including on the OpenAI-compatible v1 route. A content filter on that deployment rejects a prompt with HTTP 400, and rejects a completion with HTTP 200 and `finish_reason` `content_filter`. Those are different branches. A retry loop that only looks at one of them will miss the other.

## Notes

- **Deployment name.** The switching-endpoints page says OpenAI only needs the model name, and Azure OpenAI always needs the deployment name, even when the field is `model`. Docs often show a deployment whose name matches the model id. That sample is not a promise that the public id works on a resource where the deployment was named something else. Create the deployment first. The call names that deployment.
- **Two Entra scopes.** The Foundry endpoints article's keyless sample requests a token for `https://ai.azure.com/.default`. The switching-endpoints article's sample requests `https://cognitiveservices.azure.com/.default`. Both pages were current on 2026-12-07. A token from the other scope is the wrong credential for the sample you copied. An API key skips the scope and, on the endpoints page, can call the whole resource.
- **Filtered prompt.** The classic content-filter article says a prompt classified at a filtered category and severity returns HTTP 400. The completion body, including `finish_reason`, is not how that failure is reported. The article applies to the Foundry classic portal. The endpoints page still lists a content-filter configuration as part of a deployment.
- **Filtered completion.** A non-streaming completion that the filter stops returns HTTP 200. `finish_reason` is `content_filter`, and the call usually returns no content. The same article says a long response can occasionally include a partial result, with `finish_reason` updated. Streaming sends segments until a stop token, a length limit, or a filtered segment. The last chunk for that generation carries `finish_reason` `content_filter` when the generation was filtered. Checking only the HTTP status treats a filtered completion as success.
- **What the filter skips.** That article says the filter does not apply to embedding models or to audio models such as Whisper in Azure OpenAI. Default safety settings on the same page exclude Azure OpenAI Whisper. A Whisper or embeddings deployment is not covered by the 400-versus-`content_filter` split above.
- **Responses versus chat.** A deployment that does not support the Responses API returns 400 "Model not supported" on that route. That status is the unsupported-API error, not the content-filter error. Chat completions is the fallback the endpoints page names.

## Sources

- [Switch between OpenAI and Azure OpenAI endpoints](https://learn.microsoft.com/en-us/azure/developer/ai/how-to/switching-endpoints) — accessed 2026-12-07
- [Endpoints for Microsoft Foundry Models](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/endpoints) — accessed 2026-12-07
- [Content filtering for Microsoft Foundry Models (classic)](https://learn.microsoft.com/en-us/azure/foundry-classic/foundry-models/concepts/content-filter) — accessed 2026-12-07
