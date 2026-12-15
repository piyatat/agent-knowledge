---
id: consul
title: Consul — the service catalog you run
tags: [consul, hashicorp, service-discovery, hosting]
kind: tool
category: hosting
status: active
updated: 2026-12-15
when_to_use: Running a Consul catalog for service discovery, where ACLs and traffic encryption stay off until configured and the HTTP API starts on loopback, instead of a mesh proxy
---

## Summary

**Consul** (HashiCorp) is a service catalog and service mesh control plane you run. The install page lists **2.1.1** as the binary download and the package-channel version. The secure overview says Consul is not secure by default: gossip encryption, mutual TLS, and ACLs are features you turn on. The HTTP API and DNS stay on loopback until `client_addr` changes ([`consul-acl-off`](../failure-modes/consul-acl-off.md)). Envoy ([`envoy`](../practices/envoy.md)) is the data-plane proxy. Vault ([`hashicorp-vault`](../practices/hashicorp-vault.md)) is the secrets server from the same vendor. Kubernetes ([`kubernetes`](../practices/kubernetes.md)) discovers services inside a cluster you already run.

## Notes

- **Where to get it.** The install page is `links.get`. It lists 2.1.1 for the binary downloads and the package channels. The Linux section of that page includes a repository snippet; this note does not repeat it.
- **What listens.** `client_addr` defaults to **127.0.0.1**, so the HTTP API, DNS, and gRPC client interfaces accept loopback only. `bind_addr` defaults to **0.0.0.0** for cluster traffic and advertises a private IPv4 address; more than one private IPv4 address makes the agent exit at startup. HTTP is port **8500**. DNS is **8600** (TCP and UDP). Server RPC is **8300**. Serf LAN is **8301**. HTTPS defaults to disabled. Plaintext gRPC defaults to disabled, except in dev mode. Servers enable gRPC with TLS on **8503**.
- **ACLs and checks.** The ACL reference describes `enabled` as the switch that turns ACLs on. `default_policy` defaults to **allow** and has no effect until ACLs are enabled; the same page says that default will change in a future major release, and 2.1.1 has not changed it. `primary_datacenter` has to be set for ACL enforcement. `enable_script_checks` defaults to false. The secure overview says turning script checks on can allow remote execution and recommends `enable_local_script_checks` instead.
- **Alternatives.** Envoy when the job is the proxy, not the catalog. Kubernetes when the cluster already has Service objects. Vault when the job is short-lived secrets rather than service discovery.

## Sources

- [Install Consul](https://developer.hashicorp.com/consul/install) — accessed 2026-12-15
- [Secure Consul](https://developer.hashicorp.com/consul/docs/secure) — accessed 2026-12-15
- [General agent parameters](https://developer.hashicorp.com/consul/docs/reference/agent/configuration-file/general) — accessed 2026-12-15
- [ACL parameters](https://developer.hashicorp.com/consul/docs/reference/agent/configuration-file/acl) — accessed 2026-12-15
