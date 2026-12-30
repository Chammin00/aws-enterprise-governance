# AWS Certified Solutions Architect – Associate (SAA-C03) — Practice Exam 04 (306-Q Blind-Spot & Networking Deep-Dive)

> **Questions:** 65 | **Time Limit:** 130 Minutes | **Passing Score:** 720 / 1,000 (~72% / 47+ correct)  
> **Coverage:** Mined from the 15.5-hour 306-question bank (`Wr_V8vOcH2Y`), the Oct 2026 AWS Networking course (`8-m7hqOqs9Y`), and the AWS Glue ETL lab (`weWeaM5-EHc`) — heavily drilling `EventBridge`, `RDS Proxy`, `Cognito / IAM Identity Center`, `S3 Object Lock`, `WAF / Firewall Manager`, `SSM Parameter Store & Session Manager`, `Amazon MQ`, `AppFlow`, `DAX`, `Step Functions`, `X-Ray`, `AI/ML`, `CIDR / VPC Routing`, and `Glue / Athena`. Every question is aligned to its official SAA-C03 Task Statement (`T1.1`–`T4.4`).

---

## Questions

### Q1 [D1] [T1.1]
A company hosts an application on AWS using **Amazon Cognito** to manage user sign-in. Logged-in users query DynamoDB through an **Amazon API Gateway REST API**. The company wants an AWS-managed way to control access to the REST API with **minimal development effort**. Which solution meets this requirement?
- A) Build a custom EC2 authentication proxy in front of API Gateway
- B) Create an API Gateway **Lambda Authorizer** to manually decode JWTs
- C) Configure an **Amazon Cognito User Pool Authorizer** directly on the API Gateway REST API
- D) Use AWS IAM Access Analyzer on the API Gateway stage

### Q2 [D1] [T1.3]
A company evaluates Amazon S3 for sensitive accounting reports. Corporate policy mandates **envelope encryption**, **automatic annual key rotation**, **fine-grained permissions controlling who can use the encryption key**, and an **audit trail showing when and by whom the key was used**. Which encryption option meets all requirements?
- A) Server-side encryption with Amazon S3 managed keys (SSE-S3)
- B) Server-side encryption with AWS KMS **AWS managed keys** (`aws/s3`)
- C) Server-side encryption with AWS KMS **Customer Managed Keys (SSE-KMS CMK)** with automatic key rotation enabled
- D) Client-side encryption using an application-hardcoded AES-256 key

### Q3 [D2] [T2.2]
A serverless application runs AWS Lambda functions that write customer orders into an Amazon Aurora PostgreSQL database. During planned database engine upgrades or unexpected primary failovers, the Lambda functions experience connection timeouts and drop customer writes. How should an architect minimize disruption and failover time with the **least operational overhead**?
- A) Increase Lambda timeout to 15 minutes and add exponential backoff retry loops in every function
- B) Place **Amazon RDS Proxy** between the Lambda functions and the Aurora cluster so RDS Proxy pools connections and routes seamlessly to the new writer on failover
- C) Deploy a Network Load Balancer in front of the Aurora writer endpoint
- D) Move the database to a single-AZ EC2 instance running PostgreSQL

### Q4 [D1] [T1.2]
An application on Amazon EC2 reads an encrypted database password stored as a **`SecureString`** parameter in **AWS Systems Manager Parameter Store**. Which **TWO** IAM permissions must be attached to the EC2 instance's IAM Role so the application can read the plaintext secret? *(Choose TWO)*
- A) `ssm:GetParameter` (or `ssm:GetParameters`) on the parameter ARN
- B) `secretsmanager:GetSecretValue` on the parameter ARN
- C) `kms:Decrypt` on the KMS key that encrypted the `SecureString` parameter
- D) `s3:GetObject` on the SSM default bucket
- E) `ec2:DescribeInstances` on the VPC

### Q5 [D1] [T1.2]
A security team operates API Gateway REST APIs across **two AWS Regions** and multiple accounts inside **AWS Organizations**. The team must protect every API stage from **SQL injection and cross-site scripting (XSS)** with the **LEAST administrative effort**. What should the architect deploy?
- A) Configure separate manual AWS WAF Web ACLs in every account and Region
- B) Enable **AWS Firewall Manager** to centrally configure and enforce **AWS WAF** rules across all accounts and Regions
- C) Enable AWS Shield Standard on every API stage
- D) Attach a Network ACL denying port 80 on the API Gateway subnet

### Q6 [D1] [T1.2]
A static website is served from Amazon S3 through **Amazon CloudFront**. Security policy requires that **100% of website HTTP requests be inspected by AWS WAF**, and users must not be able to bypass WAF by requesting the S3 bucket directly. Which architecture complies?
- A) Attach AWS WAF directly to the S3 bucket and keep CloudFront public
- B) Enable S3 Static Website Hosting with a bucket policy allowing `0.0.0.0/0`
- C) Configure **CloudFront Origin Access Control (OAC)** with an S3 bucket policy allowing only the CloudFront distribution, and attach an **AWS WAF Web ACL** to CloudFront
- D) Put the S3 bucket behind a Network Load Balancer with AWS WAF

### Q7 [D1] [T1.3]
A healthcare provider stores scanned patient intake PDFs in Amazon S3. A compliance rule requires extracting the printed text and **identifying Protected Health Information (PHI)** inside the extracted text with **minimal operational overhead**. Which pair of services should the architect use?
- A) Amazon Rekognition to extract text and Amazon SageMaker to find PHI
- B) **Amazon Textract** to extract text from the PDFs and **Amazon Comprehend Medical** to detect PHI
- C) Custom Python OCR scripts on EC2 and Amazon Macie
- D) Amazon Transcribe and Amazon Translate

### Q8 [D1] [T1.2]
An e-commerce company sees a surge in fake account registrations and stolen credit card checkouts. The security team wants an AWS-managed ML service to **automatically score and flag fraudulent online activities in real time** without training custom models from scratch. Which service fits best?
- A) Amazon GuardDuty
- B) Amazon Inspector
- C) **Amazon Fraud Detector**
- D) AWS Security Hub

### Q9 [D1] [T1.3]
A media company allows users to upload photos to S3 and must automatically flag **inappropriate or unsafe image content**. When the ML model returns a **low-confidence prediction**, the photo must be routed to **human reviewers** with minimal development effort. Which solution meets this requirement?
- A) **Amazon Rekognition** content moderation integrated with **Amazon Augmented AI (Amazon A2I)** human review workflows
- B) Amazon Comprehend with Amazon SQS manual review queues
- C) Train a custom PyTorch CNN on Amazon SageMaker and build a React review portal
- D) Amazon Textract with AWS Step Functions

### Q10 [D1] [T1.3]
A financial firm must retain audit records in Amazon S3 for **10 years**. Records are accessed frequently during Year 1, then rarely accessed in Years 2–10. During the entire 10-year period, **no one — not even the AWS account root user — may modify or delete the records**. What is the **MOST cost-effective** compliant solution?
- A) Enable S3 Versioning and MFA Delete; transition to S3 Standard-IA after 1 year
- B) Enable **S3 Object Lock in Compliance Mode** for 10 years and configure an S3 Lifecycle rule to transition objects to **S3 Glacier Deep Archive** after 1 year
- C) Enable S3 Object Lock in Governance Mode for 10 years and transition to S3 One Zone-IA after 1 year
- D) Store records on encrypted EBS snapshots with IAM deny policies

### Q11 [D1] [T1.1]
A company must allow a third-party marketing agency (with its own AWS account) to read daily campaign reports stored in the company's S3 bucket **without duplicating the data** and **without sharing long-term IAM user access keys**. What is the most secure, cost-effective solution?
- A) Configure S3 Cross-Region Replication to copy the bucket into the marketing agency's account
- B) Create a **cross-account IAM Role** (or S3 Bucket Policy granting the agency's AWS account least-privilege read access) so the agency assumes temporary STS credentials to read the bucket directly
- C) Create an IAM user in the company's account and email the CSV access keys to the agency
- D) Make the S3 bucket public and obscure the object key names

### Q12 [D1] [T1.2]
Administrators currently connect to private Linux EC2 instances by SSHing through a public bastion host using shared `.pem` key files. Security audit mandates **eliminating bastion hosts, closing inbound TCP port 22 completely, removing SSH keys, and logging every shell command**. What should the architect implement?
- A) Move the bastion host behind a Network Load Balancer and rotate `.pem` keys monthly
- B) Attach an IAM instance profile with `AmazonSSMManagedInstanceCore` to the EC2 instances and use **AWS Systems Manager Session Manager** with CloudWatch/S3 session logging
- C) Deploy AWS Site-to-Site VPN and keep SSH port 22 open internally
- D) Enable EC2 Instance Connect on public IPs

### Q13 [D1] [T1.2]
A regulatory rule mandates encrypting all data **in transit** over HTTPS between public internet users and an Application Load Balancer, with **automatic certificate renewal** and zero manual renewal toil. Which AWS service should the architect use?
- A) AWS KMS
- B) **AWS Certificate Manager (ACM)**
- C) AWS Secrets Manager
- D) AWS WAF

### Q14 [D1] [T1.3]
A company must store Amazon RDS database credentials so that applications retrieve them dynamically and **RDS passwords rotate automatically every 30 days** across multiple Regions. Which service natively supports automatic RDS password rotation and multi-Region replication?
- A) AWS Systems Manager Parameter Store Standard Tier
- B) Encrypted JSON file in Amazon S3 with EventBridge triggers
- C) **AWS Secrets Manager** (with automatic rotation and Multi-Region Secret Replication enabled)
- D) AWS KMS Multi-Region Keys alone

### Q15 [D1] [T1.1]
An enterprise manages 45 AWS accounts under **AWS Organizations**. The CISO wants a hard security guardrail ensuring **no user — including member account root users — can launch EC2 instances outside `us-east-1` and `us-west-2`**. How should the architect enforce this?
- A) Attach an IAM permission boundary to every IAM user
- B) Attach a **Service Control Policy (SCP)** to the Organization Root or target OUs with an explicit `Deny` when `aws:RequestedRegion` is not in `us-east-1` or `us-west-2`
- C) Enable AWS Config conformance packs in read-only mode
- D) Configure AWS CloudTrail alerts to notify the CISO after launch

### Q16 [D1] [T1.2]
In a VPC subnet with CIDR `10.0.1.0/24`, a security engineer sees a sudden flood of port-scanning packets from a single external IP `203.0.113.45`. The engineer needs to **explicitly DENY all traffic from `203.0.113.45`** immediately at the subnet boundary. Which control supports explicit `DENY` rules?
- A) Attach an inbound Deny rule to the EC2 Security Group
- B) Add a low-numbered **Network ACL (NACL) Deny rule** for `203.0.113.45/32` on the subnet (remembering NACLs are stateless and evaluated in ascending rule order)
- C) Add a blackhole route for `203.0.113.45/32` in the Security Group
- D) Enable VPC Flow Logs

### Q17 [D1] [T1.2]
Private EC2 instances in a VPC use **IPv6** addresses (`2001:db8:1234::/64`) and must download security patches from the internet while **blocking all unsolicited inbound IPv6 connections**. Why will a NAT Gateway NOT solve this, and what should be used instead?
- A) NAT Gateways only support HTTP; use an Application Load Balancer
- B) NAT Gateways are **IPv4-only**; attach an **Egress-Only Internet Gateway** and point the private subnet's `::/0` IPv6 route to it
- C) NAT Gateways cannot sit in public subnets; attach an Internet Gateway directly to the private subnet
- D) Use a Gateway VPC Endpoint for IPv6 internet access

### Q18 [D1] [T1.3]
A company runs DynamoDB tables across multiple accounts and must automate **scheduled cross-account and cross-Region backups** stored in immutable backup vaults to protect against ransomware. Which AWS service provides centralized cross-account/cross-Region DynamoDB backup plans with Vault Lock?
- A) DynamoDB Point-in-Time Recovery (PITR) alone
- B) **AWS Backup** (with Cross-Account, Cross-Region Copy, and AWS Backup Vault Lock)
- C) Manual DynamoDB Export to S3 scripts on EC2
- D) Amazon Data Lifecycle Manager (DLM)

### Q19 [D1] [T1.1]
A workforce of 2,000 corporate employees needs **Single Sign-On (SSO)** to access dozens of AWS accounts in AWS Organizations plus business SaaS apps using their existing Okta/Active Directory identities. Which service is purpose-built for workforce SSO?
- A) Amazon Cognito User Pools
- B) **AWS IAM Identity Center (AWS Single Sign-On)**
- C) Individual IAM Users per account
- D) AWS STS `GetFederationToken` scripts

### Q20 [D1] [T1.2]
A security architect inspects a VPC route table for a public subnet `10.0.10.0/24` inside VPC `10.0.0.0/16`. An EC2 instance in that subnet has a public IPv4 address and Security Group allowing TCP 443 inbound, yet external HTTPS traffic still times out. Which missing piece explains the failure?
- A) Missing VPC Peering connection
- B) Missing route `0.0.0.0/0 -> Internet Gateway (igw-...)` in the subnet's route table (or a NACL blocking ephemeral return ports `1024–65535`)
- C) Missing NAT Gateway in the public subnet
- D) Missing Interface VPC Endpoint for EC2

### Q21 [D2] [T2.1]
A company runs a compute cluster where a primary server receives batch jobs and dispatches them to EC2 worker nodes in an Auto Scaling group. Jobs occasionally spike 10x and fail if workers are busy. How should the architect decouple the primary server from the worker nodes with **high durability and automatic worker scaling**?
- A) Send jobs directly via HTTP POST to the worker Auto Scaling group
- B) Configure **Amazon SQS** as the job destination and scale the EC2 worker Auto Scaling group based on **SQS Queue Depth** (`ApproximateNumberOfMessagesVisible`)
- C) Send jobs to Amazon EventBridge and scale workers on primary server CPU
- D) Store jobs in a local text file on the primary server

### Q22 [D2] [T2.1]
An e-commerce backend requires a multi-step order fulfillment workflow: validate inventory → charge payment → reserve shipping → notify customer. If payment fails, the workflow must automatically execute a compensating rollback step with visual execution tracking and **least operational overhead**. Which service should orchestrate this workflow?
- A) Chain five Lambda functions together via synchronous SDK invokes
- B) Build a state machine in **AWS Step Functions** invoking AWS Lambda tasks with built-in retry, Catch, and compensation states
- C) Run cron scripts on an EC2 instance polling RDS every 10 seconds
- D) Use Amazon Kinesis Data Firehose

### Q23 [D2] [T2.1]
A legacy enterprise application uses **Apache ActiveMQ over JMS/AMQP** to communicate between internal microservices. Leadership mandates migrating to AWS quickly **without rewriting the application's messaging code** to use proprietary APIs. Which managed service should the architect select?
- A) Amazon SQS FIFO
- B) Amazon SNS + SQS Fan-Out
- C) **Amazon MQ**
- D) Amazon EventBridge

### Q24 [D2] [T2.1]
A company uses **Salesforce** as its CRM and **ServiceNow** for support tickets. Analytics teams need **bidirectional, serverless, scheduled synchronization** between these SaaS platforms and Amazon S3 / Redshift with **zero custom code or servers to maintain**. Which service fits?
- A) **Amazon AppFlow**
- B) AWS DataSync
- C) AWS Transfer Family
- D) Custom Python cron scripts on EC2

### Q25 [D2] [T2.1]
An application publishes order-created events that must route selectively based on JSON payload fields (e.g., `country: "US"` vs. `priority: "HIGH"`) to different downstream AWS accounts, Lambda functions, and third-party SaaS webhooks. Which serverless event bus is purpose-built for content-based event routing?
- A) Amazon SQS Standard
- B) **Amazon EventBridge**
- C) AWS Direct Connect
- D) Amazon Kinesis Video Streams

### Q26 [D2] [T2.2]
A global online multiplayer game uses the **UDP protocol** and deploys EC2 Auto Scaling groups across three AWS Regions (`us-east-1`, `eu-west-1`, `ap-northeast-1`). Players need ultra-low latency, **2 static Anycast IP addresses**, and automatic failover if a Region becomes unhealthy. Which architecture meets all requirements?
- A) Deploy an **Application Load Balancer** in each Region behind Amazon CloudFront
- B) Deploy a **Network Load Balancer (NLB)** in front of the EC2 Auto Scaling group in each Region, and route global UDP traffic through **AWS Global Accelerator**
- C) Use Route 53 Geolocation routing pointing directly to EC2 public IPs
- D) Use S3 Transfer Acceleration with an ALB

### Q27 [D2] [T2.2]
A web application serves static images/JavaScript from Amazon S3 AND dynamic non-HTTP TCP/UDP telemetry from EC2 fleets across multiple Regions. How should an architect optimize **both** static HTTP delivery and global non-HTTP TCP/UDP routing?
- A) Put both S3 and UDP endpoints behind CloudFront
- B) Serve static S3 content via **Amazon CloudFront** (HTTP edge caching) and route multi-Region TCP/UDP traffic via **AWS Global Accelerator** (Anycast AWS backbone)
- C) Route static S3 images through AWS Global Accelerator only
- D) Use a single Region ALB for all static and UDP traffic

### Q28 [D2] [T2.2]
A development team runs Kubernetes microservices on AWS using **Amazon EKS**, but compliance requires continuing to run identical EKS Kubernetes clusters on their **existing on-premises VMware vSphere servers** for local testing without purchasing AWS hardware racks. Which AWS option solves this?
- A) AWS Outposts
- B) **Amazon EKS Anywhere**
- C) Amazon ECS on Fargate
- D) AWS Wavelength

### Q29 [D2] [T2.2]
A company has three VPCs (`VPC-A`, `VPC-B`, `VPC-C`) connected via **VPC Peering**: `VPC-A ↔ VPC-B` and `VPC-B ↔ VPC-C`. An engineer notices EC2 instances in `VPC-A` cannot ping instances in `VPC-C` even though route tables point to `VPC-B`. Why is traffic failing, and how do you fix it cleanly for future growth to 25 VPCs?
- A) VPC Peering blocks ICMP; enable ICMP in NACLs
- B) **VPC Peering is strictly non-transitive** — either create a direct `VPC-A ↔ VPC-C` peering link, or replace peering with **AWS Transit Gateway** for hub-and-spoke transitive routing across 25 VPCs
- C) VPC Peering requires an Internet Gateway in `VPC-B`
- D) Enable DNS hostnames on `VPC-B`

### Q30 [D2] [T2.2]
In VPC `10.10.0.0/16`, a solutions architect needs **4 equal-sized subnets** (2 public, 2 private across 2 AZs) each supporting at least **1,000 usable EC2 IP addresses**. Which subnet prefix length is the smallest CIDR block that provides >= 1,000 usable IPs per subnet (accounting for AWS's 5 reserved IPs)?
- A) `/24` (251 usable IPs)
- B) `/23` (507 usable IPs)
- C) **`/22`** (1,024 total − 5 AWS reserved = **1,019 usable IPs**)
- D) `/26` (59 usable IPs)

### Q31 [D2] [T2.2]
A mission-critical relational database runs on Amazon RDS for PostgreSQL. The architect must ensure **automatic failover within ~60 seconds with zero data loss (`RPO = 0`)** if an entire Availability Zone goes offline. Which feature guarantees this?
- A) Create an RDS Read Replica in another AZ
- B) Enable **Amazon RDS Multi-AZ Deployment** (synchronous physical replication to a standby in another AZ)
- C) Schedule hourly automated RDS snapshots to S3
- D) Enable Amazon ElastiCache in front of RDS

### Q32 [D2] [T2.2]
A company runs stateful microservices across AWS Lambda, API Gateway, and DynamoDB. Latency spikes sporadically, and developers cannot tell which downstream microservice hop is causing the slowdown. Which AWS observability service provides **end-to-end distributed tracing and visual service maps**?
- A) AWS CloudTrail
- B) **AWS X-Ray**
- C) AWS Config
- D) AWS Trusted Advisor

### Q33 [D2] [T2.2]
An application stores critical files in Amazon S3 in `us-east-1`. A disaster recovery requirement mandates that **every newly uploaded object is automatically replicated asynchronously to `eu-west-1` within minutes**. Which prerequisite MUST be configured on **both** buckets?
- A) S3 Transfer Acceleration enabled on both buckets
- B) **S3 Versioning enabled on BOTH the source and destination buckets** before configuring S3 Cross-Region Replication (CRR)
- C) S3 Static Website Hosting enabled on both buckets
- D) CloudFront OAC attached to both buckets

### Q34 [D2] [T2.2]
A company wants a multi-Region disaster recovery plan for its e-commerce stack with a **10-minute RTO** and **1-minute RPO** while keeping standby costs much lower than full Active-Active. In the DR Region, the database continuously replicates and a **scaled-down copy of the web and app servers runs live** ready to scale out immediately on failover. Which DR pattern is this?
- A) Backup and Restore
- B) Pilot Light (app servers turned OFF)
- C) **Warm Standby**
- D) Multi-Site Active-Active

### Q35 [D2] [T2.1]
An Amazon SQS Standard queue feeds EC2 worker instances. Each job takes **3 minutes** to finish, but the queue uses the default **30-second Visibility Timeout**. As a result, multiple workers keep processing the exact same order repeatedly. How should the architect fix this immediately?
- A) Switch to an SQS FIFO queue while keeping Visibility Timeout at 30 seconds
- B) **Increase the SQS Visibility Timeout** to exceed the maximum job processing time (e.g., 5–6 minutes)
- C) Reduce SQS Message Retention Period to 60 seconds
- D) Enable SQS Short Polling

### Q36 [D2] [T2.1]
When a new PDF invoice lands in an S3 bucket, **three independent downstream microservices** (Billing, Archiving, and Analytics) must each receive a durable copy of the notification and retry independently if one microservice is temporarily down. Which architecture pattern solves this cleanly?
- A) Point S3 Event Notifications directly to a single SQS queue shared by all three services
- B) Use the **SNS + SQS Fan-Out Pattern**: publish S3 events to an **Amazon SNS topic** with **three separate Amazon SQS queues** subscribed (one per microservice)
- C) Invoke all three microservices synchronously from one Lambda function
- D) Use Amazon EFS as a message bus

### Q37 [D2] [T2.2]
An architect configures an EC2 Auto Scaling group behind an ALB. Newly launched EC2 instances need 4 minutes to run user-data bootstrapping scripts, but the ALB marks them unhealthy at 90 seconds and Auto Scaling terminates them in an endless loop. What is the simplest fix?
- A) Disable ELB health checks permanently
- B) **Increase the Auto Scaling Health Check Grace Period** (e.g., to 300+ seconds) so instances finish bootstrapping before health checks trigger replacement
- C) Switch from ALB to Gateway Load Balancer
- D) Enable Sticky Sessions on the ALB

### Q38 [D3] [T3.3]
A mobile gaming leaderboard uses **Amazon DynamoDB** and faces millions of repetitive read requests per second. Average read latency is 6 ms, but the team needs **sub-millisecond (microsecond) read latency WITHOUT rewriting application DynamoDB API calls**. Which caching service fits?
- A) Amazon ElastiCache for Memcached
- B) **Amazon DynamoDB Accelerator (DAX)** (DynamoDB API-compatible in-memory write-through cache)
- C) Amazon CloudFront
- D) Amazon RDS Proxy

### Q39 [D3] [T3.5]
A call center records multi-speaker support phone calls in S3 and must convert the audio into searchable text while **automatically labeling which speaker is talking (`Speaker 0`, `Speaker 1`)** in the output transcript. Which AWS AI service provides built-in speaker diarization?
- A) Amazon Polly
- B) **Amazon Transcribe** (with Speaker Identification / Diarization enabled)
- C) Amazon Comprehend
- D) Amazon Lex

### Q40 [D3] [T3.5]
A data engineering team drops daily nested JSON and CSV sales files into an S3 data lake. Analysts need to run ad-hoc SQL queries on the data using **Amazon Athena** without manually defining schemas or managing ETL servers. Which AWS Glue workflow automates schema discovery and Parquet conversion?
- A) Load all files into an EC2 MySQL instance manually
- B) Run an **AWS Glue Crawler** to infer schemas into the **AWS Glue Data Catalog**, and run serverless **AWS Glue ETL jobs** to convert raw files into compressed **Apache Parquet** for fast Athena queries
- C) Store raw JSON inside DynamoDB and scan the entire table
- D) Use AWS DMS to replicate S3 to S3

### Q41 [D3] [T3.5]
A media streaming platform ingests clickstream telemetry from millions of viewers and needs **near-real-time delivery (60-second buffering)** into Amazon S3 converted automatically to Apache Parquet with **ZERO consumer infrastructure to manage**. Which service meets this requirement?
- A) Amazon Kinesis Data Streams with custom EC2 KCL consumers
- B) **Amazon Data Firehose (Kinesis Data Firehose)** with built-in Parquet format conversion
- C) Amazon SQS Standard Queue
- D) AWS DataSync

### Q42 [D3] [T3.1]
A financial modeling cluster on Linux EC2 instances requires a **shared POSIX parallel file system** capable of **hundreds of GB/s throughput and sub-millisecond latency**, natively synchronized with an Amazon S3 data lake. Which storage service should the architect choose?
- A) Amazon EFS Standard
- B) **Amazon FSx for Lustre** (linked to the S3 bucket)
- C) Amazon FSx for Windows File Server
- D) Amazon EBS `st1`

### Q43 [D3] [T3.1]
An on-premises scientific agency in a remote mining region with **zero internet connectivity** collects **200 TB** of sensor data over several weeks and must move it to Amazon S3 with **minimal physical device shipments**. Which AWS Snow Family option is best?
- A) AWS Snowcone (8 TB usable per device — requires 25+ shipments)
- B) **AWS Snowball Edge Storage Optimized** (80 TB usable per device — only 3 devices needed)
- C) AWS Snowmobile (exabyte-scale 100 PB truck — overkill for 200 TB)
- D) AWS Direct Connect

### Q44 [D3] [T3.2]
An HPC computational fluid dynamics workload runs tightly coupled MPI jobs across 32 EC2 instances requiring **100 Gbps ultra-low-latency inter-node networking** inside a single Availability Zone. Which **TWO** EC2 features should be combined? *(Choose TWO)*
- A) **Cluster Placement Group**
- B) Spread Placement Group
- C) **Elastic Fabric Adapter (EFA)**
- D) AWS Global Accelerator
- E) EC2 T3 Burstable instances

### Q45 [D3] [T3.2]
A latency-sensitive Java microservice runs on **AWS Lambda** behind API Gateway. Most requests finish in 80 ms, but after periods of inactivity the first requests suffer **2.5-second cold starts** that violate SLA. How do you eliminate Lambda cold starts?
- A) Set Lambda Reserved Concurrency to 50
- B) Configure **Lambda Provisioned Concurrency** to keep pre-initialized execution environments warm
- C) Increase Lambda timeout to 15 minutes
- D) Place SQS in front of API Gateway

### Q46 [D3] [T3.3]
A reporting portal runs heavy analytical `SELECT` queries against an Amazon RDS for MySQL production database, causing CPU to hit 99% and slowing down customer checkout writes. How should the architect offload read traffic cleanly?
- A) Enable RDS Multi-AZ Deployment and point reports to the standby
- B) Create an **Amazon RDS Read Replica** and direct reporting queries to the Read Replica endpoint
- C) Upgrade the EBS volume from `gp3` to `sc1`
- D) Enable RDS Automated Backups

### Q47 [D3] [T3.3]
An engineering team needs an in-memory cache in front of RDS that supports **Multi-AZ automatic failover, data persistence snapshots, and Sorted Sets for real-time gaming leaderboards**. Which ElastiCache engine fits?
- A) Amazon ElastiCache for Memcached
- B) **Amazon ElastiCache for Redis** (or Valkey)
- C) Amazon DynamoDB DAX
- D) Amazon S3 Standard

### Q48 [D3] [T3.4]
A SaaS provider wants to expose its internal REST API privately to **40 enterprise customer VPCs** — many of which have **overlapping `10.0.0.0/16` CIDR blocks** — without exposing traffic to the public internet. Which AWS networking pattern works with overlapping CIDRs?
- A) VPC Peering to all 40 customer VPCs
- B) **AWS PrivateLink** (Network Load Balancer + VPC Endpoint Service, accessed via customer Interface VPC Endpoints)
- C) AWS Transit Gateway routing tables
- D) Public Internet Gateway with IP allowlists

### Q49 [D3] [T3.4]
An on-premises data center has a 10 Gbps **AWS Direct Connect** link to AWS. Corporate policy requires an **encrypted, low-cost failover backup path** that automatically takes over via BGP if the physical Direct Connect fiber is cut. What should the architect configure?
- A) Order a second Direct Connect line only
- B) Configure an **AWS Site-to-Site VPN** with BGP dynamic routing as a secondary failover path alongside Direct Connect
- C) Use AWS Client VPN on every server
- D) Enable S3 Transfer Acceleration

### Q50 [D3] [T3.1]
A media production team runs a legacy Windows application that requires a shared **SMB file system with Active Directory integration, NTFS ACLs, and Multi-AZ availability**. Which managed AWS file system meets every requirement?
- A) Amazon EFS
- B) **Amazon FSx for Windows File Server** (Multi-AZ)
- C) Amazon S3 File Gateway without AD
- D) Amazon EBS Multi-Attach `io2`

### Q51 [D3] [T3.2]
A Kubernetes DevOps team runs containerized services on Amazon EKS and wants **open-source PromQL metric scraping and rich Grafana dashboards** without operating or patching Prometheus or Grafana servers themselves. Which **TWO** AWS managed services should they use? *(Choose TWO)*
- A) **Amazon Managed Service for Prometheus (AMP)**
- B) **Amazon Managed Grafana (AMG)**
- C) AWS CloudTrail Lake
- D) Amazon Inspector
- E) AWS Config

### Q52 [D3] [T3.4]
A global e-commerce site serves personalized content from US and EU Regions. Users in Germany must legally be routed ONLY to EU servers due to data residency laws, while US/Canada users should be routed to whichever US Region has the fastest ping. Which two Route 53 routing policies apply?
- A) Weighted Routing for Germany and Simple Routing for US
- B) **Geolocation Routing** for country/legal residency compliance and **Latency-Based Routing** for lowest ping
- C) Multivalue Answer Routing for both
- D) Failover Routing for both

### Q53 [D4] [T4.2]
A CFO is concerned about rising cloud bills and overloaded workloads across **Amazon ECS services on EC2, standalone EC2 instances, EBS volumes, and AWS Lambda functions**. Which **free** AWS service uses machine learning to recommend exact rightsizing changes to cut cost and improve performance?
- A) AWS CloudTrail
- B) **AWS Compute Optimizer**
- C) AWS Artifact
- D) Amazon Inspector

### Q54 [D4] [T4.3]
A development team runs a resource-intensive integration test against an Amazon RDS for MySQL database for **48 hours once per month** — the database sits completely idle the other 28 days of the month. What is the **MOST cost-effective** way to run this monthly 48-hour test database?
- A) Leave a large Multi-AZ RDS instance running 24/7 with a 3-year Reserved Instance
- B) **Restore the RDS database from an automated/manual snapshot (or use Aurora Serverless v2)** only for the 48-hour test window, then snapshot and delete/pause it afterward
- C) Migrate the test database to Amazon Redshift Provisioned nodes
- D) Add two RDS Read Replicas permanently

### Q55 [D4] [T4.1]
An analytics bucket in Amazon S3 holds 120 TB of customer documents with **unknown, unpredictable access patterns** that change drastically from month to month. Leadership wants to minimize storage costs **without incurring retrieval fees or writing complex Lifecycle transition rules**. Which S3 storage class is ideal?
- A) Amazon S3 Standard-IA
- B) **Amazon S3 Intelligent-Tiering**
- C) Amazon S3 Glacier Flexible Retrieval
- D) Amazon S3 Glacier Deep Archive

### Q56 [D4] [T4.1]
A media pipeline generates derived thumbnail images stored in Amazon S3 that are **infrequently accessed** after 30 days and can be **easily recreated** from original master videos if an Availability Zone fails. What is the **MOST cost-effective** storage class with millisecond retrieval?
- A) Amazon S3 Standard
- B) Amazon S3 Standard-IA
- C) **Amazon S3 One Zone-IA** (20% cheaper than Standard-IA, millisecond access)
- D) Amazon S3 Glacier Deep Archive

### Q57 [D4] [T4.1]
A Linux web fleet shares 40 TB of user uploads on **Amazon EFS**. Monitoring reveals 85% of files are never accessed after 30 days. How can the architect cut EFS storage costs by up to 92% with **minimal operational effort**?
- A) Manually tar old files and upload them to S3 every night via cron
- B) Enable an **EFS Lifecycle Management policy** to automatically transition untouched files after 30 days to **EFS Infrequent Access (EFS-IA)**
- C) Migrate all shared Linux files onto single-AZ EBS `sc1` volumes
- D) Delete files older than 30 days

### Q58 [D4] [T4.2]
An **Amazon EMR** cluster processes 50 TB of nightly Apache Spark jobs. The jobs must never lose HDFS state or fail mid-run, yet management wants maximum EC2 compute savings. Which node purchasing mix follows AWS best practices?
- A) Run Primary, Core, and Task nodes 100% on EC2 Spot Instances
- B) Run **Primary and Core nodes on On-Demand / Reserved Instances** (preserving cluster stability and HDFS) and run **Task nodes on EC2 Spot Instances**
- C) Run all nodes on Dedicated Hosts
- D) Run Primary nodes on Spot and Task nodes on On-Demand

### Q59 [D4] [T4.2]
A stateless web application runs on an EC2 Auto Scaling group requiring a predictable baseline of 6 instances 24/7, plus unpredictable daytime traffic bursts up to 24 instances. What is the **MOST cost-effective** purchasing strategy that protects baseline availability?
- A) Run 100% On-Demand Instances
- B) Run 100% EC2 Spot Instances
- C) Use an Auto Scaling **Mixed Instances Policy** combining **Compute Savings Plans / Reserved Instances** for the 6-instance baseline with **diversified EC2 Spot Instances** for burst capacity
- D) Purchase 24 Dedicated Hosts for 3 years

### Q60 [D4] [T4.2]
A company commits to steady baseline compute usage across EC2, AWS Fargate, and AWS Lambda for 3 years, but plans to modernize from EC2 to Fargate and change instance families (`m6i` → `c7g` Graviton) next year. Which commitment gives up to 66% savings while preserving full flexibility across families, Regions, Fargate, and Lambda?
- A) Standard EC2 Reserved Instances
- B) **Compute Savings Plans**
- C) EC2 Instance Savings Plans
- D) Dedicated Instances

### Q61 [D4] [T4.4]
Private EC2 instances in a VPC upload and download 80 TB/month to Amazon S3. Currently all traffic routes through a **NAT Gateway**, resulting in over \$3,600/month in NAT Gateway data processing charges. How do you eliminate those NAT charges immediately at **zero hourly endpoint cost**?
- A) Deploy an Interface VPC Endpoint (PrivateLink) for S3
- B) Create a **Gateway VPC Endpoint for Amazon S3 (FREE)** and attach it to the private subnets' route tables
- C) Replace the NAT Gateway with a larger EC2 NAT Instance
- D) Enable CloudFront in front of S3

### Q62 [D4] [T4.4]
A research institute hosts a 500 TB public genomics dataset in Amazon S3. External researchers from other AWS accounts download petabytes monthly, driving massive S3 egress bills for the institute. How can the institute keep the data available while **shifting data transfer charges to the external downloaders**?
- A) Enable S3 Intelligent-Tiering
- B) Enable **S3 Requester Pays** on the bucket so downloading AWS accounts pay their own request and egress transfer fees
- C) Enable S3 Cross-Region Replication to every researcher
- D) Move the data to Amazon EFS

### Q63 [D4] [T4.1]
A company runs 150 legacy **`gp2` EBS volumes** where teams over-provisioned volume sizes solely to gain higher baseline IOPS. How can the architect cut EBS storage costs by ~20% and **decouple IOPS from volume size with zero downtime**?
- A) Migrate volumes online to **EBS `gp3`** using Elastic Volumes (3,000 baseline IOPS included, independently scalable up to 16,000 IOPS)
- B) Migrate all volumes to EBS `io2 Block Express`
- C) Migrate all volumes to EBS `sc1` Cold HDD
- D) Snapshot, terminate EC2 instances, and rebuild on Instance Store

### Q64 [D4] [T4.3]
A startup launches a brand-new serverless API backed by **Amazon DynamoDB**. Traffic is completely unpredictable — zero requests overnight and sudden 50x spikes when marketing emails go out. Which DynamoDB capacity mode minimizes cost and eliminates throttling without capacity planning?
- A) Provisioned Capacity with fixed 5,000 RCU/WCU
- B) **DynamoDB On-Demand Capacity Mode** (pay strictly per read/write request with instant scaling)
- C) 3-Year DynamoDB Reserved Capacity
- D) Migrate to Amazon Redshift

### Q65 [D4] [T4.2]
An engineering organization with 25 AWS accounts under AWS Organizations wants to **automatically detect unexpected daily spend spikes** (such as a runaway NAT Gateway or forgotten GPU cluster) using ML and immediately notify FinOps via SNS **without manually setting dozens of static thresholds**. Which AWS Cost Management feature solves this?
- A) AWS Cost and Usage Report (CUR) manual CSV exports
- B) **AWS Cost Anomaly Detection** (free ML anomaly monitors + SNS/email alerts)
- C) AWS Trusted Advisor Security checks
- D) AWS License Manager

---

## Answer Key & Rationales

- **Q1:** `C` | **Rationale:** Exact `Wr_V8vOcH2Y` Q237 pattern: an **Amazon Cognito User Pool Authorizer** natively validates Cognito JWTs directly on API Gateway REST APIs with zero custom code or proxy servers.
- **Q2:** `C` | **Rationale:** Exact `Wr_V8vOcH2Y` Q118 pattern: **SSE-KMS with a Customer Managed Key (CMK)** delivers envelope encryption, automatic annual key rotation, custom key access policies, and CloudTrail audit logs showing who used the key and when.
- **Q3:** `B` | **Rationale:** Exact `Wr_V8vOcH2Y` Q94+ pattern: **Amazon RDS Proxy** pools serverless connections AND automatically routes to the new writer during upgrades/failovers, cutting failover disruption by up to 66% without app code changes.
- **Q4:** `A, C` | **Rationale:** Exact `Wr_V8vOcH2Y` Parameter Store trap: reading an encrypted `SecureString` parameter requires **both** `ssm:GetParameter` (**A**) AND `kms:Decrypt` (**C**) on the KMS key that encrypted it.
- **Q5:** `B` | **Rationale:** Exact `Wr_V8vOcH2Y` WAF/Firewall Manager pattern: **AWS Firewall Manager** centrally configures, deploys, and enforces AWS WAF Web ACL rules across multiple Regions and AWS Organizations accounts with the least admin effort.
- **Q6:** `C` | **Rationale:** Exact `Wr_V8vOcH2Y` WAF+S3 pattern: **CloudFront OAC** + S3 bucket policy prevents users from bypassing CloudFront to hit S3 directly, ensuring 100% of traffic passes through **AWS WAF** on CloudFront.
- **Q7:** `B` | **Rationale:** Exact `Wr_V8vOcH2Y` AI/ML pattern: **Amazon Textract** extracts printed/handwritten text from scanned PDFs, and **Amazon Comprehend Medical** detects Protected Health Information (PHI) with minimal overhead.
- **Q8:** `C` | **Rationale:** Exact `Wr_V8vOcH2Y` Fraud pattern: **Amazon Fraud Detector** is a fully managed ML service purpose-built to detect fraudulent online registrations and payment transactions in real time.
- **Q9:** `A` | **Rationale:** Exact `Wr_V8vOcH2Y` Content Moderation pattern: **Amazon Rekognition** moderates inappropriate image/video content and natively integrates with **Amazon A2I (Augmented AI)** to send low-confidence predictions to human reviewers.
- **Q10:** `B` | **Rationale:** Exact `Wr_V8vOcH2Y` Object Lock pattern: **S3 Object Lock in Compliance Mode** prevents even the root user from deleting objects for 10 years, and **S3 Glacier Deep Archive** is the lowest-cost storage class for years 2–10.
- **Q11:** `B` | **Rationale:** Exact `Wr_V8vOcH2Y` cross-account S3 pattern: granting **cross-account IAM Role / bucket policy access** lets the external AWS account read directly via temporary STS credentials with zero duplication cost or leaked static keys.
- **Q12:** `B` | **Rationale:** Exact `Wr_V8vOcH2Y` Session Manager pattern: **AWS Systems Manager Session Manager** eliminates bastion hosts, inbound TCP port 22, and `.pem` SSH keys while logging every shell session to CloudWatch/S3.
- **Q13:** `B` | **Rationale:** Exact `Wr_V8vOcH2Y` TLS pattern: **AWS Certificate Manager (ACM)** provisions and automatically renews free public SSL/TLS certificates for ALB and CloudFront to encrypt data in transit.
- **Q14:** `C` | **Rationale:** Exact `Wr_V8vOcH2Y` Secrets vs Parameter Store pattern: **AWS Secrets Manager** natively supports automatic RDS password rotation and multi-Region secret replication (Parameter Store has no built-in RDS rotation).
- **Q15:** `B` | **Rationale:** **Service Control Policies (SCPs)** in AWS Organizations enforce hard region/service guardrails that restrict even member account root users.
- **Q16:** `B` | **Rationale:** **Network ACLs (NACLs)** operate at the subnet boundary and support explicit **DENY** rules (evaluated in ascending order); Security Groups are allow-only.
- **Q17:** `B` | **Rationale:** NAT Gateways only support IPv4; private **IPv6** subnets require an **Egress-Only Internet Gateway** for outbound-only internet access.
- **Q18:** `B` | **Rationale:** Exact `Wr_V8vOcH2Y` Backup pattern: **AWS Backup** provides scheduled cross-account and cross-Region DynamoDB backup plans plus immutable **AWS Backup Vault Lock**.
- **Q19:** `B` | **Rationale:** **AWS IAM Identity Center (AWS SSO)** is purpose-built for corporate workforce Single Sign-On across AWS Organizations accounts and SaaS apps (Cognito is for external app customers).
- **Q20:** `B` | **Rationale:** A public subnet requires a route `0.0.0.0/0 -> Internet Gateway (igw-...)` AND stateless NACLs must allow outbound ephemeral return ports (`1024–65535`) for HTTPS responses to return.
- **Q21:** `B` | **Rationale:** Exact `Wr_V8vOcH2Y` SQS decoupling pattern: **Amazon SQS** durably buffers burst jobs and **EC2 Auto Scaling on SQS Queue Depth** scales worker nodes dynamically to match backlog.
- **Q22:** `B` | **Rationale:** Exact `Wr_V8vOcH2Y` Step Functions pattern: **AWS Step Functions** visually orchestrates stateful multi-step serverless workflows with automatic retries, error handling, and Saga rollback patterns.
- **Q23:** `C` | **Rationale:** **Amazon MQ** runs managed Apache ActiveMQ and RabbitMQ so legacy JMS/AMQP/MQTT apps migrate without rewriting messaging code for SQS/SNS.
- **Q24:** `A` | **Rationale:** **Amazon AppFlow** provides serverless bidirectional data sync between SaaS apps (Salesforce, ServiceNow, SAP) and S3/Redshift with zero custom code.
- **Q25:** `B` | **Rationale:** **Amazon EventBridge** supports content-based JSON event filtering rules and cross-account / SaaS event bus routing.
- **Q26:** `B` | **Rationale:** Exact `Wr_V8vOcH2Y` Multiplayer UDP pattern: **AWS Global Accelerator** provides 2 static Anycast IPs and routes global **UDP/TCP** traffic over the AWS backbone to regional **Network Load Balancers (NLB)**.
- **Q27:** `B` | **Rationale:** Exact `Wr_V8vOcH2Y` CloudFront + Global Accelerator pattern: use **CloudFront** for cacheable HTTP static S3 assets and **Global Accelerator** for non-HTTP global TCP/UDP traffic.
- **Q28:** `B` | **Rationale:** Exact `Wr_V8vOcH2Y` EKS Anywhere pattern: **Amazon EKS Anywhere** deploys and operates AWS-supported Kubernetes clusters directly on existing on-premises VMware vSphere hardware (no Outposts rack purchase needed).
- **Q29:** `B` | **Rationale:** **VPC Peering is strictly non-transitive** (`A↔B` + `B↔C` never routes `A→C`). Use **AWS Transit Gateway** for hub-and-spoke transitive routing across many VPCs.
- **Q30:** `C` | **Rationale:** AWS reserves 5 IPs per subnet: `/24` = 251 usable, `/23` = 507 usable, **`/22` = 1,024 − 5 = 1,019 usable IPs** (smallest prefix >= 1,000).
- **Q31:** `B` | **Rationale:** **RDS Multi-AZ Deployment** replicates synchronously to a standby in another AZ for automatic failover (~60s) with `RPO = 0`.
- **Q32:** `B` | **Rationale:** **AWS X-Ray** traces requests end-to-end across Lambda, API Gateway, and DynamoDB to visualize service maps and pinpoint latency bottlenecks.
- **Q33:** `B` | **Rationale:** **S3 Cross-Region Replication (CRR)** requires **S3 Versioning** enabled on **both** the source and destination buckets.
- **Q34:** `C` | **Rationale:** **Warm Standby** runs a scaled-down live copy of the full stack in the DR Region for minute-level RTO (Pilot Light keeps app servers OFF).
- **Q35:** `B` | **Rationale:** If a job exceeds the default 30-second **SQS Visibility Timeout**, the message becomes visible again and another worker duplicates processing; raise Visibility Timeout above max job duration.
- **Q36:** `B` | **Rationale:** The **SNS + SQS Fan-Out Pattern** delivers an independent durable copy of every event to multiple downstream microservices with isolated retries and DLQs.
- **Q37:** `B` | **Rationale:** Raising the **Auto Scaling Health Check Grace Period** gives slow-booting instances enough time to finish user-data initialization before ELB health checks terminate them.
- **Q38:** `B` | **Rationale:** **DynamoDB Accelerator (DAX)** reduces DynamoDB read latency from milliseconds to microseconds with zero application code changes (API-compatible).
- **Q39:** `B` | **Rationale:** Exact `Wr_V8vOcH2Y` Transcribe pattern: **Amazon Transcribe** converts speech to text and supports **Speaker Diarization** to label individual speakers in multi-person calls.
- **Q40:** `B` | **Rationale:** **AWS Glue Crawlers** automatically populate the **Glue Data Catalog**, and **Glue ETL** converts raw JSON/CSV to compressed **Apache Parquet** for fast, low-cost Athena SQL queries.
- **Q41:** `B` | **Rationale:** **Amazon Data Firehose** buffers near-real-time streams into S3 and converts records to Parquet/ORC natively with zero consumer servers to manage.
- **Q42:** `B` | **Rationale:** **Amazon FSx for Lustre** delivers sub-ms, hundreds-of-GB/s POSIX parallel HPC file storage natively synced with Amazon S3.
- **Q43:** `B` | **Rationale:** Exact `Wr_V8vOcH2Y` 200 TB Mining Site pattern: **AWS Snowball Edge Storage Optimized** holds ~80 TB usable per device (only 3 devices for 200 TB, vs. 25+ Snowcones or an exabyte Snowmobile truck).
- **Q44:** `A, C` | **Rationale:** Combining a **Cluster Placement Group** (**A**) with **Elastic Fabric Adapter (EFA)** (**C**) provides OS-bypass ultra-low-latency inter-node HPC networking for tightly coupled MPI jobs.
- **Q45:** `B` | **Rationale:** **Lambda Provisioned Concurrency** keeps execution environments pre-initialized and warm to eliminate cold starts (Reserved Concurrency only caps max scale).
- **Q46:** `B` | **Rationale:** **RDS Read Replicas** offload heavy read queries from the primary writer (RDS Multi-AZ standbys cannot serve read traffic).
- **Q47:** `B` | **Rationale:** **ElastiCache for Redis** (or Valkey) provides Multi-AZ failover, persistence, and rich data structures like Sorted Sets for leaderboards (Memcached is volatile and multi-threaded only).
- **Q48:** `B` | **Rationale:** **AWS PrivateLink** (NLB + Endpoint Service) exposes services privately across VPCs even when customer VPCs have overlapping CIDRs (VPC Peering fails on overlapping CIDRs).
- **Q49:** `B` | **Rationale:** **AWS Site-to-Site VPN** with BGP failover provides a low-cost, encrypted backup path if the primary Direct Connect physical link drops.
- **Q50:** `B` | **Rationale:** **Amazon FSx for Windows File Server** delivers native Windows SMB, Active Directory integration, NTFS ACLs, and Multi-AZ HA.
- **Q51:** `A, B` | **Rationale:** **Amazon Managed Service for Prometheus (AMP)** (**A**) ingests PromQL container metrics and **Amazon Managed Grafana (AMG)** (**B**) visualizes dashboards serverlessly.
- **Q52:** `B` | **Rationale:** **Geolocation Routing** enforces country/legal residency rules, while **Latency-Based Routing** sends users to the AWS Region with the lowest network latency.
- **Q53:** `B` | **Rationale:** Exact `Wr_V8vOcH2Y` Q73 pattern: **AWS Compute Optimizer** is free and uses ML to recommend rightsizing for EC2, Auto Scaling, EBS, ECS on Fargate/EC2, and Lambda.
- **Q54:** `B` | **Rationale:** Exact `Wr_V8vOcH2Y` Q41 pattern: for a database used only 48 hours once a month, **restoring from a snapshot (or Aurora Serverless v2)** and tearing down after testing eliminates 93% of idle DB charges.
- **Q55:** `B` | **Rationale:** **S3 Intelligent-Tiering** automatically optimizes costs for unknown or changing access patterns with zero retrieval fees.
- **Q56:** `C` | **Rationale:** **S3 One Zone-IA** costs 20% less than Standard-IA with millisecond retrieval — ideal for infrequent, easily recreatable data like thumbnails.
- **Q57:** `B` | **Rationale:** **EFS Lifecycle Management** automatically transitions cold files into **EFS Infrequent Access (EFS-IA)**, cutting storage costs by up to 92% with zero app changes.
- **Q58:** `B` | **Rationale:** On **Amazon EMR**, keep Primary and Core nodes on On-Demand/RI to protect cluster stability and HDFS, and put only stateless **Task nodes** on Spot Instances.
- **Q59:** `C` | **Rationale:** An Auto Scaling **Mixed Instances Policy** combines Savings Plans/RIs for steady baseline availability with diversified Spot Instances for cheapest burst capacity.
- **Q60:** `B` | **Rationale:** **Compute Savings Plans** deliver up to 66% savings while automatically applying across EC2 families, sizes, OS, Regions, **AWS Fargate**, and **AWS Lambda**.
- **Q61:** `B` | **Rationale:** **Gateway VPC Endpoints for S3 (and DynamoDB)** are completely **FREE** (zero hourly or per-GB charges), immediately eliminating NAT Gateway processing bills.
- **Q62:** `B` | **Rationale:** **S3 Requester Pays** shifts request and egress data transfer charges from the bucket owner to the external AWS accounts downloading the dataset.
- **Q63:** `A` | **Rationale:** Migrating legacy `gp2` volumes online to **EBS `gp3`** saves ~20% per GB and decouples IOPS (3,000 free baseline, up to 16,000) and throughput from volume size with zero downtime.
- **Q64:** `B` | **Rationale:** **DynamoDB On-Demand Capacity Mode** bills strictly per request and scales instantly for unpredictable, spiky workloads with zero capacity planning.
- **Q65:** `B` | **Rationale:** **AWS Cost Anomaly Detection** uses ML to automatically spot unusual spend spikes across AWS Organizations and alert via SNS/email with no static thresholds.
