# AWS SAA-C03 Whitepapers & FAQs — Prioritized Reading List

> **Exam:** AWS Certified Solutions Architect – Associate (SAA-C03) | 65 Qs | 130 min | Pass: 720 / 1,000
> **How to read:** Skim for trade-offs, not definitions. SAA-C03 asks *which design fits the constraint* (least operational overhead, most cost-effective, lowest RTO).
> **Official Exam Guide (PDF):** https://d1.awsstatic.com/training-and-certification/docs-sa-assoc/AWS-Certified-Solutions-Architect-Associate_Exam-Guide.pdf
> *If a link has moved, search the exact title on docs.aws.amazon.com.*

---

## Tier 1 — Must Read (most exam scenarios come from these)

| # | Whitepaper | What to extract for the exam |
| :-: | :--- | :--- |
| 1 | [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html) | The 6 pillars' design principles, as they appear in scenario wording |
| 2 | [Reliability Pillar](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html) | Multi-AZ, auto-recovery, loose coupling, setting RTO/RPO targets (**Domain 2 — 26%**) |
| 3 | [Security Pillar](https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/welcome.html) | Least privilege, encryption at rest/in transit, detective controls (**Domain 1 — 30%**) |
| 4 | [Disaster Recovery of Workloads on AWS](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-workloads-on-aws.html) | Backup & Restore → Pilot Light → Warm Standby → Multi-Site Active-Active |
| 5 | [Cost Optimization Pillar](https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/welcome.html) | Spot, Savings Plans, rightsizing, storage tiering, data-transfer cost (**Domain 4 — 20%**) |
| 6 | [Performance Efficiency Pillar](https://docs.aws.amazon.com/wellarchitected/latest/performance-efficiency-pillar/welcome.html) | Choosing compute, storage, database, and caching for a workload (**Domain 3 — 24%**) |

## Tier 2 — High-Yield Architecture Papers

| # | Whitepaper | What to extract for the exam |
| :-: | :--- | :--- |
| 7 | [Building a Scalable and Secure Multi-VPC Network Infrastructure](https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/welcome.html) | Transit Gateway vs. VPC Peering, PrivateLink, centralized NAT egress, hybrid DNS |
| 8 | [Amazon VPC Connectivity Options](https://docs.aws.amazon.com/whitepapers/latest/aws-vpc-connectivity-options/introduction.html) | Direct Connect vs. Site-to-Site VPN, VPN as Direct Connect backup |
| 9 | [Organizing Your AWS Environment Using Multiple Accounts](https://docs.aws.amazon.com/whitepapers/latest/organizing-your-aws-environment/organizing-your-aws-environment.html) | AWS Organizations, OUs, SCPs, Control Tower |
| 10 | [Implementing Microservices on AWS](https://docs.aws.amazon.com/whitepapers/latest/microservices-on-aws/microservices-on-aws.html) | SQS/SNS decoupling, API Gateway, ECS/Fargate, event-driven patterns |
| 11 | [Serverless Applications Lens](https://docs.aws.amazon.com/wellarchitected/latest/serverless-applications-lens/welcome.html) | Lambda concurrency and cold starts, RDS Proxy, Step Functions |

## Tier 3 — Service FAQs (many questions come almost straight from these)

- [Amazon S3 FAQs](https://aws.amazon.com/s3/faqs/): storage classes, Object Lock, replication, Transfer Acceleration
- [Amazon EC2 FAQs](https://aws.amazon.com/ec2/faqs/): placement groups, purchasing options, Instance Store
- [Amazon VPC FAQs](https://aws.amazon.com/vpc/faqs/): endpoints, NACLs vs. Security Groups, NAT
- [Amazon RDS FAQs](https://aws.amazon.com/rds/faqs/): Multi-AZ vs. Read Replicas, encrypting an existing database
- [Amazon DynamoDB FAQs](https://aws.amazon.com/dynamodb/faqs/): On-Demand vs. Provisioned, DAX, Global Tables, Streams
- [Elastic Load Balancing FAQs](https://aws.amazon.com/elasticloadbalancing/faqs/): ALB vs. NLB vs. GWLB
- [Amazon Route 53 FAQs](https://aws.amazon.com/route53/faqs/): routing policies

---

## Reading Plan (matches the 4-week study plan)

| Week | Focus | Read |
| :-: | :--- | :--- |
| 1 | Secure Architectures | #1, #3, #9 + VPC FAQ |
| 2 | Resilient Architectures | #2, #4, #10 + RDS FAQ + Route 53 FAQ |
| 3 | High-Performing & Cost-Optimized | #5, #6, #7, #8 + S3, EC2, DynamoDB FAQs |
| 4 | Final Review | #11 + ELB FAQ + final skim of `saa-c03-master-cheat-sheet.md` |

## Related Workspace Files
- `saa-c03-4-week-study-plan.md`: day-by-day plan
- `saa-c03-master-cheat-sheet.md`: 25 keyword rules and the top 10 traps
- `saa-c03-exam-simulator.html`: 130 timed practice questions
- `saa-c03-matching-arena.html`: matching decks and 5 decision trees
