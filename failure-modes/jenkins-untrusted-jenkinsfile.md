---
id: jenkins-untrusted-jenkinsfile
title: A Jenkins fork build ran the wrong Jenkinsfile or read a bound credential
tags: [jenkins, ci, jenkinsfile, credentials]
kind: knowledge
status: active
updated: 2026-12-12
when_to_use: A Jenkins fork build used the pull request Jenkinsfile, or an untrusted fork read a credential the trusted Jenkinsfile bound around tests
---

## Summary

Jenkins ([`jenkins`](../practices/jenkins.md)) treats a fork pull request as untrusted only for files it requires to be trusted, such as the Jenkinsfile. The rest of the fork still runs. A credential bound around a test step in the trusted Jenkinsfile is visible to whatever the fork put in those tests.

## Notes

- **The Jenkinsfile is not the whole build.** With **Nobody**, or with any policy that marks that fork untrusted, Jenkins loads the Jenkinsfile from the target branch. The fork’s copy is ignored. **Everyone** uses the fork’s Jenkinsfile. The step reference says that option is dangerous on a public GitHub repository, because the pull request can delete the sandboxing the Jenkinsfile was supposed to enforce. **Collaborators** also trusts people who only have read permission through a team. If the scan credential cannot list collaborators, that policy silently becomes Nobody.
- **Tests can still read the secret.** The securing-credentials page’s example is a Multibranch Pipeline that builds fork pull requests and binds a credential around a step that runs the repository’s tests. The fork does not need to change the Jenkinsfile. It changes the tests. Checkout over SSH does not close that path: the scan credential remains available to a credential-binding step.
- **One folder, many repos.** Credentials on an Organization Folder are in scope for every child job. Write access to one repository’s Jenkinsfile, when that file is trusted, can use a credential that reaches the other repositories in the folder. The handbook’s workaround is a credential restricted to one set of repositories, on its own folder or on one Multibranch Pipeline per repository. There is no generic way, on that page, to stop a trusted Jenkinsfile from using a powerful scan credential for more than repository read and write.

## Sources

- [multibranch step reference](https://www.jenkins.io/doc/pipeline/steps/params/multibranch/) — accessed 2026-12-12
- [Securing SCM credentials for Organization Folders and Multibranch Pipelines](https://www.jenkins.io/doc/book/security/securing-org-folders-and-multibranch-pipelines/) — accessed 2026-12-12
