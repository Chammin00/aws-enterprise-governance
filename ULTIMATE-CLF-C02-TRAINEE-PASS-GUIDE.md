# AWS Certified Cloud Practitioner (CLF-C02) — Complete Trainee Pass Guide

Everything a beginner needs to pass **AWS Certified Cloud Practitioner (`CLF-C02`)** on the first attempt — built directly into the offline AWS Cert Suite web app and Android APK.

---

## 1. Exam Snapshot & Pass Target

| Metric | Official AWS CLF-C02 Spec | Trainee Readiness Target |
| :--- | :--- | :--- |
| **Questions** | 65 questions (50 scored, 15 unscored) | Complete all **195 questions** (Exams 01–03) |
| **Time Allowed** | 90 minutes | Finish timed mocks in `< 70 minutes` |
| **Passing Score** | **700 / 1,000** (~70% / 46+ of 65) | Hit **80%+ (52+ / 65)** consistently before booking |
| **Question Types** | Multiple Choice (1 of 4) & Multiple Response (2 of 5) | Zero skipped questions (no penalty for guessing) |

### Official 4-Domain Blueprint Weighting
- **Domain 1: Cloud Concepts — 24%** (`T1.1`–`T1.4`): 6 Advantages, Well-Architected 6 Pillars, AWS CAF 6 Perspectives, 7 Rs of Migration, Cloud Economics.
- **Domain 2: Security and Compliance — 30%** (`T2.1`–`T2.4`): Shared Responsibility Model, IAM & Root Best Practices, Organizations/SCPs, Artifact, GuardDuty/Inspector/Macie/WAF/Shield, CloudTrail/Config, KMS/CloudHSM/Secrets Manager.
- **Domain 3: Cloud Technology and Services — 34%** (`T3.1`–`T3.8`): Global Infrastructure, VPC/Subnets/IGW/NAT/SG/NACL, EC2/Lambda/Fargate/ELB/Auto Scaling, S3/EBS/EFS/FSx, RDS/Aurora/DynamoDB/Redshift/ElastiCache, AI/ML & GenAI (Bedrock, SageMaker, Textract, Polly, Transcribe, Comprehend, Rekognition), SQS/SNS/Step Functions.
- **Domain 4: Billing, Pricing, and Support — 12%** (`T4.1`–`T4.3`): Pricing Models (On-Demand, Savings Plans, RIs, Spot, Dedicated Hosts), Free Tier, Pricing Calculator, Cost Explorer, Budgets, CUR, Consolidated Billing, Trusted Advisor, and all 5 AWS Support Plans.

---

## 2. Included Offline Trainee Tools

1. **Study Guide Reader & Official Rubric Checklist (`clf-c02-study-reader.html`)** — 10 beginner-friendly chapters covering 100% of the CLF-C02 exam blueprint, Read Aloud narration, and an interactive `#rubric` Mastery Checklist with live progress tracking and clickable links straight to chapter readings, keyword categories, and task-specific mock drills.
2. **90-Minute Exam Simulator (`clf-c02-exam-simulator.html`)** — 3 full 65-question exams (**195 task-aligned questions**), Timed & Study Modes, weak-task (`< 70%`) diagnostics, full-question & explanation narration, and URL Rubric Drill Mode (`?task=T2.1`).
3. **Instant Keyword Decoder (`clf-c02-keyword-decoder.html`)** — **70 instant trigger phrases** mapped directly to the right AWS answer + the distractor trap to ignore, with Flash-Test blur mode and audio read-aloud.
4. **Matching Arena & 4 Visual Decision Trees (`clf-c02-matching-game.html`)** — Leitner spaced-repetition matching across all 4 domains + interactive visual decision trees (Storage, Security, AI/ML, and Compute/EC2 Pricing).
5. **Hands-Free Trainee Car Mode (`clf-c02-car-mode.html`)** — Eyes-free Active Recall cockpit (Keyword Rapid-Fire, 195 Exam Scenarios with A/B/C/D options, Unmastered Rubric Objectives, and 9-Chapter Audio Crash Course) with Wake Lock, Bluetooth steering controls, and Sonic SFX cues.

---

## 3. Recommended 14-Day Zero-to-Pass Trainee Roadmap

| Days | Daily Goal (60–90 min/day) | Tools to Use |
| :--- | :--- | :--- |
| **Days 1–2** | Watch the **100-Min Full CLF-C02 Course** (`https://www.youtube.com/watch?v=roi905rA8Zw`) & read Chapters 1–2 (Cloud Concepts, 6 Pillars, CAF, 7 Rs) | Video + Study Guide Reader |
| **Days 3–4** | Read Chapters 3–4 (Shared Responsibility, IAM, Security Services) & clear Domain 2 in Matching Arena + Security Decision Tree | Study Guide + Matching Arena |
| **Days 5–7** | Read Chapters 5–8 (Global Infra, VPC, Compute, S3/EBS/EFS/FSx, Databases, AI/ML, SQS/SNS) & master Storage/AI/Compute Decision Trees | Study Guide + Matching Arena |
| **Day 8** | Read Chapter 9 (Pricing, Billing Tools & Support Plans) + run Flash-Test Mode on all 70 Keyword Rules | Study Guide + Keyword Decoder |
| **Day 9** | Take **Practice Exam 01** in Study Mode or Timed Mode — review every single missed explanation | 90-Min Exam Simulator |
| **Days 10–11** | Open **Official Rubric (`#rubric`)**, check off mastered objectives, and click **Drill Mock Qs** on every task scoring `< 70%`; run **Car Mode** during commutes | Official Rubric + Car Mode |
| **Day 12** | Take **Practice Exam 02** (Timed 90m) + watch the **60-Q Mock Walkthrough** (`https://www.youtube.com/watch?v=cat4QtrN2Qs`) | Exam Simulator + Video |
| **Day 13** | Take **Practice Exam 03** (Timed 90m) — confirm score is **80%+ (52+/65)** across all 4 domains | Exam Simulator |
| **Day 14** | 20-minute rapid pass through the **Instant Keyword Decoder** + Support Plan SLAs, then sit the real exam! | Keyword Decoder |

---

## 4. Exam-Day Cheat Sheet (Highest-Yield Memorization)

### AWS Support Plans (Exact Minimums)
| Plan | Technical Support | Trusted Advisor | Fastest SLA | Key Unique Feature |
| :--- | :--- | :--- | :--- | :--- |
| **Basic (Free)** | Billing/Account only (No Tech) | 7 core checks | N/A | Free for every AWS account |
| **Developer** | Business-hours **Email** | 7 core checks | `< 12 hr` (System Impaired) | Lowest paid dev/test plan |
| **Business** | **24/7 Phone, Chat & Email** | **FULL checks** | **`< 1 hr` (Prod Down)** | Minimum plan for 24/7 + Full TA + Support API |
| **Enterprise On-Ramp** | 24/7 Senior Engineers | FULL checks | **`< 30 min`** | **Pooled TAMs** + Concierge + 1 IEM/yr |
| **Enterprise** | 24/7 Senior Engineers | FULL checks | **`< 15 min`** | **Dedicated TAM** + Concierge + Unlimited IEM |

### Look-Alike Disambiguation Quick Table
- **GuardDuty vs Inspector vs Macie:** `GuardDuty` = ML Threat Detection (CloudTrail/VPC Flow/DNS logs) | `Inspector` = Automated CVE Scans (EC2/ECR/Lambda) | `Macie` = ML PII Discovery in **Amazon S3**.
- **CloudTrail vs CloudWatch vs AWS Config:** `CloudTrail` = **WHO** called what API | `CloudWatch` = Performance metrics, logs & alarms | `Config` = **WHAT** resource configuration changed over time & compliance rules.
- **Security Groups vs NACLs:** `Security Group` = Instance-level, **STATEFUL**, **Allow-only** | `NACL` = Subnet-level, **STATELESS**, **Allow + Explicit DENY**.
- **Pricing Calculator vs Cost Explorer vs Budgets vs CUR:** `Pricing Calculator` = Estimate **BEFORE** launch | `Cost Explorer` = Past spend + 12-mo forecast | `Budgets` = Threshold email/SNS alerts | `CUR` = Most granular line-item CSV/Parquet in S3.
- **S3 vs EBS vs Instance Store vs EFS vs FSx:** `S3` = Object storage (11 9s, HTTP) | `EBS` = Single-AZ persistent block drive | `Instance Store` = Ephemeral local NVMe (wiped on stop!) | `EFS` = Multi-AZ Linux NFS | `FSx` = Native Windows SMB + Active Directory (or Lustre HPC).
- **Polly vs Transcribe vs Textract vs Comprehend vs Rekognition:** `Polly` = Text-to-Speech | `Transcribe` = Speech-to-Text | `Textract` = Scanned PDFs/OCR/Tables | `Comprehend` = Plain-text NLP Sentiment | `Rekognition` = Images & Video Vision.
