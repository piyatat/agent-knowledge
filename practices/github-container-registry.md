---
id: github-container-registry
title: GitHub Container Registry — ghcr.io images and package links
tags: [github, ghcr, containers, packages]
kind: service
status: active
updated: 2026-12-12
when_to_use: Publishing OCI images to GitHub's Container registry, where a command-line push stays private and unlinked so a later GITHUB_TOKEN push is denied
---

## Summary

The **Container registry** (`ghcr.io`) stores Docker and OCI images on a GitHub user or organization. It is the container side of GitHub Packages, not Docker Hub ([`docker-hub`](../practices/docker-hub.md)), Amazon ECR ([`amazon-ecr`](../practices/amazon-ecr.md)), or Google Artifact Registry ([`google-artifact-registry`](../practices/google-artifact-registry.md)). A push from the command line does not attach the image to a repository. A later GitHub Actions push with `GITHUB_TOKEN` is denied until that package is connected ([`github-container-registry-unlinked-package`](../failure-modes/github-container-registry-unlinked-package.md)).

## Notes

- **Account.** Images live on an existing GitHub account. The working guide linked from this entry is where publishing starts. The first publish is private. Public images on this registry can be pulled with no sign-in. Other GitHub package registries still require a token for a public package.
- **Tokens.** Outside Actions, GitHub Packages accepts a classic personal access token, not a fine-grained token. `read:packages` pulls, `write:packages` pushes, and `delete:packages` deletes. Choosing `write:packages` in the token UI also selects the broad `repo` scope unless the token is created with only the packages scope. Inside Actions, `GITHUB_TOKEN` can publish a package tied to the workflow repository. A classic token with `read:packages` is what pulls a private package from a different repository, unless that repository was granted read access on the package.
- **Linking.** Tagging an image `ghcr.io/NAMESPACE/REPO` does not link it to the repository of that name. Publishing from a workflow with `GITHUB_TOKEN` links the workflow repository automatically. The same token cannot push if a package already exists in that namespace and is not connected to the repository. The image label `org.opencontainers.image.source` set to the repository URL is the documented way to connect a command-line publish. A linked package inherits the repository's permissions unless the organization turned inheritance off. Transferring the repository drops the link, and Actions in the moved repository loses access.
- **Limits.** Each layer is limited to 10 GB. An upload that runs longer than 10 minutes times out. Deleting or restoring a package from Actions through the REST API is still a public preview.
- **Caveats.** Do not assume a successful `docker push` from a laptop means the repository's workflow can push the next tag. Connect the package first, or publish the first version from the workflow.

## Sources

- [Working with the Container registry](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry) — accessed 2026-12-12
- [About permissions for GitHub Packages](https://docs.github.com/en/packages/learn-github-packages/about-permissions-for-github-packages) — accessed 2026-12-12
