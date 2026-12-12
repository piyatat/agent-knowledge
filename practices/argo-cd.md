---
id: argo-cd
title: Argo CD — GitOps sync for Kubernetes
tags: [argo, gitops, kubernetes, secrets]
kind: tool
status: active
updated: 2026-12-12
when_to_use: Syncing Kubernetes manifests from Git with Argo CD, where automated sync will not delete removed resources unless prune is on and the first admin password is left in a Secret
---

## Summary

**Argo CD** syncs Kubernetes manifests from Git into a cluster. The getting-started page is the install guide. It recommends a pinned manifest for production and gives v3.2.0 as the example pin. The first `admin` password is stored in clear text in a Secret, and registering another cluster installs a ServiceAccount bound to an admin-level ClusterRole ([`argo-cd-admin-secret-and-prune`](../failure-modes/argo-cd-admin-secret-and-prune.md)). Automated sync does not delete resources that left Git unless prune is enabled, and it will not empty the application unless empty resources are allowed. Self-heal is off unless set. Rollback is unavailable while automated sync is on. A pipeline that builds and tests, rather than syncing the cluster, is GitHub Actions ([`github-actions`](../practices/github-actions.md)) or Cloud Build ([`google-cloud-build`](../practices/google-cloud-build.md)).

## Notes

- **Install shape.** The getting-started page installs into the `argocd` namespace. The default install’s server certificate is self-signed, and the server is not exposed outside the cluster until a load balancer, ingress, or port forward is added. The same install stores the Redis password in the Secret `argocd-redis` under the key `auth`. An in-cluster destination uses `https://kubernetes.default.svc`. Adding an external cluster creates the ServiceAccount `argocd-manager` in `kube-system` and binds it to an admin-level ClusterRole. `get`, `list`, and `watch` have to stay cluster-scoped for Argo CD to work; the write verbs can be narrowed.
- **Automated sync.** An empty automated policy turns sync on and leaves prune and self-heal off. Setting `enabled` to null is treated as on. Setting it to false skips automated sync even if prune, self-heal, or allow-empty are set. Prune deletes live objects that Git no longer defines. Allow-empty is a second switch: with prune on, Argo CD still refuses to sync an application down to no resources until allow-empty is set. Self-heal syncs again when the live cluster drifts. The default wait is 5 seconds, from the controller flag `--self-heal-timeout-seconds`. Turning self-heal off does not keep a live edit in a multi-source application if another source changes and triggers a sync.
- **What a sync will not do.** Automated sync runs only when the application is OutOfSync, once per commit SHA and parameter set, unless self-heal is on. A failed attempt against that same SHA is not retried. Rollback cannot run while automated sync is enabled. The reconcile interval defaults to 120 seconds plus up to 60 seconds of jitter. For an application that an ApplicationSet generated, changing that application’s automated field has no effect. The new-application example in the getting-started guide leaves the sync policy on Manual.

## Sources

- [Getting Started](https://argo-cd.readthedocs.io/en/stable/getting_started/) — accessed 2026-12-12
- [Automated Sync Policy](https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/) — accessed 2026-12-12
