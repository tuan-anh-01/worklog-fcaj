---
title: "Week 4 Worklog"
pre: "1.4."
weight: 4
status: "ready"
---

**Theme:** Amazon EC2 & Amazon EBS

**Timeline:** 05/10/2026 – 09/10/2026

### Week 4 Objectives:

- Evaluate EC2 compute families and determine optimal architecture.
- Manage EBS block storage and practice secure access workflows.

### Tasks carried out this week:

| Day | Task | Start Date | Completion Date | Reference Material |
| --- | --- | --- | --- | --- |
| Monday | Benchmarked EC2 instance types and analyzed ARM Graviton efficiency | 05/10/2026 | 05/10/2026 | [EC2 Instance Types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html) |
| Tuesday | Provisioned EC2 t4g.micro and established Session Manager remote shell | 06/10/2026 | 06/10/2026 | [AWS Systems Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html) |
| Wednesday | Scripted automated Nginx bootstrapping routines via EC2 User Data | 07/10/2026 | 07/10/2026 | [EC2 User Data](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html) |
| Thursday | Attached supplementary gp3 EBS volume and captured point-in-time snapshot | 08/10/2026 | 08/10/2026 | [Amazon EBS Storage](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AmazonEBS.html) |
| Friday | Audited running workloads and terminated temporary compute resources | 09/10/2026 | 09/10/2026 | [EC2 Resource Cleanup](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/terminating-instances.html) |

### Week 4 Results:

- Selected t4g ARM64 Graviton instances delivering 20% price-performance gain over standard x86 nodes.
- Eliminated public SSH port vulnerabilities by tunneling sessions via AWS Systems Manager.
- Automated system configuration on boot leveraging customized EC2 User Data initialization.
- Mastered snapshot lifecycle operations for reliable point-in-time disk recovery.
