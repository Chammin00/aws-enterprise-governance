# AWS SAA-C03 One-Shot Master Cheat Sheet (Everything Needed to Pass)

> **Passing Score:** 720 / 1,000 | **Time:** 130 Minutes | **Questions:** 65  
> **Companion Tools:** [saa-c03-exam-simulator.html](file:///g:/My%20Drive/Antigravity/Projects/aws/saa-c03-exam-simulator.html) (130 clean Qs) & [saa-c03-matching-arena.html](file:///g:/My%20Drive/Antigravity/Projects/aws/saa-c03-matching-arena.html) (5 Decision Trees + Leitner SRS)

---

## 1. The 25 Golden SAA-C03 Exam Keyword → Instant Answer Rules

| When the Exam Question Says... | Pick This Immediately |
| :--- | :--- |
| Private EC2 → **S3 or DynamoDB** without NAT Gateway charges | **Gateway VPC Endpoint** *(100% FREE!)* |
| Private EC2 → **SQS, Secrets Manager, KMS, or Partner SaaS** privately | **Interface VPC Endpoint (AWS PrivateLink)** |
| Restrict S3 bucket so users can **ONLY** access via CloudFront | **CloudFront Origin Access Control (OAC)** |
| No SSH port 22, no bastion hosts, no `.pem` keys, audited shell | **SSM Session Manager** |
| Hard guardrails across AWS Organizations OUs (even member root!) | **Service Control Policies (SCPs)** |
| WORM compliance (SEC 17a-4) — **not even root can delete** | **S3 Object Lock (Compliance Mode)** |
| CloudTrail audit trail of every encryption key usage + separate IAM | **S3 SSE-KMS (Customer Managed Key)** |
| Temporary 10-minute upload/download link to a private S3 object | **S3 Presigned URL** |
| Millions of TCP/UDP req/sec, ultra-low latency, or **Static Elastic IPs** | **Network Load Balancer (NLB)** |
| HTTP/HTTPS path routing (`/api`, `/img`) or host routing | **Application Load Balancer (ALB)** |
| Inline 3rd-party virtual firewall / IDS / IPS appliances (GENEVE) | **Gateway Load Balancer (GWLB)** |
| RDS **read queries** causing high I/O and slowing down writes | **RDS / Aurora Read Replica** *(NOT Multi-AZ!)* |
| RDS **High Availability** automatic failover, zero data loss (RPO=0) | **RDS Multi-AZ** *(standby cannot serve reads!)* |
| AWS Lambda bursts causing RDS `"too many connections"` errors | **Amazon RDS Proxy** |
| Microsecond read cache **strictly for DynamoDB** | **DynamoDB Accelerator (DAX)** |
| In-memory cache needing **Multi-AZ, persistence, or leaderboards** | **ElastiCache for Redis** *(Memcached = volatile)* |
| **Predictable monthly/weekly** traffic spike (e.g., 1st of month) | **EC2 Auto Scaling Scheduled Scaling** |
| **Strict ordering + exactly-once** message processing | **Amazon SQS FIFO** *(+ DLQ for poison pills)* |
| One event fanned out to **3+ independent microservices** | **SNS + SQS Fan-Out Pattern** |
| **10 Gbps HPC** tight inter-node networking in one AZ | **EC2 Cluster Placement Group** *(+ EFA for MPI)* |
| **Sub-ms HPC / ML** parallel POSIX file system synced with S3 | **Amazon FSx for Lustre** |
| On-prem **Windows SMB + Active Directory + DFSR** migration | **Amazon FSx for Windows File Server** |
| Global multi-GB uploads/downloads to S3 with low latency | **S3 Transfer Acceleration** *(+ Multipart Upload)* |
| **Near-real-time** streaming to S3/Redshift with **least ops overhead** | **Amazon Data Firehose** *(Kinesis Data Firehose)* |
| Connect 20+ VPCs + Direct Connect (hub-and-spoke transitive) | **AWS Transit Gateway** *(VPC Peering is non-transitive!)* |

---

## 2. Must-Know Comparison Matrices

### Disaster Recovery (RTO / RPO) — Cheapest → Fastest
| Strategy | Cost | RTO / RPO | What's Running in DR Region? |
| :--- | :-: | :-: | :--- |
| **Backup & Restore** | `$` | Hours | Backups/snapshots in S3 only |
| **Pilot Light** | `$$` | Tens of mins | Core DB replicating live; **app servers OFF** |
| **Warm Standby** | `$$$` | Minutes | **Scaled-down full stack** always running |
| **Multi-Site Active-Active** | `$$$$` | Near-zero | **Full production live** in 2+ Regions |

### EBS Volume Types
| Type | Best For | Key Exam Fact |
| :--- | :--- | :--- |
| **`gp3`** | Default general SSD | **20% cheaper than `gp2`**, 3,000 baseline IOPS, decouples IOPS from size |
| **`io2` / `io2 Block Express`** | Mission-critical DBs | Up to **256,000 IOPS**, sub-ms latency, **99.999% durability**, **Multi-Attach** |
| **`st1`** | Kafka, Big Data, logs | Low-cost Throughput HDD (**sequential I/O**; **cannot be boot volume**) |
| **`sc1`** | Infrequent cold data | Lowest-cost HDD (cannot be boot volume) |
| **Instance Store** | Ephemeral scratch/cache | Fastest local NVMe IOPS, **DATA LOST on stop/terminate** |

### Route 53 Routing Policies
- **Failover:** Active-Passive DR (health check fails → switch to Secondary / S3 static error page).
- **Latency:** Lowest measured network ping to AWS Region.
- **Geolocation:** Strict country/continent rules (licensing/legal compliance).
- **Geoproximity:** Distance-based with configurable **bias** value.
- **Weighted:** Percentage traffic split (e.g., 90/10 canary or A/B test).
- **Multivalue Answer:** Returns up to 8 healthy random IPs (with health checks).

---

## 3. Top 10 SAA-C03 Exam Traps (Don't Fall for These!)
1. **Multi-AZ ≠ Read Scaling:** RDS Multi-AZ is strictly for HA failover; the standby **cannot** serve read queries. Always pick **Read Replicas** for read performance.
2. **VPC Peering is Non-Transitive:** If VPC A peers with B and B peers with C, A **cannot** talk to C. Use **AWS Transit Gateway** for hub-and-spoke!
3. **S3 Replication Needs Versioning:** S3 CRR/SRR will fail unless **S3 Versioning** is enabled on **both** source and destination buckets.
4. **SQS Duplicate Processing = Visibility Timeout:** If workers take 4 min and Visibility Timeout is 30 sec, increase **Visibility Timeout** (>4 min).
5. **SQS Empty Receives = Long Polling:** Set `ReceiveMessageWaitTimeSeconds` up to **20 seconds** to cut SQS request bills.
6. **NAT Gateway High Availability:** A single NAT Gateway is AZ-scoped — deploy **one NAT Gateway per AZ** for Multi-AZ resilience.
7. **Lambda in Private VPC Timing Out to Internet:** Lambda in a private subnet needs a **NAT Gateway** in a public subnet (with `0.0.0.0/0` route).
8. **Cross-Account S3 Access Needs BOTH Policies:** Requires allow in **Account A's IAM Role** AND **Account B's S3 Bucket Policy**.
9. **S3 → CloudFront Transfer is FREE ($0):** Putting CloudFront in front of S3 cuts both latency and outbound data transfer costs.
10. **SCPs Never Grant Permissions:** Even if an SCP has `Allow *`, the user still needs an IAM policy in their account; an SCP `Deny` overrides even the member account's root user.
