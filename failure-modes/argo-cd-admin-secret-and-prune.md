---
id: argo-cd-admin-secret-and-prune
title: Argo CD left the admin password in a Secret, or prune deleted live objects
tags: [argo, gitops, secrets, kubernetes]
kind: knowledge
status: active
updated: 2026-12-12
when_to_use: Argo CD still has the initial admin password in a Secret, a cluster add created an admin ServiceAccount, or automated prune deleted live resources
---

## Summary

Argo CD ([`argo-cd`](../practices/argo-cd.md)) writes the first `admin` password in clear text and leaves it until someone deletes that Secret. Turning on automated prune deletes cluster objects that are no longer in Git. Registering another cluster binds a ServiceAccount to an admin-level ClusterRole.

## Notes

- **The password Secret.** The getting-started page stores the generated `admin` password in the field `password` of the Secret `argocd-initial-admin-secret`, in the install namespace. The page says to delete that Secret after the password is changed. It has no other purpose, and Argo CD recreates it if a new initial password has to be generated. The default install also keeps the Redis password in `argocd-redis` under `auth`.
- **Cluster admin.** `argocd cluster add` installs `argocd-manager` into `kube-system` of the target context and binds it to an admin-level ClusterRole. The page says the role’s create, update, patch, and delete rules can be limited to namespaces, groups, and kinds. Cluster-scoped `get`, `list`, and `watch` stay required. Deploying only to the same cluster does not need this registration; the destination is `https://kubernetes.default.svc`.
- **Prune and self-heal.** Automated sync does not delete by itself. `prune: true` does. With prune on, an application that would become empty is still refused until allow-empty is set. Self-heal, once enabled, applies Git again about 5 seconds after a live edit. A hotfix on the cluster does not stick while that flag is on, and in a multi-source app a change in a different source can sync the edit away even when self-heal is off. Automated sync also blocks rollback. An ApplicationSet-owned application ignores a direct edit to its automated policy.

## Sources

- [Getting Started](https://argo-cd.readthedocs.io/en/stable/getting_started/) — accessed 2026-12-12
- [Automated Sync Policy](https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/) — accessed 2026-12-12
