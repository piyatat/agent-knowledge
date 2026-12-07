---
id: azure-openai
title: Azure OpenAI — model deployments on a Foundry resource
kind: service
tags: [azure, openai, foundry, inference]
status: active
updated: 2026-12-07
when_to_use: Calling a model on an Azure OpenAI endpoint, where the request names your deployment and Azure content filters can block the prompt or the completion
---

## Summary

Azure OpenAI in Microsoft Foundry Models is an inference endpoint on a Foundry resource or an Azure OpenAI resource. You deploy a model under a name you choose, then call that deployment. The v1 route is `https://<resource>.openai.azure.com/openai/v1/` (the endpoints page also accepts `https://<resource>.services.ai.azure.com/openai/v1/`). The `model` field is the deployment name. A public model id is the right value only when you gave the deployment that same name. An Azure account is the sign-up (`links.get`). Hosting the agent loop on Azure is Foundry Agent Service ([`foundry-agent-service`](../practices/foundry-agent-service.md)). Calling many vendors from one AWS account is Amazon Bedrock ([`amazon-bedrock`](../practices/amazon-bedrock.md)). Calling Claude on Anthropic's own API is the Messages API ([`anthropic-messages-api`](../practices/anthropic-messages-api.md)). The deployment-name and filter pitfalls are [`azure-openai-deployment-and-filter`](../failure-modes/azure-openai-deployment-and-filter.md).

## Notes

- **Account.** The Azure account page, read 2026-12-07, offers pay-as-you-go or a free account for new customers. The free account includes a $200 credit for 30 days, a phone number, and a credit or debit card (non-prepaid; credit cards only in Hong Kong and Brazil). Sign-in is a Microsoft account or a GitHub account. One free offer per new customer. Signup may place a temporary $1 authorization. Free-account credit does not pay for Marketplace offers. After the credit is used or 30 days pass, the account continues on pay-as-you-go or is disabled. Creating that account does not deploy a model.
- **Deployments.** A deployment is an alias: model name, model version, and, depending on the model, a capacity type, a content-filter configuration, and a rate limit. A resource can hold many deployments. You pay for inference on deployments, not for an undeployed catalog entry. Deployments are Azure resources and follow Azure policy.
- **Calling.** On the v1 route there is no `api-version` query. Put the deployment name in `model`. Samples in the docs often reuse the model id as the deployment name so the sample shows which model the route accepts. A custom deployment name has to be sent as itself. An API key is the quick credential and, on the endpoints page, grants full access to the resource. Microsoft Entra is the path that page recommends for production. Two current Learn samples name different token scopes. The Foundry endpoints page uses `https://ai.azure.com/.default`. The switching-endpoints page uses `https://cognitiveservices.azure.com/.default`. Use the scope written on the sample you are following.
- **Which API.** The Responses API on that v1 route works for Azure OpenAI models and for Foundry models sold by Azure that support it. The endpoints page names DeepSeek, Llama, and Grok as examples. A deployment that does not support Responses returns 400 with "Model not supported". Chat completions is the fallback for that deployment. Assistants, threads, files, and batch are part of the Azure OpenAI surface the endpoints page describes, beyond a single chat call.
- **Filters.** Default safety settings apply to models other than Azure OpenAI Whisper. A blocked prompt and a blocked completion fail differently. See the failure-mode note. Embedding calls and Whisper are outside that filter, per the classic content-filter article.

## Sources

- [Create your Azure account](https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account) — accessed 2026-12-07
- [Endpoints for Microsoft Foundry Models](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/endpoints) — accessed 2026-12-07
- [Switch between OpenAI and Azure OpenAI endpoints](https://learn.microsoft.com/en-us/azure/developer/ai/how-to/switching-endpoints) — accessed 2026-12-07
- [Content filtering for Microsoft Foundry Models (classic)](https://learn.microsoft.com/en-us/azure/foundry-classic/foundry-models/concepts/content-filter) — accessed 2026-12-07
