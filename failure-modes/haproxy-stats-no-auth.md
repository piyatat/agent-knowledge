---
id: haproxy-stats-no-auth
title: HAProxy stats answered with no login after stats enable
tags: [haproxy, stats, auth, proxy]
kind: knowledge
status: active
updated: 2026-12-14
when_to_use: An HAProxy stats page answered with no login after stats enable, or the page still showed the version
---

## Summary

In the HAProxy 3.5 manual, `stats enable` alone turns on the statistics page with no authentication. The default path is `/haproxy?stats`. The version is included until `stats hide-version` is set.

## Notes

- **No login is the documented default.** HAProxy ([`haproxy`](../practices/haproxy.md)) lists the build-time defaults next to `stats enable`: URI `/haproxy?stats`, realm "HAProxy Statistics", `stats auth` unset, and no scope restriction. The same section says to set the other values so the defaults are not what you are running.
- **Auth is a separate line.** `stats auth` is the username and password. Several lines are several accounts. Without that line, the page the statement just enabled does not ask for one.
- **The version is a separate switch.** `stats hide-version` is what stops the page from reporting the HAProxy version. `stats enable` does not hide it. The stats socket is not this page: its own default is 10 concurrent connections and a 10 second timeout.

## Sources

- [HAProxy 3.5 configuration manual](https://docs.haproxy.org/3.5/configuration.html) — accessed 2026-12-14
