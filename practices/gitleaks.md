---
id: gitleaks
title: Gitleaks — regex secret scan of git history or files
tags: [gitleaks, secrets, supply-chain, cli]
kind: tool
status: active
updated: 2026-12-10
when_to_use: Scanning a git history or a working tree for regex secret matches with Gitleaks, which does not log in to test whether a match is live
---

## Summary

**Gitleaks** reports strings that match secret rules. It does not sign in to a provider to test whether a match still works. That check is what TruffleHog ([`trufflehog`](../practices/trufflehog.md)) adds, and it is separate from GitHub's secret classifier ([`github-secret-detection-model`](../practices/github-secret-detection-model.md)). The `git` command scans patches from `git log`, so a secret deleted from the working tree can still be reported. The `dir` command scans files that exist now. The README warns that the project is feature complete, that later releases are security patches only, and that new feature work is moving to a project named Betterleaks. The releases page on 2026-12-10 still lists v8.30.1, with asset timestamps of 2026-03-21. An allowlist or a baseline can hide a real match ([`gitleaks-allowlist-and-history`](../failure-modes/gitleaks-allowlist-and-history.md)).

## Notes

- **Where to get it.** Binaries for common platforms are on the GitHub releases page. The README also names Homebrew, Docker images (`zricethezav/gitleaks` and `ghcr.io/gitleaks/gitleaks`), and a Go build from the repository. A pre-commit hook id and a GitHub Action are documented there. The releases page is the download location for the archives.
- **Commands.** Current commands are `git`, `dir` (aliases `files` and `directory`), and `stdin`. `detect` and `protect` have been hidden since v8.19.0 and are deprecated. With no path, `git` scans the working directory as a repository and `dir` scans the working directory as files. `git` passes options through to `git log` via `--log-opts`.
- **Config.** Precedence is `--config`, then `GITLEAKS_CONFIG`, then `GITLEAKS_CONFIG_TOML` holding the file contents, then `.gitleaks.toml` in the target, then the built-in rules. A custom file that does not extend the default replaces those rules. `[extend]` can set `useDefault` or a `path`, not both. Extend chains stop at depth 2. Allowlist arrays are appended. A finding is dropped when any rule allowlist matches. The default condition inside an allowlist is OR, so one commit, path, regex, or stopword is enough. Global allowlists outrank rule allowlists and can skip an entire commit. v8.25.0 added `targetRules` so one allowlist can apply to named rules only.
- **What a clean run is not.** Exit code 1 is the default when leaks are found (`--exit-code` changes that number). A baseline report makes later runs ignore findings already in that report. Archive traversal stays off until `--max-archive-depth` is above 0. Decoding stays off until `--max-decode-depth` is above 0. `--ignore-gitleaks-allow` stops `gitleaks:allow` comments from suppressing a match.
- **Alternatives.** TruffleHog when a match should be checked against the provider, and when unverified or failed checks must stay visible. GitHub secret scanning when the alert should live on the repository. Socket ([`socket`](../practices/socket.md)) when the question is a malicious package at install time, not a string in git history.

## Sources

- [Gitleaks README](https://github.com/gitleaks/gitleaks/blob/master/README.md) — accessed 2026-12-10
- [Gitleaks releases](https://github.com/gitleaks/gitleaks/releases) — accessed 2026-12-10
