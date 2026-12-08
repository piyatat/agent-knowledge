---
id: gemini-platform-models
title: Gemini platform — model calls on Google Cloud
kind: service
tags: [gemini, google-cloud, models, vertex]
status: active
updated: 2026-12-08
when_to_use: Calling Gemini on Google Cloud, where an AI Studio key and the generativelanguage host do not authenticate
---

## Summary

The **Gemini platform** is the model API on Google Cloud (`aiplatform.googleapis.com`), on the same product that hosts Agent Runtime ([`gemini-agent-runtime`](../practices/gemini-agent-runtime.md)). It is not the Gemini Developer API ([`google-gemini-api`](../practices/google-gemini-api.md)), which uses `generativelanguage.googleapis.com` and an AI Studio key. Express mode is a preview signup for a new `@gmail.com` account. A full project uses IAM, a project id, and a location. Details of the wrong host and the 90-day free window: [`gemini-platform-express-and-endpoint`](../failure-modes/gemini-platform-express-and-endpoint.md).

## Notes

- **Sign-up.** New Cloud users with a Gmail address can open express mode (`links.get`) without a card, for up to **90 days**, inside the listed quotas. That path is separate from the Google Cloud Free Program. An existing Cloud user, or turning billing on, drops the 90-day free tier and moves the account to paid use. Express mode is pre-GA. A full platform project needs a Cloud account with billing. Prompts on the platform are not used to improve Google products. The Developer API free tier can be.
- **Call shape.** Express mode uses the global host with no project or location in the path, and sends the key in `x-goog-api-key` (or a `key` query parameter). The full platform puts the location in the host and the project and location in the path, and authenticates with IAM (a service account), not that key-only URL. After you leave express mode, the documented call is the project path. Supported regions can differ from the Developer API. A tuned model from AI Studio has to be trained again on the platform.
- **Express models.** The availability table is the supported list. `gemini-2.5-pro`, `gemini-2.5-flash`, `gemini-2.5-flash-image`, and `gemini-2.5-flash-lite` are **10** requests per minute. `gemini-3-pro-image`, `gemini-3.1-flash-image`, `gemini-3.1-pro-preview`, and `gemini-3-flash-preview` are marked Dynamic. A code sample on the same page names `gemini-3.8-flash`, which is not in the table. Live models such as `gemini-3.8-live` and `gemini-live-2.5-flash-native-audio` are not available in express mode, and Live is not in the express console.
- **Full platform.** You get regional and global endpoints, partner models in the model garden, provisioned throughput, VPC, CMEK, and the compliance claims on the migration page (HIPAA, SOC 2). Endpoint hostnames do **not** promise data residency or in-region processing. Quotas are per project and per region; the generic online-inference bucket on the quotas page is not the Gemini model quota.
- **Client.** The express sample uses the Python package `google-genai` and sets the Vertex flag with an API key. Deploying an agent you wrote is Agent Runtime, not this call.
- **Alternatives.** The Gemini Developer API when the agent should stay on an AI Studio key. Amazon Bedrock ([`amazon-bedrock`](../practices/amazon-bedrock.md)) or Azure OpenAI ([`azure-openai`](../practices/azure-openai.md)) for the other clouds.

## Sources

- [Gemini API versus the Gemini platform](https://docs.cloud.google.com/gemini/platform/models/migrate/migrate-google-ai) — accessed 2026-12-08
- [Express mode overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/start/express-mode/overview) — accessed 2026-12-08
- [Express mode console](https://console.cloud.google.com/expressmode) — accessed 2026-12-08
- [Locations](https://docs.cloud.google.com/gemini-enterprise-agent-platform/resources/locations) — accessed 2026-12-08
