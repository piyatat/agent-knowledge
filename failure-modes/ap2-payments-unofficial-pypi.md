---
id: ap2-payments-unofficial-pypi
title: The PyPI package named ap2 is not the Agent Payments Protocol SDK
tags: [ap2, pypi, payments, sdk]
kind: knowledge
status: active
updated: 2026-12-13
when_to_use: A Python import named ap2 came from PyPI and does not match the mandate types in the official Agent Payments Protocol repository
---

## Summary

The official Agent Payments Protocol ([`ap2-payments`](../practices/ap2-payments.md)) types live in `google-agentic-commerce/AP2`. That repository's README, read 2026-12-13, says a PyPI package will be published later. The project already on PyPI as `ap2` is a different repository.

## Notes

- **Official tree.** The README places the SDK at `code/sdk/python/ap2/`, with Pydantic models, generated types, and canonical JSON schemas. Samples require Python 3.11 or higher and use Google ADK. The protocol does not require ADK. Until the README's promised PyPI release exists, the install it describes is a checkout of that GitHub repository, not a registry package.
- **The other package.** PyPI's `ap2` 0.1.1 (uploaded 2025-10-03) lists author whill, the MIT license, and the homepage `github.com/whillhill/ap2`. Its own description says it mirrors the official repository and is not the upstream project. It accepts Python 3.10. An environment that resolves the name `ap2` from PyPI gets that package. Mandate field names and signature checks can then disagree with a merchant or credential provider that implemented the v0.2 spec.
- **What to compare.** The spec is still Agentic Payment Protocol v0.2. Closed mandates use `vct` values `mandate.checkout.1` and `mandate.payment.1`; open mandates use the `.open.1` suffix. Implementations must match the full string. A library that only shares the name `ap2` is not evidence that those claims match.

## Sources

- [AP2 repository README](https://github.com/google-agentic-commerce/AP2/blob/main/README.md) — accessed 2026-12-13
- [Agentic Payment Protocol v0.2](https://github.com/google-agentic-commerce/AP2/blob/main/docs/ap2/specification.md) — accessed 2026-12-13
- [ap2 on PyPI](https://pypi.org/project/ap2/) — accessed 2026-12-13
