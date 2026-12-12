---
id: flux-cd
title: Flux — GitOps controllers for Kubernetes
tags: [flux, gitops, kubernetes, rbac]
kind: tool
status: active
updated: 2026-12-12
when_to_use: Syncing a Kubernetes cluster from Git with Flux, where a Kustomization applies as cluster-admin unless it names a ServiceAccount, and prune deletes objects missing from that revision
---

## Summary

**Flux** is a CLI plus a set of Kubernetes controllers that reconcile a cluster from Git, OCI, or S3-compatible storage. The installation page is where the CLI and the controllers are installed. A normal install is `flux bootstrap`, which needs cluster-admin, pushes the controller manifests into Git, and then updates Flux from that Git repository. A Kustomization applies as cluster-admin unless it names a ServiceAccount ([`flux-cluster-admin-and-prune`](../failure-modes/flux-cluster-admin-and-prune.md)). Argo CD ([`argo-cd`](../practices/argo-cd.md)) is the other GitOps controller here: its automated sync leaves prune off until you set it. A pipeline that builds and tests, rather than reconciling the cluster, is GitHub Actions ([`github-actions`](../practices/github-actions.md)).

## Notes

- **What the install page requires.** The person installing needs cluster-admin on the target cluster. The supported Kubernetes versions on that page are 1.35.0 or newer on the 1.35 line, 1.36.0 or newer on the 1.36 line, and 1.37.0 or newer after that. The page says older releases such as 1.32 may still run and are not supported. Bootstrap is idempotent. If the controllers are already present it upgrades them. After bootstrap, including a Flux upgrade, changes go in by a Git push. `flux install` is the dev path and does not store the manifests in Git. The same page also documents a Terraform provider and the Flux Operator, which can reconcile from Git, an OCI artifact, or S3-compatible storage and can upgrade the controllers when `distribution.version` is a range such as `2.x`.
- **Who an apply runs as.** By default the controllers' service account is bound to cluster-admin, and a Kustomization apply runs as that account. It can create cluster-scoped objects. Set `.spec.serviceAccountName` to impersonate a narrower account. On a shared cluster the multi-tenancy lockdown sets `--default-service-account=default` on kustomize-controller and helm-controller, so a Kustomization or HelmRelease with no service account uses the namespace `default` account, which should have no permissions. The same flag on source-watcher exists from Flux v2.10.0; an earlier source-watcher fails to start if the flag is present. `--no-cross-namespace-refs=true` stops a tenant from using another namespace's source. `--no-remote-bases=true` stops Kustomize remote bases. The flux-system Kustomization stays on the controller account so platform admins can still provision tenants.
- **Prune.** `.spec.prune` is required. `true` deletes objects that this Kustomization applied earlier and that are absent from the current source revision. Deleting the Kustomization follows `.spec.deletionPolicy`, which defaults to MirrorPrune: those objects are removed when prune is true and left in place when it is false. A resource labeled or annotated `kustomize.toolkit.fluxcd.io/prune: disabled` is kept. Removing the Kustomization does not block on that garbage collection unless the deletion policy is Delete or WaitForTermination.

## Sources

- [Flux installation](https://fluxcd.io/flux/installation/) — accessed 2026-12-12
- [Flux multi-tenancy](https://fluxcd.io/flux/installation/configuration/multitenancy/) — accessed 2026-12-12
- [Kustomization](https://fluxcd.io/flux/components/kustomize/kustomizations/) — accessed 2026-12-12
