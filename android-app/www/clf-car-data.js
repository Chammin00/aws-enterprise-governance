// Auto-synced CLF-C02 Car Mode Audio Data (82 Rules, 73 Rubric Objectives, 10 Chapters)
window.CLF_CAR_RULES = [
  {
    "cat": "Cloud Concepts",
    "trigger": "Stop guessing capacity — automatically scale up AND down with demand",
    "answer": "Elasticity",
    "trap": "High Availability (surviving failures) or Fault Tolerance"
  },
  {
    "cat": "Cloud Concepts",
    "trigger": "Replace upfront hardware purchase (CapEx) with pay-as-you-go (OpEx)",
    "answer": "Trade fixed expense for variable expense",
    "trap": "Economies of scale (AWS bulk pricing discounts)"
  },
  {
    "cat": "Cloud Concepts",
    "trigger": "AWS passes lower prices from hundreds of thousands of customers",
    "answer": "Benefit from massive economies of scale",
    "trap": "Stop spending money running data centers"
  },
  {
    "cat": "Cloud Concepts",
    "trigger": "Expand into Europe and Asia in minutes with low latency",
    "answer": "Go global in minutes",
    "trap": "Increase speed and agility"
  },
  {
    "cat": "Cloud Concepts",
    "trigger": "Connect on-premises data center with AWS public cloud resources",
    "answer": "Hybrid Cloud deployment model",
    "trap": "Private Cloud (on-prem only) or Public Cloud (cloud only)"
  },
  {
    "cat": "Cloud Concepts",
    "trigger": "Well-Architected: Operations as code (IaC), small reversible changes, game days",
    "answer": "Operational Excellence pillar",
    "trap": "Reliability pillar"
  },
  {
    "cat": "Cloud Concepts",
    "trigger": "Well-Architected: Auto-recover from failure, horizontal scaling, Multi-AZ",
    "answer": "Reliability pillar",
    "trap": "Performance Efficiency pillar"
  },
  {
    "cat": "Cloud Concepts",
    "trigger": "Well-Architected: Minimize carbon footprint and energy consumption (Graviton)",
    "answer": "Sustainability pillar",
    "trap": "Cost Optimization pillar"
  },
  {
    "cat": "Cloud Concepts",
    "trigger": "AWS CAF Business Perspectives vs Technical Perspectives",
    "answer": "Business, People, Governance | Platform, Security, Operations",
    "trap": "Mixing Governance into Technical or Operations into Business"
  },
  {
    "cat": "Cloud Concepts",
    "trigger": "7 Rs: Move VMs as-is (lift and shift) with zero code changes",
    "answer": "Rehost (AWS Application Migration Service / MGN)",
    "trap": "Replatform (minor tweaks like RDS) or Refactor (rewrite)"
  },
  {
    "cat": "Cloud Concepts",
    "trigger": "7 Rs: Lift, tinker, and shift (e.g., self-managed MySQL to Amazon RDS)",
    "answer": "Replatform",
    "trap": "Rehost (zero changes) or Repurchase (SaaS swap)"
  },
  {
    "cat": "Cloud Concepts",
    "trigger": "7 Rs: Rewrite app into cloud-native serverless / microservices",
    "answer": "Refactor (Re-architect)",
    "trap": "Replatform or Relocate (VMware hypervisor move)"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Shared Responsibility on Amazon EC2: patching the guest OS and firewall rules",
    "answer": "Customer Responsibility (Security IN the Cloud)",
    "trap": "AWS Responsibility (AWS only manages physical host and hypervisor)"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Shared Responsibility: Physical data centers, drives, hypervisor, RDS OS patching",
    "answer": "AWS Responsibility (Security OF the Cloud)",
    "trap": "Customer Responsibility"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Controls shared by BOTH AWS and Customer (Patching, Config, Training)",
    "answer": "Shared Controls",
    "trap": "Inherited Controls (physical/environmental — 100% AWS)"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Best practices for the AWS account root user",
    "answer": "Enable MFA, delete root access keys, never use for daily tasks",
    "trap": "Creating root access keys for developers or CI/CD"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Let an EC2 instance access S3 without hardcoding permanent keys",
    "answer": "Attach an IAM Role (temporary rotating credentials)",
    "trap": "Storing IAM User Access Keys inside application code"
  },
  {
    "cat": "Security & IAM",
    "trigger": "CSV listing all IAM users with password, access key, and MFA status",
    "answer": "IAM Credential Report",
    "trap": "IAM Access Analyzer (external shared resources)"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Identify S3 buckets or roles shared outside your AWS account / org",
    "answer": "IAM Access Analyzer",
    "trap": "AWS Trusted Advisor or Amazon Macie"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Millions of external mobile/web users + Google / Apple / Facebook login",
    "answer": "Amazon Cognito",
    "trap": "AWS IAM Identity Center (internal workforce SSO)"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Internal employees single sign-on (SSO) across multiple AWS accounts",
    "answer": "AWS IAM Identity Center (AWS SSO)",
    "trap": "Amazon Cognito (external app consumers)"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Enforce hard permission guardrails across AWS Organizations accounts/OUs",
    "answer": "Service Control Policies (SCPs)",
    "trap": "Standard IAM Policies (only apply inside a single account)"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Download SOC 2, PCI-DSS, ISO reports or accept a HIPAA BAA",
    "answer": "AWS Artifact",
    "trap": "AWS Audit Manager or AWS Config"
  },
  {
    "cat": "Security & IAM",
    "trigger": "ML threat detection watching CloudTrail, VPC Flow Logs, and DNS (crypto mining)",
    "answer": "Amazon GuardDuty",
    "trap": "Amazon Inspector (CVEs) or Amazon Macie (S3 PII)"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Automated CVE vulnerability scans on EC2, ECR container images, and Lambda",
    "answer": "Amazon Inspector",
    "trap": "Amazon GuardDuty (threat detection)"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Discover and classify PII (SSNs, credit cards) inside Amazon S3 using ML",
    "answer": "Amazon Macie",
    "trap": "Amazon GuardDuty or AWS Artifact"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Single dashboard aggregating findings from GuardDuty, Inspector, and Macie",
    "answer": "AWS Security Hub",
    "trap": "Amazon Detective (root-cause investigation graph)"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Block Layer 7 HTTP web exploits like SQL injection (SQLi) and XSS",
    "answer": "AWS WAF (Web Application Firewall)",
    "trap": "AWS Shield (DDoS) or Security Groups (Layer 4 ports only)"
  },
  {
    "cat": "Security & IAM",
    "trigger": "FREE automatic Layer 3/4 DDoS protection enabled for all AWS accounts",
    "answer": "AWS Shield Standard",
    "trap": "AWS Shield Advanced (paid + 24/7 SRT + DDoS cost protection)"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Dedicated single-tenant hardware HSM with FIPS 140-2 Level 3 compliance",
    "answer": "AWS CloudHSM",
    "trap": "AWS KMS (multi-tenant managed key service)"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Store database passwords and API keys with automatic rotation",
    "answer": "AWS Secrets Manager",
    "trap": "AWS KMS (encrypts data, does not store/rotate DB logins)"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Provision and auto-renew FREE public SSL/TLS HTTPS certificates",
    "answer": "AWS Certificate Manager (ACM)",
    "trap": "AWS KMS or AWS Secrets Manager"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Audit WHO made an AWS API call, when, and from which IP address",
    "answer": "AWS CloudTrail",
    "trap": "Amazon CloudWatch (performance metrics/alarms)"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Track resource configuration history over time and compliance rules",
    "answer": "AWS Config",
    "trap": "AWS CloudTrail (API audit log)"
  },
  {
    "cat": "Global & Network",
    "trigger": "Geographic area with 3 or more isolated Availability Zones",
    "answer": "AWS Region",
    "trap": "Availability Zone (1+ discrete data centers inside a Region)"
  },
  {
    "cat": "Global & Network",
    "trigger": "Single-digit ms latency in a major metro city (e.g., Chicago) without a Region",
    "answer": "AWS Local Zones",
    "trap": "AWS Outposts (your own building) or Wavelength (5G telecom)"
  },
  {
    "cat": "Global & Network",
    "trigger": "Run native AWS hardware racks inside your own on-premises data center",
    "answer": "AWS Outposts",
    "trap": "AWS Snowball (offline data transfer box) or Local Zones"
  },
  {
    "cat": "Global & Network",
    "trigger": "Ultra-low latency mobile apps embedded inside 5G telecom carrier networks",
    "answer": "AWS Wavelength",
    "trap": "Amazon CloudFront or AWS Local Zones"
  },
  {
    "cat": "Global & Network",
    "trigger": "Cache web content and videos at global Edge Locations (AWS CDN)",
    "answer": "Amazon CloudFront",
    "trap": "AWS Global Accelerator (TCP/UDP static Anycast IPs)"
  },
  {
    "cat": "Global & Network",
    "trigger": "Cloud DNS translating domain names to IP addresses + health-check routing",
    "answer": "Amazon Route 53",
    "trap": "Amazon CloudFront or Elastic Load Balancing"
  },
  {
    "cat": "Global & Network",
    "trigger": "Private subnet EC2s need outbound-only internet for OS patches",
    "answer": "NAT Gateway (deployed in a Public Subnet)",
    "trap": "Internet Gateway (allows inbound public internet too)"
  },
  {
    "cat": "Global & Network",
    "trigger": "Stateful instance-level (allow-only) vs Stateless subnet-level (allow + DENY)",
    "answer": "Security Group (stateful) vs Network ACL / NACL (stateless)",
    "trap": "Reversing stateful/stateless or trying to write a DENY in a Security Group"
  },
  {
    "cat": "Global & Network",
    "trigger": "Dedicated private physical fiber optic line on-prem to AWS (bypasses internet)",
    "answer": "AWS Direct Connect",
    "trap": "AWS Site-to-Site VPN (encrypted tunnel over public internet)"
  },
  {
    "cat": "Compute & Deploy",
    "trigger": "Run event-driven serverless code ( up to 15 min), pay only per millisecond",
    "answer": "AWS Lambda",
    "trap": "Amazon EC2 or AWS Elastic Beanstalk"
  },
  {
    "cat": "Compute & Deploy",
    "trigger": "Run Docker containers without managing EC2 servers (serverless containers)",
    "answer": "AWS Fargate (with ECS or EKS)",
    "trap": "Amazon EC2 or AWS Lambda"
  },
  {
    "cat": "Compute & Deploy",
    "trigger": "PaaS — upload web code and AWS auto-manages EC2, ELB, and Auto Scaling",
    "answer": "AWS Elastic Beanstalk",
    "trap": "AWS CloudFormation (JSON/YAML IaC templates)"
  },
  {
    "cat": "Compute & Deploy",
    "trigger": "Simplest virtual private server (VPS) with bundled predictable monthly price",
    "answer": "Amazon Lightsail",
    "trap": "Amazon EC2 Auto Scaling"
  },
  {
    "cat": "Compute & Deploy",
    "trigger": "Infrastructure as Code (IaC) using declarative JSON or YAML templates",
    "answer": "AWS CloudFormation",
    "trap": "AWS Elastic Beanstalk or AWS Systems Manager"
  },
  {
    "cat": "Compute & Deploy",
    "trigger": "Layer 7 HTTP/HTTPS routing vs Layer 4 ultra-low-latency TCP/UDP ELB",
    "answer": "Application Load Balancer (ALB) vs Network Load Balancer (NLB)",
    "trap": "Using ALB for extreme Layer 4 TCP/UDP millions req/s"
  },
  {
    "cat": "Compute & Deploy",
    "trigger": "Monitor CPU metrics, logs, and automated alarms across AWS resources",
    "answer": "Amazon CloudWatch",
    "trap": "AWS CloudTrail (API calls) or AWS Config (resource inventory)"
  },
  {
    "cat": "Compute & Deploy",
    "trigger": "Pull message queue decoupling vs Push Pub/Sub fan-out vs Visual workflows",
    "answer": "Amazon SQS (queue) | Amazon SNS (push) | AWS Step Functions (workflow)",
    "trap": "Using SQS when multiple subscribers all need the exact same event"
  },
  {
    "cat": "Storage & S3",
    "trigger": "Unstructured objects over HTTP + 99.999999999% (11 9s) durability + static web",
    "answer": "Amazon S3 (pair with CloudFront for global caching)",
    "trap": "Amazon EBS or Amazon EFS"
  },
  {
    "cat": "Storage & S3",
    "trigger": "S3 objects with unknown, changing, or unpredictable access patterns",
    "answer": "Amazon S3 Intelligent-Tiering",
    "trap": "S3 Standard-IA (charges retrieval fees and 30-day min)"
  },
  {
    "cat": "Storage & S3",
    "trigger": "Lowest-cost AWS storage for 7–10 yr archive (12–48 hr retrieval OK)",
    "answer": "Amazon S3 Glacier Deep Archive",
    "trap": "S3 Glacier Instant or Flexible Retrieval"
  },
  {
    "cat": "Storage & S3",
    "trigger": "Persistent single-AZ block storage for EC2 vs ephemeral lost on stop",
    "answer": "Amazon EBS (persistent) vs EC2 Instance Store (ephemeral)",
    "trap": "Assuming EC2 Instance Store survives an instance stop/start"
  },
  {
    "cat": "Storage & S3",
    "trigger": "Shared Linux NFS across Multi-AZ vs native Windows SMB + Active Directory",
    "answer": "Amazon EFS (Linux NFS) vs Amazon FSx for Windows File Server (SMB)",
    "trap": "Choosing EFS for Windows SMB shares"
  },
  {
    "cat": "Storage & S3",
    "trigger": "On-prem local cached S3 bridge vs 80 TB offline physical shipment",
    "answer": "AWS Storage Gateway (cache) vs AWS Snowball Edge (offline)",
    "trap": "Trying to upload 60 TB over a slow internet link"
  },
  {
    "cat": "Databases & AI",
    "trigger": "RDS automatic synchronous failover (HA) vs offload heavy reads",
    "answer": "RDS Multi-AZ (HA/DR) vs RDS Read Replicas (read scaling)",
    "trap": "Using Multi-AZ standby to serve read queries (not allowed!)"
  },
  {
    "cat": "Databases & AI",
    "trigger": "Serverless NoSQL key-value DB with single-digit millisecond latency at any scale",
    "answer": "Amazon DynamoDB",
    "trap": "Amazon RDS (SQL) or Amazon Redshift (data warehouse)"
  },
  {
    "cat": "Databases & AI",
    "trigger": "Petabyte OLAP data warehouse vs sub-ms in-memory cache vs Graph DB",
    "answer": "Amazon Redshift | Amazon ElastiCache | Amazon Neptune",
    "trap": "Running BI warehouse queries on DynamoDB"
  },
  {
    "cat": "Databases & AI",
    "trigger": "Serverless standard SQL directly on S3 vs serverless BI dashboards",
    "answer": "Amazon Athena (SQL on S3) | Amazon QuickSight (BI charts)",
    "trap": "Loading S3 CSVs into Redshift just for ad-hoc SQL"
  },
  {
    "cat": "Databases & AI",
    "trigger": "AI: Scanned PDF/OCR | Sentiment NLP | Text-to-Speech | Speech-to-Text",
    "answer": "Textract | Comprehend | Polly | Transcribe",
    "trap": "Confusing Polly (TTS parrot) with Transcribe (STT) or Rekognition (images)"
  },
  {
    "cat": "Databases & AI",
    "trigger": "Generative AI foundation models API vs build/train custom ML models",
    "answer": "Amazon Bedrock (GenAI FMs) | Amazon SageMaker (custom ML)",
    "trap": "Using Rekognition or Comprehend for custom foundation models"
  },
  {
    "cat": "Billing & Support",
    "trigger": "Up to 90% off EC2 for fault-tolerant batch (2-minute interruption notice)",
    "answer": "EC2 Spot Instances",
    "trap": "On-Demand or Reserved Instances"
  },
  {
    "cat": "Billing & Support",
    "trigger": "1–3 yr compute discount flexible across EC2 families, Regions, Fargate and Lambda",
    "answer": "Compute Savings Plans",
    "trap": "EC2 Instance Savings Plans or Standard Reserved Instances"
  },
  {
    "cat": "Billing & Support",
    "trigger": "Estimate BEFORE launch | Historical + forecast | Spend threshold alerts",
    "answer": "Pricing Calculator | Cost Explorer | AWS Budgets",
    "trap": "Using Cost Explorer to send automated threshold alerts (use Budgets!)"
  },
  {
    "cat": "Billing & Support",
    "trigger": "Combine accounts onto 1 invoice + shared volume tiered discounts",
    "answer": "AWS Organizations Consolidated Billing",
    "trap": "AWS Cost Allocation Tags"
  },
  {
    "cat": "Billing & Support",
    "trigger": "5-pillar automated checks (Cost, Security, Perf, Fault Tolerance, Limits)",
    "answer": "AWS Trusted Advisor (7 core free; FULL requires Business+)",
    "trap": "Amazon Inspector (CVE scanner)"
  },
  {
    "cat": "Billing & Support",
    "trigger": "MINIMUM plan for 24/7 phone/chat + Full Trusted Advisor + less than 1 hr prod SLA",
    "answer": "AWS Business Support",
    "trap": "Developer Support (email business hours only, 12h/24h)"
  },
  {
    "cat": "Billing & Support",
    "trigger": "Pooled TAMs + less than 30 min vs Dedicated TAM + less than 15 min business-critical SLA",
    "answer": "Enterprise On-Ramp ( less than 30m, pooled) vs Enterprise ( less than 15m, dedicated TAM)",
    "trap": "Business Support (no TAM, no Concierge)"
  },
  {
    "cat": "Compute & Deploy",
    "trigger": "Fully managed front door for REST / HTTP / WebSocket APIs with throttling and auth",
    "answer": "Amazon API Gateway",
    "trap": "Application Load Balancer (no API keys/usage plans/throttling)"
  },
  {
    "cat": "Compute & Deploy",
    "trigger": "Deploy a containerized web app directly from GitHub/ECR with zero cluster ops",
    "answer": "AWS App Runner",
    "trap": "Amazon EKS (requires managing Kubernetes clusters)"
  },
  {
    "cat": "Compute & Deploy",
    "trigger": "Automate CI/CD release pipeline (Source to Build to Deploy)",
    "answer": "AWS CodePipeline + CodeBuild (build/test) + CodeDeploy (rollout)",
    "trap": "AWS CloudFormation (provisions infrastructure, not CI/CD builds)"
  },
  {
    "cat": "Compute & Deploy",
    "trigger": "Distributed tracing across microservices to pinpoint end-to-end latency bottlenecks",
    "answer": "AWS X-Ray",
    "trap": "Amazon CloudWatch (metrics/logs) or AWS CloudTrail (API audit)"
  },
  {
    "cat": "Compute & Deploy",
    "trigger": "Roll out feature flags and runtime config safely without redeploying code",
    "answer": "AWS AppConfig (Systems Manager)",
    "trap": "AWS CodeDeploy (redeploys app binaries)"
  },
  {
    "cat": "Compute & Deploy",
    "trigger": "Test mobile and web apps on real physical iOS and Android devices in AWS",
    "answer": "AWS Device Farm",
    "trap": "AWS Amplify (hosting/backend) or EC2"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Fastest way to set up a governed multi-account Landing Zone with guardrails",
    "answer": "AWS Control Tower (built on top of AWS Organizations)",
    "trap": "Manually configuring accounts without Control Tower"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Share VPC subnets, Transit Gateways, or licenses across accounts without duplicating",
    "answer": "AWS Resource Access Manager (AWS RAM)",
    "trap": "VPC Peering or copying resources into each account"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Curated self-service IT-approved CloudFormation portfolios vs BYOL license tracking",
    "answer": "AWS Service Catalog (approved stacks) | AWS License Manager (licenses)",
    "trap": "AWS Marketplace (3rd-party public software store)"
  },
  {
    "cat": "Security & IAM",
    "trigger": "Managed Microsoft Active Directory in AWS for Windows domain join",
    "answer": "AWS Directory Service (Managed Microsoft AD)",
    "trap": "Amazon Cognito (external consumer logins)"
  },
  {
    "cat": "Storage & S3",
    "trigger": "Inventory on-prem servers | Track all migrations | Continuous DR replication",
    "answer": "Application Discovery Service | Migration Hub | Elastic Disaster Recovery (DRS)",
    "trap": "AWS DMS (databases only, not full server DR)"
  },
  {
    "cat": "Databases & AI",
    "trigger": "Durable Redis DB | IoT time-series DB | Real-time payment fraud ML | Custom reseller bills",
    "answer": "MemoryDB | Timestream | Fraud Detector | AWS Billing Conductor",
    "trap": "ElastiCache (volatile cache) or Cost Explorer (standard billing)"
  }
];
window.CLF_CAR_SKILLS = [
  {
    "id": "T1.1_k_0",
    "task": "T1.1",
    "taskTitle": "Define the benefits of the AWS Cloud",
    "domain": "Domain 1: Cloud Concepts (24%)",
    "text": "Value proposition of the AWS Cloud (6 Advantages: CapEx to OpEx, economies of scale, stop guessing capacity, agility, stop maintaining data centers, go global in minutes)"
  },
  {
    "id": "T1.1_k_1",
    "task": "T1.1",
    "taskTitle": "Define the benefits of the AWS Cloud",
    "domain": "Domain 1: Cloud Concepts (24%)",
    "text": "Definitions of elasticity, agility, scalability, fault tolerance, and high availability"
  },
  {
    "id": "T1.1_k_2",
    "task": "T1.1",
    "taskTitle": "Define the benefits of the AWS Cloud",
    "domain": "Domain 1: Cloud Concepts (24%)",
    "text": "Cloud deployment models: Public (Cloud-Native), Hybrid, and On-Premises (Private)"
  },
  {
    "id": "T1.1_s_0",
    "task": "T1.1",
    "taskTitle": "Define the benefits of the AWS Cloud",
    "domain": "Domain 1: Cloud Concepts (24%)",
    "text": "Match a business scenario to the exact AWS Cloud benefit (e.g., launching globally in minutes vs scaling elastically)"
  },
  {
    "id": "T1.1_s_1",
    "task": "T1.1",
    "taskTitle": "Define the benefits of the AWS Cloud",
    "domain": "Domain 1: Cloud Concepts (24%)",
    "text": "Distinguish IaaS (EC2), PaaS (Elastic Beanstalk), and SaaS"
  },
  {
    "id": "T1.2_k_0",
    "task": "T1.2",
    "taskTitle": "Identify design principles of the AWS Cloud (Well-Architected)",
    "domain": "Domain 1: Cloud Concepts (24%)",
    "text": "All 6 Pillars of the AWS Well-Architected Framework: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, Sustainability"
  },
  {
    "id": "T1.2_k_1",
    "task": "T1.2",
    "taskTitle": "Identify design principles of the AWS Cloud (Well-Architected)",
    "domain": "Domain 1: Cloud Concepts (24%)",
    "text": "Core cloud design principles: loose coupling, horizontal scaling, infrastructure as code, design for failure"
  },
  {
    "id": "T1.2_s_0",
    "task": "T1.2",
    "taskTitle": "Identify design principles of the AWS Cloud (Well-Architected)",
    "domain": "Domain 1: Cloud Concepts (24%)",
    "text": "Map scenario practices (e.g., game days, IaC, Multi-AZ failover, Graviton energy efficiency) to the exact Well-Architected pillar"
  },
  {
    "id": "T1.3_k_0",
    "task": "T1.3",
    "taskTitle": "Understand migration strategies (AWS CAF & 7 Rs)",
    "domain": "Domain 1: Cloud Concepts (24%)",
    "text": "AWS Cloud Adoption Framework (CAF) 6 Perspectives: Business, People, Governance (Business) vs Platform, Security, Operations (Technical)"
  },
  {
    "id": "T1.3_k_1",
    "task": "T1.3",
    "taskTitle": "Understand migration strategies (AWS CAF & 7 Rs)",
    "domain": "Domain 1: Cloud Concepts (24%)",
    "text": "All 7 Rs of Cloud Migration: Rehost, Replatform, Refactor, Repurchase, Relocate, Retain, Retire"
  },
  {
    "id": "T1.3_s_0",
    "task": "T1.3",
    "taskTitle": "Understand migration strategies (AWS CAF & 7 Rs)",
    "domain": "Domain 1: Cloud Concepts (24%)",
    "text": "Choose the right migration strategy for time-crunched lift-and-shift (Rehost) vs minor managed swap (Replatform) vs cloud-native rewrite (Refactor)"
  },
  {
    "id": "T1.3_s_1",
    "task": "T1.3",
    "taskTitle": "Understand migration strategies (AWS CAF & 7 Rs)",
    "domain": "Domain 1: Cloud Concepts (24%)",
    "text": "Identify migration tools: MGN, DMS, SCT, DataSync, Snow Family"
  },
  {
    "id": "T1.4_k_0",
    "task": "T1.4",
    "taskTitle": "Understand concepts of cloud economics",
    "domain": "Domain 1: Cloud Concepts (24%)",
    "text": "Fixed capital expense (CapEx) vs variable operational expense (OpEx) and Total Cost of Ownership (TCO)"
  },
  {
    "id": "T1.4_k_1",
    "task": "T1.4",
    "taskTitle": "Understand concepts of cloud economics",
    "domain": "Domain 1: Cloud Concepts (24%)",
    "text": "Role of right-sizing, automation, managed services, and licensing (BYOL vs License Included)"
  },
  {
    "id": "T1.4_s_0",
    "task": "T1.4",
    "taskTitle": "Understand concepts of cloud economics",
    "domain": "Domain 1: Cloud Concepts (24%)",
    "text": "Identify cost-saving benefits of serverless and managed services over self-managed on-premises hardware"
  },
  {
    "id": "T2.1_k_0",
    "task": "T2.1",
    "taskTitle": "Understand the AWS Shared Responsibility Model",
    "domain": "Domain 2: Security & Compliance (30%)",
    "text": "AWS responsibility: Security OF the Cloud (physical facilities, hardware, hypervisor, global network, managed service OS)"
  },
  {
    "id": "T2.1_k_1",
    "task": "T2.1",
    "taskTitle": "Understand the AWS Shared Responsibility Model",
    "domain": "Domain 2: Security & Compliance (30%)",
    "text": "Customer responsibility: Security IN the Cloud (customer data, IAM, encryption config, Security Groups/NACLs, EC2 guest OS patching)"
  },
  {
    "id": "T2.1_k_2",
    "task": "T2.1",
    "taskTitle": "Understand the AWS Shared Responsibility Model",
    "domain": "Domain 2: Security & Compliance (30%)",
    "text": "Shared Controls: Patch Management, Configuration Management, Awareness & Training"
  },
  {
    "id": "T2.1_s_0",
    "task": "T2.1",
    "taskTitle": "Understand the AWS Shared Responsibility Model",
    "domain": "Domain 2: Security & Compliance (30%)",
    "text": "Correctly classify AWS vs Customer duties across EC2 (IaaS), RDS (managed), and S3/DynamoDB/Lambda (abstracted)"
  },
  {
    "id": "T2.2_k_0",
    "task": "T2.2",
    "taskTitle": "Understand security, governance, and compliance concepts",
    "domain": "Domain 2: Security & Compliance (30%)",
    "text": "AWS Artifact for downloading SOC/PCI/ISO compliance reports and accepting HIPAA BAA"
  },
  {
    "id": "T2.2_k_1",
    "task": "T2.2",
    "taskTitle": "Understand security, governance, and compliance concepts",
    "domain": "Domain 2: Security & Compliance (30%)",
    "text": "Governance & auditing trio: AWS CloudTrail (API audit), AWS Config (config history & compliance rules), AWS Audit Manager"
  },
  {
    "id": "T2.2_k_2",
    "task": "T2.2",
    "taskTitle": "Understand security, governance, and compliance concepts",
    "domain": "Domain 2: Security & Compliance (30%)",
    "text": "Multi-account governance using AWS Organizations and Service Control Policies (SCPs)"
  },
  {
    "id": "T2.2_s_0",
    "task": "T2.2",
    "taskTitle": "Understand security, governance, and compliance concepts",
    "domain": "Domain 2: Security & Compliance (30%)",
    "text": "Select AWS Artifact for compliance paperwork, CloudTrail for WHO made an API call, and AWS Config for resource compliance timelines"
  },
  {
    "id": "T2.3_k_0",
    "task": "T2.3",
    "taskTitle": "Identify AWS access management capabilities (IAM & Identity)",
    "domain": "Domain 2: Security & Compliance (30%)",
    "text": "IAM Users, Groups, Policies (Principle of Least Privilege), Roles (temporary credentials), and Password Policies"
  },
  {
    "id": "T2.3_k_1",
    "task": "T2.3",
    "taskTitle": "Identify AWS access management capabilities (IAM & Identity)",
    "domain": "Domain 2: Security & Compliance (30%)",
    "text": "Root User best practices: enable MFA, delete root access keys, never use root for daily tasks"
  },
  {
    "id": "T2.3_k_2",
    "task": "T2.3",
    "taskTitle": "Identify AWS access management capabilities (IAM & Identity)",
    "domain": "Domain 2: Security & Compliance (30%)",
    "text": "IAM Credential Report, IAM Access Analyzer, AWS IAM Identity Center (workforce SSO), and Amazon Cognito (external app users)"
  },
  {
    "id": "T2.3_s_0",
    "task": "T2.3",
    "taskTitle": "Identify AWS access management capabilities (IAM & Identity)",
    "domain": "Domain 2: Security & Compliance (30%)",
    "text": "Use IAM Roles for EC2/Lambda access instead of hardcoded access keys"
  },
  {
    "id": "T2.3_s_1",
    "task": "T2.3",
    "taskTitle": "Identify AWS access management capabilities (IAM & Identity)",
    "domain": "Domain 2: Security & Compliance (30%)",
    "text": "Separate internal employee SSO (IAM Identity Center) from millions of external mobile app users (Cognito)"
  },
  {
    "id": "T2.4_k_0",
    "task": "T2.4",
    "taskTitle": "Identify components and resources for security",
    "domain": "Domain 2: Security & Compliance (30%)",
    "text": "Threat & vulnerability services: GuardDuty (ML threats), Inspector (CVEs), Macie (S3 PII), Security Hub (aggregator), Detective (root cause)"
  },
  {
    "id": "T2.4_k_1",
    "task": "T2.4",
    "taskTitle": "Identify components and resources for security",
    "domain": "Domain 2: Security & Compliance (30%)",
    "text": "Perimeter defense: AWS WAF (Layer 7 SQLi/XSS), AWS Shield Standard (free L3/L4 DDoS) vs Advanced, Firewall Manager, Network Firewall"
  },
  {
    "id": "T2.4_k_2",
    "task": "T2.4",
    "taskTitle": "Identify components and resources for security",
    "domain": "Domain 2: Security & Compliance (30%)",
    "text": "Encryption & secrets: KMS (managed keys), CloudHSM (single-tenant FIPS 140-2 L3), Secrets Manager (auto-rotation), ACM (free SSL/TLS)"
  },
  {
    "id": "T2.4_s_0",
    "task": "T2.4",
    "taskTitle": "Identify components and resources for security",
    "domain": "Domain 2: Security & Compliance (30%)",
    "text": "Distinguish stateful instance-level Security Groups from stateless subnet-level NACLs"
  },
  {
    "id": "T2.4_s_1",
    "task": "T2.4",
    "taskTitle": "Identify components and resources for security",
    "domain": "Domain 2: Security & Compliance (30%)",
    "text": "Select the exact detection, firewall, or key-management service from scenario keywords"
  },
  {
    "id": "T3.1_k_0",
    "task": "T3.1",
    "taskTitle": "Define methods of deploying and operating in the AWS Cloud",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Provisioning & interaction options: Management Console, AWS CLI, AWS SDKs, AWS CloudShell"
  },
  {
    "id": "T3.1_k_1",
    "task": "T3.1",
    "taskTitle": "Define methods of deploying and operating in the AWS Cloud",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Infrastructure as Code (IaC): AWS CloudFormation (JSON/YAML) and AWS CDK"
  },
  {
    "id": "T3.1_k_2",
    "task": "T3.1",
    "taskTitle": "Define methods of deploying and operating in the AWS Cloud",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Operations & monitoring: Amazon CloudWatch (metrics/logs/alarms), AWS Systems Manager (Session/Patch Manager), AWS Health Dashboard"
  },
  {
    "id": "T3.1_s_0",
    "task": "T3.1",
    "taskTitle": "Define methods of deploying and operating in the AWS Cloud",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Choose CloudFormation for repeatable IaC templates, Elastic Beanstalk for managed PaaS code deploy, and CloudWatch for operational alarms"
  },
  {
    "id": "T3.2_k_0",
    "task": "T3.2",
    "taskTitle": "Define the AWS global infrastructure",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Regions (3+ isolated AZs, 4 selection criteria: compliance, latency, services, pricing) and Availability Zones"
  },
  {
    "id": "T3.2_k_1",
    "task": "T3.2",
    "taskTitle": "Define the AWS global infrastructure",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Edge Locations (CloudFront CDN & Route 53), AWS Local Zones (metro ms), AWS Wavelength (5G telecom edge), AWS Outposts (on-prem AWS racks)"
  },
  {
    "id": "T3.2_s_0",
    "task": "T3.2",
    "taskTitle": "Define the AWS global infrastructure",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Match latency, residency, 5G edge, and on-premises hardware requirements to the exact global infrastructure offering"
  },
  {
    "id": "T3.3_k_0",
    "task": "T3.3",
    "taskTitle": "Identify AWS compute services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Amazon EC2 instance families (General, Compute, Memory, Accelerated/GPU, Storage), EC2 Auto Scaling, Elastic Load Balancing (ALB/NLB/GWLB)"
  },
  {
    "id": "T3.3_k_1",
    "task": "T3.3",
    "taskTitle": "Identify AWS compute services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Serverless & Containers: AWS Lambda (15-min max), Amazon ECS, Amazon EKS, AWS Fargate (serverless containers), Lightsail, AWS Batch"
  },
  {
    "id": "T3.3_s_0",
    "task": "T3.3",
    "taskTitle": "Identify AWS compute services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Choose Lambda for event-driven <15-min code, Fargate for serverless containers, Lightsail for simple fixed-price VPS, and ALB vs NLB"
  },
  {
    "id": "T3.4_k_0",
    "task": "T3.4",
    "taskTitle": "Identify AWS database services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Relational: Amazon RDS (Multi-AZ HA vs Read Replicas read-scaling) and Amazon Aurora (cloud-native MySQL/Postgres)"
  },
  {
    "id": "T3.4_k_1",
    "task": "T3.4",
    "taskTitle": "Identify AWS database services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Non-Relational & Analytics: DynamoDB (serverless NoSQL ms latency), ElastiCache (Redis/Memcached), Redshift (data warehouse), Neptune (graph), DocumentDB"
  },
  {
    "id": "T3.4_k_2",
    "task": "T3.4",
    "taskTitle": "Identify AWS database services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Migration: AWS Database Migration Service (DMS) and Schema Conversion Tool (SCT)"
  },
  {
    "id": "T3.4_s_0",
    "task": "T3.4",
    "taskTitle": "Identify AWS database services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Select the right purpose-built database for OLTP SQL, OLAP warehouse, NoSQL key-value, graph relationships, or sub-ms caching"
  },
  {
    "id": "T3.5_k_0",
    "task": "T3.5",
    "taskTitle": "Identify AWS network services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Amazon VPC, Public vs Private Subnets, Route Tables, Internet Gateway (IGW), NAT Gateway (private outbound-only)"
  },
  {
    "id": "T3.5_k_1",
    "task": "T3.5",
    "taskTitle": "Identify AWS network services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "DNS & Delivery: Amazon Route 53, Amazon CloudFront, AWS Global Accelerator"
  },
  {
    "id": "T3.5_k_2",
    "task": "T3.5",
    "taskTitle": "Identify AWS network services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Hybrid & Inter-VPC: Site-to-Site VPN (internet), Direct Connect (dedicated fiber), VPC Peering, Transit Gateway, VPC Endpoints / PrivateLink"
  },
  {
    "id": "T3.5_s_0",
    "task": "T3.5",
    "taskTitle": "Identify AWS network services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Pick NAT Gateway for private subnet outbound patches, Direct Connect for dedicated private fiber, and Transit Gateway for hub-and-spoke VPCs"
  },
  {
    "id": "T3.6_k_0",
    "task": "T3.6",
    "taskTitle": "Identify AWS storage services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Amazon S3 (11 9s durability, object storage) and all 7 Storage Classes (Standard through Glacier Deep Archive)"
  },
  {
    "id": "T3.6_k_1",
    "task": "T3.6",
    "taskTitle": "Identify AWS storage services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Block vs File vs Ephemeral: EBS (single-AZ persistent), EC2 Instance Store (ephemeral), EFS (multi-AZ Linux NFS), FSx (Windows SMB / Lustre)"
  },
  {
    "id": "T3.6_k_2",
    "task": "T3.6",
    "taskTitle": "Identify AWS storage services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Hybrid & Backup: Storage Gateway (local cache), DataSync (online transfer), Snow Family (offline physical), Transfer Family (SFTP), AWS Backup"
  },
  {
    "id": "T3.6_s_0",
    "task": "T3.6",
    "taskTitle": "Identify AWS storage services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Select S3 Intelligent-Tiering for unknown patterns, Glacier Deep Archive for 7-10 yr lowest cost, and EFS vs FSx vs EBS cleanly"
  },
  {
    "id": "T3.7_k_0",
    "task": "T3.7",
    "taskTitle": "Identify AWS AI/ML and analytics services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "GenAI & Custom ML: Amazon Bedrock (foundation models), Amazon Q, Amazon SageMaker (build/train/deploy)"
  },
  {
    "id": "T3.7_k_1",
    "task": "T3.7",
    "taskTitle": "Identify AWS AI/ML and analytics services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Managed AI: Rekognition (vision), Textract (PDF OCR), Comprehend (NLP), Polly (TTS), Transcribe (STT), Translate, Lex (chatbots), Kendra (search)"
  },
  {
    "id": "T3.7_k_2",
    "task": "T3.7",
    "taskTitle": "Identify AWS AI/ML and analytics services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Analytics: Athena (SQL on S3), Glue (ETL), EMR (Spark/Hadoop), Kinesis (streaming), QuickSight (BI dashboards), OpenSearch"
  },
  {
    "id": "T3.7_s_0",
    "task": "T3.7",
    "taskTitle": "Identify AWS AI/ML and analytics services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Match every AI/ML input/output clue (text, speech, PDF, photo, SQL on S3, BI dashboard) to its exact managed AWS service"
  },
  {
    "id": "T3.8_k_0",
    "task": "T3.8",
    "taskTitle": "Identify application integration & other in-scope services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Decoupling & Orchestration: Amazon SQS (pull queues), Amazon SNS (push pub/sub fan-out), EventBridge, AWS Step Functions, AppFlow"
  },
  {
    "id": "T3.8_k_1",
    "task": "T3.8",
    "taskTitle": "Identify application integration & other in-scope services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Business & End-User: Amazon Connect (call center), WorkSpaces (VDI), AppStream 2.0, SES, Pinpoint, Amplify, IoT Core"
  },
  {
    "id": "T3.8_s_0",
    "task": "T3.8",
    "taskTitle": "Identify application integration & other in-scope services",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "text": "Choose SQS to buffer/decouple traffic spikes, SNS for multi-subscriber fan-out alerts, and Step Functions for visual serverless workflows"
  },
  {
    "id": "T4.1_k_0",
    "task": "T4.1",
    "taskTitle": "Compare AWS pricing models",
    "domain": "Domain 4: Billing, Pricing & Support (12%)",
    "text": "EC2 pricing options: On-Demand, Compute Savings Plans, EC2 Instance Savings Plans, Standard/Convertible RIs, Spot Instances, Dedicated Hosts/Instances"
  },
  {
    "id": "T4.1_k_1",
    "task": "T4.1",
    "taskTitle": "Compare AWS pricing models",
    "domain": "Domain 4: Billing, Pricing & Support (12%)",
    "text": "AWS Free Tier categories: Always Free, 12 Months Free, Short-Term Trials"
  },
  {
    "id": "T4.1_k_2",
    "task": "T4.1",
    "taskTitle": "Compare AWS pricing models",
    "domain": "Domain 4: Billing, Pricing & Support (12%)",
    "text": "Data transfer rules (Inbound = FREE, Outbound = Paid) and tiered volume discounts"
  },
  {
    "id": "T4.1_s_0",
    "task": "T4.1",
    "taskTitle": "Compare AWS pricing models",
    "domain": "Domain 4: Billing, Pricing & Support (12%)",
    "text": "Pick Spot for interruptible batch (90% off), Compute Savings Plans for max flexible 1-3 yr savings across EC2/Fargate/Lambda, and Dedicated Hosts for BYOL"
  },
  {
    "id": "T4.2_k_0",
    "task": "T4.2",
    "taskTitle": "Understand billing, budget, and cost management resources",
    "domain": "Domain 4: Billing, Pricing & Support (12%)",
    "text": "AWS Pricing Calculator (pre-launch estimate), Cost Explorer (historical + 12-mo forecast), AWS Budgets (threshold alerts), CUR (granular line-items)"
  },
  {
    "id": "T4.2_k_1",
    "task": "T4.2",
    "taskTitle": "Understand billing, budget, and cost management resources",
    "domain": "Domain 4: Billing, Pricing & Support (12%)",
    "text": "Cost Anomaly Detection (ML spike alerts), Compute Optimizer (right-sizing), Cost Allocation Tags, Consolidated Billing (Organizations)"
  },
  {
    "id": "T4.2_s_0",
    "task": "T4.2",
    "taskTitle": "Understand billing, budget, and cost management resources",
    "domain": "Domain 4: Billing, Pricing & Support (12%)",
    "text": "Select the exact billing tool for pre-deployment estimates, historical visualization, automated spend alerts, or multi-account volume discounts"
  },
  {
    "id": "T4.3_k_0",
    "task": "T4.3",
    "taskTitle": "Identify AWS technical resources and AWS Support options",
    "domain": "Domain 4: Billing, Pricing & Support (12%)",
    "text": "All 5 AWS Support Plans: Basic (Free), Developer (<12h/24h email), Business (24/7 phone/chat, <1h, full Trusted Advisor), Enterprise On-Ramp (<30m, pooled TAMs, Concierge), Enterprise (<15m, dedicated TAM)"
  },
  {
    "id": "T4.3_k_1",
    "task": "T4.3",
    "taskTitle": "Identify AWS technical resources and AWS Support options",
    "domain": "Domain 4: Billing, Pricing & Support (12%)",
    "text": "AWS Trusted Advisor 5 pillars (Cost, Performance, Security, Fault Tolerance, Service Limits)"
  },
  {
    "id": "T4.3_k_2",
    "task": "T4.3",
    "taskTitle": "Identify AWS technical resources and AWS Support options",
    "domain": "Domain 4: Billing, Pricing & Support (12%)",
    "text": "Technical resources: AWS re:Post, Knowledge Center, Professional Services, APN Partners, AWS Marketplace"
  },
  {
    "id": "T4.3_s_0",
    "task": "T4.3",
    "taskTitle": "Identify AWS technical resources and AWS Support options",
    "domain": "Domain 4: Billing, Pricing & Support (12%)",
    "text": "Identify the MINIMUM cost-effective AWS Support plan matching a required response SLA, TAM, Concierge, or full Trusted Advisor requirement"
  }
];
window.CLF_CAR_CHAPTERS = [
  {
    "num": 1,
    "id": "cloud_concepts",
    "title": "Cloud Concepts, 6 Advantages & Cloud Economics",
    "domain": "Domain 1: Cloud Concepts (24%)",
    "trap": "Elasticity vs High Availability vs Agility: Elasticity = automatically grow AND shrink capacity to stop guessing capacity. Agility = launch new environments fast to innovate. High Availability = survive failures across multiple Availability Zones.",
    "sections": [
      {
        "heading": "The 6 Official Advantages of AWS Cloud Computing (Memorize All 6)",
        "bullets": [
          "1. Trade fixed expense (CapEx) for variable expense (OpEx): Instead of paying huge upfront capital costs for servers and data centers, pay only when you consume computing resources.",
          "2. Benefit from massive economies of scale: Usage from hundreds of thousands of AWS customers is aggregated, translating into lower pay-as-you-go prices that no single company can achieve alone.",
          "3. Stop guessing capacity (Elasticity): Scale infrastructure up or down automatically in minutes to match real-time traffic rather than over-buying idle hardware or crashing during spikes.",
          "4. Increase speed and agility: New IT resources are clicks away — reducing provisioning time from weeks to minutes so teams experiment and innovate faster.",
          "5. Stop spending money running and maintaining data centers: Focus engineering effort on your customers and applications instead of racking, stacking, power, and cooling.",
          "6. Go global in minutes: Deploy applications into multiple AWS Regions around the world in minutes to provide low latency for global users."
        ]
      },
      {
        "heading": "Cloud Deployment & Service Models",
        "bullets": [
          "Cloud-Native (Public Cloud): Application is fully deployed in AWS with all parts built or migrated to the cloud.",
          "Hybrid Cloud: Connects on-premises data centers and legacy infrastructure directly to AWS cloud resources (via VPN, Direct Connect, Outposts, or Storage Gateway).",
          "On-Premises (Private Cloud): Resources deployed inside your own data center using virtualization/resource management tools.",
          "IaaS vs PaaS vs SaaS: IaaS = Amazon EC2, EBS, VPC (you manage OS/apps); PaaS = AWS Elastic Beanstalk, Amazon RDS (AWS manages OS/patching, you deploy code/data); SaaS = finished software like Amazon WorkMail or AWS Marketplace SaaS apps."
        ]
      },
      {
        "heading": "Cloud Economics & Financial Concepts (Task T1.4)",
        "bullets": [
          "Right-Sizing: Matching EC2 instance types and sizes to actual workload performance and capacity needs so you never overpay for idle CPU/RAM.",
          "Managed Services & Serverless: Shifting from self-managed EC2 databases/servers to managed (RDS) or serverless (Lambda, DynamoDB) reduces both compute waste and staff operational overhead.",
          "Licensing & BYOL: Bring Your Own License software bound to physical server sockets/cores requires EC2 Dedicated Hosts; otherwise choose AWS License Included."
        ]
      }
    ]
  },
  {
    "num": 2,
    "id": "waf_caf_7rs",
    "title": "Well-Architected (6 Pillars), AWS CAF & The 7 Rs",
    "domain": "Domain 1: Cloud Concepts (24%)",
    "trap": "Exam favorite: Remember CAF Business Perspectives = Business, People, Governance (\"BPG\"). Technical Perspectives = Platform, Security, Operations (\"PSO\"). And NEVER confuse Rehost (zero changes) with Replatform (minor managed-service swap like RDS).",
    "sections": [
      {
        "heading": "AWS Well-Architected Framework — All 6 Pillars (Task T1.2)",
        "bullets": [
          "1. Operational Excellence: Perform operations as code (IaC), make frequent small reversible changes, refine operations procedures frequently, anticipate failure (game days), and learn from operational failures.",
          "2. Security: Implement strong identity foundation (least privilege), enable traceability (CloudTrail), apply security at all layers, automate security best practices, protect data in transit and at rest, keep people away from data.",
          "3. Reliability: Automatically recover from failure, test recovery procedures, scale horizontally to increase aggregate availability, stop guessing capacity, manage change in automation.",
          "4. Performance Efficiency: Democratize advanced technologies, go global in minutes, use serverless architectures, experiment more often, consider mechanical sympathy (pick the right tool/DB for the workload).",
          "5. Cost Optimization: Implement Cloud Financial Management (FinOps), adopt a consumption model, measure overall efficiency, stop spending money on undifferentiated heavy lifting, analyze and attribute expenditure.",
          "6. Sustainability: Understand your environmental impact, maximize utilization (right-sizing/serverless), adopt new efficient hardware (Graviton), use managed services, reduce downstream impact."
        ]
      },
      {
        "heading": "AWS Cloud Adoption Framework (CAF) — 6 Perspectives (Task T1.3)",
        "bullets": [
          "3 Business Perspectives (People & Strategy): Business (IT alignment with business value/ROI), People (culture, training, workforce transformation), Governance (cloud financial management, risk, compliance, benefits tracking).",
          "3 Technical Perspectives (Architecture & Ops): Platform (enterprise cloud architecture, CI/CD, data architecture), Security (confidentiality, integrity, availability, IAM, threat detection), Operations (observability, incident/event management, SLAs, day-2 reliability)."
        ]
      },
      {
        "heading": "The 7 Rs of Cloud Migration (Memorize Every Single R)",
        "bullets": [
          "1. Rehost (\"Lift and Shift\"): Move apps to AWS as-is with ZERO code changes — fastest way to vacate a data center (use AWS Application Migration Service / MGN).",
          "2. Replatform (\"Lift, Tinker, and Shift\"): Make a few targeted cloud optimizations without changing core architecture (e.g., move self-managed MySQL to Amazon RDS).",
          "3. Refactor / Re-architect: Reimagine and rewrite the app using cloud-native microservices/serverless (Lambda, DynamoDB) — highest effort, highest long-term agility.",
          "4. Repurchase (\"Drop and Shop\"): Move from a legacy license to a different SaaS product (e.g., on-prem CRM to Salesforce or AWS Marketplace SaaS).",
          "5. Relocate: Hypervisor-level lift-and-shift of VMware VMs directly to VMware Cloud on AWS with minimal downtime.",
          "6. Retain (\"Revisit\"): Keep certain apps on-premises for now (compliance, recent hardware refresh, or dependency blockers).",
          "7. Retire: Decommission and turn off legacy apps that are no longer needed."
        ]
      }
    ]
  },
  {
    "num": 3,
    "id": "shared_resp_iam",
    "title": "Shared Responsibility Model, IAM & Governance",
    "domain": "Domain 2: Security & Compliance (30%)",
    "trap": "Look-Alike Trap: Internal employee SSO across AWS accounts = AWS IAM Identity Center. Millions of external mobile app customers with Google/Facebook login = Amazon Cognito. And on EC2, guest OS patching is ALWAYS the customer; on RDS/DynamoDB/S3, OS patching is AWS.",
    "sections": [
      {
        "heading": "AWS Shared Responsibility Model (Task T2.1)",
        "bullets": [
          "AWS = Security OF the Cloud: Global infrastructure (Regions, AZs, Edge Locations), physical security of data centers, power/cooling, server hardware, storage drive decommissioning, virtualization hypervisor, and managed service underlying OS (RDS, DynamoDB, S3, Lambda).",
          "Customer = Security IN the Cloud: Customer data (classification, encryption, backups), IAM users/roles/policies, client-side & server-side encryption settings, Security Groups & NACLs, application code, and guest OS patching on Amazon EC2.",
          "Shared Controls (Both AWS and Customer): Patch Management (AWS patches hardware/managed services; customer patches EC2 guest OS), Configuration Management, and Awareness and Training."
        ]
      },
      {
        "heading": "AWS IAM Core Entities & Best Practices (Task T2.3)",
        "bullets": [
          "Root User Best Practices: Enable Multi-Factor Authentication (MFA) immediately, NEVER create root access keys, NEVER share root credentials, and NEVER use root for daily tasks — create IAM admin users/roles instead.",
          "IAM Users and Groups: Assign permissions to IAM Groups (not individual users) following the Principle of Least Privilege (grant only the minimum permissions needed).",
          "IAM Roles (Temporary Credentials): Attach an IAM Role to Amazon EC2, AWS Lambda, or cross-account users so applications receive auto-rotating temporary credentials — NEVER hardcode access keys in code!",
          "IAM Auditing Tools: IAM Credential Report lists all users and their password/access-key/MFA status as a CSV; IAM Access Analyzer finds resources (like S3 buckets) accidentally shared outside your account/organization."
        ]
      },
      {
        "heading": "Identity Federation, Organizations & Compliance (Tasks T2.2 & T2.3)",
        "bullets": [
          "AWS IAM Identity Center (formerly AWS SSO): Centralized single sign-on for internal employees (workforce) accessing multiple AWS accounts and business apps.",
          "Amazon Cognito: User sign-up, sign-in, and social login federation (Google, Apple, Facebook) for millions of external mobile/web app customers.",
          "AWS Organizations and SCPs: Centrally manage multiple AWS accounts grouped in Organizational Units (OUs), enforce maximum permission guardrails using Service Control Policies (SCPs), and get Consolidated Billing.",
          "AWS Artifact: Free self-service portal to download on-demand AWS compliance reports (SOC 1/2/3, PCI-DSS, ISO 27001) and accept legal agreements like the HIPAA Business Associate Addendum (BAA)."
        ]
      }
    ]
  },
  {
    "num": 4,
    "id": "security_services",
    "title": "AWS Security, Perimeter, Auditing & Encryption",
    "domain": "Domain 2: Security & Compliance (30%)",
    "trap": "Never mix up CloudTrail vs CloudWatch vs Config: Who deleted the S3 bucket? CloudTrail. What was EC2 CPU at 3 PM? CloudWatch. When did the Security Group open port 22 and violate compliance? AWS Config.",
    "sections": [
      {
        "heading": "The Big 3 Detection & Scanning Services + Aggregators",
        "bullets": [
          "Amazon GuardDuty: Continuous ML-powered threat detection analyzing CloudTrail, VPC Flow Logs, and DNS logs to catch compromised credentials, unauthorized API calls, and EC2 crypto mining.",
          "Amazon Inspector: Automated vulnerability management scanning EC2 instances, Lambda functions, and ECR container images for software CVEs and unintended network exposure.",
          "Amazon Macie: Uses machine learning strictly to discover, classify, and protect sensitive data / PII (SSNs, credit cards) inside Amazon S3 buckets.",
          "AWS Security Hub: Single-pane-of-glass dashboard that aggregates and prioritizes findings from GuardDuty, Inspector, Macie, and Firewall Manager + runs CIS/PCI compliance checks.",
          "Amazon Detective: Visualizes security data to investigate and pinpoint the root cause of security findings."
        ]
      },
      {
        "heading": "Perimeter, Web & DDoS Protection",
        "bullets": [
          "AWS WAF (Web Application Firewall): Layer 7 (HTTP/HTTPS) firewall protecting CloudFront, ALB, and API Gateway against SQL injection (SQLi), Cross-Site Scripting (XSS), and malicious bots.",
          "AWS Shield Standard: Managed Layer 3/4 DDoS protection included automatically at NO extra cost for all AWS customers.",
          "AWS Shield Advanced: Paid tier adding advanced Layer 3–7 DDoS mitigation, 24/7 access to the AWS Shield Response Team (SRT), and DDoS scaling cost protection.",
          "AWS Firewall Manager: Centrally configures and manages WAF, Shield Advanced, and Security Group rules across multiple accounts in AWS Organizations.",
          "AWS Network Firewall: Managed stateful network firewall inspecting VPC traffic (including domain/FQDN filtering)."
        ]
      },
      {
        "heading": "Encryption, Secrets & Certificates",
        "bullets": [
          "AWS KMS (Key Management Service): Multi-tenant managed service to create, manage, and audit cryptographic encryption keys integrated across S3, EBS, RDS, and more.",
          "AWS CloudHSM: Dedicated, single-tenant hardware security module (FIPS 140-2 Level 3) inside AWS data centers where ONLY you control the hardware keys.",
          "AWS Secrets Manager: Securely stores database credentials and API keys with built-in automatic secret rotation (paid per secret).",
          "AWS Systems Manager Parameter Store: Hierarchical storage for configuration data and strings (Standard tier is FREE; no built-in auto-rotation).",
          "AWS Certificate Manager (ACM): Provisions, deploys, and automatically renews public SSL/TLS certificates for FREE on ALB and CloudFront."
        ]
      },
      {
        "heading": "The Auditing & Monitoring Trio (Guaranteed Exam Questions)",
        "bullets": [
          "AWS CloudTrail (\"WHO\"): Governance and API auditing — logs every console login and API call (who did what, when, and from what IP).",
          "Amazon CloudWatch (\"PERFORMANCE\"): Collects operational metrics (CPU, disk, network), application logs, dashboards, and alarms.",
          "AWS Config (\"CONFIGURATION HISTORY\"): Tracks how AWS resource configurations changed over time and checks compliance against desired rules (e.g., \"is any S3 bucket public?\")."
        ]
      }
    ]
  },
  {
    "num": 5,
    "id": "global_infra_networking",
    "title": "Global Infrastructure, Edge & VPC Networking",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "trap": "Physical AWS racks in YOUR building = Outposts. Metro city single-digit ms = Local Zones. 5G telecom carrier network = Wavelength. Blocking a specific malicious IP with an explicit DENY = Network ACL (never Security Group).",
    "sections": [
      {
        "heading": "AWS Global Infrastructure Hierarchy (Task T3.2)",
        "bullets": [
          "AWS Region: A physical geographic area (e.g., us-east-1 N. Virginia) containing 3 or more isolated Availability Zones. Choose a Region based on 4 factors: Compliance/Data Residency, Latency to users, Service Availability, and Pricing.",
          "Availability Zone (AZ): One or more discrete data centers with redundant power, networking, and connectivity, separated by meaningful distance to survive local disasters. Deploy across multiple AZs for High Availability.",
          "Edge Locations: Hundreds of global PoPs used by Amazon CloudFront (CDN caching) and Amazon Route 53 (DNS) to deliver static/dynamic content with minimal latency.",
          "AWS Local Zones: Place compute/storage inside major metro cities without a full Region (e.g., Chicago, Miami) for single-digit millisecond latency.",
          "AWS Wavelength: Embeds AWS compute/storage directly inside 5G telecom carrier networks for ultra-low-latency mobile edge apps.",
          "AWS Outposts: Physical AWS-managed hardware racks installed directly inside your own on-premises data center for consistent hybrid AWS APIs."
        ]
      },
      {
        "heading": "Amazon VPC, Subnets & Firewalls (Task T3.5)",
        "bullets": [
          "Amazon VPC (Virtual Private Cloud): Your logically isolated virtual network in an AWS Region, divided into Public Subnets (route to Internet Gateway) and Private Subnets (no direct inbound internet).",
          "Internet Gateway (IGW): Enables bidirectional public internet connectivity for resources in Public Subnets.",
          "NAT Gateway: Placed in a Public Subnet so resources in Private Subnets can initiate outbound-only internet traffic (e.g., OS updates) while blocking all inbound internet connections.",
          "Security Groups vs Network ACLs (CRITICAL): Security Groups operate at the instance (ENI) level, are STATEFUL (return traffic auto-allowed), and support ALLOW rules only. Network ACLs (NACLs) operate at the subnet level, are STATELESS (must explicitly allow both inbound and outbound), and support BOTH Allow and Explicit DENY rules."
        ]
      },
      {
        "heading": "DNS, CDN, Acceleration & Hybrid Connectivity",
        "bullets": [
          "Amazon Route 53: Scalable cloud DNS translating domain names into IP addresses, plus domain registration and health-check routing.",
          "Amazon CloudFront: Global Content Delivery Network (CDN) caching HTTP/HTTPS content at Edge Locations.",
          "AWS Global Accelerator: Routes global TCP/UDP traffic over the private AWS backbone using 2 static Anycast IP addresses for instant failover and lower latency.",
          "AWS Site-to-Site VPN: Encrypted IPSec tunnel from on-prem to AWS over the public internet (fast to set up, minutes).",
          "AWS Direct Connect: Dedicated private physical fiber optic connection from your data center to AWS — bypasses public internet, consistent high bandwidth, takes weeks/months to provision.",
          "VPC Peering vs Transit Gateway: VPC Peering connects 2 VPCs directly (1-to-1, non-transitive); AWS Transit Gateway acts as a central cloud router (hub-and-spoke) connecting dozens/hundreds of VPCs and on-prem networks."
        ]
      }
    ]
  },
  {
    "num": 6,
    "id": "compute_serverless_deploy",
    "title": "Compute, Containers, Serverless & Deployment",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "trap": "Serverless function (<15 min) = AWS Lambda. Serverless Docker containers = AWS Fargate. Upload web app code without writing IaC = Elastic Beanstalk. Repeatable JSON/YAML templates for ANY AWS resource = AWS CloudFormation.",
    "sections": [
      {
        "heading": "Amazon EC2, Auto Scaling & Elastic Load Balancing (Task T3.3)",
        "bullets": [
          "Amazon EC2: Resizable virtual servers (IaaS) where you control the OS and software. Families: General Purpose (T/M) balanced; Compute Optimized (C) CPU-heavy gaming/batch; Memory Optimized (R/X) in-memory DBs/SAP; Accelerated Computing (P/G) GPUs/ML; Storage Optimized (I/D) high sequential disk I/O.",
          "Amazon EC2 Auto Scaling: Automatically launches or terminates EC2 instances based on demand/schedules to maintain availability and lower cost.",
          "Elastic Load Balancing (ELB): Distributes incoming traffic across healthy targets in multiple AZs — ALB (Layer 7 HTTP/HTTPS path/host routing), NLB (Layer 4 TCP/UDP ultra-low latency and static IPs), GWLB (Layer 3 inline third-party virtual firewalls)."
        ]
      },
      {
        "heading": "Serverless, Containers & Simple Compute Options",
        "bullets": [
          "AWS Lambda: Event-driven serverless compute — upload code, runs automatically on triggers (like S3 upload or API call), billed per millisecond, maximum 15-minute execution timeout.",
          "Amazon ECS and Amazon EKS: Managed container orchestration — ECS is AWS-native and simpler; EKS is managed open-source Kubernetes.",
          "AWS Fargate: Serverless compute engine for containers (works with ECS and EKS) so you run Docker containers without provisioning or managing EC2 servers.",
          "AWS Elastic Beanstalk (PaaS): Just upload your web app code (Python, Java, Node.js, .NET) and AWS automatically provisions EC2, ELB, Auto Scaling, and monitoring while still letting you access the underlying EC2s.",
          "Amazon Lightsail: Easiest virtual private server with bundled compute, storage, and networking for a predictable low monthly price (ideal for WordPress or small starter sites).",
          "AWS Batch: Fully managed batch computing that dynamically provisions EC2/Spot capacity for hundreds of thousands of long-running batch jobs."
        ]
      },
      {
        "heading": "Deploying & Operating in AWS (Task T3.1)",
        "bullets": [
          "Ways to Access AWS: AWS Management Console (web UI), AWS CLI (command line/scripting), AWS SDKs (programmatic API calls inside Python/Java/JS code), and AWS CloudShell (browser-based pre-authenticated shell).",
          "AWS CloudFormation: Infrastructure as Code (IaC) — define and repeatably provision AWS resources declaratively using JSON or YAML templates.",
          "AWS CDK (Cloud Development Kit): Define Infrastructure as Code using familiar programming languages (Python, TypeScript, Java) which compiles into CloudFormation.",
          "AWS Systems Manager (SSM): Operational hub for patching EC2 fleets at scale (Patch Manager), running remote commands (Run Command), and secure browser shell access without SSH keys (Session Manager).",
          "AWS Health Dashboard: Displays both global AWS service status and personalized proactive alerts affecting resources in your specific account."
        ]
      }
    ]
  },
  {
    "num": 7,
    "id": "storage_migration",
    "title": "Storage, S3 Classes & Hybrid Data Transfer",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "trap": "EBS is single-AZ block storage (survives EC2 stop). Instance Store is ephemeral (WIPED on EC2 stop!). EFS is Linux NFS multi-AZ. FSx for Windows is Windows SMB + Active Directory. S3 is Object Storage (cannot boot an EC2 OS from S3).",
    "sections": [
      {
        "heading": "Amazon S3 & All 7 Storage Classes",
        "bullets": [
          "Amazon S3 Basics: Unlimited Object Storage accessed over HTTP/HTTPS, engineered for 99.999999999% (11 9s) durability across 3+ AZs, max 5 TB per object, great for static website hosting, backups, and data lakes.",
          "S3 Standard: Frequently accessed data, millisecond latency, zero retrieval fees.",
          "S3 Intelligent-Tiering: Automatically moves objects between tiers with zero retrieval fees — AUTOMATIC choice whenever exam says \"unknown, changing, or unpredictable access patterns\".",
          "S3 Standard-IA (Infrequent Access): Lower storage cost + per-GB retrieval fee, 30-day minimum, multi-AZ durability.",
          "S3 One Zone-IA: 20% cheaper than Standard-IA, stored in a single AZ — best for easily recreatable thumbnails or secondary backups.",
          "S3 Glacier Instant Retrieval: Archive pricing with millisecond retrieval (data accessed once a quarter).",
          "S3 Glacier Flexible Retrieval: Archive with retrieval from minutes (Expedited) to 3–5 hours (Standard) to 5–12 hours (Bulk).",
          "S3 Glacier Deep Archive: Absolute lowest-cost storage in AWS for 7–10 year regulatory retention where 12–48 hour retrieval is acceptable."
        ]
      },
      {
        "heading": "Block Storage vs Shared File Storage vs Ephemeral Storage",
        "bullets": [
          "Amazon EBS (Elastic Block Store): Persistent network-attached block storage volumes (boot/data drives) attached to an EC2 instance inside a single AZ. Data survives EC2 stop/start; EBS Snapshots are stored incrementally in Amazon S3.",
          "EC2 Instance Store: Physically attached local ephemeral NVMe disk — ultra-high speed, but ALL DATA IS PERMANENTLY LOST when the EC2 instance stops, hibernates, or terminates. Use ONLY for temporary scratch/buffer/cache.",
          "Amazon EFS (Elastic File System): Serverless, elastic Linux NFS shared file system that hundreds of EC2 instances across multiple Availability Zones can mount concurrently.",
          "Amazon FSx: Managed third-party file systems — FSx for Windows File Server (native Windows SMB + Active Directory) and FSx for Lustre (high-performance computing / ML parallel POSIX)."
        ]
      },
      {
        "heading": "Hybrid Storage, Transfer & Backup Services",
        "bullets": [
          "AWS Storage Gateway: Hybrid cloud bridge giving on-premises applications low-latency local cached access while storing data durably in Amazon S3/Glacier.",
          "AWS DataSync: Automated, high-speed online data transfer between on-premises NFS/SMB storage and S3, EFS, or FSx.",
          "AWS Snow Family (Offline Physical Transfer): Snowcone (small 8–14 TB edge box) and Snowball Edge (80 TB rugged suitcase) to physically ship tens of terabytes when internet bandwidth is slow or unavailable.",
          "AWS Transfer Family: Fully managed SFTP, FTPS, and FTP file transfers directly into Amazon S3 or EFS.",
          "AWS Backup: Centralized policy-based backup orchestration across EBS, RDS, DynamoDB, EFS, and S3."
        ]
      }
    ]
  },
  {
    "num": 8,
    "id": "databases_ai_integration",
    "title": "Databases, Analytics, AI/ML & App Integration",
    "domain": "Domain 3: Cloud Technology & Services (34%)",
    "trap": "Polly = Text-to-Speech; Transcribe = Speech-to-Text; Textract = Scanned PDFs/OCR; Comprehend = Sentiment/NLP; Rekognition = Images/Video. SQS = Pull queue (1 consumer per message); SNS = Push fan-out (many subscribers at once).",
    "sections": [
      {
        "heading": "AWS Managed Database Family (Task T3.4)",
        "bullets": [
          "Amazon RDS: Managed relational SQL database (MySQL, PostgreSQL, MariaDB, Oracle, SQL Server). Multi-AZ = synchronous standby in another AZ for automatic failover (HA/DR). Read Replicas = asynchronous copies for scaling heavy read traffic.",
          "Amazon Aurora: AWS cloud-native MySQL- and PostgreSQL-compatible database delivering up to 5x MySQL / 3x PostgreSQL throughput with self-healing distributed storage.",
          "Amazon DynamoDB: Fully managed, serverless NoSQL key-value and document database with consistent single-digit millisecond latency at any scale (shopping carts, sessions).",
          "Amazon ElastiCache: Managed in-memory Redis (Valkey) or Memcached cache delivering sub-millisecond read latency to offload relational databases.",
          "Amazon Redshift: Petabyte-scale Data Warehouse (OLAP) optimized for complex SQL business intelligence analytics.",
          "Specialized DBs: Amazon Neptune (Graph DB for social networks and fraud rings), Amazon DocumentDB (MongoDB-compatible JSON), AWS DMS (migrate databases to AWS with minimal downtime; pair with SCT to convert schemas across engines)."
        ]
      },
      {
        "heading": "Analytics & Big Data Services (Task T3.7)",
        "bullets": [
          "Amazon Athena: Serverless ad-hoc standard SQL queries directly against files in Amazon S3 (pay per TB scanned).",
          "AWS Glue: Serverless ETL (Extract, Transform, Load) and central Data Catalog to prepare data for analytics.",
          "Amazon EMR: Managed big data clusters running open-source Apache Spark, Hadoop, Hive, and Presto.",
          "Amazon Kinesis: Collect, process, and analyze real-time streaming data (clickstreams, IoT telemetry).",
          "Amazon QuickSight: Serverless Business Intelligence (BI) dashboards and visualizations billed per session.",
          "Amazon OpenSearch Service: Real-time full-text search and operational log analytics."
        ]
      },
      {
        "heading": "AI/ML & Generative AI Cheat Sheet (Task T3.7 — High Frequency!)",
        "bullets": [
          "Amazon Bedrock: Fully managed Generative AI service offering API access to top foundation models (Claude, Llama, Titan) without managing GPU servers.",
          "Amazon Q: Generative AI-powered assistant for business knowledge search (Q Business) and coding/AWS troubleshooting (Q Developer).",
          "Amazon SageMaker: End-to-end platform for data scientists to build, train, and deploy custom ML models.",
          "Amazon Rekognition: Computer vision — analyze images and videos (faces, objects, inappropriate content moderation).",
          "Amazon Textract: OCR — extract printed text, handwriting, and tables from scanned PDFs and forms.",
          "Amazon Comprehend: Natural Language Processing (NLP) — analyze plain text for sentiment, entities, and key phrases.",
          "Amazon Polly vs Transcribe: Polly = Text-to-Speech (\"Polly is a talking parrot\"); Transcribe = Speech-to-Text (audio/video captions and transcripts).",
          "Amazon Translate, Lex and Kendra: Translate = language translation; Lex = conversational AI chatbots (Alexa engine); Kendra = ML enterprise search across SharePoint/wikis/S3."
        ]
      },
      {
        "heading": "Application Integration & Business Apps (Task T3.8)",
        "bullets": [
          "Amazon SQS: Fully managed message queue (pull model) to decouple microservices so traffic spikes never crash backend workers.",
          "Amazon SNS: Fully managed Pub/Sub push notification service (fan-out alerts to email, SMS, HTTP, Lambda, and SQS queues).",
          "Amazon EventBridge: Serverless event bus connecting AWS services, custom apps, and third-party SaaS events.",
          "AWS Step Functions: Visual workflow orchestration (state machines) coordinating multi-step Lambda functions and microservices.",
          "Business and End-User Apps: Amazon Connect (cloud contact/call center), Amazon WorkSpaces (managed virtual Windows/Linux desktops / VDI), Amazon AppStream 2.0 (stream desktop apps to a browser), Amazon SES (high-volume transactional/marketing email), AWS Amplify (rapid web/mobile frontend hosting)."
        ]
      }
    ]
  },
  {
    "num": 9,
    "id": "billing_pricing_support",
    "title": "Billing, Pricing Models & AWS Support Plans",
    "domain": "Domain 4: Billing, Pricing & Support (12%)",
    "trap": "Minimum plan for 24/7 phone/chat + full Trusted Advisor + <1 hr SLA = Business Support. Pooled TAMs + <30 min = Enterprise On-Ramp. Dedicated TAM + <15 min = Enterprise Support. Estimate BEFORE launch = Pricing Calculator; Forecast AFTER launch = Cost Explorer; Alert on threshold = AWS Budgets.",
    "sections": [
      {
        "heading": "AWS Pricing Fundamentals & Free Tier (Task T4.1)",
        "bullets": [
          "3 Pricing Drivers: Compute, Storage, and Outbound Data Transfer. Remember: Data transfer IN from the internet into AWS is ALWAYS FREE!",
          "AWS Free Tier (3 Categories): Always Free (e.g., Lambda 1M req/mo, DynamoDB 25 GB), 12 Months Free (e.g., 750 hrs/mo t2.micro/t3.micro EC2, 5 GB S3), and Short-Term Trials (e.g., 30-day GuardDuty / 2-month SageMaker trials).",
          "EC2 Purchasing Options: On-Demand (pay per second, zero commitment, spiky/short-term); Compute Savings Plans (1–3 yr $/hr commit, up to 66% off, auto-applies across EC2 families, Regions, Fargate, and Lambda); EC2 Instance Savings Plans (up to 72% off, locked to family+Region); Reserved Instances (Standard = max discount locked; Convertible = change families); Spot Instances (up to 90% off spare capacity, 2-min interruption warning); Dedicated Hosts (dedicated physical server for BYOL socket/core compliance)."
        ]
      },
      {
        "heading": "Billing, Budget & Cost Management Tools (Task T4.2)",
        "bullets": [
          "AWS Pricing Calculator: Model architectures and estimate monthly costs BEFORE deploying resources.",
          "AWS Cost Explorer: Visualize historical AWS spend (up to 13 months) and forecast future costs up to 12 months.",
          "AWS Budgets: Set custom cost, usage, or RI/Savings Plan thresholds and trigger automated email/SNS alerts when actual OR forecasted spend crosses your limit.",
          "AWS Cost and Usage Report (CUR): Most comprehensive, granular hourly/daily line-item billing dataset delivered to Amazon S3 for Athena/QuickSight analysis.",
          "AWS Cost Anomaly Detection: Uses ML to automatically alert on sudden unexpected billing spikes.",
          "AWS Compute Optimizer: Uses ML to recommend right-sizing for EC2, EBS, Lambda, and ECS to cut waste.",
          "Consolidated Billing and Tags: AWS Organizations Consolidated Billing combines all member accounts onto 1 invoice and aggregates usage for volume tiered discounts and shared RIs/Savings Plans. Cost Allocation Tags break down spend by department/project."
        ]
      },
      {
        "heading": "AWS Support Plans Matrix (Task T4.3 — Memorize Exact SLAs!)",
        "bullets": [
          "1. Basic Support (FREE): 24/7 customer service for billing/account issues only, AWS Health Dashboard, and 7 core Trusted Advisor checks. ZERO technical support cases.",
          "2. Developer Support ($29+/mo): Business-hours email access to Cloud Support Associates; General Guidance less than 24 hrs, System Impaired less than 12 hrs. Best for test/dev.",
          "3. Business Support ($100+/mo): MINIMUM plan for 24/7 phone, chat, and email to Cloud Support Engineers, FULL set of Trusted Advisor checks, AWS Support API, Production System Down less than 1 hour.",
          "4. Enterprise On-Ramp ($5,500+/mo): Everything in Business + Business-Critical System Down less than 30 minutes, Concierge Support Team, pooled Technical Account Managers (TAMs), and 1 Infrastructure Event Management (IEM) per year.",
          "5. Enterprise Support ($15,000+/mo): Everything in On-Ramp + Business-Critical System Down less than 15 minutes, a dedicated Technical Account Manager (TAM), unlimited IEM, and proactive Well-Architected reviews."
        ]
      },
      {
        "heading": "Technical Resources & Trusted Advisor (Task T4.3)",
        "bullets": [
          "AWS Trusted Advisor (5 Pillars): Automated inspection across Cost Optimization, Performance, Security, Fault Tolerance, and Service Limits (7 free core checks on Basic/Dev; FULL checks require Business or higher).",
          "AWS re:Post and Knowledge Center: Community Q and A forum and official AWS troubleshooting articles.",
          "AWS Professional Services vs APN vs Marketplace: AWS Professional Services = AWS own global consultants; AWS Partner Network (APN) = vetted third-party consulting/tech partners; AWS Marketplace = digital catalog to buy/deploy third-party software billed directly on your AWS invoice."
        ]
      }
    ]
  },
  {
    "num": 10,
    "id": "cicd_governance_specialty",
    "title": "API Gateway, CI/CD, Governance & Specialty Services",
    "domain": "All 4 Official Domains · Complete Appendix Closure",
    "trap": "Don't confuse AWS Organizations (account grouping + SCPs + Consolidated Billing) with AWS Control Tower (turnkey Landing Zone built ON TOP of Organizations). Don't confuse AWS X-Ray (distributed trace latency across microservices) with CloudWatch (metrics/logs) or CloudTrail (API WHO audit).",
    "sections": [
      {
        "heading": "API Management, Containers & Developer CI/CD Suite",
        "bullets": [
          "Amazon API Gateway: Fully managed serverless front door to create, publish, throttle, secure, and monitor REST, HTTP, and WebSocket APIs at any scale (often fronts AWS Lambda).",
          "AWS App Runner: Fastest serverless way to deploy containerized web apps and APIs directly from source code or Amazon ECR with automatic HTTPS and scaling — zero cluster management.",
          "AWS CodePipeline: Fully managed Continuous Integration / Continuous Delivery (CI/CD) orchestrator automating build, test, and deploy release stages.",
          "AWS CodeBuild and AWS CodeDeploy: CodeBuild compiles source code and runs unit tests serverlessly; CodeDeploy automates zero-downtime code deployments to EC2, Lambda, ECS, or on-premises servers; CodeCommit is managed Git source control.",
          "AWS X-Ray: Distributed request tracing to visualize microservices maps and pinpoint latency bottlenecks across Lambda, API Gateway, and EC2.",
          "AWS AppConfig and AWS Device Farm: AppConfig (part of Systems Manager) safely rolls out feature flags and runtime app configuration without redeploying code; Device Farm tests mobile and web apps on real cloud-hosted iOS/Android devices."
        ]
      },
      {
        "heading": "Multi-Account Governance, Directory & Billing Control",
        "bullets": [
          "AWS Control Tower: Fastest way to set up and govern a secure, multi-account AWS Landing Zone with pre-packaged guardrails built on top of AWS Organizations.",
          "AWS Resource Access Manager (RAM): Securely share AWS resources (like VPC subnets, Transit Gateways, Route 53 Resolver rules, and License configurations) across accounts without duplicating them.",
          "AWS Service Catalog: Create and govern curated portfolios of IT-approved CloudFormation infrastructure products so teams launch only compliant self-service stacks.",
          "AWS License Manager: Centrally track, manage, and enforce third-party software licenses (Windows Server, SQL Server, Oracle, SAP) across AWS and on-premises.",
          "AWS Directory Service: Managed Microsoft Active Directory (AWS Managed Microsoft AD, AD Connector, Simple AD) for joining EC2/WorkSpaces/FSx to Windows domains.",
          "AWS Billing Conductor: Customize billing rates, pro-forma invoices, and cost-visibility groups for internal chargebacks or MSP reseller customers."
        ]
      },
      {
        "heading": "Migration Trackers, Disaster Recovery & Specialized Data/AI",
        "bullets": [
          "AWS Migration Hub and Application Discovery Service: Application Discovery Service inventories on-premises servers, specs, and dependencies; Migration Hub provides a single dashboard tracking migration progress across MGN, DMS, and Snow.",
          "AWS Elastic Disaster Recovery (AWS DRS): Minimizes downtime and data loss via continuous block-level replication from on-premises or cloud servers to AWS for fast RPO/RTO failover.",
          "Amazon MemoryDB and Amazon Timestream: MemoryDB is a durable, Redis-compatible in-memory database (unlike volatile caches); Timestream is a serverless time-series database built for IoT sensors and DevOps telemetry.",
          "Amazon Fraud Detector: Managed ML service that identifies potentially fraudulent online activity (fake account sign-ups, stolen credit card transactions) in milliseconds."
        ]
      }
    ]
  }
];
