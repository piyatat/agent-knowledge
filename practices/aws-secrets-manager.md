---
id: aws-secrets-manager
title: AWS Secrets Manager — rotated secrets inside an AWS account
kind: service
tags: [aws, secrets, rotation, iam]
status: active
updated: 2026-12-06
when_to_use: Storing and rotating credentials in AWS Secrets Manager, instead of a self-hosted Vault or a hosted config product outside AWS
---

## Summary

**AWS Secrets Manager** stores credentials, API keys, and tokens in an AWS account and can rotate them. A normal read returns the version labeled `AWSCURRENT`. Vault ([`hashicorp-vault`](../practices/hashicorp-vault.md)) is the server you run. Infisical ([`infisical`](../practices/infisical.md)) and Doppler ([`doppler`](../practices/doppler.md)) are hosted secret stores outside AWS. Bedrock ([`amazon-bedrock`](../practices/amazon-bedrock.md)) is the same AWS account’s model API, not this secret store. The version label and the delete window are the pitfalls: [`aws-secrets-manager-version-and-delete`](../failure-modes/aws-secrets-manager-version-and-delete.md).

## Notes

- **Account.** Secrets Manager is an AWS service. The account sign-up page is the same one used for other AWS products. The pricing page says new AWS customers, from 2025-07-15, can receive up to $200 in credits, with a free plan available for 6 months after account creation and credits that must be used within 12 months. There is no separate Secrets Manager sign-up.
- **What a secret is.** The value is a string or binary. Several fields belong in one JSON string. Database rotation needs that JSON in the shape the rotation docs describe. Metadata includes the name, description, tags, a resource policy, the KMS key, and rotation settings. The ARN ends in six random characters, so deleting a secret and creating another with the same name produces a different ARN. Access that named the old ARN does not follow the new secret.
- **Versions.** Secrets Manager does not keep a linear history. It tracks `AWSCURRENT`, `AWSPREVIOUS`, and, during rotation, `AWSPENDING`. A retrieval returns `AWSCURRENT` by default. You can attach your own labels, up to 20 on the versions of one secret, and two versions cannot share a label. Labeled versions are kept. Unlabeled versions are deprecated and removed once there are more than 100 of them. Versions younger than 24 hours are not removed that way.
- **Rotation and price.** For many secret types a Lambda function runs the steps `create_secret`, `set_secret`, `test_secret`, and `finish_secret`. A failed step retries the whole rotation in the open windows. Managed rotation is the path for secrets that another AWS service manages, and it starts by creating the secret in that service. A manual update while rotation is enabled counts as a rotation when the next date is calculated. The pricing examples use $0.40 per secret per month and $0.05 per 10,000 API calls. Creating a new version during rotation is not an extra secret charge. A secret that exists for only part of a month is prorated in the hourly example on that page. The `aws/secretsmanager` KMS key is free. A customer-managed KMS key is billed as KMS. Lambda rotation is billed as Lambda. Secrets scheduled for deletion are not billed.
- **Replicas.** A replica is a copy in another Region, still linked to the primary. Delete replicas before the primary. A replica delete is immediate.

## Sources

- [AWS account sign-up](https://signup.aws.amazon.com/billing/signup) — accessed 2026-12-06
- [What is AWS Secrets Manager?](https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html) — accessed 2026-12-06
- [What's in a secret](https://docs.aws.amazon.com/secretsmanager/latest/userguide/whats-in-a-secret.html) — accessed 2026-12-06
- [Rotation by Lambda function](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_lambda.html) — accessed 2026-12-06
- [Delete a secret](https://docs.aws.amazon.com/secretsmanager/latest/userguide/manage_delete-restore-secret.html) — accessed 2026-12-06
- [Secrets Manager pricing](https://aws.amazon.com/secrets-manager/pricing/) — accessed 2026-12-06
