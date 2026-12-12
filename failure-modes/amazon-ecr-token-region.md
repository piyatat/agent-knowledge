---
id: amazon-ecr-token-region
title: An ECR login token was used in the wrong Region, or an immutable tag already existed
tags: [aws, ecr, auth, tags]
kind: knowledge
status: active
updated: 2026-12-12
when_to_use: An Amazon ECR login token worked in one Region and failed in another, or a push reused a tag on an immutable repository
---

## Summary

Amazon ECR ([`amazon-ecr`](../practices/amazon-ecr.md)) issues a regional Docker token that lasts 12 hours and is valid only in the Region that created it. A repository with immutable tags also rejects a push that reuses a tag.

## Notes

- **Wrong Region.** The login succeeded against `ACCOUNT.dkr.ecr.REGION-A.amazonaws.com`, then a push or pull to `REGION-B` returns unauthorized. A regional token does not travel. Mint another token in the destination Region, or use a global token, which defaults to 12 hours and covers every Region in the partition. A global token still needs `signin:CreateBearerToken` and the ECR IAM actions. The token never widens IAM.
- **Expired token.** Both the regional token and the default global token expire after 12 hours. A cached password from a previous job is a common cause of a later unauthorized pull. A global token can be requested for as little as 5 minutes.
- **Immutable tag.** `ImageTagAlreadyExistsException` means the repository rejects overwrites. Immutability covers every tag unless an exclusion filter names the exceptions. Pull-through cache wants mutable tags so the cached image can be updated. Encryption on the repository cannot be edited later.
- **Not MFA-friendly.** The ECR Docker credential helper does not support MFA. A helper that suddenly cannot refresh is a different failure from a Region mismatch.

## Sources

- [Private registry authentication](https://docs.aws.amazon.com/AmazonECR/latest/userguide/registry_auth.html) — accessed 2026-12-12
- [Preventing image tags from being overwritten](https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html) — accessed 2026-12-12
