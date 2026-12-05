# AWS Certified Solutions Architect – Associate (SAA-C03) — Practice Exam 02

> **Focus:** Fresh multi-service SAA-C03 architecture scenarios covering edge cases, compliance, hybrid networking, data lakes, and cost optimization traps.  
> **Questions:** 65 | **Time Limit:** 130 Minutes | **Passing Score:** 720 / 1,000 (~72% / 47+ correct)  
> **Domain Distribution:** D1 Secure (20 Qs — 31%) | D2 Resilient (17 Qs — 26%) | D3 High-Performing (15 Qs — 23%) | D4 Cost-Optimized (13 Qs — 20%)

---

## Questions

### Q1 [D1]
A company runs a three-tier web application inside a VPC. EC2 instances in private subnets must connect to **Amazon DynamoDB** with zero internet exposure and **zero per-GB data processing fees**. Which VPC component should the architect deploy?
- A) NAT Gateway in every Availability Zone
- B) **Gateway VPC Endpoint** for Amazon DynamoDB
- C) Interface VPC Endpoint for Amazon DynamoDB
- D) Internet Gateway with a strict Security Group

### Q2 [D2]
A global retail company wants its e-commerce checkout API to remain **active-active across two AWS Regions** (`us-east-1` and `eu-west-1`) with near-zero RTO and RPO, serving live traffic simultaneously from both Regions. Which disaster recovery strategy is this?
- A) Backup and Restore
- B) Pilot Light
- C) Warm Standby
- D) **Multi-Site Active-Active**

### Q3 [D3]
A company runs a high-frequency financial trading application on EC2 that requires **OS-bypass, ultra-low-latency inter-node networking** for tightly coupled MPI/HPC jobs. Which network interface feature should be attached?
- A) Elastic IP
- B) **Elastic Fabric Adapter (EFA)**
- C) NAT Gateway
- D) AWS Global Accelerator

### Q4 [D1]
A company stores sensitive PII documents in Amazon S3 and wants to automatically discover if any S3 bucket contains unencrypted Social Security Numbers or becomes publicly accessible, sending findings to **AWS Security Hub**. Which service performs automated S3 PII discovery?
- A) Amazon Inspector
- B) **Amazon Macie**
- C) Amazon GuardDuty
- D) AWS Artifact

### Q5 [D2]
An application behind an Application Load Balancer occasionally experiences malformed HTTP requests, **SQL injection probes, and credential-stuffing bots** from specific countries. Which service should be associated directly with the ALB to block these attacks at Layer 7?
- A) AWS Shield Standard
- B) **AWS WAF**
- C) VPC Network ACLs
- D) Amazon GuardDuty

### Q6 [D4]
A company runs an internal reporting web app on EC2 that is only used by 20 finance analysts for **2 hours every Friday**. What is the MOST cost-effective compute redesign with the LEAST operational overhead?
- A) Purchase 1-year Standard Reserved Instances for the EC2 fleet
- B) Refactor the backend to **AWS Lambda + Amazon API Gateway** (serverless pay-per-request)
- C) Move the EC2 instances to Dedicated Hosts
- D) Enable EC2 Auto Scaling with a minimum of 2 instances

### Q7 [D3]
A company stores 100 TB of Parquet analytics data in Amazon S3 and wants a **centralized governance layer** to enforce column-level and row-level SQL permissions across Amazon Athena, Amazon Redshift Spectrum, and Amazon EMR without duplicating S3 buckets. Which AWS service provides fine-grained data lake permissions?
- A) AWS Glue DataBrew
- B) **AWS Lake Formation**
- C) Amazon QuickSight
- D) Amazon S3 Access Points alone

### Q8 [D1]
A company's security team requires that **every single AWS API call** across all 15 accounts in AWS Organizations be logged immutably into a centralized, dedicated Security Archive account's S3 bucket. What is the BEST way to configure this?
- A) Manually configure a separate trail in each account
- B) Create an **AWS Organizations Trail in AWS CloudTrail** from the management account delivering to the centralized S3 bucket
- C) Enable Amazon CloudWatch Logs on every EC2 instance
- D) Enable VPC Flow Logs in every subnet

### Q9 [D2]
A company hosts an application on EC2 instances across 2 AZs behind an ALB. The architect wants Route 53 to return **up to 8 healthy IP addresses randomly** to DNS clients while performing health checks on each endpoint. Which Route 53 routing policy fits?
- A) Simple routing
- B) **Multivalue Answer routing**
- C) Failover routing
- D) Geoproximity routing

### Q10 [D3]
A media production studio runs Linux rendering nodes on EC2 that need a shared POSIX file system across multiple AZs. Workloads experience unpredictable spikes in I/O throughput, and the team wants throughput to **scale automatically without provisioning capacity in advance**. Which Amazon EFS throughput mode fits BEST?
- A) Provisioned Throughput mode
- B) **Elastic Throughput mode**
- C) Bursting Throughput mode with fixed small storage
- D) Single-AZ EBS `gp3`

### Q11 [D4]
An enterprise has 500 TB of cold archival log data stored in Amazon S3 that is accessed once every few years for legal discovery, where a **12-to-48-hour retrieval time** is acceptable. Which S3 storage class minimizes monthly storage cost?
- A) S3 Standard-IA
- B) S3 Glacier Instant Retrieval
- C) S3 Glacier Flexible Retrieval
- D) **S3 Glacier Deep Archive**

### Q12 [D1]
A company wants to allow its **corporate Okta users** (employees) to sign in once and assume role-based permissions across 30 AWS accounts in AWS Organizations with zero IAM users created in individual accounts. Which service should they configure?
- A) Amazon Cognito User Pools
- B) **AWS IAM Identity Center (AWS Single Sign-On)**
- C) AWS Secrets Manager
- D) AWS Directory Service Simple AD

### Q13 [D2]
A company runs an on-premises VMware environment and wants continuous block-level replication into AWS so that in the event of a data center disaster, it can launch fully recovered EC2 instances in AWS within minutes using **automated disaster recovery orchestration**. Which AWS service is purpose-built for this?
- A) AWS Backup alone
- B) **AWS Elastic Disaster Recovery (AWS DRS)**
- C) AWS Snowball Edge
- D) AWS Migration Hub

### Q14 [D3]
A company runs an e-commerce search bar that must perform **full-text search, autocomplete, and faceted filtering** across 10 million product records with sub-second latency. Which managed AWS service is purpose-built for full-text search and log analytics?
- A) Amazon DynamoDB
- B) **Amazon OpenSearch Service**
- C) Amazon Redshift
- D) Amazon RDS

### Q15 [D4]
A company has 10 AWS accounts under AWS Organizations. One account purchased 20 Reserved Instances (`m6i.large`), but only uses 12 of them. Another member account runs 8 On-Demand `m6i.large` instances in the same Region. What happens by default with Consolidated Billing?
- A) The unused 8 RIs are wasted unless manually transferred
- B) **The unused RI discount automatically applies** to the 8 matching instances in the other member account
- C) Both accounts are billed at On-Demand rates
- D) AWS automatically converts the RIs to Spot Instances

### Q16 [D1]
A company runs an application on Amazon EC2 that accesses an encrypted Amazon EBS volume using a **Customer Managed Key (CMK) in AWS KMS**. The CISO wants automatic cryptographic key rotation every year without re-encrypting existing data manually. What should the architect enable?
- A) Create a new KMS key every year and copy all EBS snapshots manually
- B) Enable **Automatic Key Rotation** on the AWS KMS Customer Managed Key
- C) Migrate the key to AWS CloudHSM
- D) Switch to S3 SSE-C

### Q17 [D2]
A company runs a stateless container API on **Amazon ECS with AWS Fargate** behind an ALB. During flash sales, traffic jumps 10x in 2 minutes. How should the architect ensure the container tier scales automatically?
- A) Manually increase the ECS desired task count before sales
- B) Configure **ECS Service Auto Scaling** using a Target Tracking policy based on ALB RequestCountPerTarget or CPU utilization
- C) Add an EC2 Auto Scaling group for Fargate nodes
- D) Place Amazon SQS in front of the ALB

### Q18 [D3]
A company needs to migrate **30 TB of active NFS files** from an on-premises NAS to **Amazon EFS** over a 10 Gbps AWS Direct Connect link with automated incremental synchronization, encryption in transit, and data integrity verification. Which AWS service is purpose-built for automated online file transfer?
- A) AWS Snowball Edge
- B) **AWS DataSync**
- C) AWS Transfer Family
- D) Amazon S3 Transfer Acceleration

### Q19 [D4]
A company stores 50 TB of data in Amazon S3 with **unknown and constantly shifting access patterns**—some files are hot for 2 weeks, cold for 4 months, then suddenly hot again. The team wants automatic cost savings with **zero retrieval fees and minimal operational overhead**. Which S3 storage class fits BEST?
- A) S3 Standard-IA with manual Lifecycle rules
- B) **S3 Intelligent-Tiering**
- C) S3 One Zone-IA
- D) S3 Glacier Flexible Retrieval

### Q20 [D1]
A company's legacy partners require uploading nightly sales CSVs to Amazon S3 using the **SFTP protocol** without changing their existing SFTP client software. The company wants a fully managed, serverless SFTP endpoint backed directly by Amazon S3. Which service should they deploy?
- A) Self-managed OpenSSH server on Amazon EC2
- B) **AWS Transfer Family (SFTP)**
- C) AWS DataSync
- D) AWS Storage Gateway

### Q21 [D2]
An application runs on EC2 instances in private subnets across **3 Availability Zones**. Each AZ needs highly available outbound internet access to call external payment APIs so that the failure of a single AZ does **NOT** break outbound internet for the other two AZs. How should NAT Gateways be deployed?
- A) Deploy one NAT Gateway in AZ-1 and route all 3 AZs through it
- B) Deploy **one NAT Gateway in a public subnet in EACH of the 3 Availability Zones** with AZ-specific private route tables
- C) Deploy one NAT Instance on a `t3.micro` EC2
- D) Attach an Internet Gateway directly to the private subnets

### Q22 [D3]
A mobile application hits an **Amazon API Gateway** REST API backed by AWS Lambda to fetch public sports scores that only update every 60 seconds. During championship games, Lambda invocations skyrocket unnecessarily. How can the architect reduce Lambda load and latency with minimal code changes?
- A) Increase Lambda memory to 10 GB
- B) Enable **Amazon API Gateway caching** with a 60-second TTL
- C) Put an NLB in front of API Gateway
- D) Replace Lambda with an EC2 Dedicated Host

### Q23 [D4]
A company runs a batch ETL job on **Amazon EMR** that processes 20 TB of data nightly and can tolerate task-node interruptions without failing the job. How can the architect minimize EMR compute costs while keeping the cluster stable?
- A) Run Primary, Core, and Task nodes all on On-Demand Instances
- B) Run Primary and Core nodes on On-Demand/RIs and run **Task nodes on EC2 Spot Instances**
- C) Run the Primary node on a Spot Instance
- D) Move the EMR job to Amazon RDS

### Q24 [D1]
A healthcare startup must ensure that **no Amazon S3 bucket in the entire AWS account** can ever be accidentally configured as public—even if a developer attaches a public bucket policy or public ACL. What is the single MOST effective control?
- A) Configure an AWS Config rule to send an email alert after a bucket becomes public
- B) Enable **Amazon S3 Block Public Access at the AWS Account level**
- C) Enable Amazon Macie
- D) Enable S3 Object Lock

### Q25 [D2]
A web application stores user shopping-cart sessions in memory on individual EC2 instances behind an ALB. Whenever Auto Scaling terminates an instance, users lose their shopping carts. How should the architect make the web tier **stateless and resilient**?
- A) Enable ALB Sticky Sessions so users never leave their EC2 instance
- B) Externalize session state into **Amazon ElastiCache for Redis** or **Amazon DynamoDB**
- C) Store sessions on EC2 Instance Store volumes
- D) Disable Auto Scaling scale-in policies

### Q26 [D3]
A company needs a **serverless, zero-infrastructure** way to deploy a containerized Python web API directly from a GitHub repository or Amazon ECR image, with built-in HTTPS, load balancing, and automatic scaling—without configuring ECS task definitions or ALBs manually. Which service fits BEST?
- A) Amazon EKS
- B) **AWS App Runner**
- C) Amazon EC2
- D) AWS Batch

### Q27 [D4]
A company runs an **Amazon Redshift** data warehouse and has 10 years of historical cold sales data stored as Parquet files in Amazon S3. Analysts rarely query the 10-year archive, so loading it into Redshift local storage is too expensive. How can analysts run SQL joins across Redshift tables AND S3 archive files without loading S3 data into Redshift?
- A) Copy all 10 years of Parquet files into Redshift SSD storage
- B) Use **Amazon Redshift Spectrum** to query S3 data directly alongside Redshift tables
- C) Migrate Redshift to Amazon DynamoDB
- D) Move the S3 files to Amazon EBS `sc1`

### Q28 [D1]
A security team wants to ensure that **unencrypted EBS volumes** are automatically prevented from ever being created in a specific AWS Region across the account. What setting enforces this automatically?
- A) Enable **EBS Encryption by Default** at the Region level
- B) Manually check the encrypt box during each EC2 launch
- C) Enable Amazon Inspector
- D) Attach an IAM ReadOnly policy

### Q29 [D2]
A financial company runs a batch job on Amazon SQS where workers take **4 minutes** to process each message. However, messages are being processed twice because another worker picks up the same message after 30 seconds. Which SQS setting must be increased?
- A) Message Retention Period
- B) **Visibility Timeout** (increase to >4 minutes, e.g., 5–6 minutes)
- C) Delivery Delay
- D) Long Polling Wait Time

### Q30 [D3]
An IoT platform collects 1 million sensor readings per second (timestamped temperature and pressure metrics) and needs a **purpose-built, serverless time-series database** that automatically tiers recent data in memory and historical data in cost-effective magnetic storage. Which AWS database fits BEST?
- A) Amazon Neptune
- B) **Amazon Timestream**
- C) Amazon RDS for MySQL
- D) Amazon DocumentDB

### Q31 [D4]
A company uses Amazon SQS with short polling (`ReceiveMessageWaitTimeSeconds = 0`), resulting in millions of empty `ReceiveMessage` API responses and unnecessary SQS request charges. How can the architect reduce empty receives and cut SQS costs?
- A) Switch from Standard Queue to FIFO Queue
- B) Enable **SQS Long Polling** (set `ReceiveMessageWaitTimeSeconds` up to 20 seconds)
- C) Decrease Visibility Timeout to 1 second
- D) Replace SQS with Amazon Kinesis Data Streams

### Q32 [D1]
A company runs a public web application on Amazon CloudFront and wants to defend against **sophisticated, massive DDoS attacks** while getting **24/7 access to the AWS Shield Response Team (SRT)** and **DDoS cost protection** against scaling bills during an attack. Which service is required?
- A) AWS Shield Standard
- B) **AWS Shield Advanced**
- C) AWS WAF alone
- D) Amazon GuardDuty

### Q33 [D2]
A company needs to share an **Amazon VPC subnet** owned by a central Networking account with 10 application accounts in AWS Organizations so application teams can launch EC2 instances directly into the shared subnets without creating duplicate VPCs or paying cross-VPC data charges. Which service enables VPC subnet sharing?
- A) AWS Transit Gateway
- B) **AWS Resource Access Manager (AWS RAM)**
- C) AWS PrivateLink
- D) VPC Peering

### Q34 [D3]
A company has a MongoDB-compatible JSON document workload on-premises and wants to migrate to a **fully managed, highly available, MongoDB-compatible document database** on AWS with minimal code changes. Which service should they choose?
- A) Amazon Neptune
- B) **Amazon DocumentDB (with MongoDB compatibility)**
- C) Amazon RDS for Oracle
- D) Amazon Redshift

### Q35 [D4]
A company stores secondary, **easily recreatable** image thumbnails in Amazon S3 that are rarely accessed after creation. They want the **lowest cost** for infrequent-access storage with millisecond retrieval and accept single-AZ availability. Which S3 storage class fits BEST?
- A) S3 Standard
- B) S3 Standard-IA
- C) **S3 One Zone-IA**
- D) S3 Glacier Deep Archive

### Q36 [D1]
A developer needs to pass an AWS KMS-encrypted database connection string to an ECS Fargate task securely. What is the AWS best practice for injecting secrets into **Amazon ECS** tasks?
- A) Hardcode the plaintext password in the Dockerfile
- B) Store the secret in **AWS Secrets Manager** and reference it in the ECS Task Definition `secrets` field using an **ECS Task Execution IAM Role**
- C) Store the password in a public S3 bucket
- D) Pass the root user's access key as a container environment variable

### Q37 [D2]
An application running on Amazon EC2 needs to automatically recover if the **underlying physical host hardware fails** while preserving the same Instance ID, private IP address, Elastic IP, and EBS volumes. Which feature automates this?
- A) **Amazon CloudWatch Alarm with an EC2 Recover Action** (or Automatic Recovery)
- B) S3 Cross-Region Replication
- C) Route 53 Weighted Routing
- D) AWS CloudTrail

### Q38 [D3]
A global video platform runs on Amazon CloudFront and needs to perform **lightweight URL redirects and HTTP header rewrites** in under 1 millisecond at every CloudFront Edge Location at the lowest cost. Which edge compute feature fits BEST?
- A) AWS Lambda in `us-east-1`
- B) **CloudFront Functions**
- C) Amazon EC2 behind an NLB
- D) AWS Fargate

### Q39 [D4]
A company runs a 24/7 production web fleet across multiple EC2 instance families (`c6i`, `m6i`, `r6i`) and plans to migrate half of those workloads to **AWS Fargate** over the next 12 months. Which commitment model maximizes savings without locking them into specific EC2 families?
- A) Standard Reserved Instances
- B) **Compute Savings Plans**
- C) EC2 Instance Savings Plans
- D) On-Demand Capacity Reservations

### Q40 [D1]
A company wants to continuously audit its AWS resources and **automatically remediate** non-compliant configurations—for example, automatically revoking any Security Group rule that opens SSH port 22 to `0.0.0.0/0`. Which combination achieves automated remediation?
- A) AWS CloudTrail + Amazon SNS
- B) **AWS Config Rules + AWS Systems Manager (SSM) Automation Remediation**
- C) AWS Artifact + AWS Budgets
- D) Amazon Macie + Amazon S3

### Q41 [D2]
A company runs a legacy enterprise application that requires **multi-node active-active clustered block storage** where up to 16 Linux EC2 instances in the **same Availability Zone** attach to the same high-IOPS EBS volume simultaneously. Which EBS feature enables this?
- A) Amazon EFS
- B) **Amazon EBS Multi-Attach (on `io2` volumes)**
- C) EBS `gp3` snapshots
- D) EC2 Instance Store

### Q42 [D3]
A company wants to run **hundreds of thousands of parallel scientific batch computing jobs** using Docker containers on AWS without manually provisioning or scaling compute clusters, automatically selecting optimal EC2/Spot capacity for each job queue. Which service fits BEST?
- A) AWS Lambda
- B) **AWS Batch**
- C) Amazon Lightsail
- D) AWS Elastic Beanstalk

### Q43 [D4]
A company's architecture team wants an automated weekly report identifying **underutilized EC2 instances, idle EBS volumes, and over-provisioned Lambda memory** using machine learning analysis of CloudWatch metrics. Which free AWS service provides these rightsizing recommendations?
- A) AWS Pricing Calculator
- B) **AWS Compute Optimizer**
- C) AWS Billing Conductor
- D) AWS CloudFormation

### Q44 [D1]
A company requires that **all data stored in Amazon S3** be encrypted using keys generated and managed strictly by the **customer's own on-premises HSM**, passing the raw encryption key with every S3 PUT/GET API request so AWS never stores the key. Which S3 encryption method is this?
- A) SSE-S3
- B) SSE-KMS
- C) **SSE-C (Server-Side Encryption with Customer-Provided Keys)**
- D) Default S3 bucket encryption

### Q45 [D2]
A company runs an **Amazon DynamoDB** table and wants to automatically capture every item insert, update, and delete in near-real time to trigger an AWS Lambda function that updates an OpenSearch index. Which DynamoDB feature enables this event-driven pipeline?
- A) DynamoDB Accelerator (DAX)
- B) **DynamoDB Streams**
- C) DynamoDB On-Demand Backup
- D) DynamoDB Local Secondary Index

### Q46 [D3]
A company wants to query a 10 GB CSV file in Amazon S3 and retrieve **only the 2 columns and rows where `status = 'FAILED'`** to reduce network transfer and speed up processing by up to 400%. Which S3 feature filters object data at the storage layer?
- A) S3 Multipart Upload
- B) **Amazon S3 Select** (or Amazon Athena for multi-file SQL)
- C) S3 Transfer Acceleration
- D) S3 Byte-Range Fetch only

### Q47 [D4]
A company manages a centralized multi-account AWS environment and needs to enforce **tag compliance** and track exact monthly spend per project (`Project=Alpha`, `Project=Beta`) inside AWS Cost Explorer and CUR. Which **TWO** steps are required? *(Choose TWO)*
- A) Apply consistent key-value tags to AWS resources (enforced via AWS Organizations Tag Policies)
- B) **Activate the user-defined Cost Allocation Tags** in the Billing and Cost Management console
- C) Move all projects into a single VPC subnet
- D) Enable AWS Shield Advanced
- E) Convert all EC2 instances to Spot Instances

### Q48 [D1]
A security architect needs to grant an Amazon EC2 instance in Account A permission to read objects from an Amazon S3 bucket in **Account B** with the LEAST operational overhead. Which **TWO** policies must allow the access for cross-account S3 access to succeed? *(Choose TWO)*
- A) The **IAM Role policy attached to the EC2 instance in Account A**
- B) The **S3 Bucket Policy on the bucket in Account B**
- C) A VPC Network ACL in Account A
- D) An AWS Artifact agreement
- E) A Route 53 Hosted Zone policy

### Q49 [D2]
A global media company uses **AWS Global Accelerator** in front of ALBs in `us-east-1` and `eu-west-1`. If the `us-east-1` ALB fails its health check, how fast does Global Accelerator reroute traffic to `eu-west-1` without waiting for client DNS TTL caches to expire?
- A) Within 24 hours
- B) **Almost instantaneously (seconds)** via static Anycast IPs without relying on DNS TTL
- C) Only after manual Route 53 failover
- D) It cannot reroute across Regions

### Q50 [D3]
A gaming company needs a **simple, multi-threaded, volatile in-memory cache** to store temporary HTML fragments across horizontally sharded nodes with zero need for data persistence, snapshots, or Multi-AZ replication. Which ElastiCache engine fits BEST?
- A) Amazon ElastiCache for Redis
- B) **Amazon ElastiCache for Memcached**
- C) Amazon MemoryDB for Redis
- D) Amazon RDS

### Q51 [D4]
A company is building a **data lake** in Amazon S3 and wants to inspect storage growth, identify incomplete multipart uploads wasting money, and spot buckets without encryption across its entire AWS Organization from one dashboard. Which S3 feature provides organization-wide storage analytics?
- A) S3 Access Logs
- B) **Amazon S3 Storage Lens**
- C) S3 Transfer Acceleration
- D) S3 Event Notifications

### Q52 [D1]
A company runs an **AWS Lambda** function inside a private VPC subnet that needs to call an external HTTPS API on the internet. Currently, the Lambda function times out. What is the most likely missing VPC component?
- A) An Internet Gateway attached directly to the private subnet
- B) A **NAT Gateway** in a public subnet with a route (`0.0.0.0/0`) from the Lambda private subnet route table
- C) A Gateway VPC Endpoint for Lambda
- D) An Application Load Balancer

### Q53 [D2]
A company runs an application on EC2 Auto Scaling where newly launched instances require **3 minutes** to install agents and warm caches before they should receive live traffic from the ALB. Which Auto Scaling setting prevents premature health-check terminations during boot?
- A) Decrease the ALB health check interval to 5 seconds
- B) Configure the **Auto Scaling Health Check Grace Period** (and/or Lifecycle Hooks) to at least 180–240 seconds
- C) Switch to Scheduled Scaling
- D) Disable ELB health checks

### Q54 [D3]
A company needs to migrate an on-premises **NetApp ONTAP** storage cluster (supporting both NFS and SMB multiprotocol access, snapshots, and deduplication) to AWS without re-architecting applications. Which managed storage service fits BEST?
- A) Amazon EFS
- B) **Amazon FSx for NetApp ONTAP**
- C) Amazon EBS `gp3`
- D) Amazon S3 Standard

### Q55 [D4]
A company runs a steady 10-instance Linux web tier on EC2 and wants to **avoid paying Windows/SQL licensing fees** while lowering compute spend by moving from `m5.xlarge` (x86) to ARM-based instances. Which instance family should they evaluate?
- A) `m5a`
- B) **`m7g` / `m6g` (AWS Graviton)**
- C) `i3en`
- D) `p4d`

### Q56 [D1]
An auditor asks for proof that a company's **AWS KMS** keys and **CloudTrail** log files stored in Amazon S3 have **NOT been tampered with or modified** after delivery. Which CloudTrail feature provides cryptographic verification of log integrity?
- A) CloudTrail Insights
- B) **CloudTrail Log File Integrity Validation**
- C) CloudWatch Metric Filters
- D) S3 Transfer Acceleration

### Q57 [D2]
A company needs to shift traffic gradually between two geographic Regions while applying a **configurable geographic bias** (for example, expanding the `us-east-1` catchment area slightly into Canada without changing physical server locations). Which Route 53 routing policy supports bias values?
- A) Geolocation routing
- B) **Geoproximity routing**
- C) Latency routing
- D) Simple routing

### Q58 [D3]
An enterprise has a monolithic on-premises database that needs **continuous real-time streaming of row-level changes (CDC)** into an Amazon S3 data lake with minimal impact on the source database. Which AWS service supports Change Data Capture (CDC) replication to S3?
- A) AWS Snowball Edge
- B) **AWS Database Migration Service (AWS DMS)**
- C) AWS DataSync
- D) Amazon Athena

### Q59 [D4]
A company runs an Amazon S3 bucket containing millions of old temporary export files that are never needed after **14 days**. What is the MOST cost-effective, zero-maintenance way to delete them automatically?
- A) Run a daily EC2 cron script using `aws s3 rm`
- B) Configure an **S3 Lifecycle Expiration Rule** to automatically delete objects after 14 days
- C) Move them to S3 Glacier Deep Archive for 14 days
- D) Enable S3 Object Lock

### Q60 [D1]
A company has a strict requirement that **all outbound HTTPS traffic** from private EC2 instances to the internet must be filtered by **specific allowlisted FQDNs** (e.g., `*.github.com`, `*.pypi.org`) and all other domains blocked. Security Groups and NACLs only filter IPs/ports. Which AWS service filters outbound traffic by domain name?
- A) VPC Security Groups
- B) **AWS Network Firewall** (or Route 53 Resolver DNS Firewall)
- C) Network ACLs
- D) AWS Shield Standard

### Q61 [D2]
A company uses **AWS Backup** to manage backups across EBS, RDS, DynamoDB, and EFS. They want to ensure that backups in a secondary AWS Region **cannot be deleted by a ransomware attacker** even if the attacker compromises an admin account. Which AWS Backup feature provides WORM protection for backups?
- A) AWS Backup Audit Manager
- B) **AWS Backup Vault Lock (Compliance mode)**
- C) S3 Versioning alone
- D) EBS Snapshots Archive

### Q62 [D3]
A mobile app team wants a **fully managed GraphQL API** that aggregates data from DynamoDB, Aurora, and Lambda in a single request and supports **real-time WebSocket subscriptions and offline mobile data sync**. Which AWS service is purpose-built for this?
- A) Amazon API Gateway REST API
- B) **AWS AppSync**
- C) Amazon SQS
- D) Amazon EventBridge

### Q63 [D4]
A company's finance team notices unexpected monthly charges from **unattached Amazon EBS volumes and forgotten Elastic IP addresses** left behind after EC2 instances were terminated. Which AWS service flags idle/unassociated Elastic IPs and underutilized EBS volumes out of the box?
- A) **AWS Trusted Advisor** (Cost Optimization checks)
- B) AWS CloudTrail
- C) AWS Artifact
- D) Amazon GuardDuty

### Q64 [D1]
A company wants to deploy a **zero-trust, multi-account AWS landing zone** following AWS best practices with pre-configured Guardrails (SCPs + AWS Config rules), centralized CloudTrail/Config logging, IAM Identity Center, and an automated Account Factory. Which AWS service automates this entire setup?
- A) AWS CloudFormation manually per account
- B) **AWS Control Tower**
- C) AWS Service Catalog alone
- D) AWS Systems Manager

### Q65 [D2]
A company runs an Amazon RDS PostgreSQL database with **Multi-AZ enabled** AND **2 Read Replicas**. During a sudden Availability Zone outage affecting the primary instance, what happens automatically?
- A) All write traffic is routed to the two Read Replicas simultaneously
- B) **RDS automatically fails over to the synchronous Multi-AZ standby** and updates the primary DNS endpoint (typically in 60–120 seconds) with zero data loss
- C) The database stays offline until an administrator manually promotes a Read Replica
- D) RDS automatically migrates to Amazon DynamoDB

---

## Answer Key & Rationales

- **Q1:** `B` | **Rationale:** A **Gateway VPC Endpoint** for DynamoDB (and S3) is **100% FREE ($0)** and routes traffic privately without NAT Gateway fees.
- **Q2:** `D` | **Rationale:** **Multi-Site Active-Active** serves live production traffic simultaneously from two or more Regions for near-zero RTO and RPO.
- **Q3:** `B` | **Rationale:** **Elastic Fabric Adapter (EFA)** provides OS-bypass, ultra-low-latency inter-node networking for tightly coupled HPC/MPI clusters on EC2.
- **Q4:** `B` | **Rationale:** **Amazon Macie** uses ML to discover PII (SSNs, credit cards) and public exposure in Amazon S3 and sends findings to Security Hub.
- **Q5:** `B` | **Rationale:** **AWS WAF** attaches directly to an ALB (or CloudFront/API Gateway) to block Layer 7 SQLi, bots, and geo-restricted requests.
- **Q6:** `B` | **Rationale:** For an app used only 2 hours per week, **AWS Lambda + API Gateway** eliminates idle server costs completely.
- **Q7:** `B` | **Rationale:** **AWS Lake Formation** provides centralized table-, column-, and row-level security across S3 data lakes queried by Athena, Redshift, and EMR.
- **Q8:** `B` | **Rationale:** An **AWS Organizations Trail in CloudTrail** automatically logs API activity across all current and future member accounts into one centralized S3 bucket.
- **Q9:** `B` | **Rationale:** **Route 53 Multivalue Answer** returns up to 8 healthy IP records randomly with health checking enabled.
- **Q10:** `B` | **Rationale:** **EFS Elastic Throughput** automatically scales throughput up and down for unpredictable workloads without manual provisioning.
- **Q11:** `D` | **Rationale:** **S3 Glacier Deep Archive** is the lowest-cost storage tier in AWS for long-term archives where 12–48 hr retrieval is acceptable.
- **Q12:** `B` | **Rationale:** **AWS IAM Identity Center (AWS SSO)** federates corporate IdPs (like Okta/Entra ID) to provide role-based SSO across all AWS Organizations accounts.
- **Q13:** `B` | **Rationale:** **AWS Elastic Disaster Recovery (DRS)** continuously replicates on-premises/VMware servers at the block level for fast automated recovery in AWS.
- **Q14:** `B` | **Rationale:** **Amazon OpenSearch Service** is purpose-built for full-text search, autocomplete, faceted filtering, and log analytics.
- **Q15:** `B` | **Rationale:** Under AWS Organizations Consolidated Billing, **unused Reserved Instance (and Savings Plan) discounts automatically share** across member accounts in the same Region.
- **Q16:** `B` | **Rationale:** Enabling **Automatic Key Rotation** on a KMS Customer Managed Key rotates backing key material annually while retaining older versions to decrypt existing data.
- **Q17:** `B` | **Rationale:** **ECS Service Auto Scaling** with a Target Tracking policy automatically scales Fargate tasks based on ALB RequestCountPerTarget or CPU.
- **Q18:** `B` | **Rationale:** **AWS DataSync** automates fast, encrypted, verified online file transfers between on-premises NFS/SMB and EFS/S3/FSx.
- **Q19:** `B` | **Rationale:** **S3 Intelligent-Tiering** automatically optimizes costs for unknown/shifting access patterns with zero retrieval fees.
- **Q20:** `B` | **Rationale:** **AWS Transfer Family** provides fully managed, serverless SFTP, FTPS, and FTP endpoints backed directly by Amazon S3 or EFS.
- **Q21:** `B` | **Rationale:** NAT Gateways are AZ-scoped — for Multi-AZ high availability, deploy **one NAT Gateway per AZ** with AZ-local private route tables.
- **Q22:** `B` | **Rationale:** **API Gateway Caching** with a 60-second TTL serves repeated requests directly from cache, slashing Lambda invocations and latency.
- **Q23:** `B` | **Rationale:** On **Amazon EMR**, Primary and Core nodes hold cluster state/HDFS (use On-Demand/RIs), while **Task nodes** are pure compute ideal for **Spot Instances**.
- **Q24:** `B` | **Rationale:** **S3 Block Public Access at the Account level** overrides any public bucket policy or ACL across all current and future buckets.
- **Q25:** `B` | **Rationale:** Decoupling session state into **ElastiCache for Redis** or **DynamoDB** makes the EC2 web tier truly stateless and resilient to scale-in/failures.
- **Q26:** `B` | **Rationale:** **AWS App Runner** deploys containerized web apps directly from source/ECR with built-in HTTPS, load balancing, and auto scaling with zero infrastructure setup.
- **Q27:** `B` | **Rationale:** **Amazon Redshift Spectrum** runs SQL queries directly against exabytes of Parquet/CSV data in S3 alongside Redshift tables without loading it into Redshift.
- **Q28:** `A` | **Rationale:** Enabling **EBS Encryption by Default** at the Region level automatically encrypts every newly created EBS volume and snapshot.
- **Q29:** `B` | **Rationale:** Increasing the **SQS Visibility Timeout** beyond the 4-minute processing time prevents another worker from picking up the same in-flight message.
- **Q30:** `B` | **Rationale:** **Amazon Timestream** is a serverless time-series database built for millions of IoT/telemetry metrics per second with automatic memory/magnetic tiering.
- **Q31:** `B` | **Rationale:** **SQS Long Polling** (up to 20 seconds) waits for messages to arrive before returning, eliminating empty receives and cutting SQS costs.
- **Q32:** `B` | **Rationale:** **AWS Shield Advanced** adds 24/7 Shield Response Team (SRT) support and DDoS cost protection on top of Shield Standard.
- **Q33:** `B` | **Rationale:** **AWS Resource Access Manager (RAM)** securely shares VPC subnets, Transit Gateways, and Route 53 rules across accounts in AWS Organizations.
- **Q34:** `B` | **Rationale:** **Amazon DocumentDB** is a fully managed, highly available, MongoDB-compatible JSON document database.
- **Q35:** `C` | **Rationale:** **S3 One Zone-IA** is 20% cheaper than Standard-IA with millisecond retrieval, designed specifically for easily recreatable infrequent data.
- **Q36:** `B` | **Rationale:** Store DB passwords in **AWS Secrets Manager** and inject them securely via the ECS Task Definition `secrets` parameter using an **ECS Task Execution Role**.
- **Q37:** `A` | **Rationale:** **EC2 Automatic Recovery / CloudWatch Recover Alarm** migrates an EC2 instance off failed host hardware while preserving its Instance ID, IPs, and EBS volumes.
- **Q38:** `B` | **Rationale:** **CloudFront Functions** execute lightweight sub-millisecond JavaScript (URL redirects, header rewrites) at all Edge Locations at 1/6th the cost of Lambda@Edge.
- **Q39:** `B` | **Rationale:** **Compute Savings Plans** automatically apply discounts across EC2 instance families, Regions, **AWS Fargate**, and AWS Lambda.
- **Q40:** `B` | **Rationale:** **AWS Config Rules** detect non-compliant Security Groups and trigger **SSM Automation Remediation** to automatically revoke port 22.
- **Q41:** `B` | **Rationale:** **EBS Multi-Attach** (on `io2` volumes) allows up to 16 Nitro EC2 instances in the same AZ to attach to one shared block volume for clustered apps.
- **Q42:** `B` | **Rationale:** **AWS Batch** dynamically provisions and scales optimal EC2/Spot/Fargate compute for hundreds of thousands of parallel container batch jobs.
- **Q43:** `B` | **Rationale:** **AWS Compute Optimizer** uses ML on CloudWatch metrics to recommend rightsizing for EC2, EBS, ECS Fargate, and Lambda at no cost.
- **Q44:** `C` | **Rationale:** **SSE-C** lets customers manage keys completely outside AWS, passing the encryption key on every request so AWS never stores it.
- **Q45:** `B` | **Rationale:** **DynamoDB Streams** captures time-ordered item-level changes (inserts/updates/deletes) to trigger Lambda functions in near-real time.
- **Q46:** `B` | **Rationale:** **Amazon S3 Select** filters CSV/JSON/Parquet data at the S3 storage layer using SQL expressions, returning only matching rows/columns.
- **Q47:** `A, B` | **Rationale:** You must apply consistent resource tags (**A**) AND explicitly **activate user-defined Cost Allocation Tags** in the Billing Console (**B**).
- **Q48:** `A, B` | **Rationale:** Cross-account S3 access requires **BOTH** the IAM Role policy in Account A AND the S3 Bucket Policy in Account B to allow the action.
- **Q49:** `B` | **Rationale:** **AWS Global Accelerator** uses static Anycast IPs and health checks to reroute traffic across Regions in seconds without waiting for DNS TTLs.
- **Q50:** `B` | **Rationale:** **ElastiCache for Memcached** is a simple, multi-threaded, volatile in-memory cache with horizontal sharding and zero persistence overhead.
- **Q51:** `B` | **Rationale:** **Amazon S3 Storage Lens** gives organization-wide visibility into S3 usage, incomplete multipart uploads, and encryption metrics.
- **Q52:** `B` | **Rationale:** A Lambda function in a private VPC subnet needs a **NAT Gateway** in a public subnet (with a `0.0.0.0/0` route) to reach the public internet.
- **Q53:** `B` | **Rationale:** Setting the **Auto Scaling Health Check Grace Period** (e.g., 240s) prevents Auto Scaling from terminating instances while they are still booting/warming up.
- **Q54:** `B` | **Rationale:** **Amazon FSx for NetApp ONTAP** delivers native ONTAP multiprotocol (NFS/SMB/iSCSI), snapshots, and deduplication with zero app rewrites.
- **Q55:** `B` | **Rationale:** **`m7g` / `m6g` (AWS Graviton)** ARM instances deliver up to 40% better price-performance for Linux workloads.
- **Q56:** `B` | **Rationale:** **CloudTrail Log File Integrity Validation** uses SHA-256 digests and RSA digital signatures to prove logs were never altered after delivery.
- **Q57:** `B` | **Rationale:** **Route 53 Geoproximity routing** shifts geographic traffic boundaries using a configurable positive or negative **bias** value.
- **Q58:** `B` | **Rationale:** **AWS DMS** supports continuous **Change Data Capture (CDC)** replication from relational databases directly into Amazon S3 data lakes.
- **Q59:** `B` | **Rationale:** An **S3 Lifecycle Expiration Rule** automatically deletes expired objects after 14 days at zero operational cost.
- **Q60:** `B` | **Rationale:** **AWS Network Firewall** (and Route 53 Resolver DNS Firewall) supports stateful **FQDN/domain-name egress filtering**, unlike IP/port-only SGs and NACLs.
- **Q61:** `B` | **Rationale:** **AWS Backup Vault Lock (Compliance mode)** enforces WORM immutability on backups so ransomware or compromised admins cannot delete them.
- **Q62:** `B` | **Rationale:** **AWS AppSync** is AWS's fully managed serverless **GraphQL API** with real-time WebSocket subscriptions and offline sync.
- **Q63:** `A` | **Rationale:** **AWS Trusted Advisor** Cost Optimization checks automatically flag unassociated Elastic IPs, idle load balancers, and underutilized EBS/EC2 resources.
- **Q64:** `B` | **Rationale:** **AWS Control Tower** automates provisioning a secure multi-account landing zone with pre-configured guardrails, centralized logging, and Account Factory.
- **Q65:** `B` | **Rationale:** **RDS Multi-AZ** automatically fails over to the synchronous standby in another AZ (60–120s) and updates the DNS endpoint with zero data loss.
