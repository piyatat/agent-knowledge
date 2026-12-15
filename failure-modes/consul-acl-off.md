---
id: consul-acl-off
title: Consul answered the catalog with no ACL, or allow was still the default policy
tags: [consul, acl, service-discovery, auth]
kind: knowledge
status: active
updated: 2026-12-15
when_to_use: A Consul HTTP or DNS port answered with no ACL token, or enabling ACLs still allowed every operation the rules did not name
---

## Summary

Consul ([`consul`](../practices/consul.md)) ships with ACLs off. The HTTP API and DNS listen on loopback, so a local client can use the catalog with no token. Moving `client_addr` off loopback before ACLs are enabled exposes that same API. After ACLs are enabled, `default_policy` **allow** still permits any operation no rule names.

## Notes

- **Off until configured.** The secure overview says Consul is not secure by default. Gossip encryption, mutual TLS, and ACLs are separate switches. The ACL reference describes `enabled` as the switch, and says `default_policy` does nothing until ACLs are on. `primary_datacenter` has to agree across the datacenter or ACL enforcement does not start.
- **Allow is a denylist.** `default_policy` defaults to **allow**: an operation with no matching rule is permitted. **deny** is the allowlist. The reference says the allow default will change in a future major release. The current reference still says allow. The install page lists 2.1.1.
- **Loopback is the other half.** `client_addr` defaults to 127.0.0.1 and `bind_addr` defaults to 0.0.0.0. Cluster traffic is already on every interface. The HTTP API (port 8500) and DNS (port 8600) stay on loopback until `client_addr` or the `addresses` block changes. A deployment example sets `client_addr` to 0.0.0.0; that is the step that publishes the API.
- **Script checks are a separate opt-in.** `enable_script_checks` defaults to false. The secure overview says enabling it can allow remote execution and points at `enable_local_script_checks` instead.

## Sources

- [Secure Consul](https://developer.hashicorp.com/consul/docs/secure) — accessed 2026-12-15
- [ACL parameters](https://developer.hashicorp.com/consul/docs/reference/agent/configuration-file/acl) — accessed 2026-12-15
- [General agent parameters](https://developer.hashicorp.com/consul/docs/reference/agent/configuration-file/general) — accessed 2026-12-15
- [Install Consul](https://developer.hashicorp.com/consul/install) — accessed 2026-12-15
- [Deployment guide](https://developer.hashicorp.com/consul/tutorials/production-vms/deployment-guide) — accessed 2026-12-15
