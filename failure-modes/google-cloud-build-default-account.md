---
id: google-cloud-build-default-account
title: Cloud Build ran as a broad default account, or a pull request started it
tags: [gcp, ci, service-account, pull-request]
kind: knowledge
status: active
updated: 2026-12-12
when_to_use: A Cloud Build job used the default service account, built a GitHub pull request without comment control, or stopped at the 60-minute timeout
---

## Summary

Cloud Build ([`google-cloud-build`](../practices/google-cloud-build.md)) runs as the Compute Engine default service account or the legacy Cloud Build service account when the build does not name one. A GitHub pull-request trigger can execute the pull request’s own files with that account unless comment control is on. An unset timeout ends the build at 60 minutes.

## Notes

- **The default account is wide.** The service-account page says the default can be broader than the build. The legacy account’s Cloud Build Service Account role can create and delete Cloud Storage objects, read source repositories, publish to Pub/Sub, and upload artifacts. Leaving it in place means a build step inherits that access. The page recommends a user-managed account instead. The legacy account still has to create triggered builds, so removing `cloudbuild.builds.create` from it stops triggers even when another account runs the steps.
- **A pull request is enough.** Anyone with read access to the GitHub repository can open a pull request that starts the trigger, and the build includes that pull request’s changes. Comment control waits for a repository owner or collaborator to comment `/gcbrun`. Write access to the connected repository is enough to change what a push trigger builds, even for someone with no other access to the Google Cloud project.
- **Tokens and time.** The legacy account cannot mint an ID token, so a build that calls Cloud Run or another service as itself needs a user-specified account. The schema’s default timeout is 60 minutes and the ceiling is 24 hours. A step that sleeps past the build timeout is stopped with status `TIMEOUT`. Queue time is not part of the billed minutes. The 2,500 free minutes a month are separate from the $300 new-customer credit.

## Sources

- [Default Cloud Build service account](https://docs.cloud.google.com/build/docs/cloud-build-service-account) — accessed 2026-12-12
- [Build configuration file schema](https://docs.cloud.google.com/build/docs/build-config-file-schema) — accessed 2026-12-12
- [Cloud Build](https://cloud.google.com/build) — accessed 2026-12-12
