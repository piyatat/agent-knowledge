---
id: google-cloud-build
title: Cloud Build — hosted builds with a 60-minute default
tags: [gcp, ci, containers, service-account]
kind: service
status: active
updated: 2026-12-12
when_to_use: Building on Google Cloud Build, where 2,500 minutes a month are free, a build stops at 60 minutes, and a GitHub pull request runs unless comment control is on
---

## Summary

**Cloud Build** is Google Cloud’s hosted build service. The account page is the Google Cloud sign-in with a redirect into Cloud Build. New customers get $300 in credits. Every customer also gets 2,500 build-minutes a month, not charged against those credits, then $0.006 a minute. Queue time is not billed. A build with no timeout stops at 60 minutes; 24 hours is the maximum. If the build does not name a service account, Cloud Build uses the Compute Engine default account or the legacy Cloud Build account, and a GitHub pull request can run the pull request’s code unless comment control is on ([`google-cloud-build-default-account`](../failure-modes/google-cloud-build-default-account.md)). Deploying the image is Cloud Run ([`google-cloud-run`](../practices/google-cloud-run.md)). GitHub-hosted workflows are GitHub Actions ([`github-actions`](../practices/github-actions.md)).

## Notes

- **Minutes and machines.** The product page lists 2,500 free build-minutes a month and up to 10 concurrent builds in that allowance. Further minutes are $0.006 each. The default pool has public internet. Private pools are dedicated workers for private-network access and higher concurrency. The schema page says an unset build timeout is 60 minutes and the field cannot exceed 24 hours. A step timeout cannot be longer than the build timeout.
- **Which account runs the build.** Organization policy picks the Compute Engine default service account (`PROJECT_NUMBER-compute@developer.gserviceaccount.com`) or the legacy Cloud Build service account (`PROJECT_NUMBER@cloudbuild.gserviceaccount.com`). The service-account page says those defaults can be broader than the build needs and recommends a user-managed account. The legacy account, when the project allows it, receives `roles/cloudbuild.builds.builder`, which includes creating and deleting Cloud Storage objects, reading Cloud Source Repositories, and pushing to Artifact Registry. It is Google-owned: you cannot attach an IAM binding to it, and it cannot mint an ID token for Cloud Run or another service. You also cannot name that legacy account in the build’s `serviceAccount` field.
- **Triggers.** Each trigger chooses the account that executes the build, except projects that still have the legacy account enabled, where an unset trigger uses that legacy account. Even when another account runs the build, the trigger still uses the legacy account to create the build, so that account must keep `cloudbuild.builds.create`. A person with write access to the connected repository can change the code a trigger builds. A GitHub pull-request trigger can start from anyone who can read the repository. Comment control limits that to a repository owner or collaborator commenting `/gcbrun`.

## Sources

- [Create a Google Cloud account](https://console.cloud.google.com/freetrial?redirectPath=/cloud-build) — accessed 2026-12-12
- [Cloud Build](https://cloud.google.com/build) — accessed 2026-12-12
- [Build configuration file schema](https://docs.cloud.google.com/build/docs/build-config-file-schema) — accessed 2026-12-12
- [Default Cloud Build service account](https://docs.cloud.google.com/build/docs/cloud-build-service-account) — accessed 2026-12-12
