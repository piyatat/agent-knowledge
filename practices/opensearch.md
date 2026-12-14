---
id: opensearch
title: OpenSearch — Apache-2.0 search engine you run
tags: [opensearch, search, lucene, security]
kind: tool
status: active
updated: 2026-12-13
when_to_use: Running the Apache-2.0 OpenSearch engine yourself instead of Elastic Cloud, where a new cluster will not start until a strong admin password is set
---

## Summary

**OpenSearch** is the Apache-2.0 search and analytics engine. The downloads page read 2026-12-13 lists **3.10.1** (24 November 2026) for the engine. The Dashboards image on that same page is **3.10.0**, so the two tags are not one version. A fresh install from 2.12 onward will not start until `OPENSEARCH_INITIAL_ADMIN_PASSWORD` passes the demo installer, and the demo certificates and demo users are not a production setup ([`opensearch-demo-admin-and-certs`](../failure-modes/opensearch-demo-admin-and-certs.md)). Elastic Cloud ([`elastic-cloud`](../practices/elastic-cloud.md)) is hosted Elasticsearch. The Elastic-licensed server you run is Elasticsearch ([`elasticsearch`](../practices/elasticsearch.md)). Algolia ([`algolia`](../practices/algolia.md)), Typesense Cloud ([`typesense-cloud`](../practices/typesense-cloud.md)), and Meilisearch Cloud ([`meilisearch-cloud`](../practices/meilisearch-cloud.md)) are hosted catalog search.

## Notes

- **Where to get it.** The downloads page is `links.get`. It lists packages, container images, and a Docker Compose trial that asks for at least 4 GB of RAM and, on Linux, `vm.max_map_count` of at least 262144. That page also links an observability stack whose install snippet is a piped shell script. The versioned packages on the same page are the artifacts to prefer.
- **Admin password.** From 2.12, the demo configuration requires `OPENSEARCH_INITIAL_ADMIN_PASSWORD` before the first start. There is no default `admin` password, and `admin:admin` from older versions does not work. The password must be 8 to 100 characters, with an upper-case letter, a lower-case letter, a digit, and a special character, and it must score `strong` on zxcvbn. It must not be similar to the name `admin`. A weak password fails the install and the cluster does not start. The variable is read once. Setting it again does not change the password, and it does nothing if `opensearch.yml` is already configured. The demo configuration marks `admin` as reserved, so the REST API and Dashboards cannot change that password afterward.
- **Demo configuration.** Supported distributions run the demo configuration automatically. It installs demo certificates and internal users. The passwords page says `kibanaserver`, `kibanaro`, `logstash`, `readall`, and `snapshotrestore` keep the default passwords published with the demo, so those credentials are public. Only `admin` comes from the environment variable. The demo page says the certificates and settings are not for production. `DISABLE_SECURITY_PLUGIN` can turn the plugin off in Docker; the demo page says that is not recommended. The minimum distribution on the downloads page has no security features and is marked for embedding, not for end users.
- **Alternatives.** Elastic Cloud when the index is already Elasticsearch and a 14-day trial is enough. A catalog product when the agent should search records rather than operate a cluster. OpenSearch when the engine has to be Apache-2.0 and run on hosts you control.

## Sources

- [Download and get started](https://opensearch.org/downloads/) — accessed 2026-12-13
- [Security demo configuration](https://docs.opensearch.org/latest/security/configuration/demo-configuration/) — accessed 2026-12-13
- [Managing passwords](https://docs.opensearch.org/latest/security/configuration/passwords/) — accessed 2026-12-13
