---
id: github-secret-detection-model
title: GitHub secret-detection classifier — alerts, push protection, Copilot review
tags: [github, security, secrets, review]
status: active
updated: 2026-12-09
when_to_use: Enabling GitHub AI secret alerts or push protection, or adding Copilot /security-review secret checks beside gitleaks
---

## Summary

GitHub's **purpose-built secret classifier** scores regex candidates plus nearby code. It does not generate prose. The model is a fine-tuned **ModernBERT**, exported to **ONNX** with **8-bit** quantization. Post-push AI-detected secret **alerts** for GHSP and GHAS stayed included at no extra charge. **Push protection** for those unstructured secrets is a **public preview** as of the **2026-10-28** changelog (the **2026-10-07** post had called it private preview), off by default, and it consumes AI credits once enabled. Copilot security review can run the same detectors on the **current diff**, in public preview since **2026-11-17**, also off by default. A local scanner such as TruffleHog ([`trufflehog`](../practices/trufflehog.md)) or Gitleaks ([`gitleaks`](../practices/gitleaks.md)) is a separate check ([`agent-output-secret-scanning`](../practices/agent-output-secret-scanning.md)).

## Notes

- Pipeline: regex candidate generation, then the classifier using the candidate, path, type, and bounded context. Against the prior LLM pipeline, GitHub reports **11.5%** higher repository-owner-weighted acceptance, **86%** lower median post-push scan time, and **more than 98%** lower serving cost. Offline, on the same public traffic, the new pipeline had **13% higher precision** and **19% higher recall** than that previous pipeline. Those figures are relative gains, not absolute precision and recall of 13% and 19%. False positives and misses still happen.
- Push protection (public preview): organizations with GitHub Secret Protection or GitHub Advanced Security on github.com. The repository already needs AI-detected secret scanning and push protection. The repository toggle is **Push protection for AI-detected secrets**. In a security configuration the same control is **Block AI-detected secrets** (`secret_scanning_generic_secrets_push_protection`, beside `secret_scanning_generic_secrets` and `secret_scanning_push_protection`). It runs next to pattern detectors on new pushes, commits made in the GitHub UI, and file uploads. Existing bypass and delegated-bypass workflows still apply. Usage is billed to the organization that owns the repository. For a repository in the personal namespace of a managed user, usage counts against that owner's individual pool; other pushes do not charge a user's personal pool. A check can consume credits even when the push is not blocked. Post-push alerts remain included with GHSP and GHAS.
- Copilot: public preview in Copilot CLI, the Copilot app, Copilot SDK integrations, and Copilot code review. No extra plan. Scans consume AI credits under the **Secret Protection AI Credit** SKU. The review checks **changes**, not repository history. Until someone opts in, `/security-review` keeps its existing language-model detection only; running the command does not turn the GitHub detectors on. CLI opt-in is the setting `aiSecretDetection`. The Copilot app opt-in is **Settings > Experimental > AI secret detection**. The SDK opt-in is the session feature flag `SECURITY_REVIEW_FINE_TUNED_MODEL`. A model-provider API key alone is not enough for the SDK path, tokens from the integration's own OAuth app are not supported for this scan, and VS Code is not in the **2026-11-17** release (editor's note **2026-11-18**). Copilot code review opt-in is the repository's **Settings > Copilot > Code review**, Secret scanning under Security. A GHSP license is not required for these Copilot checks. The 7 October changelog says AI-detected alerts are coming to **GHES 3.23** in public preview, included with GHSP and GHAS, and that AI push protection and the Copilot security-review command are not part of that Server release.
- Admins can disable the push-protection control via policy and set a SKU budget. Budget alerts do not stop spend unless "Stop usage when budget limit is reached" is on. Pair with a local or CI scanner, and rotate a secret that lands in history.

## Sources

- [Purpose-built model for leaked secret detection](https://blog.github.com/changelog/2026-10-07-purpose-built-model-for-leaked-secret-detection/) — accessed 2026-12-09
- [GitHub's model for secret detection](https://blog.github.com/ai-and-ml/githubs-model-for-secret-detection-finding-more-secrets-with-less-noise/) — accessed 2026-12-09
- [Push protection beyond predefined secret patterns](https://blog.github.com/changelog/2026-10-28-push-protection-beyond-predefined-secret-patterns/) — accessed 2026-12-09
- [Enabling push protection for AI-detected secrets](https://docs.github.com/en/code-security/how-tos/secure-your-secrets/prevent-future-leaks/enable-ai-push-protection) — accessed 2026-12-09
- [Secret scanning on demand for developers and agents](https://blog.github.com/changelog/2026-11-17-secret-scanning-on-demand-for-developers-and-agents/) — accessed 2026-12-09
