---
id: tekton-default-account-and-annotations
title: Tekton ran as the default account, or ignored a Secret
tags: [tekton, kubernetes, ci, secrets]
kind: knowledge
status: active
updated: 2026-12-12
when_to_use: A Tekton Task ran as the namespace default account, or a Git or image pull failed because the Secret had no tekton.dev annotation
---

## Summary

Tekton ([`tekton`](../practices/tekton.md)) runs a PipelineRun as the namespace `default` service account when no account is set. It ignores a Git or Docker Secret that has no `tekton.dev` annotation, and it copies annotated credentials into the step's home directory before the step starts.

## Notes

- **Default account.** `serviceAccountName` on the PipelineRun is optional. The fallback is the `configmap-defaults` ConfigMap, then the `default` service account in the target namespace. One Task can override that with `taskRunSpecs`. The namespace default account is a cluster choice: it may be allowed to read every Secret in the namespace, or it may be unable to push an image. Affinity Assistant pods use the same PipelineRun account. The install is cluster-admin work, and the install page says the release manifest is a quick start, not the production operator install. Multi-tenant install is only partly supported.
- **Annotations.** A Secret of a supported type is still ignored unless an annotation key begins with `tekton.dev/git-` or `tekton.dev/docker-` and the value is the host, such as `https://github.com`. Several hosts are several annotation keys on the same Secret. During credential init, before any step, Tekton writes a `.gitconfig`, an `.ssh` directory, or `.docker/config.json` into the step home. A step in that pod can read those files.
- **Non-root and GitHub.** SSH auth does not follow `HOME`. A UID with no home in `/etc/passwd` fails SSH. Tekton's files land under `/tekton/home`, so a non-root user needs those files on its real home. GitHub basic auth no longer accepts an account password; the auth page says the password field has to be a personal access token. Flux ([`flux-cd`](../practices/flux-cd.md)) is the related failure when the cluster reconcile itself is too privileged, rather than the Task pod.

## Sources

- [PipelineRuns](https://tekton.dev/docs/pipelines/pipelineruns/) — accessed 2026-12-12
- [Authentication](https://tekton.dev/docs/pipelines/auth/) — accessed 2026-12-12
- [Install Tekton Pipelines](https://tekton.dev/docs/pipelines/install/) — accessed 2026-12-12
