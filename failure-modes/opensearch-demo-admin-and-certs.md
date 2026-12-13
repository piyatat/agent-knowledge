---
id: opensearch-demo-admin-and-certs
title: OpenSearch refused to start, or a cluster was left on the demo setup
tags: [opensearch, search, security, passwords]
kind: knowledge
status: active
updated: 2026-12-13
when_to_use: An OpenSearch node failed to start on the admin password, or a cluster was still using demo certificates and demo users
---

## Summary

OpenSearch ([`opensearch`](../practices/opensearch.md)) from 2.12 on will not finish a fresh demo install without a strong `OPENSEARCH_INITIAL_ADMIN_PASSWORD`. That variable does not reset the password later. The demo users other than `admin` keep publicly documented passwords, and the demo certificates are not a production TLS setup.

## Notes

- **First start.** The passwords page says there is no default admin password. If the variable is missing or the password fails the installer rules, the cluster does not start. Rules that reject a password include length, character classes, a zxcvbn score below `strong`, and similarity to the username `admin`. A password that meets the character checklist can still fail the score.
- **The variable is not a reset.** It is read once, when the demo installer runs. A later start ignores it. A cluster that already has `opensearch.yml` does not run the installer. After that, `admin` is reserved: Dashboards and the REST API will not change it. The documented reset edits `internal_users.yml` and loads it with the security admin tool, which overwrites internal users created through the API.
- **Public demo users.** `kibanaserver`, `kibanaro`, `logstash`, `readall`, and `snapshotrestore` are created with the default passwords shipped in the demo files. The passwords page calls those credentials public knowledge. Leaving them, or leaving the demo certificates, is the configuration the demo page says not to use in production.
- **Turning security off.** `DISABLE_SECURITY_PLUGIN` skips the plugin in Docker. The demo page says not to do that. The downloads page's minimum build has no security plugin and is labeled for embedding, not as an end-user cluster.

## Sources

- [Security demo configuration](https://docs.opensearch.org/latest/security/configuration/demo-configuration/) — accessed 2026-12-13
- [Managing passwords](https://docs.opensearch.org/latest/security/configuration/passwords/) — accessed 2026-12-13
- [Download and get started](https://opensearch.org/downloads/) — accessed 2026-12-13
