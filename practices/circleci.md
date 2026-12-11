---
id: circleci
title: CircleCI — credits that expire, and projects on several forges
tags: [circleci, ci, credits, billing]
kind: service
category: ci-cd
status: active
updated: 2026-12-11
when_to_use: Running CircleCI on credits that expire monthly on the free plan, for a project on GitHub, GitLab, or Cursor Origin
---

## Summary

**CircleCI** runs pipelines from `.circleci/config.yml` and bills them in **credits**. The sign-up page creates the account. Free is 30,000 credits a month, no card, and those credits expire at the end of the month and do not roll over. Performance includes that same 30,000, which also expire, and sells more credits at $15 per 25,000; paid credits roll over and expire after a year. Running out on the default Performance plan buys another block automatically. That expiry and refill is [`circleci-free-credits-expire`](../failure-modes/circleci-free-credits-expire.md). GitHub Actions ([`github-actions`](../practices/github-actions.md)) and GitLab CI ([`gitlab-ci`](../practices/gitlab-ci.md)) do not use this credit wallet. CircleCI is also an Origin marketplace app ([`cursor-origin-apps`](../practices/cursor-origin-apps.md)).

## Notes

- **Where to get it.** Sign up on the CircleCI sign-up page. The getting-started guide then verifies email, sets up MFA, and creates or joins an organization. An email account can connect GitHub, GitLab, Cursor Origin, or Forgejo. Origin and Forgejo are in beta. GitLab has no social login; connect it after the email signup. A GitHub or Bitbucket social login creates a matching organization. Signing in with a provider that is not already linked to the account creates a separate account.
- **Credits.** Free lists up to 5 active users, 30 concurrent jobs, and up to 6,000 build minutes when the job uses a small Docker resource class. The pricing example converts 30,000 credits at 10 credits a minute on Linux Medium into 3,000 minutes. Open-source organizations on Free can use up to 400,000 credits a month on Linux, Arm, and Docker. Private repositories, and open-source Windows or macOS, stay on the 30,000. Self-hosted runners are not billed per build minute, and the organization still needs at least one credit to use them. Free allows 5 concurrent self-hosted tasks. Docker layer caching is 200 credits per job. Network and storage past the plan allowance are 420 credits per GB.
- **Contexts.** A job receives a context's environment variables only when the workflow names that context. A restricted context fails the workflow as Unauthorized unless every restriction on it passes. Security groups, project restrictions, and expression restrictions are combined, and a pass on one does not skip the others.

## Sources

- [Sign up](https://circleci.com/signup/) — accessed 2026-12-11
- [Sign up and try CircleCI](https://circleci.com/docs/guides/getting-started/first-steps/) — accessed 2026-12-11
- [Pricing](https://circleci.com/pricing/) — accessed 2026-12-11
- [Using contexts](https://circleci.com/docs/guides/security/contexts/) — accessed 2026-12-11
