# Ultimate AWS Certified Solutions Architect – Associate (`SAA-C03`) Pass Guide

**Prepared for:** Chase R. Hamilton  
**Official Exam Format:** 65 questions (50 scored, 15 unscored) · 130 minutes · Passing Score: **720 / 1,000** · Target Score: **800+ / 1,000 (80%+ on mocks)**  
**Official Source Baseline:** `SAA-C03_Official_Exam_Guide.pdf` (4 Domains, 14 Task Statements `T1.1`–`T4.4`, 130 in-scope AWS services)

---

## 1. Your Offline Study Suite & Android APK

Every tool below runs **100% offline** in your browser and inside your rebuilt Android APK (`AWS-Cert-Suite-SAA-SCS.apk`):

| Study Tool | File | What It Gives You |
| :--- | :--- | :--- |
| **Hands-Free Car Mode** | `saa-c03-car-mode.html` (`saa-car-data.js`) | Eyes-free auto-advancing Active Recall (74 Keywords, 195 Qs, Unmastered Rubric Skills, 13-Chapter Podcast) with configurable Think Pause, Screen Wake Lock, soft audio chimes, and car Bluetooth/steering-wheel `MediaSession` controls. |
| **Offline MP3 Commute Pack** | `commute-audio/*.mp3` (4 Neural MP3 Episodes) | Screen-off / Android Auto / Bluetooth podcast pack (`01-74-Keyword-Rapid-Fire.mp3`, `02-25-Blind-Spots-Crash-Course.mp3`, `03-Practice-Exam-03-Audio-Drill.mp3`, `04-Top-10-Tie-Breakers-and-Hard-Limits.mp3`). |
| **130-Minute Exam Simulator** | `saa-c03-exam-simulator.html` (`saa-exam-data.js`) | **260 clean scenario questions** (4 full 65-Q exams, including Exam 04 mined from `Wr_V8vOcH2Y` 306-Q bank), every question tagged with its official Task Statement (`T1.1`–`T4.4`), Timed + Study Modes, native Android TTS, Sonic SFX, and Weak Task Statement Diagnostic (`<72%`). |
| **Instant Keyword Decoder** | `saa-c03-keyword-decoder.html` | **80 exam trigger phrases → automatic AWS answer + distractor trap**, live search, Flash-Test Mode (blur answers), audio playback, and exact marathon spotlight cards. |
| **Whitepaper & Dev Guide Reader** | `saa-c03-whitepaper-reader.html` | **13 complete chapters** covering 100% of the 130-service rubric, Well-Architected 6 Pillars, S3 FAQ / S3 Tables, Lambda Dev Guide, DR/Cost, Rubric Gap Closure, and **Chapter 13 (Keyword Decoder & Marathon Audit)** with Read Aloud. |
| **Architecture Matching & Decision Trees** | `saa-c03-matching-arena.html` | **74 Leitner SRS matching pairs** + **5 Visual Decision Trees** (ALB/NLB/GWLB, DR Tiers, Route 53, EBS/EFS/FSx, VPC/Caching). |
| **Whitepaper & Hard Limits Matching** | `saa-c03-whitepaper-matching.html` | **64 Leitner SRS pairs** drilling exact hard limits (15m Lambda, 10 GB `/tmp`, 256 KB SQS, 5 TB S3, 16 EC2 EBS Multi-Attach, etc.). |
| **Android Offline App** | `AWS-Cert-Suite-SAA-SCS.apk` | Bundles all 5 SAA-C03 tools + SCS-C03 Security Arena + verified 9-video YouTube playlist link into a single installable Android APK. |

---

## 2. Full Audit of the 5.5-Hour YouTube Marathon (`rbVhe5gJrZs`)

We downloaded and analyzed the complete English transcript of the 5.5-hour marathon (`259,737` characters · `45,355` words · Q1–Q240, including your timestamp at `t=11304s` / `3:08:24`).

### A. What the Video Covered Well (High-Repetition Core Topics)
The speaker repeatedly drills classic SAA-C03 staples:
- **Load Balancing (ALB/NLB/GWLB):** 71 mentions
- **Amazon FSx (Windows / Lustre / NetApp ONTAP):** 64 mentions
- **Amazon Route 53 (Failover, Latency, Geolocation, Alias):** 47 mentions
- **Hybrid Storage & Transfer (DataSync / Storage Gateway / Transfer Family):** 31 mentions
- **Amazon Kinesis / Data Firehose:** 25 mentions
- **VPC Endpoints (Gateway vs. Interface):** 21 mentions
- **EC2 Placement Groups (Cluster, Spread, Partition):** 16 mentions
- **Security Monitoring (GuardDuty, Macie, Inspector, Config, CloudTrail):** 16 mentions
- **Amazon DynamoDB:** 15 mentions

### B. Exact Clues Extracted From Your Timestamp (`3:08:24`) & Across Q1–Q240
All of these are now embedded in **Practice Exam 03**, **Keyword Decoder**, and **Whitepaper Reader Chapter 13**:

| Video Ref | Trigger Phrase Spoken in Video | Automatic AWS Answer | Distractor Eliminated |
| :--- | :--- | :--- | :--- |
| **Q133 (3:07:24)** | *"unknown, changing, or unpredictable access patterns"* + lower cost | **Amazon S3 Intelligent-Tiering** | S3 Standard-IA (30-day min + retrieval fees) |
| **Q134 (3:08:24)** | *"EC2 → S3"* + *"protected from internet access"* + *"ONLY allow VPC"* | **Gateway VPC Endpoint for S3 (FREE) + S3 Bucket Policy (`aws:SourceVpce`)** | Interface Endpoint (paid) / NAT Gateway (internet route + per-GB fees) |
| **Q135 (3:09:25)** | *"takes up to 5 minutes"* (<15m) + web app unresponsive | **Amazon SQS + AWS Lambda** | Synchronous calls / ECS overkill |
| **Q136 (3:10:25)** | *"highly available SSH bastion host"* + *"minimal maintenance"* | **NLB (TCP 22) + Multi-AZ Auto Scaling Group** *(or SSM Session Manager if SSH isn't mandated)* | Single static EC2 bastion (SPOF) / ALB (HTTP/HTTPS only) |
| **Q137 (3:11:20)** | *"decoupled with SQS"* + peak-time delays | **EC2 Auto Scaling based on SQS Queue Depth** | Fixed over-provisioned EC2s / Kinesis |
| **Marathon Clue 1** | *"cloud-agnostic / portable to Azure or on-prem"* containers | **Amazon EKS** | Amazon ECS (AWS-proprietary) |
| **Marathon Clue 2** | Private outbound internet + *"least operational overhead"* | **Managed NAT Gateway** | Self-managed EC2 NAT Instance |
| **Marathon Clue 3** | *"significant number of large temporary files"* + highest speed | **EC2 Instance Store (NVMe)** | Amazon EBS (lower local NVMe IOPS) |
| **Marathon Clue 4** | *"big data processing / Apache Spark / Hadoop"* | **Amazon EMR** *(Spot ONLY on Task nodes)* | Redshift (SQL data warehouse) |
| **Marathon Clue 5** | *"immediate connectivity"* + *"does not need high bandwidth"* | **AWS Site-to-Site VPN** (minutes) | Direct Connect (takes weeks/months) |

### C. Did the Video Cover Everything in the Official Rubric? **NO.**
Relying solely on `rbVhe5gJrZs` leaves **25 official SAA-C03 rubric topics** either completely unmentioned (`0` hits) or barely touched (`1–2` hits). We built **Practice Exam 03** and **Whitepaper Reader Chapters 1–13** specifically to eliminate every single one of these blind spots:

- **0 Mentions in Video (19 Blind Spots):**
  1. Managed AI/ML Suite (`Textract`, `Comprehend`, `Rekognition`, `Kendra`, `Polly`, `Transcribe`, `SageMaker`, `Fraud Detector`)
  2. `Amazon MQ` (ActiveMQ / RabbitMQ / JMS / AMQP migration without rewriting code)
  3. `Amazon AppFlow` (bidirectional Salesforce / SAP / ServiceNow ↔ S3/Redshift)
  4. `Amazon Cognito` & `IAM Identity Center` (SSO)
  5. `DynamoDB Accelerator (DAX)` (microsecond DynamoDB reads, zero code rewrite)
  6. `EFS Infrequent Access (EFS-IA)` Lifecycle Policy
  7. `Egress-Only Internet Gateway` (IPv6 outbound-only private subnets)
  8. `Amazon EventBridge` (event-driven SaaS & cross-account routing)
  9. `Lambda@Edge` vs. `CloudFront Functions`
  10. `S3 Object Lock` (Compliance vs. Governance WORM) & `Glacier Vault Lock`
  11. `Amazon RDS Proxy` (connection pooling for Lambda spikes)
  12. `Amazon S3 Tables` (managed Apache Iceberg + auto-compaction)
  13. `SSM Session Manager` (replace SSH/bastions/port 22)
  14. `SSM Parameter Store` vs. `Secrets Manager` (rotation)
  15. `AWS Step Functions` (visual state-machine workflow orchestration)
  16. `VPC Peering` (non-transitive vs. Transit Gateway)
  17. `AWS X-Ray`, `Managed Prometheus`, & `Managed Grafana`
  18. `AWS License Manager` (BYOL tracking)
  19. `AWS Cost Anomaly Detection` & `Cost Categories`
- **1–2 Mentions Only (6 Thin Spots):** `ElastiCache` (Redis vs. Memcached), `AWS WAF`, `CloudFront OAC`, `SQS Queue Depth Scaling`, `Specialized DBs (Neptune / Timestream / Keyspaces / QLDB)`, and `Hybrid/Edge (Outposts / Wavelength / Local Zones)`.

### D. Verified YouTube Remediation Playlist (All 25 Blind/Thin Spots — 28 Live Videos)

**One-Click YouTube Playlist (All 28 Videos — tap Save in YouTube to add to your library):**  
https://www.youtube.com/watch_videos?video_ids=3pc4SNOl8Ho,1iGbHA9ZZ70,RoKAEzdcr7k,iuU9Vih52XI,zCIpWFYDJ8s,Uo5coLy7OB0,EAWWTjjQWz8,gpquYmcpZpo,ULRnn6tIYu8,tkfqKCYgSks,tYk-ksdhkZ4,jJQphRoySe8,KtWFGnB_dOs,1fPtTJONELQ,OIRdStmrfX4,XQVm0ebdz3E,WhZGMsaNCgU,zxi3M_rIE2k,Cz7LTWuS0kM,0OV73JiEUTg,LVFu4cPhR2Y,fW2LOqHDUNM,Ueh7vyXNtog,ikL5Axehutk,LjZkCuyHkqY,7wA3ay3HXu4,6E30Yr2UATw,hZcDK8HFDrc

| Blind / Thin Spot Covered | Channel | Verified YouTube Lesson | Duration |
| :--- | :--- | :--- | :---: |
| **Managed AI/ML Suite** (`Textract`, `Comprehend`, `Bedrock`) | Tiny Technical Tutorials | [Textract, Comprehend & Bedrock Explained](https://www.youtube.com/watch?v=3pc4SNOl8Ho) | 24:08 |
| **Managed AI/ML Suite** (`SageMaker`, `Polly`, `Transcribe`, `Rekognition`, `Kendra`) | CloudWolf AWS | [AWS ML Services Explained (SAA-C03)](https://www.youtube.com/watch?v=1iGbHA9ZZ70) | 3:15 |
| **`EventBridge` vs. SQS/SNS** | Be A Better Dev | [AWS SQS vs SNS vs EventBridge — When to Use What?](https://www.youtube.com/watch?v=RoKAEzdcr7k) | 22:37 |
| **`Amazon MQ`** (ActiveMQ/RabbitMQ/JMS vs. SQS/SNS) | From Bytes Up | [SQS vs SNS vs EventBridge vs Kinesis vs Amazon MQ](https://www.youtube.com/watch?v=iuU9Vih52XI) | 11:25 |
| **`AWS Step Functions`** | Be A Better Dev | [What Are AWS Step Functions?](https://www.youtube.com/watch?v=zCIpWFYDJ8s) | 13:31 |
| **`Amazon AppFlow`** (Salesforce/SAP ↔ S3/Redshift) | Amazon Web Services | [Copy Data from Salesforce to S3 with AppFlow](https://www.youtube.com/watch?v=Uo5coLy7OB0) | 5:11 |
| **`Amazon Cognito`** (User Pools vs. Identity Pools) | Master AWS with Yan | [What Is Amazon Cognito?](https://www.youtube.com/watch?v=EAWWTjjQWz8) | 3:04 |
| **`IAM Identity Center`** (AWS SSO) | Tiny Technical Tutorials | [What Is AWS IAM Identity Center?](https://www.youtube.com/watch?v=gpquYmcpZpo) | 6:26 |
| **`Amazon RDS Proxy`** (Lambda Connection Pooling) | Amazon Web Services | [Introduction to RDS Proxy](https://www.youtube.com/watch?v=ULRnn6tIYu8) | 12:14 |
| **`DynamoDB DAX`** (Microsecond Caching) | Cloud Explainers | [What Is AWS DynamoDB Accelerator (DAX)?](https://www.youtube.com/watch?v=tkfqKCYgSks) | 9:12 |
| **`ElastiCache`** (Redis vs. Memcached) | CodeLucky | [AWS ElastiCache: Redis vs Memcached Explained](https://www.youtube.com/watch?v=tYk-ksdhkZ4) | 5:31 |
| **`Lambda@Edge` & `CloudFront Functions`** | CloudExpert Solutions | [CloudFront Advanced: Lambda@Edge vs CF Functions](https://www.youtube.com/watch?v=jJQphRoySe8) | 26:54 |
| **`CloudFront OAC`** (Block Direct S3 Bypass) | Stormit | [CloudFront Origin Access Control (OAC)](https://www.youtube.com/watch?v=KtWFGnB_dOs) | 16:49 |
| **`AWS WAF`** & Global Edge Protection | The Simplified Architect | [Global Edge, DNS, OAC & AWS WAF (SAA-C03)](https://www.youtube.com/watch?v=1fPtTJONELQ) | 15:37 |
| **`Amazon S3 Tables`** (Managed Apache Iceberg) | JasCloudTech | [Amazon S3 Tables — Managed Apache Iceberg](https://www.youtube.com/watch?v=OIRdStmrfX4) | 14:42 |
| **`S3 Object Lock`** (Compliance vs. Governance WORM) | Amazon Web Services | [How to Use Amazon S3 Object Lock](https://www.youtube.com/watch?v=XQVm0ebdz3E) | 12:54 |
| **`Glacier Vault Lock` & `EFS-IA`** Lifecycle | Digital Cloud Training | [Protecting Data on S3, EBS, and EFS](https://www.youtube.com/watch?v=WhZGMsaNCgU) | 10:35 |
| **`SSM Parameter Store`** (vs. Secrets Manager) | Stephane Maarek | [AWS Systems Manager Parameter Store Tutorial](https://www.youtube.com/watch?v=zxi3M_rIE2k) | 7:27 |
| **`SSM Session Manager`** (Eliminate SSH Bastions) | Cybr | [SSM Session Manager (No Port 22 / Bastions)](https://www.youtube.com/watch?v=Cz7LTWuS0kM) | 4:05 |
| **`Egress-Only Internet Gateway (IPv6)`** | knowledgeindia | [AWS VPC with IPv6 & Egress-Only IGW](https://www.youtube.com/watch?v=0OV73JiEUTg) | 31:00 |
| **`VPC Peering`** (Non-Transitive vs. Transit Gateway) | Cloud Explainers | [When to Switch from VPC Peering to Transit Gateway](https://www.youtube.com/watch?v=LVFu4cPhR2Y) | 7:30 |
| **`Managed Prometheus` & `Managed Grafana`** | Amazon Web Services | [Demo: Amazon Managed Prometheus & Grafana](https://www.youtube.com/watch?v=fW2LOqHDUNM) | 3:55 |
| **`AWS X-Ray`** (Distributed Microservice Tracing) | CodeLucky | [AWS X-Ray Distributed Tracing Tutorial](https://www.youtube.com/watch?v=Ueh7vyXNtog) | 7:15 |
| **`AWS License Manager`** (BYOL Tracking) | Amazon Web Services | [Manage Software Licenses with AWS License Manager](https://www.youtube.com/watch?v=ikL5Axehutk) | 7:00 |
| **`AWS Cost Anomaly Detection`** | Cloud Guru Amit | [AWS Cost Anomaly Detection Explained](https://www.youtube.com/watch?v=LjZkCuyHkqY) | 7:10 |
| **`SQS Queue Depth Auto Scaling`** | The AWS Lab | [Auto Scaling EC2 Using SQS Queue Depth](https://www.youtube.com/watch?v=7wA3ay3HXu4) | 13:17 |
| **Specialized DBs** (`Neptune`, `Timestream`, `Keyspaces`, `QLDB`) | KodeKloud | [The Ultimate Guide to AWS Database Services](https://www.youtube.com/watch?v=6E30Yr2UATw) | 33:31 |
| **Hybrid & Edge** (`Outposts`, `Wavelength`, `Local Zones`) | Manoj Fernando | [Edge Locations vs Local Zones vs Wavelength vs Outposts](https://www.youtube.com/watch?v=hZcDK8HFDrc) | 6:30 |

---

## 3. Official 14-Task-Statement Rubric Matrix (100% Aligned — 195 Questions)

Every question across **Practice Exams 01, 02, and 03** in `saa-exam-data.js` is now tagged with its official `SAA-C03` Task Statement so the Exam Simulator flags your exact weak rubric tasks automatically:

| Task | Official SAA-C03 Task Statement | Weight | Reader Chapters | Exact Aligned Mock Questions (195 Total) |
| :--- | :--- | :---: | :--- | :--- |
| **T1.1** | Task 1.1: Design secure access to AWS resources | D1 (30%) | Ch 01, Ch 02, Ch 12 | **10 Qs** (Ex1: Q12, Q13, Q14, Q49, Q57 · Ex2: Q8, Q12, Q48, Q64 · Ex3: Q40) |
| **T1.2** | Task 1.2: Design secure workloads and applications | D1 (30%) | Ch 02, Ch 04, Ch 12 | **19 Qs** (Ex1: Q11, Q27, Q39, Q40, Q56, Q62, Q65 · Ex2: Q1, Q20, Q24, Q32, Q40, Q52, Q60 · Ex3: Q1, Q5, Q16, Q39, Q45) |
| **T1.3** | Task 1.3: Determine appropriate data security controls | D1 (30%) | Ch 02, Ch 05, Ch 06, Ch 12 | **17 Qs** (Ex1: Q15, Q16, Q28, Q38, Q50, Q51 · Ex2: Q4, Q16, Q28, Q36, Q44, Q56 · Ex3: Q7, Q8, Q27, Q29, Q41) |
| **T2.1** | Task 2.1: Design scalable and loosely coupled architectures | D2 (26%) | Ch 07, Ch 08, Ch 10, Ch 13 | **15 Qs** (Ex1: Q5, Q18, Q29, Q30, Q41, Q58, Q63 · Ex2: Q5, Q25, Q29 · Ex3: Q2, Q9, Q47, Q48, Q49) |
| **T2.2** | Task 2.2: Design highly available and/or fault-tolerant architectures | D2 (26%) | Ch 03, Ch 04, Ch 07, Ch 09 | **38 Qs** (Ex1: Q1, Q7, Q8, Q10, Q17, Q19, Q20, Q31, Q32, Q42, Q43, Q52, Q53 · Ex2: Q2, Q9, Q13, Q17, Q21, Q33, Q37, Q41, Q45, Q49, Q53, Q57, Q61, Q65 · Ex3: Q3, Q4, Q17, Q18, Q19, Q23, Q24, Q35, Q50, Q51, Q53) |
| **T3.1** | Task 3.1: Determine high-performing and/or scalable storage solutions | D3 (24%) | Ch 05, Ch 06, Ch 12 | **11 Qs** (Ex1: Q4, Q23, Q54 · Ex2: Q10, Q54 · Ex3: Q13, Q22, Q28, Q44, Q52, Q64) |
| **T3.2** | Task 3.2: Design high-performing and elastic compute solutions | D3 (24%) | Ch 07, Ch 08, Ch 13 | **14 Qs** (Ex1: Q44, Q46 · Ex2: Q22, Q26, Q42 · Ex3: Q12, Q34, Q36, Q37, Q46, Q54, Q55, Q56, Q63) |
| **T3.3** | Task 3.3: Determine high-performing database solutions | D3 (24%) | Ch 09, Ch 12 | **12 Qs** (Ex1: Q9, Q21, Q24, Q25, Q26 · Ex2: Q14, Q34, Q50, Q62 · Ex3: Q21, Q26, Q31) |
| **T3.4** | Task 3.4: Determine high-performing and/or scalable network architectures | D3 (24%) | Ch 04, Ch 12, Ch 13 | **8 Qs** (Ex1: Q2, Q3, Q60 · Ex2: Q3, Q18, Q38, Q46 · Ex3: Q6) |
| **T3.5** | Task 3.5: Determine high-performing data ingestion and transformation solutions | D3 (24%) | Ch 05, Ch 10, Ch 12 | **18 Qs** (Ex1: Q6, Q22, Q45 · Ex2: Q7, Q30, Q58 · Ex3: Q10, Q11, Q14, Q30, Q42, Q43, Q57, Q58, Q59, Q60, Q61, Q62) |
| **T4.1** | Task 4.1: Design cost-optimized storage solutions | D4 (20%) | Ch 05, Ch 06, Ch 11 | **10 Qs** (Ex1: Q35, Q36, Q61 · Ex2: Q11, Q19, Q35, Q43, Q51, Q59, Q63) |
| **T4.2** | Task 4.2: Design cost-optimized compute solutions | D4 (20%) | Ch 07, Ch 11, Ch 13 | **14 Qs** (Ex1: Q37, Q64 · Ex2: Q6, Q15, Q23, Q31, Q39, Q47, Q55 · Ex3: Q25, Q32, Q33, Q38, Q65) |
| **T4.3** | Task 4.3: Design cost-optimized database solutions | D4 (20%) | Ch 09, Ch 11 | **5 Qs** (Ex1: Q33, Q34, Q55 · Ex2: Q27 · Ex3: Q20) |
| **T4.4** | Task 4.4: Design cost-optimized network architectures | D4 (20%) | Ch 04, Ch 11, Ch 13 | **4 Qs** (Ex1: Q47, Q48, Q59 · Ex3: Q15) |

**Domain Totals Across Our 195-Question Bank:**
- **Domain 1 (Secure — 30%):** 46 questions (`T1.1`–`T1.3`)
- **Domain 2 (Resilient — 26%):** 53 questions (`T2.1`–`T2.2`)
- **Domain 3 (High-Performing — 24%):** 63 questions (`T3.1`–`T3.5`)
- **Domain 4 (Cost-Optimized — 20%):** 33 questions (`T4.1`–`T4.4`)

---

## 4. Exam-Day Rapid Elimination Playbook (Top 10 Tie-Breakers)

When two answers both look technically valid on `SAA-C03`, apply AWS's tie-breaking hierarchy in order:

1. **"Least operational overhead / minimal maintenance":** Serverless (`Lambda`, `Fargate`, `App Runner`, `Firehose`, `Athena`, `Aurora Serverless v2`, `S3 Tables`) beats managed services (`RDS`, `NAT Gateway`, `EFS`, `FSx`), which ALWAYS beat self-managed EC2 (`NAT Instance`, self-hosted DB/Kafka/bastion).
2. **"Most cost-effective":** Gateway VPC Endpoint (`FREE`) beats Interface Endpoint (`$/hr`) & NAT Gateway (`$/GB`); `gp3` beats `gp2`/`io2`; `S3 Intelligent-Tiering` beats `Standard-IA` for unknown patterns; `One Zone-IA` wins for recreatable data; `Spot` ONLY for stateless/interruptible or EMR Task nodes.
3. **Time & Size Hard Limits (Instant Eliminators):**
   - `> 15 minutes` execution → **Eliminate Lambda** (pick ECS/Fargate or AWS Batch).
   - `> 256 KB` SQS message → **S3 + SQS Extended Client** (store payload in S3, pointer in SQS).
   - `> 5 GB` single S3 PUT → **S3 Multipart Upload** (mandatory >5 GB, recommended >100 MB; max object 5 TB).
   - `IPv6` private outbound internet → **Eliminate NAT Gateway** (IPv4 only; pick **Egress-Only IGW**).
   - `RDS heavy reads` → **Eliminate Multi-AZ** (standby is unreadable; pick **Read Replica**).
   - `Not even root user can delete` → **Eliminate MFA Delete** (pick **S3 Object Lock Compliance Mode**).
4. **Protocol & Layer Match:**
   - HTTP/HTTPS path/host routing or Lambda target → **ALB (L7)**
   - TCP/UDP millions req/s or Static Elastic IPs → **NLB (L4)**
   - Inline 3rd-party virtual firewall/IDS/IPS → **GWLB (L3 GENEVE)**
   - Global TCP/UDP + 2 static Anycast IPs → **Global Accelerator** (NOT CloudFront)
   - Linux NFS across AZs → **EFS** | Windows SMB + Active Directory → **FSx for Windows** | Sub-ms HPC/ML → **FSx for Lustre**

---

## 5. Step-by-Step Plan to Score 800+ / 1,000

1. **Phase 1 — Lock In Instant Pattern Recognition (Days 1–2):**
   - Open `saa-c03-keyword-decoder.html`, flip **Flash-Test Mode ON**, and drill all **74 rules** until you recognize every trigger phrase in `< 3 seconds`.
   - Read (or listen via Web Speech Audio) **Chapters 12 & 13** of `saa-c03-whitepaper-reader.html` first to seal all rubric edge cases and marathon clues.
2. **Phase 2 — Drill Mock Exams Under Real Conditions (Days 3–6):**
   - Run **Practice Exam 01** in **Timed Mode (130 min)**. Review the **Official Rubric Task Breakdown** on your score report — immediately drill any Task Statement `< 72%` using the Whitepaper Reader & Matching Arena.
   - Run **Practice Exam 02** (Timed Mode). Target **75%+**.
   - Run **Practice Exam 03 (Rubric Gap Closure + Marathon Clues)** in Timed Mode. Target **80%+ (52+/65)**.
3. **Phase 3 — Final 48-Hour Polish (Zero Gaps):**
   - Run `saa-c03-matching-arena.html` (all 5 Visual Decision Trees) + `saa-c03-whitepaper-matching.html` (Hard Limits Blitz deck).
   - Retake any exam where you scored `< 80%` until all 3 full mocks are `>= 80%` and zero Task Statements (`T1.1`–`T4.4`) sit below `72%`.

---

## 6. Official SAA-C03 Exam Rubric Mastery Checklist (100% Covered — 14 Tasks · 189 Objectives · 130 Services)

> **Interactive Version:** Open Chapter 14 in `saa-c03-whitepaper-reader.html#rubric` (or inside `AWS-Cert-Suite-SAA-SCS.apk`) to checkmark items with live per-domain progress bars saved automatically.

### Domain 1: Design Secure Architectures

#### T1.1: Design secure access to AWS resources
**Knowledge of:**
- [ ] Access controls and management across multiple accounts
- [ ] AWS federated access and identity services (for example, AWS Identity and Access Management [IAM], AWS IAM Identity Center [AWS Single Sign-On])
- [ ] AWS global infrastructure (for example, Availability Zones, AWS Regions)
- [ ] AWS security best practices (for example, the principle of least privilege)
- [ ] The AWS shared responsibility model
**Skills in:**
- [ ] Applying AWS security best practices to IAM users and root users (for example, multi-factor authentication [MFA])
- [ ] Designing a flexible authorization model that includes IAM users, groups, roles, and policies
- [ ] Designing a role-based access control strategy (for example, AWS Security Token Service [AWS STS], role switching, cross-account access)
- [ ] Designing a security strategy for multiple AWS accounts (for example, AWS Control Tower, service control policies [SCPs])
- [ ] Determining the appropriate use of resource policies for AWS services
- [ ] Determining when to federate a directory service with IAM roles

#### T1.2: Design secure workloads and applications
**Knowledge of:**
- [ ] Application configuration and credentials security
- [ ] AWS service endpoints
- [ ] Control ports, protocols, and network traffic on AWS
- [ ] Secure application access
- [ ] Security services with appropriate use cases (for example, Amazon Cognito, Amazon GuardDuty, Amazon Macie)
- [ ] Threat vectors external to AWS (for example, DDoS, SQL injection)
**Skills in:**
- [ ] Designing VPC architectures with security components (for example, security groups, route tables, network ACLs, NAT gateways)
- [ ] Determining network segmentation strategies (for example, using public subnets and private subnets)
- [ ] Integrating AWS services to secure applications (for example, AWS Shield, AWS WAF, IAM Identity Center, AWS Secrets Manager)
- [ ] Securing external network connections to and from the AWS Cloud (for example, VPN, AWS Direct Connect)

#### T1.3: Determine appropriate data security controls
**Knowledge of:**
- [ ] Data access and governance
- [ ] Data recovery
- [ ] Data retention and classification
- [ ] Encryption and appropriate key management
**Skills in:**
- [ ] Aligning AWS technologies to meet compliance requirements
- [ ] Encrypting data at rest (for example, AWS Key Management Service [AWS KMS])
- [ ] Encrypting data in transit (for example, AWS Certificate Manager [ACM] using TLS)
- [ ] Implementing access policies for encryption keys
- [ ] Implementing data backups and replications
- [ ] Implementing policies for data access, lifecycle, and protection
- [ ] Rotating encryption keys and renewing certificates

### Domain 2: Design Resilient Architectures

#### T2.1: Design scalable and loosely coupled architectures
**Knowledge of:**
- [ ] API creation and management (for example, Amazon API Gateway, REST API)
- [ ] AWS managed services with appropriate use cases (for example, AWS Transfer Family, Amazon Simple Queue Service [Amazon SQS], Secrets Manager)
- [ ] Caching strategies
- [ ] Design principles for microservices (for example, stateless workloads compared with stateful workloads)
- [ ] Event-driven architectures
- [ ] Horizontal scaling and vertical scaling
- [ ] How to appropriately use edge accelerators (for example, content delivery network [CDN])
- [ ] How to migrate applications into containers
- [ ] Load balancing concepts (for example, Application Load Balancer)
- [ ] Multi-tier architectures
- [ ] Queuing and messaging concepts (for example, publish/subscribe)
- [ ] Serverless technologies and patterns (for example, AWS Fargate, AWS Lambda)
- [ ] Storage types with associated characteristics (for example, object, file, block)
- [ ] The orchestration of containers (for example, Amazon Elastic Container Service [Amazon ECS], Amazon Elastic Kubernetes Service [Amazon EKS])
- [ ] When to use read replicas
- [ ] Workflow orchestration (for example, AWS Step Functions)
**Skills in:**
- [ ] Designing event-driven, microservice, and/or multi-tier architectures based on requirements
- [ ] Determining scaling strategies for components used in an architecture design
- [ ] Determining the AWS services required to achieve loose coupling based on requirements
- [ ] Determining when to use containers
- [ ] Determining when to use serverless technologies and patterns
- [ ] Recommending appropriate compute, storage, networking, and database technologies based on requirements
- [ ] Using purpose-built AWS services for workloads

#### T2.2: Design highly available and/or fault-tolerant architectures
**Knowledge of:**
- [ ] AWS global infrastructure (for example, Availability Zones, AWS Regions, Amazon Route 53)
- [ ] AWS managed services with appropriate use cases (for example, Amazon Comprehend, Amazon Polly)
- [ ] Basic networking concepts (for example, route tables)
- [ ] Disaster recovery (DR) strategies (for example, backup and restore, pilot light, warm standby, active-active failover, recovery point objective [RPO], recovery time objective [RTO])
- [ ] Distributed design patterns
- [ ] Failover strategies
- [ ] Immutable infrastructure
- [ ] Load balancing concepts (for example, Application Load Balancer)
- [ ] Proxy concepts (for example, Amazon RDS Proxy)
- [ ] Service quotas and throttling (for example, how to configure the service quotas for a workload in a standby environment)
- [ ] Storage options and characteristics (for example, durability, replication)
- [ ] Workload visibility (for example, AWS X-Ray)
**Skills in:**
- [ ] Determining automation strategies to ensure infrastructure integrity
- [ ] Determining the AWS services required to provide a highly available and/or fault-tolerant architecture across AWS Regions or Availability Zones
- [ ] Identifying metrics based on business requirements to deliver a highly available solution
- [ ] Implementing designs to mitigate single points of failure
- [ ] Implementing strategies to ensure the durability and availability of data (for example, backups)
- [ ] Selecting an appropriate DR strategy to meet business requirements
- [ ] Using AWS services that improve the reliability of legacy applications and applications not built for the cloud (for example, when application changes are not possible)
- [ ] Using purpose-built AWS services for workloads

### Domain 3: Design High-Performing Architectures

#### T3.1: Determine high-performing and/or scalable storage solutions
**Knowledge of:**
- [ ] Hybrid storage solutions to meet business requirements
- [ ] Storage services with appropriate use cases (for example, Amazon S3, Amazon Elastic File System [Amazon EFS], Amazon Elastic Block Store [Amazon EBS])
- [ ] Storage types with associated characteristics (for example, object, file, block)
**Skills in:**
- [ ] Determining storage services and configurations that meet performance demands
- [ ] Determining storage services that can scale to accommodate future needs

#### T3.2: Design high-performing and elastic compute solutions
**Knowledge of:**
- [ ] AWS compute services with appropriate use cases (for example, AWS Batch, Amazon EMR, Fargate)
- [ ] Distributed computing concepts supported by AWS global infrastructure and edge services
- [ ] Queuing and messaging concepts (for example, publish/subscribe)
- [ ] Scalability capabilities with appropriate use cases (for example, Amazon EC2 Auto Scaling, AWS Auto Scaling)
- [ ] Serverless technologies and patterns (for example, Lambda, Fargate)
- [ ] The orchestration of containers (for example, Amazon ECS, Amazon EKS)
**Skills in:**
- [ ] Decoupling workloads so that components can scale independently
- [ ] Identifying metrics and conditions to perform scaling actions
- [ ] Selecting the appropriate compute options and features (for example, EC2 instance types) to meet business requirements
- [ ] Selecting the appropriate resource type and size (for example, the amount of Lambda memory) to meet business requirements

#### T3.3: Determine high-performing database solutions
**Knowledge of:**
- [ ] AWS global infrastructure (for example, Availability Zones, AWS Regions)
- [ ] Caching strategies and services (for example, Amazon ElastiCache)
- [ ] Data access patterns (for example, read-intensive compared with write- intensive)
- [ ] Database capacity planning (for example, capacity units, instance types, Provisioned IOPS)
- [ ] Database connections and proxies
- [ ] Database engines with appropriate use cases (for example, heterogeneous migrations, homogeneous migrations)
- [ ] Database replication (for example, read replicas)
- [ ] Database types and services (for example, serverless, relational compared with non-relational, in-memory)
**Skills in:**
- [ ] Configuring read replicas to meet business requirements
- [ ] Designing database architectures
- [ ] Determining an appropriate database engine (for example, MySQL compared with PostgreSQL)
- [ ] Determining an appropriate database type (for example, Amazon Aurora, Amazon DynamoDB)
- [ ] Integrating caching to meet business requirements

#### T3.4: Determine high-performing and/or scalable network architectures
**Knowledge of:**
- [ ] Edge networking services with appropriate use cases (for example, Amazon CloudFront, AWS Global Accelerator)
- [ ] How to design network architecture (for example, subnet tiers, routing, IP addressing)
- [ ] Load balancing concepts (for example, Application Load Balancer)
- [ ] Network connection options (for example, AWS VPN, Direct Connect, AWS PrivateLink)
**Skills in:**
- [ ] Creating a network topology for various architectures (for example, global, hybrid, multi-tier)
- [ ] Determining network configurations that can scale to accommodate future needs
- [ ] Determining the appropriate placement of resources to meet business requirements
- [ ] Selecting the appropriate load balancing strategy

#### T3.5: Determine high-performing data ingestion and transformation solutions
**Knowledge of:**
- [ ] Data analytics and visualization services with appropriate use cases (for example, Amazon Athena, AWS Lake Formation, Amazon QuickSight)
- [ ] Data ingestion patterns (for example, frequency)
- [ ] Data transfer services with appropriate use cases (for example, AWS DataSync, AWS Storage Gateway)
- [ ] Data transformation services with appropriate use cases (for example, AWS Glue)
- [ ] Secure access to ingestion access points
- [ ] Sizes and speeds needed to meet business requirements
- [ ] Streaming data services with appropriate use cases (for example, Amazon Kinesis)
**Skills in:**
- [ ] Building and securing data lakes
- [ ] Designing data streaming architectures
- [ ] Designing data transfer solutions
- [ ] Implementing visualization strategies
- [ ] Selecting appropriate compute options for data processing (for example, Amazon EMR)
- [ ] Selecting appropriate configurations for ingestion
- [ ] Transforming data between formats (for example, .csv to .parquet)

### Domain 4: Design Cost-Optimized Architectures

#### T4.1: Design cost-optimized storage solutions
**Knowledge of:**
- [ ] Access options (for example, an S3 bucket with Requester Pays object storage)
- [ ] AWS cost management service features (for example, cost allocation tags, multi-account billing)
- [ ] AWS cost management tools with appropriate use cases (for example, AWS Cost Explorer, AWS Budgets, AWS Cost and Usage Report)
- [ ] AWS storage services with appropriate use cases (for example, Amazon FSx, Amazon EFS, Amazon S3, Amazon EBS)
- [ ] Backup strategies
- [ ] Block storage options (for example, hard disk drive [HDD] volume types, solid state drive [SSD] volume types)
- [ ] Data lifecycles
- [ ] Hybrid storage options (for example, DataSync, Transfer Family, Storage Gateway)
- [ ] Storage access patterns
- [ ] Storage tiering (for example, cold tiering for object storage)
- [ ] Storage types with associated characteristics (for example, object, file, block)
**Skills in:**
- [ ] Designing appropriate storage strategies (for example, batch uploads to Amazon S3 compared with individual uploads)
- [ ] Determining the correct storage size for a workload
- [ ] Determining the lowest cost method of transferring data for a workload to AWS storage
- [ ] Determining when storage auto scaling is required
- [ ] Managing S3 object lifecycles
- [ ] Selecting the appropriate backup and/or archival solution
- [ ] Selecting the appropriate service for data migration to storage services
- [ ] Selecting the appropriate storage tier
- [ ] Selecting the correct data lifecycle for storage
- [ ] Selecting the most cost-effective storage service for a workload

#### T4.2: Design cost-optimized compute solutions
**Knowledge of:**
- [ ] AWS cost management service features (for example, cost allocation tags, multi-account billing)
- [ ] AWS cost management tools with appropriate use cases (for example, Cost Explorer, AWS Budgets, AWS Cost and Usage Report)
- [ ] AWS global infrastructure (for example, Availability Zones, AWS Regions)
- [ ] AWS purchasing options (for example, Spot Instances, Reserved Instances, Savings Plans)
- [ ] Distributed compute strategies (for example, edge processing)
- [ ] Hybrid compute options (for example, AWS Outposts, AWS Snowball Edge)
- [ ] Instance types, families, and sizes (for example, memory optimized, compute optimized, virtualization)
- [ ] Optimization of compute utilization (for example, containers, serverless computing, microservices)
- [ ] Scaling strategies (for example, auto scaling, hibernation)
**Skills in:**
- [ ] Determining an appropriate load balancing strategy (for example, Application Load Balancer [Layer 7] compared with Network Load Balancer [Layer 4] compared with Gateway Load Balancer)
- [ ] Determining appropriate scaling methods and strategies for elastic workloads (for example, horizontal compared with vertical, EC2 hibernation)
- [ ] Determining cost-effective AWS compute services with appropriate use cases (for example, Lambda, Amazon EC2, Fargate)
- [ ] Determining the required availability for different classes of workloads (for example, production workloads, non-production workloads)
- [ ] Selecting the appropriate instance family for a workload
- [ ] Selecting the appropriate instance size for a workload

#### T4.3: Design cost-optimized database solutions
**Knowledge of:**
- [ ] AWS cost management service features (for example, cost allocation tags, multi-account billing)
- [ ] AWS cost management tools with appropriate use cases (for example, Cost Explorer, AWS Budgets, AWS Cost and Usage Report)
- [ ] Caching strategies
- [ ] Data retention policies
- [ ] Database capacity planning (for example, capacity units)
- [ ] Database connections and proxies
- [ ] Database engines with appropriate use cases (for example, heterogeneous migrations, homogeneous migrations)
- [ ] Database replication (for example, read replicas)
- [ ] Database types and services (for example, relational compared with non- relational, Aurora, DynamoDB)
**Skills in:**
- [ ] Designing appropriate backup and retention policies (for example, snapshot frequency)
- [ ] Determining an appropriate database engine (for example, MySQL compared with PostgreSQL)
- [ ] Determining cost-effective AWS database services with appropriate use cases (for example, DynamoDB compared with Amazon RDS, serverless)
- [ ] Determining cost-effective AWS database types (for example, time series format, columnar format)
- [ ] Migrating database schemas and data to different locations and/or different database engines

#### T4.4: Design cost-optimized network architectures
**Knowledge of:**
- [ ] AWS cost management service features (for example, cost allocation tags, multi-account billing)
- [ ] AWS cost management tools with appropriate use cases (for example, Cost Explorer, AWS Budgets, AWS Cost and Usage Report)
- [ ] Load balancing concepts (for example, Application Load Balancer)
- [ ] NAT gateways (for example, NAT instance costs compared with NAT gateway costs)
- [ ] Network connectivity (for example, private lines, dedicated lines, VPNs)
- [ ] Network routing, topology, and peering (for example, AWS Transit Gateway, VPC peering)
- [ ] Network services with appropriate use cases (for example, DNS)
**Skills in:**
- [ ] Configuring appropriate NAT gateway types for a network (for example, a single shared NAT gateway compared with NAT gateways for each Availability Zone)
- [ ] Configuring appropriate network connections (for example, Direct Connect compared with VPN compared with internet)
- [ ] Configuring appropriate network routes to minimize network transfer costs (for example, Region to Region, Availability Zone to Availability Zone, private to public, Global Accelerator, VPC endpoints)
- [ ] Determining strategic needs for content delivery networks (CDNs) and edge caching
- [ ] Reviewing existing workloads for network optimizations
- [ ] Selecting an appropriate throttling strategy
- [ ] Selecting the appropriate bandwidth allocation for a network device (for example, a single VPN compared with multiple VPNs, Direct Connect speed)

### Official Appendix: All 130 In-Scope AWS Services (100% Covered)

#### Analytics (11)
- [ ] Amazon Athena
- [ ] AWS Data Exchange
- [ ] AWS Data Pipeline
- [ ] Amazon EMR
- [ ] AWS Glue
- [ ] Amazon Kinesis
- [ ] AWS Lake Formation
- [ ] Amazon Managed Streaming for Apache Kafka (Amazon MSK)
- [ ] Amazon OpenSearch Service
- [ ] Amazon QuickSight
- [ ] Amazon Redshift

#### Application Integration (7)
- [ ] Amazon AppFlow
- [ ] AWS AppSync
- [ ] Amazon EventBridge
- [ ] Amazon MQ
- [ ] Amazon Simple Notification Service (Amazon SNS)
- [ ] Amazon Simple Queue Service (Amazon SQS)
- [ ] AWS Step Functions

#### AWS Cost Management (4)
- [ ] AWS Budgets
- [ ] AWS Cost and Usage Report
- [ ] AWS Cost Explorer
- [ ] Savings Plans

#### Compute (8)
- [ ] AWS Batch
- [ ] Amazon EC2
- [ ] Amazon EC2 Auto Scaling
- [ ] AWS Elastic Beanstalk
- [ ] AWS Outposts
- [ ] AWS Serverless Application Repository
- [ ] VMware Cloud on AWS
- [ ] AWS Wavelength

#### Containers (6)
- [ ] Amazon ECS Anywhere
- [ ] Amazon EKS Anywhere
- [ ] Amazon EKS Distro
- [ ] Amazon Elastic Container Registry (Amazon ECR)
- [ ] Amazon Elastic Container Service (Amazon ECS)
- [ ] Amazon Elastic Kubernetes Service (Amazon EKS)

#### Database (10)
- [ ] Amazon Aurora
- [ ] Amazon Aurora Serverless
- [ ] Amazon DocumentDB (with MongoDB compatibility)
- [ ] Amazon DynamoDB
- [ ] Amazon ElastiCache
- [ ] Amazon Keyspaces (for Apache Cassandra)
- [ ] Amazon Neptune
- [ ] Amazon Quantum Ledger Database (Amazon QLDB)
- [ ] Amazon RDS
- [ ] Amazon Redshift

#### Developer Tools (1)
- [ ] AWS X-Ray

#### Front-End Web and Mobile (4)
- [ ] AWS Amplify
- [ ] Amazon API Gateway
- [ ] AWS Device Farm
- [ ] Amazon Pinpoint

#### Machine Learning (11)
- [ ] Amazon Comprehend
- [ ] Amazon Forecast
- [ ] Amazon Fraud Detector
- [ ] Amazon Kendra
- [ ] Amazon Lex
- [ ] Amazon Polly
- [ ] Amazon Rekognition
- [ ] Amazon SageMaker
- [ ] Amazon Textract
- [ ] Amazon Transcribe
- [ ] Amazon Translate

#### Management and Governance (19)
- [ ] AWS Auto Scaling
- [ ] AWS CloudFormation
- [ ] AWS CloudTrail
- [ ] Amazon CloudWatch
- [ ] AWS Command Line Interface (AWS CLI)
- [ ] AWS Compute Optimizer
- [ ] AWS Config
- [ ] AWS Control Tower
- [ ] AWS Health Dashboard
- [ ] AWS License Manager
- [ ] Amazon Managed Grafana
- [ ] Amazon Managed Service for Prometheus
- [ ] AWS Management Console
- [ ] AWS Organizations
- [ ] AWS Proton
- [ ] AWS Service Catalog
- [ ] AWS Systems Manager
- [ ] AWS Trusted Advisor
- [ ] AWS Well-Architected Tool

#### Media Services (2)
- [ ] Amazon Elastic Transcoder
- [ ] Amazon Kinesis Video Streams

#### Migration and Transfer (7)
- [ ] AWS Application Discovery Service
- [ ] AWS Application Migration Service
- [ ] AWS Database Migration Service (AWS DMS)
- [ ] AWS DataSync
- [ ] AWS Migration Hub
- [ ] AWS Snow Family
- [ ] AWS Transfer Family

#### Networking and Content Delivery (10)
- [ ] AWS Client VPN
- [ ] Amazon CloudFront
- [ ] AWS Direct Connect
- [ ] Elastic Load Balancing (ELB)
- [ ] AWS Global Accelerator
- [ ] AWS PrivateLink
- [ ] Amazon Route 53
- [ ] AWS Site-to-Site VPN
- [ ] AWS Transit Gateway
- [ ] Amazon VPC

#### Security, Identity, and Compliance (20)
- [ ] AWS Artifact
- [ ] AWS Audit Manager
- [ ] AWS Certificate Manager (ACM)
- [ ] AWS CloudHSM
- [ ] Amazon Cognito
- [ ] Amazon Detective
- [ ] AWS Directory Service
- [ ] AWS Firewall Manager
- [ ] Amazon GuardDuty
- [ ] AWS IAM Identity Center (AWS Single Sign-On)
- [ ] AWS Identity and Access Management (IAM)
- [ ] Amazon Inspector
- [ ] AWS Key Management Service (AWS KMS)
- [ ] Amazon Macie
- [ ] AWS Network Firewall
- [ ] AWS Resource Access Manager (AWS RAM)
- [ ] AWS Secrets Manager
- [ ] AWS Security Hub
- [ ] AWS Shield
- [ ] AWS WAF

#### Serverless (3)
- [ ] AWS AppSync
- [ ] AWS Fargate
- [ ] AWS Lambda

#### Storage (7)
- [ ] AWS Backup
- [ ] Amazon Elastic Block Store (Amazon EBS)
- [ ] Amazon Elastic File System (Amazon EFS)
- [ ] Amazon FSx (for all types)
- [ ] Amazon S3
- [ ] Amazon S3 Glacier
- [ ] AWS Storage Gateway
