---
id: kubernetes-default-token-and-anonymous
title: A Pod called the API with a mounted token, or a request with no credentials was anonymous
tags: [kubernetes, service-account, auth, tokens]
kind: knowledge
status: active
updated: 2026-12-14
when_to_use: A Pod could call the Kubernetes API with a mounted token, or a request with no credentials was accepted as an anonymous user
---

## Summary

Kubernetes ([`kubernetes`](../practices/kubernetes.md)) gives a new Pod the namespace default ServiceAccount and mounts an API token unless that mount is turned off. With the usual authorizer, a call that sends no credentials is still a user, `system:anonymous`, rather than a hard rejection.

## Notes

- **The token is on by default.** The task page says the kubelet mounts credentials at `/var/run/secrets/kubernetes.io/serviceaccount/token` until `automountServiceAccountToken` is false. The Pod value wins over the ServiceAccount value. What that token can do depends on the authorization policy for that account, not on the mount itself.
- **A projected token expires. A token Secret does not.** On v1.37 the automatic mount uses the TokenRequest API. Those tokens are time-bounded and are revoked when the Pod is deleted, including 60 seconds after the deletion timestamp. A Secret of type `kubernetes.io/service-account-token` is the documented way to keep a token that never expires. That Secret is the one to keep out of an agent checkout and a prompt.
- **No credential is still an identity.** The authentication page says anonymous access is enabled by default when the authorization mode is not AlwaysAllow. A missing token becomes `system:anonymous` in `system:unauthenticated`. An invalid bearer token is a 401. RBAC allows that anonymous user only when a rule names them or the group. Health endpoints can be opened to anonymous traffic in the authentication configuration; other paths stay closed to them unless a rule says otherwise.

## Sources

- [Configure Service Accounts for Pods](https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/) — accessed 2026-12-14
- [Authenticating](https://kubernetes.io/docs/reference/access-authn-authz/authentication/) — accessed 2026-12-14
