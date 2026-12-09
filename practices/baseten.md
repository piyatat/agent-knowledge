---
id: baseten
title: Baseten — dedicated model replicas that scale to zero
tags: [baseten, inference, gpu, autoscaling]
kind: service
status: active
updated: 2026-12-09
when_to_use: Hosting a custom or open model on Baseten replicas that scale to zero, instead of a token API such as Together or Groq
---

## Summary

**Baseten** runs model deployments on replicas you size and scale. The signup page offers Google, GitHub, or email. The default dedicated deployment allows zero replicas, so an idle model stops GPU charges and the next synchronous call waits through a cold start that is still billed ([`baseten-scale-to-zero-and-cold-start`](../failure-modes/baseten-scale-to-zero-and-cold-start.md)). Together ([`together-ai`](../practices/together-ai.md)), Groq ([`groq-cloud`](../practices/groq-cloud.md)), and Fireworks ([`fireworks-nexus`](../practices/fireworks-nexus.md)) are token or gateway APIs. Replicate ([`replicate`](../practices/replicate.md)) is another host for a model you publish.

## Notes

- **Account.** The signup page at app.baseten.co presents Google, GitHub, and email. The marketing site describes inference, training, and execution. Calling a deployment uses a Baseten API key; this note does not repeat request samples from the docs.
- **Defaults.** Min replicas is 0, which is scale to zero. Max replicas is 1. The autoscaling window is 60 seconds, the scale-down delay is 900 seconds, the concurrency target is 1, and target utilization is 70 percent. A deployment at zero replicas has no running-replica GPU charges. Starting and loading a replica is billed per minute even though it is not serving yet. A synchronous request can wait for that start. Traffic past the max waits for a free slot, and a long queue can be shed. Scale-down removes at most half of the running replicas per step, then waits out the delay again.
- **Development deployments.** A watch-mode development deployment is fixed at 0 to 1 replica. Min and max cannot be changed there. Promoting the deployment to an environment unlocks the rest of the autoscaling settings. Replicas added while scaling up still cold-start. The docs suggest min replicas of 1 when the wait is unacceptable, and at least 2 when a second replica has to stay up.
- **Peers.** A serverless token API when you do not want to own replica lifecycle. Modal ([`modal-sandboxes`](../practices/modal-sandboxes.md)) when the job is a sandbox, not a standing model deployment.

## Sources

- [Create a Baseten account](https://app.baseten.co/signup/) — accessed 2026-12-09
- [Baseten](https://www.baseten.co/) — accessed 2026-12-09
- [Autoscaling](https://docs.baseten.co/deployment/autoscaling/overview) — accessed 2026-12-09
