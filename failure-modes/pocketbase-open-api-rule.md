---
id: pocketbase-open-api-rule
title: PocketBase returned rows to a guest, or hid them as an empty list
tags: [pocketbase, sqlite, api-rules, auth]
kind: knowledge
status: active
updated: 2026-12-16
when_to_use: A PocketBase collection answered a guest, or a list call returned 200 with no rows when the caller was not allowed to see them
---

## Summary

PocketBase locks each API action to superusers until the rule is changed. An empty rule means guests can do that action. A list rule that the caller fails does not return 403; it returns 200 and an empty list, which looks like a collection with no rows ([`pocketbase`](../practices/pocketbase.md)).

## Notes

- **Locked, empty, and filtered are three different results.** Locked (`null`) is the default. A non-superuser gets **403**. An empty string allows superusers, signed-in users, and guests. A non-empty rule is a filter, and it also hides rows. List returns **200** and an empty item list when the filter does not match. Create returns **400**. View, update, and delete return **404**. An agent that treats 200 as "the collection is empty" will miss a locked-down list rule.
- **Superusers skip the rules.** The API rules page says the rules are ignored for an authorized superuser. A superuser token reads and writes every collection. The IP allowlist from v0.38.0 is off until you enable it. After it is on, that token gets 403 from an address outside the list. MFA for the `_superusers` collection is also off until you enable it.
- **The first superuser is created from a link the process prints.** The intro says the first launch generates an installer link. The production guide says that link is written to the service log when you use its example unit, which appends stdout to a file on the server. Creating the superuser from the `superuser` command avoids leaving that link as the only path.
- **The default bind is loopback; the production examples are not.** The intro's routes are on `127.0.0.1:8090`. The production domain example binds the public HTTP and HTTPS ports. The container example on that page listens on every interface at port 8080 and is not an official image. Settings, including the SMTP password and object-storage credentials, sit in the database as plain JSON unless encryption is turned on at start. The sample key printed on that page is an illustration.
- **A guest write is the empty create rule.** The default create rule is locked. Clearing it, which the dashboard presents as open to everyone, is what lets an unauthenticated client insert a row. The same empty value on list or view is what publishes the rows.

## Sources

- [PocketBase introduction](https://pocketbase.io/docs/) — accessed 2026-12-16
- [API rules and filters](https://pocketbase.io/docs/api-rules-and-filters/) — accessed 2026-12-16
- [Going to production](https://pocketbase.io/docs/going-to-production/) — accessed 2026-12-16
