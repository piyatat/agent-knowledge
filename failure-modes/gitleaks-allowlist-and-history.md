---
id: gitleaks-allowlist-and-history
title: A Gitleaks git scan reported a deleted secret, or an allowlist hid a live one
tags: [gitleaks, secrets, allowlist, history]
kind: knowledge
status: active
updated: 2026-12-10
when_to_use: A Gitleaks git scan reported a deleted secret, or an allowlist hid a finding because one path or stopword matched
---

## Summary

Gitleaks ([`gitleaks`](../practices/gitleaks.md)) `git` reads patches, so removing a file does not clear the finding. `dir` never sees that history. An allowlist whose condition is the default OR drops the finding when any one criterion matches. A baseline does the same for every finding already written into an earlier report.

## Notes

- **History versus the tree.** `git` runs `git log -p` and scans those patches. A secret introduced in a reachable commit is still a finding after a later commit deletes the file. `dir` scans directories and files that exist at scan time. Use `dir` only when history is out of scope, and use `git` when a deleted value still needs to be rotated.
- **Allowlists.** The README says a finding is ignored if any `[[rules.allowlists]]` table matches. With more than one criterion, the default condition is OR: a listed commit, a path regex, a content regex, or a stopword is enough on its own. AND is explicit. Stopwords are tested against the extracted secret, not the whole line. A global `[[allowlists]]` entry is applied before rule allowlists, and a commit listed there is skipped with no secrets reported for that commit. A custom config that does not extend the built-in rules also drops every default detector.
- **Baselines and comments.** `--baseline-path` points at an earlier Gitleaks report. Findings present in that report are ignored, including ones that are still in the tree. A `gitleaks:allow` comment suppresses a match unless `--ignore-gitleaks-allow` is set. Exit code 1 means leaks were found; a configured `--exit-code` can make that signal something else. Exit 0 does not mean a provider accepted the secret. Gitleaks does not perform that check.

## Sources

- [Gitleaks README](https://github.com/gitleaks/gitleaks/blob/master/README.md) — accessed 2026-12-10
