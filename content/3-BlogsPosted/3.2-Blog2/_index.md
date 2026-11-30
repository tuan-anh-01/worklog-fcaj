---
title: "Blog 2"
date: 2025-09-10
weight: 2
chapter: false
pre: " <b> 3.2. </b> "
---

# AWS NAT GATEWAY: BILL SPIKES, WHERE DID THE MONEY GO?

> **Published on AWS Study Group Vietnam:** [View original community post](https://www.facebook.com/groups/awsstudygroupfcj/permalink/2340782970019995/)

![NAT Gateway Cost Architectural Diagram](/images/blogs/02-nat-gateway-cost.png)

A frustrating situation when reviewing AWS expenses at month-end:

Instance count remains identical, user traffic has not grown. Yet the "EC2-Other" line on the bill has skyrocketed several-fold, with the lion's share attributed to NAT Gateway.

The immediate instinct is often hunting for orphaned instances, stopping background jobs, or suspecting DDoS attacks. But that is rarely the real reason.

More likely, money is being siphoned by an overlooked network path: traffic flowing from private subnets to Amazon S3.

### 1. COST LIES IN DATA PATHS, NOT COMPUTE

Consider a standard VPC design:
* **Private subnet:** runs batch/ETL processing jobs, reading and writing ~20 TB/month to Amazon S3.
* **Public subnet:** NAT Gateway + Internet Gateway.
* **Route table for private subnet:** `0.0.0.0/0 → nat-gateway`

This is an extremely widespread architectural pattern, operating smoothly with all S3 reads and writes succeeding.

**The problem:** with no dedicated S3 route, every request routes through the default gateway: `private subnet → NAT Gateway → Internet Gateway → S3 public endpoint`.

NAT Gateway charges hourly rates plus a **$0.045 per GB** data processing fee in us-east-1 (charged bi-directionally).

$$20\text{ TB/month} \approx 20,480\text{ GB} \times \$0.045 \approx \$920/\text{month}$$
purely in NAT processing charges, for traffic that could otherwise be **100% FREE**.

An easily missed detail: many remember that *"EC2-to-S3 data transfer within the same region is free."* That applies to regional data transfer, but NAT Gateway data processing is an independent charge that still applies!

> **Resources driving costs can be entirely separate from the resources an application directly consumes.**

---

### 2. DON'T JUST LOOK AT THE TOTAL BILL

When the NAT bill spikes, break down usage types within AWS Cost Explorer:
* **NatGateway-Hours:** predictable hourly fee, usually steady.
* **NatGateway-Bytes:** data processing charges—usually the culprit behind unexpected surges.

If `NatGateway-Bytes` accounts for the majority, the next step is determining where that traffic is heading:
* **CloudWatch metrics for NAT Gateway:** `BytesOutToDestination`, `BytesInFromDestination` to observe bandwidth over time.
* **VPC Flow Logs on the NAT Gateway ENI:** inspect which destination IPs consume the most bytes.
* **Correlate destination IPs with AWS IP ranges (`ip-ranges.json`)** or regional S3/DynamoDB prefix lists.

Typical query results from Flow Logs via Athena or CloudWatch Logs Insights:
* Top destination IPs belong to the S3 IP range of the active running region.
* Or ECR / CloudWatch Logs endpoints, when containers continuously pull images and stream logs.

The crucial step is identifying the exact destination of the traffic, rather than merely staring at the total NAT bill.

---

### 3. STOPPING JOBS MAY NOT SOLVE THE PROBLEM

Not every traffic pattern through NAT requires identical treatment. Three common solution groups:

#### Case 1 – Traffic to S3 or DynamoDB via NAT
* **Fix:** Attach a **Gateway VPC Endpoint** to the private subnet route table. Gateway Endpoints are completely **FREE ($0/hour, $0/GB)**. Routes to S3 via endpoints have higher priority than default routes, so traffic reroutes automatically without application code changes.

#### Case 2 – Traffic to other AWS services (ECR, Secrets Manager, CloudWatch Logs…)
* **Fix:** Evaluate **Interface VPC Endpoints** (AWS PrivateLink). Interface Endpoints incur an hourly fee ($0.01/hour) and data processing fee ($0.01/GB), but remain substantially cheaper than NAT Gateway ($0.045/GB).

#### Case 3 – Cross-AZ NAT routing
* **Fix:** Ensure each AZ has its own NAT Gateway and subnets route to their local AZ's NAT to avoid cross-AZ data transfer fees ($0.01/GB each direction).

Note: Interface Endpoints have fixed hourly costs per endpoint per AZ. If traffic volume is low, these fixed costs can exceed the NAT savings. Always calculate based on actual traffic volume.

Therefore, do not rush to terminate background jobs or reduce execution schedules before checking whether traffic can leverage free endpoints.

---

### 4. SYSTEM DESIGN TAKEAWAY

When designing VPC architectures, don't merely ask *"can this subnet reach the internet?"* Ask *"which exact route will traffic to each AWS service take?"*

The default route (0.0.0.0/0) is the most convenient shortcut to make things work immediately, but also the most widespread cost trap in AWS architecture.

> **A single missing line in a route table can easily become a permanent four-figure monthly expense.**

Therefore, when AWS bills spike on networking, check route tables and VPC Flow Logs before attempting code optimizations. Often the solution is not writing more efficient code, but adding the single correct route.

#### Reference AWS Documentation
* [Gateway endpoints for Amazon S3](https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html)
* [NAT gateway pricing](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-pricing.html)
* [Amazon VPC pricing](https://aws.amazon.com/vpc/pricing/)
* [Monitor NAT gateways with Amazon CloudWatch](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway-cloudwatch.html)
