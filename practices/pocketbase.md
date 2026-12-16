---
id: pocketbase
title: PocketBase — one SQLite backend, locked until a rule is emptied
tags: [pocketbase, sqlite, backend, auth]
kind: tool
category: databases
status: active
updated: 2026-12-16
when_to_use: Serving an app backend from one PocketBase process on SQLite, where an empty API rule lets guests write, instead of hosted Postgres that pauses after a week idle
---

## Summary

**PocketBase** is one process: embedded SQLite, auth, a dashboard, and a REST-style API. The docs intro offers prebuilt **v0.43.1** binaries and says the product is not recommended for production-critical apps before 1.0, because compatibility can break. A default start listens on **127.0.0.1:8090**. Collection rules start locked to superusers; an empty rule opens that action to guests ([`pocketbase-open-api-rule`](../failure-modes/pocketbase-open-api-rule.md)). Supabase ([`supabase`](../practices/supabase.md)) is hosted Postgres that pauses a free project after a week idle. SQLite ([`sqlite`](../practices/sqlite.md)) is the file library without this HTTP API.

## Notes

- **Where to get it.** The docs intro is `links.get`. It links prebuilt archives for Linux, Windows, and macOS, and a releases page for other builds. This note does not repeat a start command. The same page says a first launch prints an installer link for the first superuser, and that the superuser can also be created from the `superuser` command. Data lives in `pb_data` next to the executable. Collection changes can be stored as JS files in `pb_migrations`.
- **What a start opens.** The intro lists `http://127.0.0.1:8090` for static files in `pb_public` when that directory exists, `/_/` for the superuser dashboard, and `/api/` for the API. The production guide's domain form of serve is what requests a Let's Encrypt certificate, and that example is run as root so it can bind ports 80 and 443. The same guide's container example is not an official image; it listens on every interface at port 8080. There is no official container image on that page.
- **Rules.** Each collection has list, view, create, update, and delete rules. The default is locked (`null`): only a superuser, and a non-superuser gets **403**. An empty string allows everyone, including guests. Any other string is a filter. A list filter that does not match returns **200** with an empty list, not an error. View, update, and delete filters that do not match return **404**. A failed create rule returns **400**. Superusers ignore the rules. Auth collections also have a manage rule.
- **Production switches that start off.** The production page says application settings, including the SMTP password and S3 credentials, are stored as plain JSON unless you set an encryption env and pass it at start. It says to enable the built-in rate limiter (present since v0.23.0). A superuser IP allowlist exists since v0.38.0 and is something you turn on; a token used from another address then gets 403. Mail uses the local sendmail command until SMTP is set. The production page also shows a sample encryption key in a profile snippet; that string is an example on the page, not a key to copy.
- **Alternatives.** Supabase ([`supabase`](../practices/supabase.md)) or Firebase ([`firebase`](../practices/firebase.md)) when auth and files should be hosted. Appwrite ([`appwrite`](../practices/appwrite.md)) when the hosted project should pause after a week without console activity. SQLite ([`sqlite`](../practices/sqlite.md)) when there should be no HTTP server.
- **Caveats.** Backups copy `pb_data`, and the server should be stopped for a file copy. A reverse proxy needs the user-IP header setting or the logs show the proxy. The intro says to expect manual migrations until 1.0.

## Sources

- [PocketBase introduction](https://pocketbase.io/docs/) — accessed 2026-12-16
- [API rules and filters](https://pocketbase.io/docs/api-rules-and-filters/) — accessed 2026-12-16
- [Going to production](https://pocketbase.io/docs/going-to-production/) — accessed 2026-12-16
