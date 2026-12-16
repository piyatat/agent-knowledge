---
id: nomad
title: Nomad — a scheduler you run, with ACLs off and every interface bound
tags: [nomad, hashicorp, scheduler, auth]
kind: tool
category: hosting
status: active
updated: 2026-12-16
when_to_use: Scheduling jobs on Nomad you run, where ACLs stay off and the default bind is every interface, instead of kubeadm where a request with no credentials is still a user
---

## Summary

**Nomad** schedules jobs on machines you run. The install page shows version **2.1.1**. The default bind address is **0.0.0.0**, HTTP is port **4646**, and ACL enforcement defaults to off ([`nomad-acl-off-and-bind`](../failure-modes/nomad-acl-off-and-bind.md)). Kubernetes ([`kubernetes`](../practices/kubernetes.md)) is the other cluster you install yourself; its API still treats a request with no credentials as a user. Consul ([`consul`](../practices/consul.md)) is the catalog on the same vendor's site, and its HTTP API starts on loopback.

## Notes

- **Where to get it.** The install page is `links.get`. It lists package repositories and a binary download, and the version printed there is 2.1.1. This note does not repeat those commands. Community Edition checks for updates unless `disable_update_check` is set; the configuration page says that check defaults to off on Nomad Enterprise.
- **What a start opens.** `bind_addr` defaults to `0.0.0.0` and covers HTTP, RPC, and Serf. Ports default to **4646**, **4647**, and **4648**. Dev mode (`-dev`) is the exception: it binds localhost. Server and client stanzas are unset until you add them. The configuration page's own example turns both on, sets `bind_addr` to that default, enables the `raw_exec` plugin, and does not set an `acl` block. The same page says an empty value does not turn a flag back off when a later file is merged, so you cannot disable server mode by writing `false` over `true`.
- **ACLs.** `acl.enabled` defaults to **false**. The HTTP API says a token is what you send when ACLs are enabled, via `X-Nomad-Token` or a bearer token. Turning `enabled` on does not apply default-deny by itself. Default-deny starts when the ACL system is bootstrapped. Until an anonymous policy exists, a request with no token is denied after that bootstrap. Clients enforce their own endpoints, including allocation exec, only if they also have ACLs enabled. A management token is not limited by policies.
- **TLS.** `tls.http` and `tls.rpc` both default to **false**. `verify_https_client` defaults to false, and the TLS page says that is safe so long as ACLs are enabled. The gossip and RPC ports are separate from HTTP and follow the same default bind.
- **Alternatives.** Kubernetes ([`kubernetes`](../practices/kubernetes.md)) when the unit of work is a Pod and a ServiceAccount. A single container engine such as Podman ([`podman`](../practices/podman.md)) when there is no cluster scheduler. Consul ([`consul`](../practices/consul.md)) when the job is service discovery rather than scheduling.
- **Caveats.** The configuration example is not a locked-down cluster. Data center defaults to `dc1` and region to `global`. Changing region after the data directory has state can overwrite that state.

## Sources

- [Install Nomad](https://developer.hashicorp.com/nomad/install) — accessed 2026-12-16
- [Nomad agent configuration](https://developer.hashicorp.com/nomad/docs/configuration) — accessed 2026-12-16
- [acl block](https://developer.hashicorp.com/nomad/docs/configuration/acl) — accessed 2026-12-16
- [tls block](https://developer.hashicorp.com/nomad/docs/configuration/tls) — accessed 2026-12-16
- [Bootstrap the ACL system](https://developer.hashicorp.com/nomad/docs/secure/acl/bootstrap) — accessed 2026-12-16
- [HTTP API](https://developer.hashicorp.com/nomad/api-docs) — accessed 2026-12-16
