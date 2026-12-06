---
id: amazon-bedrock-model-access
title: A Bedrock model call is AccessDenied on first use or after the Anthropic form
kind: knowledge
tags: [aws, bedrock, iam, models]
status: active
updated: 2026-12-06
when_to_use: A Bedrock call returns AccessDeniedException on the first invoke, or an Anthropic model stays blocked after the use-case form
---

## Summary

Amazon Bedrock ([`amazon-bedrock`](../practices/amazon-bedrock.md)) turns on many models at first use. That first call starts an AWS Marketplace subscription in the background. Until the subscription and any provider form finish, `InvokeModel` and `Converse` return `AccessDeniedException` even when the model id is valid.

## Notes

- **First invoke.** In commercial Regions there is no access-request form for most models. Opening a model in the playground, or calling it, starts the subscription. The setup window can last up to 15 minutes. Calls may succeed during that window and then fail if a prerequisite is missing. After you add the missing permission, allow up to 2 minutes before the next `AccessDeniedException` clears. The identity that makes the first call needs `aws-marketplace:Subscribe`, `aws-marketplace:Unsubscribe`, and `aws-marketplace:ViewSubscriptions`, plus a payment method on the account. After the model is enabled, later invokes do not need those Marketplace actions. A subscription in one Region can cover other Regions where the model exists, even if Subscribe is denied elsewhere.
- **Conditions that block the subscription.** The first call is a normal `bedrock:InvokeModel` authorization. If a policy restricts that action with `aws:SourceIp`, the call has to come from an address the condition allows, or the subscription never starts. The address AWS records is the CloudTrail `sourceIPAddress`, which can differ from the address the host reports. Requests through a VPC endpoint do not include `aws:SourceIp`, so an IpAddress condition on that key cannot pass. Some models also need extra account-level access that Marketplace subscription does not grant. Accounts in one AWS Organization can differ. If the model is in the Region and the form is done and the error remains, AWS tells you to contact sales.
- **Anthropic.** Models earlier than Claude Opus 4.7 need a first-time use form once per account, or once on the organization’s management account, before invoke. That form is not required for Anthropic models reached through the `bedrock-mantle` endpoint. Submit it from the model catalog or with `PutUseCaseForModelAccess`. A successful submit can still sit in a pending agreement. Invokes keep returning `AccessDeniedException` until the agreement finishes. Check `agreementAvailability` from `GetFoundationModelAvailability` instead of retrying blindly. AWS emails when setup finishes. The form asks for a use description and a website URL. A personal portfolio, GitHub profile, or project URL is accepted when there is no company site.
- **Who is not on Marketplace.** Models from Amazon, DeepSeek, Google, Meta, MiniMax, Mistral, Moonshot, NVIDIA, Qwen, xAI, and Z.AI are not sold through Marketplace, so Marketplace actions cannot scope them. OpenAI open-weight ids `gpt-oss-120b`, `gpt-oss-20b`, and the safeguard variants do not need a subscription. Deny `bedrock` actions on the model id if those models must stay off. GovCloud still uses the Model access page under Bedrock configurations. Commercial Regions do not.
- **Keys.** A short-term console API key is the quickstart path. Production should use IAM roles or temporary credentials. `boto3` older than 1.39.0 ignores `AWS_BEARER_TOKEN_BEDROCK`. Using a model the first time also accepts that model’s end-user license. Block invoke with an SCP until someone has read the license if the org requires that review.

## Sources

- [Request access to models](https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html) — accessed 2026-12-06
- [Bedrock quickstart](https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started.html) — accessed 2026-12-06
