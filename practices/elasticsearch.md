---
id: elasticsearch
title: Elasticsearch — the search server you run
tags: [elasticsearch, search, elastic, security]
kind: tool
status: active
updated: 2026-12-14
when_to_use: Running Elasticsearch yourself, where the first start binds HTTP on every interface, prints the elastic password once, and requires HTTPS on port 9200
---

## Summary

**Elasticsearch** is the search server. The download page read 2026-12-14 lists **9.6.0**, released 7 December 2026. That default distribution is under the Elastic License and includes the free features. A first start configures security on its own: TLS certificates, a password for the `elastic` superuser, and a Kibana enrollment token. The archive install page says that first start binds the HTTP layer to every interface and the transport layer to localhost, and the HTTP port is **9200** ([`elasticsearch-open-http-and-password`](../failure-modes/elasticsearch-open-http-and-password.md)). Elastic Cloud ([`elastic-cloud`](../practices/elastic-cloud.md)) hosts this engine. OpenSearch ([`opensearch`](../practices/opensearch.md)) is the Apache-2.0 engine you run yourself.

## Notes

- **Where to get it.** The download page is `links.get`. It lists archives, package repositories, and containers. The same page also offers a local start script. Use the archive or the package repository on that page. The archive install is the source for the bind and password facts below.
- **First start.** With security unset and the data directory empty, the node generates HTTP and transport TLS, writes those settings, sets the `elastic` password, and prints that password and a Kibana enrollment token on the terminal. The token lasts **30 minutes**. A later start does not print the password again. RPM and Debian packages do not print the `elastic` password at startup; reset it. Redirecting that first start’s output to a file skips automatic security setup. Setup is also skipped when `xpack.security.enabled` already has a value, when HTTP or transport TLS settings are already set, or when discovery settings are already set, except `discovery.type` of `single-node` or an initial master list that names only this node.
- **Who can connect.** The archive page says the security auto-configuration binds HTTP to `0.0.0.0` and transport to localhost, so another host can open the HTTP port while only this host can join the cluster. A later section of the same page says Elasticsearch runs on localhost until `network.host` is set, which is the setting other nodes need. A client call on port 9200 uses `https`. The `elastic` user is a superuser. The built-in users page says not to use it for ordinary work once other users exist.
- **Alternatives.** Elastic Cloud when the trial and the hosted MCP server are enough. OpenSearch when the engine has to be Apache-2.0. Algolia ([`algolia`](../practices/algolia.md)) when the job is catalog search. Elasticsearch when the index should stay on hosts you operate and the license can be the Elastic License.

## Sources

- [Download Elasticsearch](https://www.elastic.co/downloads/elasticsearch) — accessed 2026-12-14
- [Install Elasticsearch from archive on Linux or macOS](https://www.elastic.co/docs/deploy-manage/deploy/self-managed/install-elasticsearch-from-archive-on-linux-macos) — accessed 2026-12-14
- [Automatic security setup](https://www.elastic.co/docs/deploy-manage/security/self-auto-setup) — accessed 2026-12-14
- [Built-in users in self-managed clusters](https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/built-in-users) — accessed 2026-12-14
