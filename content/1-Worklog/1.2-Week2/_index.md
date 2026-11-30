---
title: "Week 2 Worklog"
pre: "1.2."
weight: 2
status: "ready"
---

**Theme:** Amazon Lightsail VPS & IAM Access Control

**Timeline:** 21/09/2026 – 25/09/2026

### Week 2 Objectives:

- Provision and manage cloud virtual private servers with Amazon Lightsail.
- Study principle of least privilege and access policies using AWS IAM.

### Tasks carried out this week:

| Day | Task | Start Date | Completion Date | Reference Material |
| --- | --- | --- | --- | --- |
| Monday | Launched Amazon Lightsail VPS running Ubuntu 22.04 LTS distribution | 21/09/2026 | 21/09/2026 | [Amazon Lightsail](https://aws.amazon.com/lightsail/) |
| Tuesday | Attached Static IP and established firewall inbound port filtering | 22/09/2026 | 22/09/2026 | [Lightsail Networking](https://lightsail.aws.amazon.com/ls/docs/) |
| Wednesday | Connected via SSH Key Pair and configured background daemon with systemd | 23/09/2026 | 23/09/2026 | [Linux Systemd Guide](https://systemd.io/) |
| Thursday | Analyzed IAM JSON policy structure enforcing least-privilege access | 24/09/2026 | 24/09/2026 | [IAM Best Practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) |
| Friday | Tested IAM Role assume workflows and confirmed explicit deny overrides | 25/09/2026 | 25/09/2026 | [IAM Policies](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html) |

### Week 2 Results:

- Successfully launched Lightsail VPS in Singapore with attached Static IP and hardened firewall rules.
- Configured systemd daemon ensuring background persistence and auto-recovery on crashes.
- Mastered IAM role assumptions over static access keys for secure service delegation.
- Authored read-only policy; verified that unauthorized mutation attempts were correctly blocked.
