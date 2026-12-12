---
id: tekton
title: Tekton Pipelines — Tasks on your Kubernetes cluster
tags: [tekton, kubernetes, ci, secrets]
kind: tool
status: active
updated: 2026-12-12
when_to_use: Running Tekton Tasks on your Kubernetes cluster, where a PipelineRun without a ServiceAccount uses the namespace default and an unannotated Git or Docker Secret is ignored
---

## Summary

**Tekton Pipelines** runs Tasks and Pipelines as pods on a Kubernetes cluster you operate. The install page is the quick start. It requires Kubernetes 1.28 or later and cluster-admin, and it says that manifest is not the production install: production should use the operator. A PipelineRun with no ServiceAccount uses the namespace default. A Git or Docker Secret is ignored unless it carries a `tekton.dev` annotation ([`tekton-default-account-and-annotations`](../failure-modes/tekton-default-account-and-annotations.md)). A workflow hosted by GitHub is GitHub Actions ([`github-actions`](../practices/github-actions.md)). Reconciling manifests from Git is Flux ([`flux-cd`](../practices/flux-cd.md)) or Argo CD ([`argo-cd`](../practices/argo-cd.md)).

## Notes

- **Install shape.** The install page's release manifest is a quick start. It says multi-tenant installation is only partly supported, and it points production installs, upgrades, and management at the operator. The controller namespace is `tekton-pipelines`. On OpenShift the webhook pod needs the `anyuid` security context constraint on the controller service account, and the release's run-as user and group have to be removed because OpenShift assigns random user ids. On GKE Autopilot the same page says to open port 8443, and some clusters need the affinity assistant disabled.
- **Which account runs the work.** Set `serviceAccountName` on the PipelineRun. If it is absent, Tekton uses the account named in the `configmap-defaults` ConfigMap, and if that is also absent, the `default` service account of the target namespace. `taskRunSpecs` can give one Task a different account. Affinity Assistant pods inherit the PipelineRun account. A custom task may ignore the field. The namespace `default` account has whatever rights the cluster already gave it, which on many clusters is more than a build needs, and on a locked-down namespace is not enough to push an image.
- **Secrets.** Git credentials are `kubernetes.io/basic-auth` or `kubernetes.io/ssh-auth`. Image credentials are `kubernetes.io/basic-auth`, `kubernetes.io/dockercfg`, or `kubernetes.io/dockerconfigjson`. Tekton reads a Secret only when an annotation key starts with `tekton.dev/git-` or `tekton.dev/docker-` and the value is the host URL. Before any step, it copies those credentials into the step home: a `.gitconfig`, an `.ssh` directory, or `.docker/config.json`. GitHub no longer accepts a password in basic auth; the auth page says to put a personal access token in that field. SSH auth ignores `HOME`. A non-root step needs a real home directory in `/etc/passwd`, and the files Tekton wrote under `/tekton/home` have to be the ones that user reads.

## Sources

- [Install Tekton Pipelines](https://tekton.dev/docs/pipelines/install/) — accessed 2026-12-12
- [PipelineRuns](https://tekton.dev/docs/pipelines/pipelineruns/) — accessed 2026-12-12
- [Authentication](https://tekton.dev/docs/pipelines/auth/) — accessed 2026-12-12
