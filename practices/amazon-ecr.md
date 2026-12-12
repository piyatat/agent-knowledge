---
id: amazon-ecr
title: Amazon ECR — private image registry with a 12-hour token
tags: [aws, ecr, containers, registry]
kind: service
status: active
updated: 2026-12-12
when_to_use: Pushing images to a private Amazon ECR registry, where a regional login token lasts 12 hours and works only in the Region that issued it
---

## Summary

**Amazon ECR** is AWS's managed container registry. A private registry lives at `ACCOUNT.dkr.ecr.REGION.amazonaws.com`. Docker has no native IAM login, so a push uses a short-lived token whose Region scope is easy to get wrong ([`amazon-ecr-token-region`](../failure-modes/amazon-ecr-token-region.md)). It is not Docker Hub ([`docker-hub`](../practices/docker-hub.md)) and not GitHub's Container registry ([`github-container-registry`](../practices/github-container-registry.md)). ECR Public is a separate gallery for images meant to be shared widely.

## Notes

- **Account.** The AWS signup page linked from this entry creates the account. Repositories are regional. The console, CLI, and SDKs use ordinary IAM. The Docker client does not.
- **Tokens.** A regional token from `GetAuthorizationToken` (the CLI password command) lasts **12 hours** and works only in the Region that issued it. The Docker username is `AWS`. A global token from AWS Sign-In lasts 12 hours by default, can be as short as 5 minutes, and works in every Region of the same partition. Requesting one needs `signin:CreateBearerToken` on `ecr.amazonaws.com` plus the ECR actions the push or pull will use. Neither token adds permissions beyond the caller's IAM policy. Repeat the login for each registry. The Amazon ECR credential helper can fetch either token type and does not support MFA.
- **Tags.** Immutability is a repository setting, not the registry default you can assume. With immutability on, a push that reuses a tag returns `ImageTagAlreadyExistsException`. It applies to every tag. An exclusion filter (`IMMUTABLE_WITH_EXCLUSION`, or the mutable equivalent) is how a few tags stay different. Mutable tags are what pull-through cache needs so ECR can refresh a cached image. Encryption settings cannot be changed after the repository is created.
- **Caveats.** A token minted in one Region will not authorize a registry hostname in another. Cache the password for the job, not for the next day.

## Sources

- [Amazon ECR](https://aws.amazon.com/ecr/) — accessed 2026-12-12
- [AWS account signup](https://signup.aws.amazon.com/billing/signup) — accessed 2026-12-12
- [Private registry authentication](https://docs.aws.amazon.com/AmazonECR/latest/userguide/registry_auth.html) — accessed 2026-12-12
- [Preventing image tags from being overwritten](https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html) — accessed 2026-12-12
