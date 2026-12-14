---
id: elasticsearch-open-http-and-password
title: Elasticsearch HTTP was open, or the elastic password was lost
tags: [elasticsearch, auth, network, tls]
kind: knowledge
status: active
updated: 2026-12-14
when_to_use: A first Elasticsearch start answered on a non-local address, an HTTP URL failed, or the elastic password never appeared
---

## Summary

Elasticsearch ([`elasticsearch`](../practices/elasticsearch.md)) turns security on at first start and prints the `elastic` password once. The archive install page also binds that first HTTP listener to every interface. An agent that treats the port as loopback-only, calls it with `http`, or starts the process with output redirected will not get the cluster it expected.

## Notes

- **HTTP is not the transport bind.** The archive page says security auto-configuration binds the HTTP layer to `0.0.0.0` and the transport layer to localhost. Another machine can open port **9200** while it still cannot join the cluster. The same page later says the node runs on localhost until `network.host` changes. That sentence is about other nodes joining. It does not undo the HTTP bind.
- **The password is a one-time print.** The archive page says the `elastic` password and the Kibana enrollment token are written to the terminal. The token lasts 30 minutes. The automatic-setup page says RPM and Debian installs do not print the password, and that redirecting output to a file skips automatic security setup entirely. Credentials from a successful auto-setup are visible on that first terminal only.
- **A pre-set security flag skips the setup.** If `xpack.security.enabled` already has a value, or HTTP or transport TLS settings are already present, the node starts with that configuration and does not generate a password. A client that uses `http://` against a secured node fails; the archive page says the call has to be `https`.

## Sources

- [Install Elasticsearch from archive on Linux or macOS](https://www.elastic.co/docs/deploy-manage/deploy/self-managed/install-elasticsearch-from-archive-on-linux-macos) — accessed 2026-12-14
- [Automatic security setup](https://www.elastic.co/docs/deploy-manage/security/self-auto-setup) — accessed 2026-12-14
