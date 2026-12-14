---
id: kubernetes
title: Kubernetes — the cluster you run
tags: [kubernetes, containers, kubeadm, hosting]
kind: tool
category: hosting
status: active
updated: 2026-12-14
when_to_use: Running a cluster you install with kubeadm, where each Pod mounts an API token unless you opt out and a request with no credentials is still a user
---

## Summary

**Kubernetes** schedules containers on a cluster. The download page on 2026-12-14 lists component binaries at **v1.37.1** and container images tagged **v1.37.0** on `registry.k8s.io`. The setup guide says **kubeadm** is the supported tool for a cluster you manage yourself, and the control plane is meant to run on Linux. A Pod mounts a service-account token unless you opt out, and anonymous API requests stay enabled when the authorizer is not AlwaysAllow ([`kubernetes-default-token-and-anonymous`](../failure-modes/kubernetes-default-token-and-anonymous.md)). Helm ([`helm`](../practices/helm.md)) packages charts onto a cluster that already exists. etcd ([`etcd`](../practices/etcd.md)) is the key-value store a cluster often uses. Traefik ([`traefik`](../practices/traefik.md)) only routes. Google Cloud Run ([`google-cloud-run`](../practices/google-cloud-run.md)) does not give you this control plane.

## Notes

- **Where to get it.** The download page is `links.get`. It lists kubectl and the other binaries per operating system, and the control-plane images on `registry.k8s.io`.
- **Mounted token.** Every namespace has a ServiceAccount named `default`. A Pod that does not name one is assigned that account, and the kubelet mounts API credentials at `/var/run/secrets/kubernetes.io/serviceaccount/token` unless `automountServiceAccountToken` is false on the Pod or the account. If both are set, the Pod wins. On v1.37 those mounted tokens come from the TokenRequest API, expire, and are revoked when the Pod is deleted, including 60 seconds after the deletion timestamp. A Secret of type `kubernetes.io/service-account-token` is still a token that does not expire. The task page says to mint a time-limited token instead. Node-bound tokens have been stable since v1.33 and that behavior can no longer be switched off.
- **Anonymous calls.** If the authorization mode is not AlwaysAllow, anonymous access is on unless the API server is started with anonymous auth disabled. A request with no credentials is the user `system:anonymous` in the group `system:unauthenticated`. A bad bearer token is rejected; a missing token is anonymous. RBAC does not grant that user access unless a rule names them or that group. An authentication configuration file can limit anonymous calls to chosen paths, such as the health endpoints, and then the command-line flag cannot be set as well.
- **Alternatives.** Cloud Run or Fly ([`fly-io`](../practices/fly-io.md)) when you do not want to run a control plane. Helm when the cluster already exists and you are shipping a chart. Kubernetes when the workload should be Pods on a cluster you operate, after the token mount and the anonymous authenticator have been decided.

## Sources

- [Download Kubernetes](https://kubernetes.io/releases/download/) — accessed 2026-12-14
- [Getting started](https://kubernetes.io/docs/setup/) — accessed 2026-12-14
- [Configure Service Accounts for Pods](https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/) — accessed 2026-12-14
- [Authenticating](https://kubernetes.io/docs/reference/access-authn-authz/authentication/) — accessed 2026-12-14
