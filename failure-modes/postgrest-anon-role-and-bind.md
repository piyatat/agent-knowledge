---
id: postgrest-anon-role-and-bind
title: PostgREST answered with no JWT, or the listener was on every IPv4 address
tags: [postgrest, postgresql, auth, http]
kind: knowledge
status: active
updated: 2026-12-15
when_to_use: A PostgREST port returned rows with no Authorization header, or the process was bound to every IPv4 address on port 3000
---

## Summary

PostgREST ([`postgrest`](../practices/postgrest.md)) binds every IPv4 address on port 3000 unless the host is changed. Anonymous requests are blocked only while `db-anon-role` is unset. The sample config sets that role, and a request with no JWT then runs as it.

## Notes

- **The default listener is not loopback.** `server-host` defaults to `!4`. The configuration page defines that as any IPv4 address. `server-port` defaults to 3000. The install page's compose example sets the host to `0.0.0.0` and publishes that port.
- **Anonymous is off until the role is named.** With `db-anon-role` unset, the server will not serve anonymous requests. The sample file sets the role to `anon`. After that, a missing JWT, or a JWT with no role claim, switches into that role for the request. The grants on that role are the API. The authenticator in the connection string should not be a superuser; it only becomes the roles it has been granted.
- **Audience and CORS do not close it.** `jwt-aud` is unset, so a token for any audience is accepted. CORS origins unset or empty accept any origin. `db-schemas` defaults to `public`, so the exposed surface is that schema's tables, views, and functions the role can use.
- **A secret is the other way to serve.** The process can start with neither an anonymous role nor a JWT secret and still refuse requests. Setting only the secret blocks anonymous calls. Setting the role without narrowing its grants publishes whatever that role can read or write.

## Sources

- [Configuration](https://docs.postgrest.org/en/stable/references/configuration.html) — accessed 2026-12-15
- [Authentication](https://docs.postgrest.org/en/stable/references/auth.html) — accessed 2026-12-15
- [Installation](https://docs.postgrest.org/en/stable/explanations/install.html) — accessed 2026-12-15
