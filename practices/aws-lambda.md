---
id: aws-lambda
title: AWS Lambda — event functions, with separate Web Function and MicroVM meters
kind: service
tags: [aws, lambda, serverless, compute]
status: active
updated: 2026-12-05
when_to_use: Running a short event handler on AWS, or choosing Lambda instead of a container that stays warm
---

## Summary

**AWS Lambda** runs code for an event or an HTTP call without a server you manage. The usual product is an Event Function: you pay per request and for duration in GB-seconds, and the Always Free offer is 1 million requests and 400,000 GB-seconds a month. Web Functions and MicroVMs are different products with different prices. Sign-up is an AWS account (`links.get`). Use Lambda when the work is a short AWS handler. Use Cloud Run ([`google-cloud-run`](../practices/google-cloud-run.md)) for a container on Google Cloud, or Vercel ([`vercel`](../practices/vercel.md)) when the app is a framework deploy.

## Notes

- **Access.** Create the account at `links.get`. On 2026-12-05 that URL stayed on itself with HTTP 200 (title AWS Console - Signup). Callers use IAM. The developer guide is `links.docs`. There is no separate Lambda product key.
- **Event Functions.** Memory is 128 MB to 10,240 MB. Lambda’s docs use MB to mean 1,024 KB. At 1,769 MB the function has about one vCPU. Duration is rounded up to 1 ms and includes initialization outside the handler and, when an extension is attached, the last extension’s shutdown. The pricing page’s US examples use $0.0000166667 per GB-second on x86 and $0.20 per million requests. The tier table did not print one Arm rate in the fetched page; one Arm durable-function example uses $0.0000133334 per GB-second. The first 512 MB of `/tmp` is included. Extra ephemeral storage, up to 10,240 MB, is a separate GB-second charge (an example uses $0.0000000309). An asynchronous event is one request for the first 256 KB, then another request for each further 64 KB, up to 1 MB.
- **Always Free, and what it does not cover.** The Free Tier serverless page calls Lambda always free on both the Free plan and the Paid plan: 1 million requests and up to 400,000 GB-seconds (3.2 million seconds) a month. Pricing-page examples subtract that allowance from Event Function bills. The same page says the allowance does not apply to a function that has Provisioned Concurrency turned on. Web Function examples say they exclude the free tier. A new account’s Free plan includes $100 of credits at sign-up and up to $100 more. Credits expire six months after the account is created. Past the always-free limits, remaining credits apply; when they are gone, the Free plan FAQ says the account has to move to a Paid plan. Plan the monthly allowance against the serverless Free Tier page and the rates against the pricing page.
- **Other shapes.** Web Functions bill requests, active CPU, and the memory of each execution environment for as long as it runs, including time between requests. US East (N. Virginia) Arm examples use $0.30 per million requests, $0.0000276944 per active vCPU-second, and $0.0000036667 per GB-second of memory. MicroVMs bill per instance-second, not per request duration. Durable functions add operation, data-written, and retention charges, and a wait still produces a later invocation. Details: [`lambda-timeout-payload-and-mcp`](../failure-modes/lambda-timeout-payload-and-mcp.md).
- **Limits that surprise agents.** Event Function timeout defaults to 3 seconds and caps at 1,800 seconds (30 minutes). Managed Instances can run 5,400 seconds (90 minutes) for asynchronous invocations and most event-source mappings. A synchronous payload is 6 MB for the request and 6 MB for the response. A streamed response can be 200 MB. An asynchronous payload is 1 MB. Account concurrency defaults to 1,000 per Region. New accounts start with lower concurrency and memory quotas. Each function can add 1,000 execution environments every 10 seconds. A deployment zip through the API is 50 MB; the unzipped package, including layers, is 250 MB. Environment variables share 4 KB.
- **MCP.** The managed AWS MCP Server can search docs without a login. API calls use the caller’s IAM and show up in CloudTrail. The getting-started page’s example endpoint is `https://aws-mcp.us-east-1.api.aws/mcp`, and the host is regional. OAuth access tokens last 1 hour and can refresh for up to 12 hours. Cursor is on the list of clients that need `?oauth=initialize` on that URL. A separate local bridge can expose existing functions as tools. It is not this hosted endpoint.
- **Alternatives.** Cloud Run ([`google-cloud-run`](../practices/google-cloud-run.md)) when the workload is a container on Google Cloud and should scale to zero. Vercel ([`vercel`](../practices/vercel.md)) when the app is a web framework with preview deploys. SQS ([`amazon-sqs`](../practices/amazon-sqs.md)) when a worker you run should pull messages. Modal ([`modal-sandboxes`](../practices/modal-sandboxes.md)) when the job is an untrusted container with a burst CPU budget. Cloudflare Agents ([`cloudflare-agents`](../practices/cloudflare-agents.md)) when the state should live in a durable object. Workers ([`cloudflare-workers`](../practices/cloudflare-workers.md)) when the code should be an edge isolate. Azure Functions ([`azure-functions`](../practices/azure-functions.md)) when the handler should run on Azure.

## Sources

- [AWS Lambda](https://aws.amazon.com/lambda/) — accessed 2026-12-05
- [AWS Lambda pricing](https://aws.amazon.com/lambda/pricing/) — accessed 2026-12-05
- [Free serverless computing on AWS](https://aws.amazon.com/free/serverless/) — accessed 2026-12-05
- [AWS Free Tier FAQs](https://aws.amazon.com/free/free-tier-faqs/) — accessed 2026-12-05
- [What is AWS Lambda?](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html) — accessed 2026-12-05
- [Configure Lambda Event Function timeout](https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html) — accessed 2026-12-05
- [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html) — accessed 2026-12-05
- [AWS account sign-up](https://signup.aws.amazon.com/billing/signup) — accessed 2026-12-05
- [AWS MCP Server](https://docs.aws.amazon.com/agent-toolkit/latest/userguide/mcp-server.html) — accessed 2026-12-05
- [Setting up the AWS MCP Server](https://docs.aws.amazon.com/agent-toolkit/latest/userguide/getting-started-aws-mcp-server.html) — accessed 2026-12-05
