---
id: authelia-https-and-lite-password
title: An Authelia portal was served without HTTPS, or the lite bundle still used the sample password
kind: knowledge
tags: [authelia, auth, https, defaults]
status: active
updated: 2026-12-18
when_to_use: An Authelia login was reached over plain HTTP, or the lite Compose user still signed in with the sample password
---

## Summary

Authelia ([`authelia`](../practices/authelia.md)) must be served over HTTPS, including for a test setup. The process default is plain HTTP on port **9091**, on every interface. The lite Compose bundle includes a sample user whose password is `authelia`. The access-control default policy is deny, so an open port is not the same as an open login, but the sample password and a missing HTTPS front are the failures the official pages call out.

## Notes

- **HTTPS is required.** The get-started guide says Authelia must use the `https` scheme and that this is not optional even for testing. The server configuration says the process typically listens unencrypted. A proxy that forwards to `tcp://:9091/` without TLS in front leaves the portal on plain HTTP.
- **The lite bundle password.** The Docker page says the lite bundle’s `users_database.yml` has a default password `authelia` for the `authelia` user, and that you should change the username, the password, or both before starting the stack. Leaving that file unchanged leaves a published login.
- **Deny is the default policy.** `default_policy` defaults to `deny`. A missing rule does not open the site. A `bypass` rule does skip authentication for the requests it matches.
- **Verbose health can leak backend errors.** `/api/health` needs no login. The detailed verbose response can include connection strings, host names, and directory base DNs. That option is off by default.

## Sources

- [Authelia get started](https://www.authelia.com/integration/prologue/get-started/) — accessed 2026-12-18
- [Authelia Docker](https://www.authelia.com/integration/deployment/docker/) — accessed 2026-12-18
- [Authelia server configuration](https://www.authelia.com/configuration/miscellaneous/server/) — accessed 2026-12-18
- [Authelia access control](https://www.authelia.com/configuration/security/access-control/) — accessed 2026-12-18
