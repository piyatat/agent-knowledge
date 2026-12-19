---
id: gitea
title: Gitea — a git forge you run, with the installer still reachable
tags: [gitea, git, forge, auth]
kind: tool
category: hosting
status: active
updated: 2026-12-15
when_to_use: Hosting git on Gitea you run, where HTTP binds 0.0.0.0:3000 and INSTALL_LOCK stays false, instead of Forgejo or a hosted forge
---

## Summary

**Gitea** is a git forge you run. The releases page lists **v28.4.0** (15 November 2026). The binary install page’s example is that same version. A fresh process listens on **0.0.0.0:3000**, and `INSTALL_LOCK` stays false until something sets it, so the installation page remains reachable ([`gitea-install-open`](../failure-modes/gitea-install-open.md)). Git on the host must be **2.0 or newer**.

## Notes

- **Where to get it.** The binary install page is `links.get`. This note does not repeat its download commands. The Windows filename on that page is `windows-4.0-amd64`. The v28.4.0 release assets are named `windows-amd64.exe`. The page says a hand-written config must set `INSTALL_LOCK`, `SECRET_KEY`, and `INTERNAL_TOKEN` when the web installer is not allowed to write the file. After the installer runs, it recommends making `/etc/gitea` read-only for the Gitea user.
- **What the 28.4.0 example opens.** In the v28.4.0 example config, `HTTP_ADDR` is `0.0.0.0`, `HTTP_PORT` is `3000`, `INSTALL_LOCK` is false, and `SECRET_KEY` and `INTERNAL_TOKEN` are empty. The built-in SSH server is off (`START_SSH_SERVER` false). The OAuth2 provider is on. Custom git hooks are off (`DISABLE_GIT_HOOKS` true) until an admin turns them on. The configuration cheat sheet warns that enabling them lets a user with that privilege run code as the Gitea OS user. Details: [`gitea-install-open`](../failure-modes/gitea-install-open.md).
- **Sign-up, two pages.** The v28.4.0 example comments `DISABLE_REGISTRATION` as false, so registration is allowed and email confirmation is off. The configuration cheat sheet on docs.gitea.com currently lists `DISABLE_REGISTRATION` as true. Plan against the example file shipped with the binary you run. The cheat sheet and the example agree that actions are on. The example’s default actions URL is `github`, so a workflow can fetch a plugin from GitHub ([`github-actions`](../practices/github-actions.md)). Webhooks stay on unless `DISABLE_WEBHOOKS` is set.
- **Alternatives.** GitHub Actions ([`github-actions`](../practices/github-actions.md)) when the forge and the workflows should be GitHub’s. GitLab CI ([`gitlab-ci`](../practices/gitlab-ci.md)) when the jobs should run on GitLab-hosted runners. This Gitea process when the repositories stay on a machine you operate and the installer is locked before the port is reachable.

## Sources

- [Installation from binary](https://docs.gitea.com/installation/install-from-binary) — accessed 2026-12-15
- [Configuration cheat sheet](https://docs.gitea.com/administration/config-cheat-sheet) — accessed 2026-12-15
- [Gitea v28.4.0 example config](https://github.com/go-gitea/gitea/blob/v28.4.0/custom/conf/app.example.ini) — accessed 2026-12-15
- [Gitea releases](https://github.com/go-gitea/gitea/releases/latest) — accessed 2026-12-15
