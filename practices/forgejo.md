---
id: forgejo
title: Forgejo — a git forge you run, with the installer still reachable
kind: tool
tags: [forgejo, git, forge, self-hosted]
status: active
updated: 2026-12-18
when_to_use: Hosting git on Forgejo you run, where the installer stays open on every interface and registration is allowed, instead of Gitea or a hosted forge
---

## Summary

**Forgejo** is a git forge you run. The download page on 2026-12-18 lists **v17.0.4**. A fresh process listens on **0.0.0.0:3000**, and `INSTALL_LOCK` stays false until something sets it, so the installation page remains reachable ([`forgejo-install-open`](../failure-modes/forgejo-install-open.md)). The first user to register is granted administrative permissions. Gitea ([`gitea`](../practices/gitea.md)) is the other forge you run, with the same open-installer shape. Forgejo says it is no longer guaranteed to stay compatible with Gitea.

## Notes

- **Where to get it.** The download page is `links.get`. It lists Linux binaries and the container image `codeberg.org/forgejo/forgejo`. A mirror uses `code.forgejo.org`. This note does not repeat the download commands. Stable releases come every three months, and an LTS release every year.
- **What the cheat sheet opens.** `HTTP_ADDR` defaults to `0.0.0.0` and `HTTP_PORT` to `3000`. `INSTALL_LOCK` defaults to false, which leaves the installation page accessible. `SECRET_KEY` and `INTERNAL_TOKEN` have no default value. The built-in SSH server defaults off. Custom git hooks stay disabled (`DISABLE_GIT_HOOKS` true) until an admin turns them on. The cheat sheet warns that enabling them lets a user with that privilege run code as the Forgejo OS user.
- **Registration.** `DISABLE_REGISTRATION` defaults to **false**, so registration is allowed. `REGISTER_EMAIL_CONFIRM` defaults to false. The installation page says the first registered user is granted administrative permissions. The binary install page says to create the administrator during the web installer, especially if self-registration is disabled.
- **After install.** The binary guide says the installer writes `app.ini`, and that the config directory can be made read-only for the Forgejo user afterwards. SQLite needs no separate database. The guide says SQLite is enough for at least 10 users.
- **Upgrades from Gitea.** The download page says upgrades from an older Gitea are tested against the newest Forgejo, and that a Gitea newer than the version Forgejo lists as compatible is not a tested upgrade. Back up first.
- **Alternatives.** Gitea when that project’s release line is the one already installed. A hosted forge when the server should not be yours.

## Sources

- [Get Forgejo](https://forgejo.org/download/) — accessed 2026-12-18
- [Forgejo installation](https://forgejo.org/docs/latest/admin/installation/) — accessed 2026-12-18
- [Installation from binary](https://forgejo.org/docs/latest/admin/installation/binary/) — accessed 2026-12-18
- [Configuration cheat sheet](https://forgejo.org/docs/latest/admin/config-cheat-sheet/) — accessed 2026-12-18
