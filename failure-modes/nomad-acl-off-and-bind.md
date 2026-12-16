---
id: nomad-acl-off-and-bind
title: Nomad accepted a request with no token on every interface
tags: [nomad, acl, scheduler, auth]
kind: knowledge
status: active
updated: 2026-12-16
when_to_use: A Nomad HTTP port accepted a job or an exec with no token, or dev mode was not the process bound to every interface
---

## Summary

Nomad's default bind is every interface, and ACL enforcement is off until you enable it and bootstrap. A request with no token is how the HTTP API behaves in that default. Dev mode is the path that binds localhost instead ([`nomad`](../practices/nomad.md)).

## Notes

- **Off means the API does not ask for a token.** `acl.enabled` is false unless the stanza sets it. The HTTP API describes `X-Nomad-Token` and bearer tokens as what you send when ACLs are enabled. Policy and token management APIs are not available until ACLs are enabled, so there is no policy layer on the default agent.
- **Enable and bootstrap are two steps.** Setting `enabled = true` and restarting does not turn on default-deny. The bootstrap guide says default-deny starts when the bootstrap command runs, and that this interrupts access. After that, a request with no token uses the anonymous policy. There is no anonymous policy until you create one, so those requests are denied. Deleting that policy returns to deny. The guide's sample policy is read-only (list and read jobs, read on agent, operator, quota, node, and host volumes). The command in that guide labels the same policy with a description that says full-access. The description string is not the rule set.
- **Clients are a second door.** Allocation exec and other client endpoints are enforced on the client. A server with ACLs on and a client with ACLs off still accepts those calls at the client. The ACL page says every agent should use the same `enabled` value.
- **The example config is the wide one.** The agent configuration page shows `bind_addr = "0.0.0.0"` and comments that this is the default, then enables server and client and the `raw_exec` plugin, with no `acl` block and no `tls` block. `tls.http` and `tls.rpc` default to false. `verify_https_client` defaults to false, which the TLS page conditions on ACLs being enabled. Dev mode (`-dev`) binds localhost; a normal agent does not.
- **Merge will not turn a flag off.** An empty value in a later config file is ignored. Writing `enabled = false` does not clear a server or client that an earlier file set to true.

## Sources

- [Nomad agent configuration](https://developer.hashicorp.com/nomad/docs/configuration) — accessed 2026-12-16
- [acl block](https://developer.hashicorp.com/nomad/docs/configuration/acl) — accessed 2026-12-16
- [tls block](https://developer.hashicorp.com/nomad/docs/configuration/tls) — accessed 2026-12-16
- [Bootstrap the ACL system](https://developer.hashicorp.com/nomad/docs/secure/acl/bootstrap) — accessed 2026-12-16
- [HTTP API](https://developer.hashicorp.com/nomad/api-docs) — accessed 2026-12-16
