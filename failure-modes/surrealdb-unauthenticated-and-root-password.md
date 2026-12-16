---
id: surrealdb-unauthenticated-and-root-password
title: A SurrealDB guest was a root owner, or the first root password would not change
kind: knowledge
tags: [surrealdb, auth, docker, homebrew]
status: active
updated: 2026-12-16
when_to_use: A SurrealDB guest ran as owner, a Homebrew service still used password root, or a new root password did not replace the first one
---

## Summary

SurrealDB ([`surrealdb`](../practices/surrealdb.md)) does not ship with authentication off, but two documented starts do the dangerous thing for you. The Homebrew service uses root / `root`. Unauthenticated mode makes every guest a root owner. A root password set on a new datastore is kept, so a later flag does not rotate it.

## Notes

- **Homebrew starts with a known password.** The `surreal-db` formula's background service uses the root user `root` and the password `root`. The install page says to change it when the server is reachable beyond that machine. The data directory is Homebrew's `var` path.
- **The Docker sample password is `secret`.** The Docker guide's authenticated example creates user `root` with password `secret` and publishes the container port. Inside the image the server listens on `0.0.0.0:8000`, not on loopback. The host binary's default is `127.0.0.1:8000`.
- **Guests become owners.** `--unauthenticated` disables authentication. Any guest then has the permissions of a root user with the `OWNER` role. That is separate from the host bind: a container that publishes the port and starts unauthenticated is reachable as owner.
- **The first password sticks.** The root user, and the default `main` namespace and database, are created only when the datastore is new. Another start with a different username or password changes nothing. Rotating the password is an `ALTER USER` or `DEFINE USER OVERWRITE` inside the database, not a new process flag.
- **A relative data path fails closed.** In the 4.0 image, a storage path without a leading slash is resolved from `/`. The container user is `nonroot` (UID **65532**) and cannot write there, so the server exits with a permission error instead of silently using another directory.

## Sources

- [Install SurrealDB](https://surrealdb.com/docs/running/installation) — accessed 2026-12-16
- [SurrealDB Docker](https://surrealdb.com/docs/running/docker) — accessed 2026-12-16
- [surreal db start](https://surrealdb.com/docs/reference/cli/db/commands/start) — accessed 2026-12-16
