# AWS Certified Security – Specialty (SCS-C03) — Master Study Guide

> **Exam Code:** `SCS-C03` *(Current version, active since Dec 2, 2025; replaces retired SCS-C02)*  
> **Format:** 65 Questions (Multiple Choice, Multiple Response, **Matching**, **Ordering**) | **170 Minutes** | **Pass:** **750 / 1,000**  
> **Cost:** $300 standard → **$150** with your 50% voucher after passing `SAA-C03`  
> **Companion App:** [scs-c03-matching-arena.html](file:///g:/My%20Drive/Antigravity/Projects/aws/scs-c03-matching-arena.html) *(72 pairs + Leitner SRS + IAM & IR Decision Trees)*

---

## Domain Weightings

| Domain | Title | Weight |
| :-: | :--- | :-: |
| **D1** | Detection | **16%** |
| **D2** | Incident Response | **14%** |
| **D3** | Infrastructure Security | **18%** |
| **D4** | Identity and Access Management *(Heaviest!)* | **20%** |
| **D5** | Data Protection | **18%** |
| **D6** | Security Foundations and Governance | **14%** |

---

## Domain 1: Detection — 16%
- **AWS CloudTrail:** Organization Trail to centralized immutable S3 bucket; **Log File Integrity Validation** (SHA-256 + RSA signatures); **CloudTrail Insights** (detects unusual API spikes/error rates); **CloudTrail Lake** (SQL queries directly on audit events).
- **Amazon GuardDuty:** ML threat detection on CloudTrail, VPC Flow Logs, DNS logs, **EKS Audit Logs**, **S3 Data Events**, **RDS Login Activity**, **Lambda Network Activity**, and **Runtime Monitoring / Malware Protection**.
- **Amazon Security Lake (OCSF):** Centralizes security logs across AWS & 3rd-party tools normalized into the **Open Cybersecurity Schema Framework (OCSF)** Parquet format in S3 for Athena/OpenSearch/SIEM queries.
- **AWS Security Hub:** Aggregates & normalizes findings (ASFF) from GuardDuty, Inspector, Macie, Firewall Manager, IAM Access Analyzer against **CIS** and **AWS Foundational Security Best Practices (FSBP)** standards.
- **Amazon Detective:** Visual graph-based root-cause investigation of GuardDuty/Security Hub findings.
- **VPC Flow Logs & Traffic Mirroring:** Flow Logs capture IP/port metadata (ACCEPT/REJECT); **VPC Traffic Mirroring** copies full packet payloads (L2–L7) to deep-packet inspection appliances.

---

## Domain 2: Incident Response — 14%
- **The Official AWS EC2 Compromise Forensics Playbook (MEMORIZE THIS ORDER!):**
  1. **Isolate (Quarantine) — DO NOT Terminate or Stop Immediately!** Replace the EC2 Security Group with an isolated "forensic SG" (block all outbound; allow only forensic workstation inbound) and detach from Auto Scaling (put in `Standby` so ASG doesn't terminate it!).
  2. **Revoke Credentials:** Revoke the EC2 instance profile's temporary STS role sessions (add an explicit `Deny` with `aws:TokenIssueTime` condition).
  3. **Capture Volatile Memory (RAM) & Disk Evidence:** Dump RAM while running (if needed via SSM Run Command), then take **EBS Snapshots** and copy them to a locked **Forensics Account** (with KMS re-encryption).
  4. **Investigate & Remediate:** Analyze logs in Athena/Detective, patch root cause in the golden AMI, and replace the instance.
- **Automated Remediation:** **Amazon EventBridge** rule matching GuardDuty/Config findings → triggers **AWS Lambda** or **SSM Automation Runbook** (e.g., auto-revoking `0.0.0.0/0` port 22 on Security Groups or quarantining an EC2 instance).
- **AWS Config Auto-Remediation:** Continuously evaluates compliance rules and executes SSM Automation documents on drift.

---

## Domain 3: Infrastructure Security — 18%
- **Network Segmentation & Deep Inspection:**
  - **AWS Network Firewall:** Stateful L3–L7 IPS, Suricata rules, and **FQDN domain-name egress filtering** (centralized in an Inspection VPC connected via **Transit Gateway**).
  - **Gateway Load Balancer (GWLB):** Transparent GENEVE inline scaling for 3rd-party virtual firewalls (Palo Alto, Fortinet).
  - **AWS WAF + Shield Advanced + Firewall Manager:** WAF blocks L7 SQLi/XSS/rate-limiting/bots; Shield Advanced adds 24/7 SRT + DDoS cost protection; Firewall Manager enforces policies across all AWS Organizations accounts.
  - **VPC Endpoints & Endpoint Policies:** Restrict **Gateway/Interface VPC Endpoints** using **Endpoint Policies** so private EC2s can ONLY access *your company's* S3 buckets (`aws:PrincipalOrgID` / `aws:ResourceOrgID`), blocking data exfiltration to an attacker's S3 bucket!
- **Compute & Container Hardening:**
  - **Amazon Inspector:** Continuous CVE & network-reachability scanning for EC2, Lambda, and ECR images.
  - **SSM Session Manager + Patch Manager:** Zero SSH port 22, zero bastion hosts, audited command logging, automated OS patching.
  - **EKS/ECS Security:** IAM Roles for Service Accounts (**IRSA** / EKS Pod Identity), immutable read-only root filesystems, ECR image scanning & signing.
- **NEW in `SCS-C03` — Generative AI & LLM Security (OWASP Top 10 for LLMs):**
  - **Prompt Injection & Jailbreaks:** Mitigate with **Amazon Bedrock Guardrails** (denied topics, word/PII filters, contextual grounding checks, prompt attack filters).
  - **Data Leakage & RAG Isolation:** Enforce least-privilege IAM & vector-store metadata filtering so users only retrieve documents they are authorized to see; never send PII to unapproved model endpoints (use **PrivateLink** for Bedrock!).
  - **Excessive Agency (Agents/MCP):** Scope tool permissions tightly, validate schemas, log all tool invocations to CloudTrail, and enforce human-in-the-loop approval for destructive actions.

---

## Domain 4: Identity and Access Management — 20% *(Heaviest Domain!)*
- **IAM Policy Evaluation Logic (MEMORIZE THIS EXACT ORDER!):**
  1. **Explicit `Deny`** anywhere (SCP, Resource Policy, Permission Boundary, Session Policy, Identity Policy) **ALWAYS WINS**.
  2. **AWS Organizations SCP** must allow the action (for member accounts).
  3. **Resource-Based Policy** (e.g., S3 Bucket Policy, KMS Key Policy) — within the *same* account, an explicit `Allow` on a Resource Policy can grant access even without an Identity Policy; **cross-account** requires `Allow` in **BOTH** Account A's Identity Policy AND Account B's Resource Policy!
  4. **IAM Permission Boundary** must allow the action (if attached).
  5. **Session Policy** must allow the action (if passed during `sts:AssumeRole`).
  6. **Identity-Based Policy** must allow the action.
  7. Otherwise → **Implicit `Deny`**!
- **Condition Keys to Know Cold:**
  - `aws:PrincipalOrgID` (only principals in your AWS Organization)
  - `aws:SourceVpce` / `aws:SourceVpc` (only traffic from a specific VPC Endpoint / VPC)
  - `aws:SecureTransport: false` with `Deny` (enforce HTTPS/TLS only on S3!)
  - `aws:MultiFactorAuthPresent` / `aws:RequestedRegion` / `aws:PrincipalTag` (ABAC — Attribute-Based Access Control!)
- **IAM Access Analyzer:** Uses automated reasoning (mathematical proof!) to detect unintended **external/public resource sharing**, validate IAM policies, and **generate least-privilege policies** from CloudTrail history.
- **Federation:** **IAM Identity Center (SSO)** for workforce (SAML 2.0 / Okta / Entra ID); **OIDC** for GitHub Actions CI/CD (zero static keys!); **Amazon Cognito** (User Pools = AuthN, Identity Pools = temporary STS AWS creds).

---

## Domain 5: Data Protection — 18%
- **Deep AWS KMS:**
  - **Key Policy (REQUIRED!):** Unlike other AWS services, IAM policies alone do **NOT** grant access to a KMS CMK unless the **KMS Key Policy** explicitly delegates trust to the account (`Enable IAM User Permissions`).
  - **KMS Grants:** Temporary, programmatic permissions (used by Auto Scaling/EBS/RDS) without modifying the Key Policy JSON.
  - **Multi-Region Keys:** Identical key material (`mrk-...`) across Regions for client-side/DynamoDB Global Tables encryption without re-encrypting.
  - **Imported Key Material:** Customer brings their own key material; supports manual expiration & immediate deletion, **NO automatic rotation**!
  - **Key Deletion:** Minimum **7–30 day waiting period** (cannot delete immediately!).
- **AWS CloudHSM:** Dedicated **single-tenant** FIPS 140-2 Level 3 hardware where AWS cannot access keys.
- **Encryption in Transit:** **ACM** (public/private TLS certs) + **ACM Private CA** (internal PKI for private corporate domains/mTLS).
- **S3 & Backup Data Protection:** S3 Block Public Access (Account-level), S3 Object Lock (Compliance vs. Governance), SSE-S3 vs. SSE-KMS vs. SSE-C, **S3 Bucket Keys** (reduces KMS API calls/costs by up to 99%!), Amazon Macie (S3 PII), AWS Secrets Manager (auto-rotation).

---

## Domain 6: Security Foundations & Governance — 14%
- **Multi-Account OU Structure:** Security OU (Log Archive Account + Security Tooling/Audit Account), Infrastructure OU (Network/Transit Gateway), Workloads OU (Prod/Dev), Suspended OU.
- **Delegated Administrator:** Register the dedicated **Security Tooling account** as Delegated Admin for GuardDuty, Security Hub, Macie, Inspector, Config, and Firewall Manager (keep the Management account minimal!).
- **Compliance & Governance:** **AWS Artifact** (SOC/ISO/PCI reports, HIPAA BAA), **AWS Audit Manager** (automated compliance evidence), **AWS Trusted Advisor**, **AWS CloudFormation StackSets** (deploy security baselines across all accounts/Regions automatically).

---

## 4–6 Week Post-`SAA-C03` Execution Plan
- **Week 1:** Master **Domain 4 (IAM Evaluation, Condition Keys, Access Analyzer)** + **Domain 5 (Deep KMS, CloudHSM, ACM Private CA, S3 Bucket Keys)**.
- **Week 2:** Master **Domain 1 (Detection, GuardDuty, Security Lake/OCSF)** + **Domain 2 (EC2 Forensics Quarantine Playbook, EventBridge Auto-Remediation)**.
- **Week 3:** Master **Domain 3 (Network Firewall, VPC Endpoint exfiltration defense, GenAI/OWASP LLM guardrails)** + **Domain 6 (Delegated Admin, Control Tower, StackSets)**.
- **Week 4:** Drill [scs-c03-matching-arena.html](file:///g:/My%20Drive/Antigravity/Projects/aws/scs-c03-matching-arena.html) to 100% Box 3 + take 2–3 timed 170-min `SCS-C03` mocks (target **80%+** before sitting for the \$150 exam!).
