---
id: memcached
title: Memcached — the cache you run
tags: [memcached, cache, database]
kind: tool
category: databases
status: active
updated: 2026-12-14
when_to_use: Caching values in Memcached you run, where a source build listens on every interface with no password, unlike a Debian package bound to loopback
---

## Summary

**Memcached** is the in-memory cache from the Memcached project. The project site on 2026-12-14 lists stable **1.6.47**, with release notes dated 2026-12-12. A source build listens on every interface, TCP port **11211**, with UDP off and no authentication ([`memcached-any-interface-and-no-auth`](../failure-modes/memcached-any-interface-and-no-auth.md)). Ubuntu and Debian packages bind `127.0.0.1` instead. Redis ([`redis`](../practices/redis.md)) and Valkey ([`valkey`](../practices/valkey.md)) are the servers with snapshots and ACLs. This one drops its keys when the process stops.

## Notes

- **Where to get it.** The project site is `links.get`. The 1.6.47 notes point at the source archive on that site. The same notes call the release a large fix set, including closing the connection when authentication fails and rejecting an empty user or password.
- **Listen and UDP.** The 1.6.47 help text says `-l` defaults to `INADDR_ANY` and the TCP port defaults to **11211**. `udpport` is initialized to **0**, and the help text marks UDP as off. The UDP advisory says UDP has been disabled by default since **1.5.6**, and that `-U` with a port turns it back on. The same advisory says Ubuntu and Debian bind `127.0.0.1` in their package config. A source build does not.
- **Authentication.** The SASL page says most deployments sit on a trusted network where any client may connect. SASL requires a build with SASL support and the `-S` flag. It forces the binary protocol and requires a successful authentication before commands. The page says SASL does not encrypt the connection and is not for the open internet. The project site's own telnet example runs `get` and `stats` on port 11211 with no login.
- **Alternatives.** Redis Open Source when the shipped config should bind loopback and you need snapshots. Valkey when the Redis-compatible server should be the one whose install guide binds every interface and has a default user with no password. Memcached when the data is a cache of small values and the listener is limited to the clients that should see it.

## Sources

- [Memcached](https://www.memcached.org/) — accessed 2026-12-14
- [Memcached 1.6.47 release notes](https://github.com/memcached/memcached/wiki/ReleaseNotes1647) — accessed 2026-12-14
- [UDP DDoS advisory](https://docs.memcached.org/advisories/ddos/) — accessed 2026-12-14
- [Binary SASL authentication](https://docs.memcached.org/protocols/binarysasl/) — accessed 2026-12-14
- [memcached.c (1.6.47)](https://github.com/memcached/memcached/blob/1.6.47/memcached.c) — accessed 2026-12-14
