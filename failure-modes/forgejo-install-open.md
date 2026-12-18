---
id: forgejo-install-open
title: A Forgejo installer was still reachable, or a stranger registered the first admin
kind: knowledge
tags: [forgejo, forge, auth, registration]
status: active
updated: 2026-12-18
when_to_use: A Forgejo installer was still reachable on port 3000, or the first visitor registered and became the administrator
---

## Summary

Forgejo ([`forgejo`](../practices/forgejo.md)) listens on **0.0.0.0:3000** with `INSTALL_LOCK` false. Until that lock is true, the installation page is part of the public HTTP service. Registration is allowed by default, and the first user is granted administrative permissions.

## Notes

- **The installer is the admin path.** The cheat sheet says `INSTALL_LOCK` false leaves the installation page accessible. The binary install page says the web UI is the initial configuration screen, reached at port 3000. An instance that can be reached before that lock is set can be claimed by whoever opens it first.
- **The first registrant is the admin.** The installation page says the first user to register is granted administrative permissions. `DISABLE_REGISTRATION` defaults to false, and email confirmation defaults off. An open instance can therefore gain an administrator who was not the operator.
- **What is not the open door.** `DISABLE_GIT_HOOKS` defaults to true. The cheat sheet says enabling custom hooks lets those users run code as the OS user that runs Forgejo. The built-in SSH server defaults off. `SECRET_KEY` and `INTERNAL_TOKEN` start empty and must be set; losing `SECRET_KEY` makes data it encrypted, such as 2FA secrets, unreadable.

## Sources

- [Configuration cheat sheet](https://forgejo.org/docs/latest/admin/config-cheat-sheet/) — accessed 2026-12-18
- [Forgejo installation](https://forgejo.org/docs/latest/admin/installation/) — accessed 2026-12-18
- [Installation from binary](https://forgejo.org/docs/latest/admin/installation/binary/) — accessed 2026-12-18
- [Get Forgejo](https://forgejo.org/download/) — accessed 2026-12-18
