---
id: flux-cluster-admin-and-prune
title: Flux applied as cluster-admin, or prune deleted live objects
tags: [flux, gitops, kubernetes, rbac]
kind: knowledge
status: active
updated: 2026-12-12
when_to_use: A Flux Kustomization applied as cluster-admin, prune deleted live objects, or a tenant could reference another namespace source
---

## Summary

Flux ([`flux-cd`](../practices/flux-cd.md)) reconciles as cluster-admin until a Kustomization names a ServiceAccount or the controllers are started with a default account that has no rights. With prune on, objects that left Git are deleted from the cluster. A tenant Kustomization can also point at another namespace's source until cross-namespace refs are denied.

## Notes

- **Cluster-admin apply.** The controllers' service account is bound to cluster-admin. A Kustomization with no `.spec.serviceAccountName` applies as that account and can create namespaces, CRDs, and namespaced objects. Impersonation is opt-in per object, unless bootstrap was locked down with `--default-service-account=default`. That flag makes an empty service-account field use the namespace `default` account, which cannot deploy until the tenant sets an account that has a RoleBinding. source-watcher accepts the flag from Flux v2.10.0. The flux-system Kustomization is left on the controller account so the platform repository can still create tenant namespaces and RBAC.
- **Prune.** `prune: true` removes objects this Kustomization applied before that are missing from the revision now in Git. Deleting the Kustomization itself follows deletionPolicy. The default, MirrorPrune, deletes those objects when prune is true and leaves them when prune is false. `kustomize.toolkit.fluxcd.io/prune: disabled` keeps one object. WaitForTermination blocks the Kustomization delete until the objects are gone, or until `.spec.timeout`.
- **Tenant boundary.** Without `--no-cross-namespace-refs=true`, a tenant's Kustomization can reference a source in another namespace. Without `--no-remote-bases=true`, a Kustomization can pull remote bases that are not in a Flux source. Argo CD ([`argo-cd`](../practices/argo-cd.md)) has the opposite prune default: automated sync does not delete until prune is turned on, and it still leaves the first admin password in a Secret.

## Sources

- [Flux multi-tenancy](https://fluxcd.io/flux/installation/configuration/multitenancy/) — accessed 2026-12-12
- [Kustomization](https://fluxcd.io/flux/components/kustomize/kustomizations/) — accessed 2026-12-12
- [Flux installation](https://fluxcd.io/flux/installation/) — accessed 2026-12-12
