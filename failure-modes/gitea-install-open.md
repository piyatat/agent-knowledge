---
id: gitea-install-open
title: Gitea’s installer was still reachable on every interface
tags: [gitea, forge, auth, registration]
kind: knowledge
status: active
updated: 2026-12-15
when_to_use: A Gitea installer was still reachable, or a new account registered itself on a server that listens on every interface
---

## Summary

Gitea ([`gitea`](../practices/gitea.md)) 28.4.0 listens on **0.0.0.0:3000** with `INSTALL_LOCK` false. Until that lock is true, the installation page is part of the public HTTP service. The release’s example config and the live cheat sheet also disagree on whether a stranger can register.

## Notes

- **The installer is the admin path.** The cheat sheet says `INSTALL_LOCK` false leaves the installation page accessible. The binary install page says the installer writes `app.ini`, and that a config the installer cannot write must set the lock plus `SECRET_KEY` and `INTERNAL_TOKEN` itself. The v28.4.0 example leaves the lock false and both secrets empty. The install page’s own bind error is `listen tcp 0.0.0.0:3000`.
- **Registration.** The v28.4.0 example sets `DISABLE_REGISTRATION` false and does not require email confirmation. The cheat sheet currently says `DISABLE_REGISTRATION` is true. An instance that followed the example file still shows a registration button. An instance that followed the cheat sheet does not. Read the file that process loaded.
- **What is not the open door.** `DISABLE_GIT_HOOKS` defaults to true, so custom hooks are off until an admin enables them. The cheat sheet says enabling them lets those users run code as the OS user that runs Gitea, and turning the setting back on does not delete hooks already written. The built-in SSH server defaults off. Actions default on, and the example’s plugin host is GitHub.

## Sources

- [Configuration cheat sheet](https://docs.gitea.com/administration/config-cheat-sheet) — accessed 2026-12-15
- [Installation from binary](https://docs.gitea.com/installation/install-from-binary) — accessed 2026-12-15
- [Gitea v28.4.0 example config](https://github.com/go-gitea/gitea/blob/v28.4.0/custom/conf/app.example.ini) — accessed 2026-12-15
