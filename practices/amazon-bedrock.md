---
id: amazon-bedrock
title: Amazon Bedrock — many foundation models behind one AWS account
kind: service
tags: [aws, bedrock, models, inference]
status: active
updated: 2026-12-06
when_to_use: Calling many vendors' models from one AWS account, instead of a direct provider key or a router outside AWS
---

## Summary

**Amazon Bedrock** is AWS’s hosted model API. One account can call Anthropic, OpenAI, and other vendors’ foundation models through `bedrock-runtime`, using IAM or a short-term Bedrock key. New applications should use that runtime endpoint. This is not AgentCore ([`bedrock-agentcore`](../practices/bedrock-agentcore.md)), which hosts agents and MCP servers, and not a direct Anthropic ([`anthropic-messages-api`](../practices/anthropic-messages-api.md)) or Gemini ([`google-gemini-api`](../practices/google-gemini-api.md)) key. OpenRouter ([`openrouter`](../practices/openrouter.md)) is the outside-AWS router.

## Notes

- **Access.** Create an AWS account at `links.get`. The product page says new AWS customers can receive up to $200 in credits to try AWS AI. The quickstart then opens Bedrock in the console and creates a short-term API key. Production callers should use IAM roles or temporary credentials instead of that key. For the bearer-token variable `AWS_BEARER_TOKEN_BEDROCK`, the quickstart requires `boto3` 1.39.0 or later. Earlier `boto3` ignores the variable and reports that it cannot find credentials. The Python AWS SDK package is `boto3`. The Anthropic SDK talks to `https://bedrock-runtime.<region>.amazonaws.com/anthropic`. An OpenAI SDK pointed at `https://bedrock-runtime.<region>.amazonaws.com/openai/v1` uses the Bedrock key as its API key.
- **Call shapes.** The same quickstart shows five ways in: Anthropic Messages, OpenAI Responses, OpenAI Chat Completions, Converse, and InvokeModel. Example model ids on that page are `global.anthropic.claude-opus-5` and `global.openai.gpt-5.6-sol`. Those `global.` ids are system inference profiles. If the data must stay in a geography, pick a geographic profile from the model card instead. The quickstart says Bedrock offers 100 or more foundation models. The first call to a third-party model can fail while AWS finishes Marketplace subscription. Details: [`amazon-bedrock-model-access`](../failure-modes/amazon-bedrock-model-access.md).
- **What the product page claims about data and cost.** Zero-operator access is on by default, including for open-weight models. The page says Bedrock does not train models on your prompts and that model providers do not receive prompts, responses, or logs. It also describes per-user dollar budgets on Bedrock Gateway, prompt caching it says can cut cost by up to 90 percent and latency by up to 85 percent, and batch inference at lower rates. Treat those percentages as the vendor’s ceiling, and confirm the model card before you budget.
- **Alternatives.** A direct Anthropic or OpenAI key when you do not want AWS Marketplace, IAM, and regional profiles in the path. Gemini when the project is already a Google AI Studio key. OpenRouter when one key should fail over across vendors outside AWS. AgentCore when the job is to deploy the agent, not to call a model.

## Sources

- [AWS account sign-up](https://signup.aws.amazon.com/billing/signup) — accessed 2026-12-06
- [Amazon Bedrock](https://aws.amazon.com/bedrock/) — accessed 2026-12-06
- [Bedrock quickstart](https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started.html) — accessed 2026-12-06
- [Request access to models](https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html) — accessed 2026-12-06
