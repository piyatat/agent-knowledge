---
id: helm
title: Helm — package and upgrade Kubernetes releases
tags: [helm, kubernetes, charts, hooks]
kind: tool
status: active
updated: 2026-12-12
when_to_use: Packaging a Kubernetes app as a Helm release, where a hook Job is not part of the release and uninstall does not delete it
---

## Summary

**Helm** is the CLI that installs and upgrades a Kubernetes application from a chart. The install page is where the CLI is downloaded. The current install docs illustrate a Helm 4 binary archive. Community packages (the Homebrew formula `helm`, the Fedora package `helm`, the Winget package `Helm.Helm`) are listed there and are not maintained by the Helm project. A hook Job is not tracked as part of the release, so uninstall does not delete it ([`helm-hook-resources-and-history`](../failure-modes/helm-hook-resources-and-history.md)). Flux ([`flux-cd`](../practices/flux-cd.md)) and Argo CD ([`argo-cd`](../practices/argo-cd.md)) reconcile manifests from Git. Helm is the chart install those tools, or a person, run.

## Notes

- **Releases.** An upgrade targets a release name and a chart. The chart can be a repo reference, a directory, a packaged chart, or a URL. A repo reference uses the latest chart version unless a version constraint is set. Each upgrade keeps at most **10** revisions unless that limit is changed; `0` means no limit. A revision older than the saved history is not there to roll back to.
- **Hooks.** `pre-install`, `post-install`, `pre-upgrade`, `post-upgrade`, `pre-rollback`, `post-rollback`, `pre-delete`, `post-delete`, and `test` run at those points. A Job or Pod hook blocks until it finishes, and a failed hook fails the release. The default wait for one Kubernetes operation, including a hook Job, is **5 minutes**. Hook resources are not part of the release. Uninstall does not remove them. The default hook delete policy only deletes the previous hook resource before the next hook is created. A parent chart cannot turn off hooks declared by a subchart. The `crd-install` hook is gone; CRDs live in `crds/`.
- **Values and dry run.** Later `--set` and values files win. Reusing the last release's values merges new overrides on top. A dry run prints every rendered manifest, including Secrets, unless secret output is hidden.
- **Caveats.** Do not treat a hook's side effect, such as a migration the Job already ran, as something uninstall or rollback will undo. The release manifest never contained that Job.

## Sources

- [Installing Helm](https://helm.sh/docs/intro/install/) — accessed 2026-12-12
- [Chart hooks](https://helm.sh/docs/topics/charts_hooks/) — accessed 2026-12-12
- [helm upgrade](https://helm.sh/docs/helm/helm_upgrade/) — accessed 2026-12-12
