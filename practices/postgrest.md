---
id: postgrest
title: PostgREST — HTTP over a Postgres schema you already run
tags: [postgrest, postgresql, api, http]
kind: tool
category: databases
status: active
updated: 2026-12-15
when_to_use: Exposing Postgres tables as HTTP with PostgREST, where the server binds every IPv4 address and a request with no JWT runs as the anonymous role if one is set
---

## Summary

**PostgREST** turns a Postgres schema into an HTTP API. The release page's latest is **v16.8** (10 December 2026). The install page supports PostgreSQL 14 and newer. The default bind is every IPv4 address on port 3000. A request with no JWT uses the anonymous role when that role is set ([`postgrest-anon-role-and-bind`](../failure-modes/postgrest-anon-role-and-bind.md)). This is the API in front of a database you already run. PostgreSQL ([`postgresql`](../practices/postgresql.md)) is the server. Supabase ([`supabase`](../practices/supabase.md)) hosts a PostgREST-style API with its own auth.

## Notes

- **Where to get it.** The release page is `links.get`. It publishes precompiled archives. The install page also names Homebrew, FreeBSD ports, distribution packages, Chocolatey, Scoop, and the image `postgrest/postgrest`. This note does not repeat those commands.
- **What has to be set before it serves.** The configuration page says the process can start with no parameters and still will not serve requests until it has an anonymous role or a JWT secret. `db-anon-role` has no default; when it is unset, anonymous access is blocked. The sample config sets it to `anon` and includes a JWT secret. The sample comment says that secret needs at least 32 characters.
- **Who a request becomes.** The auth page says the database user in the connection string is the authenticator role and should not be a superuser. A valid JWT with a role claim runs `SET LOCAL ROLE` to that role, which the authenticator must be granted. No JWT, or a JWT without a role claim, switches to the anonymous role. `jwt-aud` is unset by default, so any `aud` claim is accepted. `alg=none` is rejected.
- **What is exposed.** `db-schemas` defaults to `public`. `server-host` defaults to `!4`, which the configuration page defines as any IPv4 address. `server-port` defaults to 3000. When CORS origins are unset or empty, any origin is accepted. The install page's compose example sets the host to `0.0.0.0`, publishes port 3000, and does not set an anonymous role or a JWT secret.
- **Alternatives.** PostgreSQL when clients should use the database protocol. Supabase when the API, auth, and database should be one hosted project. PostgREST when the tables already live on a server you operate.

## Sources

- [PostgREST releases](https://github.com/PostgREST/postgrest/releases/latest) — accessed 2026-12-15
- [Installation](https://docs.postgrest.org/en/stable/explanations/install.html) — accessed 2026-12-15
- [Configuration](https://docs.postgrest.org/en/stable/references/configuration.html) — accessed 2026-12-15
- [Authentication](https://docs.postgrest.org/en/stable/references/auth.html) — accessed 2026-12-15
