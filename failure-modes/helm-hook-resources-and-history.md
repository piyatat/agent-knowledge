---
id: helm-hook-resources-and-history
title: Helm left a hook Job behind, or dropped revisions past the history limit
tags: [helm, kubernetes, hooks, rollback]
kind: knowledge
status: active
updated: 2026-12-12
when_to_use: A Helm uninstall left a hook Job in the cluster, or a rollback could not find a revision older than the ten kept by default
---

## Summary

Helm ([`helm`](../practices/helm.md)) does not track hook resources as part of the release. Uninstall therefore leaves them in the cluster. An upgrade also keeps only the last 10 revisions unless that limit is raised or set to unlimited, so an older revision is gone when a rollback asks for it.

## Notes

- **What stays.** The hooks page says that once a hook is ready, Helm leaves that resource alone. `helm uninstall` does not delete it. The default delete policy removes the previous hook resource only when the next hook of that kind is about to run. A Job that should disappear after success or failure needs an explicit delete policy, or a TTL on the Job. Annotate a hook that must survive even a future collector with the keep resource policy.
- **What a rollback cannot undo.** A migration or other change the Job already made is not a manifest in the release. Rolling the chart back does not reverse that work, and it does not delete the hook object.
- **History.** The upgrade command's history limit defaults to 10. Zero means keep every revision. A rollback to a revision that was trimmed off fails because that revision is no longer stored.
- **Not a Flux prune.** Flux ([`flux-cd`](../practices/flux-cd.md)) and Argo CD ([`argo-cd`](../practices/argo-cd.md)) delete live objects when prune is on. Helm uninstall deletes the release's managed objects and still leaves hooks.

## Sources

- [Chart hooks](https://helm.sh/docs/topics/charts_hooks/) — accessed 2026-12-12
- [helm upgrade](https://helm.sh/docs/helm/helm_upgrade/) — accessed 2026-12-12
