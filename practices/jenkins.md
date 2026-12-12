---
id: jenkins
title: Jenkins — self-hosted controller, LTS and weekly
tags: [jenkins, ci, jenkinsfile, credentials]
kind: tool
status: active
updated: 2026-12-12
when_to_use: Running a self-hosted Jenkins controller, where an untrusted fork still runs the trusted Jenkinsfile and can capture a credential that file binds around repository tests
---

## Summary

**Jenkins** is a self-hosted automation controller. The download page, opened 2026-12-12, offers Jenkins 2.580.3 on the LTS line and Jenkins 2.594 on the weekly line, as a WAR, native packages, and container images. Packages marked third party can lag security fixes. A multibranch job that builds fork pull requests does not use the fork’s Jenkinsfile unless the trust policy says that fork is trusted. An untrusted build still runs the trusted Jenkinsfile, including any step that binds a credential around tests the fork can change ([`jenkins-untrusted-jenkinsfile`](../failure-modes/jenkins-untrusted-jenkinsfile.md)). Hosted pipelines that are not a controller you run are GitHub Actions ([`github-actions`](../practices/github-actions.md)), Azure Pipelines ([`azure-pipelines`](../practices/azure-pipelines.md)), and Cloud Build ([`google-cloud-build`](../practices/google-cloud-build.md)).

## Notes

- **What you install.** LTS baselines are chosen every 12 weeks, with stable bug and security backports about every 4 weeks. The weekly line ships features faster. The download page tells you to check the handbook’s hardware and software requirements before taking a package, and to verify the download. Cloud vendors publish their own Jenkins images; those guides can preinstall plugins.
- **Fork trust.** The GitHub fork-discovery step lists four policies. **Nobody** loads a trusted file such as the Jenkinsfile from the target branch on the origin repository, not from the fork. **Collaborators** trusts pull requests from collaborators, including members of a team that only has read permission; if the scan credential cannot list collaborators, this falls back to Nobody. **From users with Admin or Write permission** is the policy the step reference recommends. On GitHub Enterprise Server before 2.12 that policy is the same as Nobody, because it needs the permission-level API. **Everyone** treats every fork pull request as trusted, and the same page says that is dangerous on a public GitHub repository.
- **Credentials travel with the job.** Scan credentials configured on an Organization Folder or Multibranch Pipeline are also available to the child Pipeline jobs. Anyone whose Jenkinsfile changes are actually used can use those credentials. Checking the repository out over SSH does not stop a later credential-binding step from using the scan credential. A single organization folder that builds many repositories lets write access to one repository reach credentials that can see the others, unless each folder or each repository has its own restricted credential.

## Sources

- [Download and deploy Jenkins](https://www.jenkins.io/download/) — accessed 2026-12-12
- [multibranch step reference](https://www.jenkins.io/doc/pipeline/steps/params/multibranch/) — accessed 2026-12-12
- [Securing SCM credentials for Organization Folders and Multibranch Pipelines](https://www.jenkins.io/doc/book/security/securing-org-folders-and-multibranch-pipelines/) — accessed 2026-12-12
