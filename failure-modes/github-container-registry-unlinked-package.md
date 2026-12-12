---
id: github-container-registry-unlinked-package
title: A GITHUB_TOKEN push to ghcr.io was denied after a command-line publish
tags: [github, ghcr, actions, permissions]
kind: knowledge
status: active
updated: 2026-12-12
when_to_use: A GitHub Actions push to ghcr.io was denied because an earlier command-line push left an unlinked package in that namespace
---

## Summary

GitHub's Container registry ([`github-container-registry`](../practices/github-container-registry.md)) does not link a command-line push to a repository, even when the image name matches the repository. `GITHUB_TOKEN` in that repository then has no permission to push the same package.

## Notes

- **What failed.** The workflow logs in to `ghcr.io` with `GITHUB_TOKEN` and the push is rejected. The image name looks right because someone already pushed `ghcr.io/NAMESPACE/IMAGE` from a laptop or another CI system with a personal access token.
- **Why.** A command-line publish creates a private package scoped to the user or organization and leaves it unconnected. Actions can push a package that the workflow repository owns or that an admin has connected. It cannot take over an existing unlinked package in that namespace.
- **What to change.** Connect the existing package to the repository, or set `org.opencontainers.image.source` to the repository URL on the image before the next publish. Publishing the first version from the workflow links the repository by itself. A classic personal access token is a separate path; a fine-grained token is not accepted for GitHub Packages.
- **Not a Docker Hub limit.** A 429 from Docker Hub ([`docker-hub`](../practices/docker-hub.md)) is a pull quota. This failure is an authorization miss on `ghcr.io`.

## Sources

- [Working with the Container registry](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry) — accessed 2026-12-12
- [About permissions for GitHub Packages](https://docs.github.com/en/packages/learn-github-packages/about-permissions-for-github-packages) — accessed 2026-12-12
