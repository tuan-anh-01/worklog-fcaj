---
title: "Blog 1"
date: 2025-08-20
weight: 1
chapter: false
pre: " <b> 3.1. </b> "
---

# AWS SQS + LAMBDA: ZERO CODE ERRORS, SO WHY DO MESSAGES STILL HIT DLQ?

> **Published on AWS Study Group Vietnam:** [View original community post](https://www.facebook.com/groups/awsstudygroupfcj/permalink/2338552930242999/)

![SQS Lambda DLQ Architectural Diagram](/images/blogs/01-sqs-lambda-dlq.png)

A frustrating situation when operating event-driven systems:

Lambda consumes messages from SQS. The function logs show zero exceptions, and manually retesting individual messages runs flawlessly. Yet the Dead Letter Queue (DLQ) keeps growing steadily.

The immediate reaction is often to debug the code, add logs, or increase the Lambda memory/timeout. But that is rarely the root cause.

In reality, the message may never have failed processing—it may simply have never been processed at all.

### 1. MESSAGES LANDING IN DLQ DOES NOT MEAN CODE IS BROKEN

Suppose an order processing system is designed with:
* **SQS Queue – orders-queue:**
  * Visibility timeout: 30s
  * Redrive policy: maxReceiveCount = 2 → orders-dlq
* **Lambda – process-order:**
  * Timeout: 30s
  * Reserved concurrency: 5 (to protect downstream database)

Lambda reads messages from SQS via Event Source Mapping (ESM). ESM pollers pull messages in batches and invoke the function. As the queue grows, ESM scales up pollers to drain it faster.

**The problem:** reserved concurrency is only 5. Pollers fetch messages, but function invocations are throttled because concurrency is exhausted.

Once a message is polled, it enters the in-flight state. Since the invocation fails before execution, the message is not deleted. After the visibility timeout expires, it reappears on the queue, incrementing `ApproximateReceiveCount` by 1.

After repeating this cycle, `ReceiveCount` exceeds `maxReceiveCount` and SQS moves the message to the DLQ, even though the Lambda function never ran for that message!

A detail often overlooked: if visibility timeout equals function timeout, a slow-running message can reappear on the queue while the first invocation is still running, causing duplicate processing and rapid ReceiveCount inflation.

> **What pushes messages into the DLQ is often concurrency configuration, not business logic.**

---

### 2. DON'T JUST LOOK AT FUNCTION LOGS

When messages are throttled before invocation, Lambda does not execute, so CloudWatch Logs will show nothing. Look at CloudWatch metrics instead:

* **Lambda – Throttles:** number of invocation requests rejected due to concurrency limits.
* **Lambda – ConcurrentExecutions:** check if it plateaus at reserved concurrency (5).
* **SQS – ApproximateAgeOfOldestMessage:** indicates whether messages are waiting unusually long.
* **SQS – ApproximateNumberOfMessagesNotVisible:** current in-flight message count.

Inspect messages in the DLQ and check their `ApproximateReceiveCount` attribute. If messages land in the DLQ without corresponding error logs, throttling or visibility timeout is almost certainly the culprit.

Typical dashboard pattern:
* Throttles spike at the exact moment ConcurrentExecutions plateaus at 5.
* ApproximateAgeOfOldestMessage steadily increases.
* DLQ message volume scales with incoming traffic bursts, not code deployments.

---

### 3. INCREASING TIMEOUT OR MEMORY MAY NOT SOLVE THE PROBLEM

Not every DLQ message shares the same root cause:

#### Case 1 – Throttling due to low reserved concurrency
* **Symptom:** Metric `Throttles > 0`, zero function errors.
* **Fix:** Use **Maximum Concurrency** on the Event Source Mapping instead of relying solely on reserved concurrency. When maximum concurrency is reached, Lambda stops polling the queue, leaving messages safely queued instead of polling and returning them.

#### Case 2 – Visibility timeout is too short
* **Symptom:** Duplicate message execution, ReceiveCount increments without throttling.
* **Fix:** AWS recommends setting SQS visibility timeout to at least **6 times** the Lambda function timeout (plus batch window).

#### Case 3 – A single poison message causes batch-wide retries
* **Symptom:** One bad message in a batch of 10 causes all 9 successful messages to be retried.
* **Fix:** Enable **ReportBatchItemFailures** and return partial batch response containing only the failed item IDs.

---

### 4. SYSTEM DESIGN TAKEAWAY

When designing SQS + Lambda architectures, look beyond message processing logic.

Visibility timeout, function timeout, concurrency, and maxReceiveCount form a tightly coupled parameter suite. Tweaking one in isolation turns retry mechanisms into accidental DLQ loaders.

When protecting downstream resources (databases, 3rd party APIs), throttle at the event source poller level rather than letting Lambda invocations crash against concurrency walls.

#### Reference AWS Documentation
* [Creating and configuring an Amazon SQS event source mapping](https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html)
* [Using Lambda with Amazon SQS](https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html)
* [Introducing maximum concurrency of AWS Lambda functions when using Amazon SQS as an event source](https://aws.amazon.com/blogs/compute/introducing-maximum-concurrency-of-aws-lambda-functions-when-using-amazon-sqs-as-an-event-source/)
* [Understanding how AWS Lambda scales with Amazon SQS standard queues](https://aws.amazon.com/blogs/compute/understanding-how-aws-lambda-scales-when-subscribed-to-amazon-sqs-queues/)
