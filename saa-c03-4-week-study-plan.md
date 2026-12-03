# AWS Certified Solutions Architect – Associate (SAA-C03) — 4-Week Study Plan

> **Starting Point:** Freshly passed **CLF-C02** (Dec 2, 2026) — ~35–40% head start on core AWS services!  
> **Target Exam Window:** Early January 2027 (~4 weeks) | **Exam Cost:** **$75** (using your CLF-C02 50% voucher)  
> **Passing Score:** **720 / 1,000** (65 questions, 130 minutes)  
> **Workspace Tools:**
> - **SAA-C03 Architecture Matching Arena & Decision Trees:** `saa-c03-matching-arena.html`
> - **SAA-C03 Study Hub (262 Questions + 2 Dubbed Videos):** Launch via `start-study-app.bat` (`web-app/index.html`)

---

## CLF-C02 vs. SAA-C03 Overlap Breakdown

- **Vocabulary & Core Services Overlap (~45–50%):** You already know IAM, VPC, S3, EC2, RDS, Aurora, DynamoDB, Lambda, SQS, SNS, CloudFront, Route 53, KMS, WAF, Shield, GuardDuty, and Savings Plans. **Skip "what is AWS/S3/EC2" intro lessons!**
- **Exam Question Depth Overlap (~20–25%):** CLF-C02 tests *definitions*; SAA-C03 tests *multi-service architecture trade-offs* (e.g., *least operational overhead*, *lowest RTO/RPO*, *most cost-effective*).
- **Overall Head Start:** **~35–40%** — meaning you can focus almost entirely on the **new SAA-C03 architectural depth** below.

---

## Week 1: Domain 1 — Design Secure Architectures (30%)

**Goal:** Master multi-account governance, private VPC networking, and S3/KMS encryption architectures.

- **Day 1–2 (IAM & Multi-Account):**
  - Identity-based vs. Resource-based policies, STS `AssumeRole` cross-account access, IAM Permission Boundaries.
  - AWS Organizations + **Service Control Policies (SCPs)** (explicit deny overrides everything, even member account root!).
  - IAM Identity Center (SSO) vs. Cognito vs. SAML/OIDC federation.
- **Day 3–4 (VPC Security & Private Connectivity):**
  - Public vs. Private subnets, Route Tables, IGW, **NAT Gateway** (resilient = 1 per AZ), Bastion vs. **SSM Session Manager** (no port 22!).
  - **Gateway VPC Endpoints** (FREE, strictly for **S3 & DynamoDB**) vs. **Interface VPC Endpoints / AWS PrivateLink** (paid ENI, all other AWS & SaaS services).
  - VPC Peering (non-transitive!) vs. **AWS Transit Gateway** (hub-and-spoke transitive routing).
  - Security Groups (stateful, can reference another SG!) vs. NACLs (stateless, explicit deny).
- **Day 5–6 (Data Security & Edge Defense):**
  - **S3 Encryption:** SSE-S3 vs. **SSE-KMS** (audit trail via CloudTrail + key rotation) vs. SSE-C; **S3 Object Lock (WORM)** Compliance vs. Governance mode.
  - **CloudFront Origin Access Control (OAC)** to keep S3 buckets 100% private; **S3 Presigned URLs** for temporary time-limited access.
  - AWS WAF, Shield Standard/Advanced, AWS Network Firewall, Secrets Manager vs. SSM Parameter Store.
- **Day 7 (Drill & Lab):**
  - Clear **Domain 1** & **CLF-to-SAA Bridge** decks in `saa-c03-matching-arena.html` to Box 3.
  - **Mini-Lab:** Build a 2-AZ VPC with Public/Private subnets, a Gateway Endpoint for S3, and connect to a private EC2 via SSM Session Manager (zero SSH keys!).

---

## Week 2: Domain 2 — Design Resilient Architectures (26%)

**Goal:** Master decoupling, load balancing, Route 53 routing policies, database HA, and DR strategies.

- **Day 8–9 (Decoupling & Serverless Workflows):**
  - **SQS Standard** (at-least-once, unlimited throughput) vs. **SQS FIFO** (exactly-once, strict ordering, 300–3,000 msg/s), **Dead-Letter Queues (DLQ)**, Visibility Timeout, Long Polling.
  - **SNS + SQS Fan-Out pattern** (1 event → multiple decoupled consumer queues).
  - **EventBridge** (SaaS/AWS event bus + schema registry) vs. **Step Functions** (visual state machine orchestration).
  - **API Gateway** (HTTP vs. REST vs. WebSocket, throttling, caching, Lambda Authorizers).
- **Day 10–11 (ELB, Auto Scaling, & Route 53):**
  - **ALB** (L7 HTTP/HTTPS, path/host routing, WebSockets) vs. **NLB** (L4 ultra-low-latency TCP/UDP, static Elastic IPs, millions req/sec) vs. **GWLB** (GENEVE L3/L4 inline third-party firewall inspection).
  - EC2 Auto Scaling policies (Target Tracking, Step, Scheduled, Predictive) + Lifecycle Hooks.
  - **Route 53 Routing Policies:** Simple, Weighted (A/B testing), Latency (lowest ping), Failover (active-passive DR), Geolocation (country/compliance), Geoproximity (bias), Multivalue Answer.
- **Day 12–13 (Database HA & Disaster Recovery):**
  - **RDS Multi-AZ** (synchronous standby, automatic failover — **NOT** for read scaling!) vs. **RDS Read Replicas** (asynchronous, offloads read traffic & cross-Region DR).
  - **Aurora Global Database** (<1 sec cross-Region replication, <1 min RPO/RTO) & **DynamoDB Global Tables** (active-active multi-Region).
  - **4 DR Strategies (Lowest → Highest Cost / Slowest → Fastest RTO/RPO):**
    1. **Backup & Restore** (hours) → 2. **Pilot Light** (core DB running, app servers off — tens of mins) → 3. **Warm Standby** (scaled-down copy always running — mins) → 4. **Multi-Site Active-Active** (full prod in 2 Regions — near-zero).
- **Day 14 (Drill):**
  - Clear **Domain 2** in `saa-c03-matching-arena.html` + trace the **Load Balancers**, **DR (RTO/RPO)**, and **Route 53** Decision Trees.

---

## Week 3: Domain 3 — High-Performing (24%) & Domain 4 — Cost-Optimized (20%)

**Goal:** Master storage/database performance tuning, caching layers, analytics pipelines, and cost-optimization architecture traps.

- **Day 15–16 (High-Performing Storage & Compute — D3):**
  - **EBS Volume Types:** `gp3` (baseline 3,000 IOPS, decouples IOPS from size — default!) | **`io2` / `io2 Block Express`** (mission-critical high-IOPS DBs, supports **Multi-Attach**) | `st1` (throughput HDD — Kafka/big data, non-boot) | `sc1` (cold HDD).
  - **EFS** (Linux NFS multi-AZ) vs. **FSx for Lustre** (sub-ms HPC/ML integrated with S3) vs. **FSx for Windows** (SMB + AD).
  - **S3 Performance:** Multipart Upload (>100 MB), **S3 Transfer Acceleration** (global uploads via CloudFront Edge), Byte-Range Fetches.
  - **EC2 Placement Groups:** **Cluster** (same rack, 10 Gbps HPC) | **Spread** (separate racks, max 7/AZ, critical apps) | **Partition** (spread across logical partitions — HDFS/Cassandra/Kafka).
  - **Lambda Performance:** Raising RAM proportionally increases CPU; **Provisioned Concurrency** eliminates cold starts.
- **Day 17–18 (Databases, Caching, & Analytics — D3):**
  - **ElastiCache Redis** (Multi-AZ, persistence, Pub/Sub, sorted sets/leaderboards) vs. **Memcached** (multi-threaded, simple in-memory cache, no persistence).
  - **DynamoDB Accelerator (DAX)** (microsecond read cache strictly for DynamoDB) & **RDS Proxy** (pools Lambda DB connections so Lambda spikes don't exhaust RDS!).
  - **Kinesis Data Streams** (real-time custom consumers) vs. **Amazon Data Firehose** (near-real-time serverless delivery to S3/Redshift/OpenSearch with zero management).
- **Day 19–20 (Cost-Optimized Architectures — D4):**
  - **#1 SAA Cost Trap:** Eliminate expensive **NAT Gateway** data charges by routing S3 & DynamoDB traffic through **free Gateway VPC Endpoints**!
  - **DynamoDB On-Demand** (unpredictable/spiky) vs. **Provisioned + Auto Scaling** (predictable steady traffic).
  - **Aurora Serverless v2** (auto-scales capacity down for intermittent/dev/spiky SQL workloads).
  - **EC2 Spot + Mixed-Instance Auto Scaling** (On-Demand baseline + Spot for burst), **Graviton** CPUs, **S3 Intelligent-Tiering / Lifecycle Policies**, **EFS-IA**.
- **Day 21 (Drill):**
  - Clear **Domain 3** & **Domain 4** in `saa-c03-matching-arena.html` + trace the **EBS/File** and **VPC/Caching** Decision Trees.

---

## Week 4: Practice Exams, Weak-Spot Remediation, & Exam Day

- **Day 22–23:** Launch your existing **SAA-C03 Study Hub** (`start-study-app.bat` → 262 real exam questions) and watch `SAA-C03-Video1` & `SAA-C03-Video2` on 1.5x speed for weak areas.
- **Day 24:** Take **Full Timed Practice Exam #1** (65 Qs / 130 min). Review **every** missed question and *why* the 3 distractors fail the constraint ("least operational overhead", "most cost-effective", etc.).
- **Day 25–26:** Re-drill Box 1–2 items in `saa-c03-matching-arena.html` using **Hands-Free Audio Blitz** + take **Full Timed Practice Exam #2**.
- **Day 27:** Final timed mock — target **78–85%+** before exam day.
- **Day 28 (Day Before Exam):** Light 20-minute review of the 5 Decision Trees (ALB/NLB, DR, Route 53, EBS, VPC Endpoints/Caching). Rest well, then go crush **SAA-C03**!
