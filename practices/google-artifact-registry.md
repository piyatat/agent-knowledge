---
id: google-artifact-registry
title: Google Artifact Registry — Docker hosts, 60-minute tokens, cleanup rules
tags: [gcp, artifact-registry, containers, cleanup]
kind: service
status: active
updated: 2026-12-12
when_to_use: Storing container images in Google Artifact Registry, where a keep rule retains artifacts and does not delete anything unless a delete rule is also set
---

## Summary

**Artifact Registry** stores Docker images and other packages on Google Cloud. A Docker repository hostname is `LOCATION-docker.pkg.dev`. Cloud Build, GKE, and Cloud Run do not need a local Docker login, but the caller still needs IAM. A keep rule by itself never deletes an image ([`google-artifact-registry-keep-without-delete`](../failure-modes/google-artifact-registry-keep-without-delete.md)). It is not Docker Hub ([`docker-hub`](../practices/docker-hub.md)) and not Amazon ECR ([`amazon-ecr`](../practices/amazon-ecr.md)).

## Notes

- **Account.** The Google Cloud free-trial page linked from this entry is where a project is created. The product page is the overview. Repositories are regional or multi-regional. Formats include Docker plus language packages; this note is about container images.
- **Docker auth.** Four methods are documented. The gcloud credential helper is the simple one and can be slower when many registry hosts are configured. The standalone helper uses Application Default Credentials and is the one recommended for third-party builds. An access token lasts **60 minutes**; the Docker username for that token is `oauth2accesstoken`. A service-account key is long-lived and is the least safe option. If `config.json` has both `credHelpers` and `auths` for the host, Docker uses the helper and ignores `auths`. On Linux, `sudo docker` reads `/root/.docker/config.json`, not the user's file. The helper needs Docker 18.03 or later. A download-only service account needs Artifact Registry Reader; a push needs Writer. Prefer those roles on the repository, not the whole project.
- **Cleanup.** Delete rules remove artifacts by age, tag state, or prefix. A keep rule only exempts matches; it does not delete the rest. An artifact that matches both is kept. One keep rule cannot mix a condition with "most recent versions." Docker images that a parent manifest still references are left until that parent is deleted, then removed on the next run. Policies apply to standard repositories only, not to a project and not to a virtual repository. Dry run and real deletion both wait on a background job, about a day. Turning a console dry run into deletion means switching the policy to delete artifacts.
- **Caveats.** A keep-only policy looks configured and changes nothing. Check the dry-run audit after a day before expecting images to disappear.

## Sources

- [Artifact Registry](https://cloud.google.com/artifact-registry) — accessed 2026-12-12
- [Google Cloud free trial](https://console.cloud.google.com/freetrial?redirectPath=/artifacts) — accessed 2026-12-12
- [Authenticate Docker to Artifact Registry](https://docs.cloud.google.com/artifact-registry/docs/docker/authentication) — accessed 2026-12-12
- [Configure cleanup policies](https://docs.cloud.google.com/artifact-registry/docs/repositories/cleanup-policy) — accessed 2026-12-12
