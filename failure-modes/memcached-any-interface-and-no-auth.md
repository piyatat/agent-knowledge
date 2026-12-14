---
id: memcached-any-interface-and-no-auth
title: Memcached answered on every interface with no password
tags: [memcached, cache, auth, network]
kind: knowledge
status: active
updated: 2026-12-14
when_to_use: Memcached accepted a client from another machine with no password, or UDP was turned back on
---

## Summary

Memcached ([`memcached`](../practices/memcached.md)) 1.6.47 listens on every interface unless `-l` says otherwise. Nothing in that default asks for a password. UDP is off until a flag turns it on. A Debian or Ubuntu package is a different default: those configs bind loopback.

## Notes

- **Every interface is the binary default.** The 1.6.47 help text says the listen address defaults to `INADDR_ANY` and the TCP port defaults to **11211**. The SASL documentation describes the common case as a trusted network where clients connect freely. SASL is a separate build plus `-S`, and it does not encrypt traffic.
- **UDP stays off unless asked.** `udpport` starts at 0. The advisory says that has been the default since 1.5.6, after spoofed UDP queries were used to amplify traffic. Setting `-U` to a port enables it again.
- **The package is not the source build.** The same advisory says Ubuntu and Debian bind `127.0.0.1`. A container or a source build that omits `-l` does not inherit that package file. Keys are memory only; stopping the process drops them.

## Sources

- [UDP DDoS advisory](https://docs.memcached.org/advisories/ddos/) — accessed 2026-12-14
- [Binary SASL authentication](https://docs.memcached.org/protocols/binarysasl/) — accessed 2026-12-14
- [memcached.c (1.6.47)](https://github.com/memcached/memcached/blob/1.6.47/memcached.c) — accessed 2026-12-14
- [Memcached 1.6.47 release notes](https://github.com/memcached/memcached/wiki/ReleaseNotes1647) — accessed 2026-12-14
