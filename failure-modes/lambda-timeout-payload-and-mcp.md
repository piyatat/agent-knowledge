---
id: lambda-timeout-payload-and-mcp
title: A Lambda call timed out at 3 seconds, or MCP used the caller’s IAM
kind: knowledge
tags: [aws, lambda, serverless, billing, mcp]
status: active
updated: 2026-12-05
when_to_use: A Lambda invoke stopped at a few seconds, the bill counted extra requests, or an agent changed a function through MCP
---

## Summary

An Event Function times out at 3 seconds unless that setting was raised, and a caller such as API Gateway can give up sooner than Lambda does. Asynchronous events larger than 256 KB are billed as more than one request. Provisioned Concurrency and a durable-function replay sit outside the simple “1 million free requests” story. The managed AWS MCP Server forwards every API call as the signed-in IAM principal ([`aws-lambda`](../practices/aws-lambda.md)).

## Notes

- **Three seconds is the default.** The timeout page sets the Event Function default at 3 seconds, in 1-second steps, up to 1,800 seconds. A synchronous caller can close its side first. Raise the caller’s read timeout above the function timeout, and turn on TCP keep-alive, before treating a dropped client as a Lambda failure. If the function reads SQS, raise the queue visibility timeout before raising the function timeout. Managed Instances allow 5,400 seconds only for asynchronous invocations and event-source mappings other than Amazon MQ and Amazon DocumentDB.
- **Payloads and the request meter.** A synchronous request and its response are each capped at 6 MB. Headers and the request line together are capped at 1 MB. An asynchronous invocation is capped at 1 MB. The pricing page charges one request for the first 256 KB of an asynchronous event and one more request for each further 64 KB. A streamed response can be 200 MB. The first 6 MB of that stream is free and uncapped; the rest is $0.008 per GB in the pricing example, with 100 GB a month free, and bandwidth after 6 MB is 2 MB/s. Lambda’s docs use MB to mean 1,024 KB.
- **Free tier does not follow every meter.** Pricing examples subtract 1 million requests and 400,000 GB-seconds from Event Function bills. The pricing page says that allowance does not apply once Provisioned Concurrency is enabled. Provisioned Concurrency is billed for the configured concurrency for the whole time it is on, rounded up to five minutes (an example uses $0.0000041667 per GB-second), plus a lower duration rate while it serves requests ($0.0000097222 per GB-second in that example). Overflow above the configured concurrency uses the on-demand duration rate. Initialization outside the handler counts as duration, and Lambda re-runs it when it recycles a provisioned environment.
- **Durable functions bill the replay.** A wait suspends an on-demand function and does not charge duration until it resumes. The resume is another invocation, so the pricing example counts two requests for one claim that waits once. Operations in that example are $8 per million (start, steps, and waits). Data written is $0.25 per GB. Retention is $0.15 per GB-month. The retention after completion defaults to 14 days and can be set from 1 to 90 days. A checkpoint payload is capped at 1 MB, and one execution can persist at most 100 MB.
- **New accounts and the control plane.** The quotas page says new accounts have reduced concurrency and memory quotas, which AWS raises from usage. The documented default is still 1,000 concurrent executions per Region. Each function may create 1,000 execution environments every 10 seconds. One execution environment serves at most 10 synchronous requests per second. GetFunction is 100 requests per second. The rest of the control-plane APIs, other than invoke and GetPolicy, share 15 requests per second in total, not 15 each. A loop that updates configuration will throttle before invoke does.
- **MCP is the caller’s IAM.** The managed server does not have its own action list. It signs the call and the target service checks the existing policy. A principal that can delete or invoke a function can do that through MCP. Preview-era actions such as `aws-mcp:InvokeMcp` no longer have an effect. A deny that only names those actions does not block the server. Use `aws:ViaAWSMCPService` or `aws:CalledViaAWSMCP` (`aws-mcp.amazonaws.com` for this server). Docs search needs no login. The endpoint is regional; the getting-started examples start at `https://aws-mcp.us-east-1.api.aws/mcp`. The local Lambda tool bridge is separate: its README says an empty function prefix and an empty function list let every function name through, and a tag filter applies only when both the tag key and the tag value are set.

## Sources

- [AWS Lambda pricing](https://aws.amazon.com/lambda/pricing/) — accessed 2026-12-05
- [Configure Lambda Event Function timeout](https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html) — accessed 2026-12-05
- [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html) — accessed 2026-12-05
- [AWS MCP Server](https://docs.aws.amazon.com/agent-toolkit/latest/userguide/mcp-server.html) — accessed 2026-12-05
- [Setting up the AWS MCP Server](https://docs.aws.amazon.com/agent-toolkit/latest/userguide/getting-started-aws-mcp-server.html) — accessed 2026-12-05
- [How AWS MCP Server works with IAM](https://docs.aws.amazon.com/agent-toolkit/latest/userguide/security_iam_service-with-iam.html) — accessed 2026-12-05
- [AWS Lambda Tool MCP Server](https://github.com/awslabs/mcp/blob/main/src/lambda-tool-mcp-server/README.md) — accessed 2026-12-05
