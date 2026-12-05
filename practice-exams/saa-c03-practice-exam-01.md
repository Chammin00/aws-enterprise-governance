# AWS Certified Solutions Architect – Associate (SAA-C03) — Practice Exam 01

> **Source Alignment:** Incorporates core scenarios from the *SAA-C03 ONE SHOT Marathon* (`youtu.be/rbVhe5gJrZs`) + official AWS SAA-C03 Exam Guide.  
> **Questions:** 65 | **Time Limit:** 130 Minutes | **Passing Score:** 720 / 1,000 (~72% / 47+ correct)  
> **Domain Distribution:** D1 Secure (20 Qs — 31%) | D2 Resilient (17 Qs — 26%) | D3 High-Performing (15 Qs — 23%) | D4 Cost-Optimized (13 Qs — 20%)

---

## Questions

### Q1 [D2]
A solutions architect is designing a solution where users are automatically directed to a backup static error page if the primary website becomes unavailable. The primary website's DNS records are hosted in Amazon Route 53 and point to an Application Load Balancer (ALB). Which configuration meets these requirements while minimizing changes and infrastructure overhead?
- A) Configure Amazon CloudFront with a custom origin pointing to an EC2 instance running Apache
- B) Configure a Route 53 active-passive failover routing policy directing traffic to a static error page hosted in Amazon S3 when Route 53 health checks detect the ALB is unhealthy
- C) Configure a Route 53 latency-based routing policy pointing to an EC2 error server in another Region
- D) Configure a Route 53 active-active policy across the ALB and an Auto Scaling group of EC2 error servers

### Q2 [D3]
A solutions architect is designing a high-performance computing (HPC) workload on Amazon EC2. The EC2 instances must communicate frequently with each other and require ultra-low latency and high 10 Gbps+ network throughput. Which EC2 placement configuration meets this requirement?
- A) Launch the EC2 instances in a **Cluster placement group** within a single Availability Zone
- B) Launch the EC2 instances in a Spread placement group across multiple Availability Zones
- C) Launch the EC2 instances in a Partition placement group across two Regions
- D) Launch the EC2 instances in an Auto Scaling group spanning three Availability Zones

### Q3 [D3]
A company hosts a global web application where users across six continents upload and download unique media files up to several gigabytes in size. The team wants a cost-effective solution to minimize long-distance upload and download latency to Amazon S3. What should a solutions architect recommend?
- A) Enable **Amazon S3 Transfer Acceleration** on the S3 bucket
- B) Deploy Amazon EC2 instances in every AWS Region to proxy uploads to S3
- C) Use AWS Direct Connect from every customer location
- D) Enable S3 Cross-Region Replication (CRR) to five AWS Regions

### Q4 [D3]
A company is migrating an on-premises Windows file server farm that relies on SMB shares and Distributed File System Replication (DFSR) to keep files synchronized across sites. Which AWS managed storage service should replace the Windows file server farm with the LEAST operational overhead?
- A) Amazon EFS
- B) Amazon FSx for Windows File Server
- C) Amazon S3
- D) AWS Storage Gateway Volume Gateway

### Q5 [D2]
A legacy application processes data in two stages, where Stage 2 takes significantly longer than Stage 1. The company is rewriting the app as two microservices on Amazon ECS that must scale independently without dropping messages during traffic bursts. How should a solutions architect decouple the microservices?
- A) Write Stage 1 output to an Amazon S3 bucket and trigger Stage 2 on a nightly cron job
- B) Have Microservice 1 send messages to an **Amazon SQS queue** and have Microservice 2 poll and process messages from the queue
- C) Have Microservice 1 publish to Amazon SNS and have Microservice 2 pull from SNS
- D) Have Microservice 1 write directly to Microservice 2 over synchronous HTTP REST calls

### Q6 [D3]
A company captures clickstream data from multiple websites and previously loaded it nightly into Amazon Redshift. They want to move to **near-real-time** streaming ingestion and SQL analytics with **minimal operational overhead and lowest cost**. Which **TWO** AWS services should they combine? *(Choose TWO)*
- A) Amazon EC2 running self-managed Apache Kafka
- B) AWS Lambda polling Amazon S3 every minute
- C) Amazon Kinesis Data Streams with custom EC2 consumers
- D) **Amazon Data Firehose (Kinesis Data Firehose)**
- E) **Amazon Managed Service for Apache Flink (Kinesis Data Analytics)**

### Q7 [D2]
An application runs on Amazon EC2 instances behind an ALB in a Multi-AZ Auto Scaling group. On the **first day of every month at midnight**, a financial batch job runs and immediately spikes CPU to 100%, causing downtime before reactive scaling finishes. What should the solutions architect recommend?
- A) Place Amazon CloudFront in front of the ALB
- B) Configure an EC2 Auto Scaling **scheduled scaling policy** based on the monthly schedule
- C) Switch to a simple scaling policy with a 15-minute cooldown
- D) Move the EC2 instances into a single Availability Zone

### Q8 [D2]
A multi-tier news website runs on EC2 behind an ALB in an Auto Scaling group across multiple AZs and uses an **Amazon Aurora** database. The architect must make the site more resilient to sudden surges in **read requests** for articles. Which **TWO** changes should they implement? *(Choose TWO)*
- A) Add AWS Direct Connect
- B) Add **Amazon Aurora Read Replicas**
- C) Add AWS Shield Standard
- D) Place an **Amazon CloudFront distribution** in front of the ALB
- E) Move Aurora to a Single-AZ deployment

### Q9 [D3]
An application uses an Amazon Aurora Multi-AZ database. Performance metrics reveal that heavy **read queries** are causing high I/O and adding latency to **write requests** on the primary instance. What is the MOST economical way to separate reads from writes?
- A) Upgrade the primary DB instance to the largest memory-optimized class
- B) Create an **Aurora Read Replica** and update the application to send read queries to the reader endpoint
- C) Enable Multi-AZ standby read routing on the primary instance
- D) Migrate the database to Amazon Redshift

### Q10 [D2]
A recently acquired company must migrate **50 TB** of application data to AWS within 3 weeks. After migration, both the company and its parent company require **private, secure network connectivity with consistent throughput** from their on-premises data centers to AWS. Which combination meets both requirements?
- A) AWS Site-to-Site VPN for initial transfer and Amazon S3 Transfer Acceleration for ongoing access
- B) **AWS Snowball Edge** for the initial 50 TB transfer and **AWS Direct Connect** for ongoing private connectivity
- C) AWS DataSync over public internet for initial transfer and Internet Gateway for ongoing access
- D) AWS Storage Gateway for initial transfer and VPC Peering for ongoing connectivity

### Q11 [D1]
A company runs EC2 instances in **private subnets** that continuously read and write terabytes of objects in **Amazon S3**. Currently, traffic routes through a NAT Gateway, creating high per-GB processing fees. Security mandates that S3 traffic never traverse the public internet. What is the MOST cost-effective solution?
- A) Create an Interface VPC Endpoint for Amazon S3 in each subnet
- B) Create a **Gateway VPC Endpoint** for Amazon S3 and associate it with the private subnet route tables
- C) Attach Elastic IPs to the private EC2 instances
- D) Deploy a third-party NAT appliance on EC2

### Q12 [D1]
A media company hosts downloadable video courses in a private Amazon S3 bucket behind **Amazon CloudFront**. Users recently discovered the direct S3 bucket URLs and bypassed CloudFront paywalls. How should the architect restrict access so objects are ONLY accessible through CloudFront?
- A) Enable S3 Transfer Acceleration on the bucket
- B) Configure CloudFront **Origin Access Control (OAC)** and update the S3 bucket policy to allow access only from the CloudFront distribution
- C) Move the S3 bucket into a private VPC subnet
- D) Enable S3 Versioning and delete public ACLs only

### Q13 [D1]
An enterprise manages 40 AWS accounts in **AWS Organizations**. The security officer wants to ensure that **no IAM user or even the root user** in any member account can disable AWS CloudTrail or launch EC2 instances outside `us-east-1`. What should the architect implement?
- A) IAM Permission Boundaries on every IAM user
- B) **Service Control Policies (SCPs)** attached to the Organizational Units (OUs) with explicit `Deny` statements
- C) Amazon GuardDuty suppression rules
- D) VPC Network ACLs in every account

### Q14 [D1]
Security auditors found that engineers are using an SSH bastion host in a public subnet with shared `.pem` private keys to troubleshoot private EC2 instances. The CISO mandates **removing port 22, eliminating SSH keys, and logging every shell command** to CloudWatch Logs. Which solution meets these requirements with the LEAST operational overhead?
- A) Move the bastion host to a private subnet behind an NLB
- B) Use **AWS Systems Manager (SSM) Session Manager** with an IAM Instance Profile on the EC2 instances and decommission the bastion host
- C) Rotate the `.pem` keys weekly using AWS Secrets Manager
- D) Place AWS WAF in front of the bastion host

### Q15 [D1]
A financial services firm must store trade confirmation records in Amazon S3 for **7 years** under SEC Rule 17a-4 (WORM — Write-Once-Read-Many). **Not even the AWS account root user** may delete or overwrite any record before the 7-year period expires. Which S3 feature satisfies this?
- A) S3 Versioning with MFA Delete
- B) **S3 Object Lock in Compliance mode**
- C) S3 Object Lock in Governance mode
- D) S3 Glacier Vault with IAM Deny policy

### Q16 [D1]
A company needs to encrypt sensitive customer files at rest in Amazon S3 and must maintain a **complete audit trail in AWS CloudTrail** showing every time an encryption key is used, plus enforce separate IAM permissions for key administration vs. data access. Which S3 encryption option should be selected?
- A) SSE-S3 (Amazon S3-managed keys)
- B) **SSE-KMS with a Customer Managed Key (CMK)**
- C) Client-side encryption without KMS
- D) TLS 1.3 only

### Q17 [D2]
A trading platform requires a load balancer that handles **millions of TCP requests per second** with ultra-low latency and provides **static Elastic IP addresses** so external banking partners can allowlist the endpoints in their corporate firewalls. Which load balancer should be chosen?
- A) Application Load Balancer (ALB)
- B) **Network Load Balancer (NLB)**
- C) Gateway Load Balancer (GWLB)
- D) Classic Load Balancer

### Q18 [D2]
A microservices web application routes `/orders/*` to an ECS cluster, `/images/*` to a Lambda function, and `/admin/*` to an EC2 Auto Scaling group—all behind a single HTTPS domain. Which Elastic Load Balancer supports path-based Layer 7 routing?
- A) Network Load Balancer (NLB)
- B) **Application Load Balancer (ALB)**
- C) Gateway Load Balancer (GWLB)
- D) AWS Global Accelerator alone

### Q19 [D2]
A company runs a mission-critical application in `us-east-1` and requires a disaster recovery strategy in `us-west-2` with an **RTO of tens of minutes** and low ongoing cost. The core database must replicate continuously in `us-west-2`, while the EC2 application servers remain **stopped** until a disaster occurs. Which DR strategy is this?
- A) Backup and Restore
- B) **Pilot Light**
- C) Warm Standby
- D) Multi-Site Active-Active

### Q20 [D2]
A global e-commerce application requires an **RTO of under 5 minutes** in a secondary AWS Region. A **scaled-down, fully functional copy** of the web, app, and database tiers must run continuously in the DR Region and scale out rapidly during failover. Which DR strategy should the architect design?
- A) Backup and Restore
- B) Pilot Light
- C) **Warm Standby**
- D) Cold Standby

### Q21 [D3]
A mission-critical relational database hosted on Amazon EC2 requires **sub-millisecond latency, 80,000 sustained IOPS, and 99.999% volume durability**. Which Amazon EBS volume type meets these requirements?
- A) `gp3` (General Purpose SSD)
- B) **`io2` / `io2 Block Express` (Provisioned IOPS SSD)**
- C) `st1` (Throughput Optimized HDD)
- D) `sc1` (Cold HDD)

### Q22 [D3]
A big-data analytics cluster running Apache Kafka on Amazon EC2 processes large, frequent **sequential reads and writes** across 10 TB volumes and does NOT boot from these volumes. Which EBS volume type delivers the best throughput per dollar?
- A) `gp3`
- B) `io2`
- C) **`st1` (Throughput Optimized HDD)**
- D) `sc1` (Cold HDD)

### Q23 [D3]
A machine learning team runs a high-performance computing (HPC) training cluster on EC2 that needs **sub-millisecond latency and hundreds of GB/s throughput** from a POSIX-compliant parallel file system directly synchronized with training datasets in Amazon S3. Which service should they deploy?
- A) Amazon EFS
- B) **Amazon FSx for Lustre**
- C) Amazon FSx for Windows File Server
- D) AWS Storage Gateway

### Q24 [D3]
A serverless application uses **AWS Lambda** functions that experience sudden bursts of 5,000 concurrent executions, each querying an **Amazon RDS for PostgreSQL** database. During spikes, the database crashes with `"too many connections"` errors. What is the MOST effective architectural fix with the LEAST operational overhead?
- A) Increase the Lambda timeout to 15 minutes
- B) Deploy **Amazon RDS Proxy** between the Lambda functions and the RDS database to pool and share connections
- C) Switch the RDS instance to Multi-AZ
- D) Move the Lambda functions into a public subnet

### Q25 [D3]
An online gaming leaderboard backed by **Amazon DynamoDB** experiences heavy read spikes during tournaments and needs read latency reduced from **single-digit milliseconds down to microseconds** without rewriting DynamoDB API calls. Which service should be added?
- A) Amazon ElastiCache for Memcached
- B) **Amazon DynamoDB Accelerator (DAX)**
- C) Amazon CloudFront
- D) Amazon RDS Proxy

### Q26 [D3]
An e-commerce site uses an RDS PostgreSQL database and wants to offload repetitive product-catalog reads to an in-memory cache that supports **Multi-AZ automatic failover, data persistence, and sorted sets** for real-time top-seller leaderboards. Which caching engine fits BEST?
- A) Amazon ElastiCache for Memcached
- B) **Amazon ElastiCache for Redis**
- C) Amazon DAX
- D) Amazon S3

### Q27 [D1]
An enterprise has 35 VPCs across multiple accounts and an on-premises data center connected via AWS Direct Connect. Maintaining a full mesh of VPC Peering connections has become unmanageable because VPC Peering is non-transitive. Which service simplifies this into a **central hub-and-spoke network**?
- A) AWS Direct Connect Gateway alone
- B) **AWS Transit Gateway**
- C) AWS PrivateLink
- D) Amazon Route 53 Resolver

### Q28 [D1]
A company's private EC2 instances need to read secrets from **AWS Secrets Manager** and send messages to **Amazon SQS** without traversing the public internet or paying NAT Gateway data transfer fees. Which VPC feature enables private access to these two services?
- A) Gateway VPC Endpoints
- B) **Interface VPC Endpoints (AWS PrivateLink)**
- C) Internet Gateway
- D) VPC Peering

### Q29 [D2]
An order-processing workflow must guarantee that every payment message is processed **exactly once and in strict chronological order**. Which messaging service configuration satisfies this requirement?
- A) Amazon SQS Standard Queue
- B) **Amazon SQS FIFO Queue**
- C) Amazon SNS Standard Topic
- D) Amazon EventBridge

### Q30 [D2]
An application publishes a single `OrderCreated` event that must trigger **three independent downstream microservices** (Billing, Shipping, and Fraud Detection) simultaneously, where each service scales at its own pace and retries failed messages without losing data. Which pattern is BEST?
- A) Single Amazon SQS queue polled by all three services
- B) **SNS + SQS Fan-Out** (publish to an SNS topic subscribed by three separate SQS queues)
- C) Synchronous REST calls from Order service to all three services
- D) Amazon S3 Event Notification to one Lambda function

### Q31 [D2]
A media streaming platform has strict regional licensing laws: users in Germany must be routed ONLY to servers in `eu-central-1`, while users in the US must be routed to `us-east-1`. Which **Amazon Route 53** routing policy enforces country-based routing?
- A) Latency-based routing
- B) **Geolocation routing**
- C) Weighted routing
- D) Failover routing

### Q32 [D2]
A global SaaS company runs identical application stacks in `us-east-1`, `eu-west-1`, and `ap-southeast-1`. They want Route 53 to automatically send every user to whichever Region delivers the **fastest round-trip network response**. Which Route 53 policy should they configure?
- A) Geolocation routing
- B) **Latency-based routing**
- C) Simple routing
- D) Multivalue answer routing

### Q33 [D4]
A startup launches a new mobile game backed by **Amazon DynamoDB**. Traffic is completely unpredictable—quiet overnight and spiking 50x when influencers stream the game. Which DynamoDB capacity mode minimizes cost and eliminates manual capacity planning?
- A) Provisioned capacity with fixed RCUs/WCUs
- B) **DynamoDB On-Demand capacity mode**
- C) DynamoDB Reserved Capacity (3-year)
- D) Migrating to Amazon RDS Multi-AZ

### Q34 [D4]
A company runs a development and reporting **Amazon Aurora** database that is heavily used from 9 AM to 5 PM on weekdays and completely idle nights and weekends. Which option minimizes database costs with the LEAST operational overhead?
- A) Aurora Provisioned with 3-year Reserved Instances
- B) **Amazon Aurora Serverless v2**
- C) Self-managed PostgreSQL on EC2 Dedicated Hosts
- D) Amazon Redshift RA3 multi-node cluster

### Q35 [D4]
A company stores 500 TB of user-uploaded files on **Amazon EFS**. Analytics show that 85% of files are never accessed after 30 days, though they must remain instantly accessible via the same POSIX file path. How can the architect cut EFS storage costs by up to 92% with zero application changes?
- A) Copy old files manually to S3 Glacier Deep Archive
- B) Enable an **EFS Lifecycle Policy to transition files to EFS Infrequent Access (EFS-IA)** after 30 days
- C) Migrate EFS to Amazon EBS `io2`
- D) Switch EFS to Provisioned Throughput mode

### Q36 [D4]
A company runs a fleet of 200 legacy Amazon EBS `gp2` volumes. The architect wants to reduce per-GB storage cost by ~20% AND independently provision 5,000 IOPS without over-provisioning volume size. What should they do?
- A) Migrate the volumes to **Amazon EBS `gp3`** using Elastic Volumes (zero downtime)
- B) Migrate the volumes to Amazon EBS `io2`
- C) Migrate the volumes to Amazon EBS `st1`
- D) Move the data to EC2 Instance Store

### Q37 [D4]
A stateless image-processing fleet runs on Amazon EC2 Auto Scaling. The company needs a guaranteed baseline of 4 instances 24/7, while burst capacity up to 40 instances can tolerate interruptions. What is the MOST cost-effective Auto Scaling configuration?
- A) Run all 40 instances as On-Demand
- B) Use an **Auto Scaling Mixed Instances Policy** (4 On-Demand/RI baseline + diversified **EC2 Spot Instances** for burst capacity)
- C) Run all 40 instances on Dedicated Hosts
- D) Purchase 40 Standard Reserved Instances for 3 years

### Q38 [D1]
A web application needs to allow authenticated mobile users to upload large profile videos directly to a **private Amazon S3 bucket** for 10 minutes without exposing AWS credentials or making the bucket public. What should the architect implement?
- A) Embed an IAM user's access key in the mobile app
- B) Have the backend generate an **Amazon S3 Presigned URL** valid for 10 minutes
- C) Enable S3 Static Website Hosting
- D) Create a public S3 bucket policy

### Q39 [D1]
A security architect needs to ensure that an Amazon RDS database in a private subnet ONLY accepts PostgreSQL port 5432 connections originating from EC2 instances in the Web Tier Auto Scaling group (whose IP addresses change constantly). What is the BEST Security Group rule?
- A) Allow inbound port 5432 from `0.0.0.0/0`
- B) Allow inbound port 5432 from the **Web Tier Security Group ID**
- C) Allow inbound port 5432 from the VPC CIDR block
- D) Configure a Network ACL allowing all ephemeral ports only

### Q40 [D1]
A company must inspect all inbound and outbound VPC traffic through a fleet of **third-party Palo Alto virtual firewall appliances** in a transparent bump-in-the-wire architecture with automatic horizontal scaling. Which AWS load balancer is purpose-built for this?
- A) Application Load Balancer (ALB)
- B) Network Load Balancer (NLB)
- C) **Gateway Load Balancer (GWLB)**
- D) AWS WAF

### Q41 [D2]
An application uses Amazon SQS to process customer invoices. Occasionally, a corrupted message fails processing repeatedly and blocks worker threads. How should the architect isolate failed messages after 3 attempts for developer investigation?
- A) Reduce the queue retention period to 1 minute
- B) Configure an **SQS Dead-Letter Queue (DLQ)** with `maxReceiveCount` set to 3
- C) Switch from SQS to Amazon SNS
- D) Disable Visibility Timeout

### Q42 [D2]
A global banking application requires **active-active multi-Region writes and reads** with sub-second cross-Region replication for its NoSQL user-profile store. Which AWS database feature provides this natively?
- A) Amazon RDS Read Replicas
- B) **Amazon DynamoDB Global Tables**
- C) Amazon ElastiCache for Memcached
- D) Amazon EBS Multi-Attach

### Q43 [D2]
A company runs an **Amazon RDS for MySQL** database in `us-east-1` and wants automatic failover to a synchronous standby in another Availability Zone if the primary AZ loses power—with zero data loss (RPO = 0) and automatic DNS endpoint update. What should they enable?
- A) RDS Read Replicas
- B) **RDS Multi-AZ deployment**
- C) Automated daily snapshots to S3
- D) AWS Database Migration Service (DMS)

### Q44 [D3]
A financial company runs a low-latency **AWS Lambda** API written in Java. Users complain about occasional 3-second delays on the first request after idle periods (cold starts). How can the architect eliminate cold-start latency?
- A) Decrease Lambda memory to 128 MB
- B) Enable **Lambda Provisioned Concurrency**
- C) Move Lambda into a VPC with a NAT Gateway
- D) Increase the Lambda timeout to 15 minutes

### Q45 [D3]
A distributed Apache Cassandra database cluster runs on 24 Amazon EC2 instances in a single Region. The architect wants to minimize the risk of correlated rack hardware failures while allowing Cassandra to remain **topology-aware** of hardware groupings. Which EC2 Placement Group should be used?
- A) Cluster placement group
- B) Spread placement group
- C) **Partition placement group**
- D) Dedicated Host group

### Q46 [D3]
A critical high-availability application runs on **5 Amazon EC2 instances** in a single Availability Zone. Every single instance must reside on **strictly separate physical hardware racks** to minimize simultaneous failures. Which placement group fits BEST?
- A) Cluster placement group
- B) **Spread placement group**
- C) Partition placement group
- D) Auto Scaling default placement

### Q47 [D4]
A research university publishes a 200 TB public genomics dataset in Amazon S3. External researchers from other AWS accounts download terabytes daily, driving up the university's outbound data transfer bill. How can the university keep the dataset in S3 while shifting download costs to the researchers?
- A) Move the bucket to S3 Glacier Deep Archive
- B) Enable **S3 Requester Pays** on the bucket
- C) Enable S3 Transfer Acceleration
- D) Add a Gateway VPC Endpoint

### Q48 [D4]
A company serves millions of static product images daily from Amazon S3 directly to global users over the public internet, resulting in high S3 GET request and internet egress charges. What architecture reduces outbound data transfer costs AND improves page load speed?
- A) Place **Amazon CloudFront** in front of Amazon S3 (S3-to-CloudFront transfer is free, and CloudFront caches assets at Edge Locations)
- B) Replicate the S3 bucket to 6 AWS Regions
- C) Move the images to Amazon EFS
- D) Put an Application Load Balancer in front of S3

### Q49 [D1]
A SaaS company needs to grant an external auditing partner **read-only access** to specific resources in its AWS account without creating long-term IAM users or sharing static access keys. What is the AWS security best practice?
- A) Create an IAM user for the partner and email the access keys
- B) Create a **cross-account IAM Role** with a trust policy (and External ID) that the partner assumes via **AWS STS `AssumeRole`**
- C) Share the AWS root account credentials temporarily
- D) Make the S3 buckets publicly readable for 24 hours

### Q50 [D1]
A company wants to store application configuration strings (non-sensitive URLs and feature flags) at **no cost**, while storing RDS database passwords with **automatic 30-day rotation**. Which **TWO** services should they use? *(Choose TWO)*
- A) **AWS Systems Manager Parameter Store (Standard tier)** for free config strings
- B) **AWS Secrets Manager** for auto-rotated DB passwords
- C) AWS KMS for storing plaintext config strings
- D) AWS Artifact for DB passwords
- E) Amazon S3 public bucket for feature flags

### Q51 [D1]
A regulated healthcare company requires an S3 bucket to automatically replicate newly uploaded patient files to a **different AWS Region AND a different AWS account** for compliance isolation. What prerequisite must be enabled on **both** the source and destination S3 buckets?
- A) S3 Transfer Acceleration
- B) **S3 Versioning**
- C) S3 Static Website Hosting
- D) S3 Intelligent-Tiering

### Q52 [D2]
A company runs a global application on **Amazon Aurora** in `us-east-1` and needs disaster recovery in `eu-west-1` with **RPO under 1 second and RTO under 1 minute**, plus low-latency local reads for European users. Which feature meets these requirements?
- A) Standard RDS daily snapshots copied to `eu-west-1`
- B) **Amazon Aurora Global Database**
- C) RDS Multi-AZ in `us-east-1`
- D) AWS DMS continuous replication to EC2

### Q53 [D2]
A DevOps team wants to roll out a new version (v2) of a web application by sending **10% of user traffic to v2 and 90% to v1** via DNS before shifting 100% over. Which Route 53 routing policy supports percentage-based canary testing?
- A) Failover routing
- B) **Weighted routing**
- C) Latency routing
- D) Geolocation routing

### Q54 [D3]
A company needs to upload 50 GB video archive files from an application into Amazon S3 as quickly and reliably as possible, with the ability to resume individual failed parts rather than restarting the entire 50 GB upload. Which S3 capability should the developers implement?
- A) S3 Single-PUT upload
- B) **S3 Multipart Upload**
- C) S3 Lifecycle Policy
- D) S3 Select

### Q55 [D4]
A company migrates its Linux containerized microservices on Amazon ECS and its AWS Lambda functions from x86 processors to **AWS Graviton (ARM)** processors. What is the PRIMARY architectural benefit?
- A) Up to 40% better **price-performance** and lower energy/carbon footprint
- B) Automatic Multi-Region Active-Active failover
- C) Elimination of IAM Roles
- D) Free outbound internet data transfer

### Q56 [D1]
An enterprise has 25 AWS accounts in AWS Organizations and wants to centrally deploy and automatically enforce **AWS WAF web ACLs and AWS Shield Advanced** protections across all existing and newly created accounts. Which service automates this?
- A) AWS Security Hub
- B) **AWS Firewall Manager**
- C) AWS Config alone
- D) Amazon GuardDuty

### Q57 [D1]
A company wants to delegate IAM user and role creation to its application development teams, **while guaranteeing** that developers can NEVER grant any newly created role permissions to delete CloudTrail or modify VPCs—even if they attach `AdministratorAccess`. What IAM feature enforces this ceiling?
- A) IAM Groups
- B) **IAM Permission Boundaries**
- C) Amazon Cognito
- D) AWS Artifact

### Q58 [D2]
An event-driven architecture must coordinate a 6-step order fulfillment workflow—including parallel inventory checks, retries with exponential backoff, and a human approval pause lasting 48 hours—without writing custom state-tracking code. Which AWS service should orchestrate this?
- A) Amazon SQS
- B) **AWS Step Functions**
- C) Amazon SNS
- D) Amazon EventBridge alone

### Q59 [D4]
A company has a high-throughput analytics cluster where 12 chatty EC2 worker nodes exchange **50 TB of intermediate shuffle data per day** between nodes. To **minimize inter-node data transfer costs**, how should the architect place these temporary analytics nodes?
- A) Spread them across 3 Availability Zones
- B) Place them inside the **same Availability Zone** (eliminates cross-AZ data transfer fees)
- C) Spread them across 2 AWS Regions
- D) Route traffic between nodes through a NAT Gateway

### Q60 [D3]
An enterprise runs an application on Amazon EC2 that connects to an on-premises Oracle database over **AWS Direct Connect**. Because Direct Connect is a single physical fiber circuit, the architect must add an **encrypted, low-cost backup failover path** in case the Direct Connect fiber is cut. What should they configure?
- A) A second Internet Gateway
- B) An **AWS Site-to-Site VPN** backup connection over the public internet with BGP failover
- C) Amazon CloudFront
- D) An Interface VPC Endpoint

### Q61 [D4]
A company stores petabytes of historical logs in Amazon S3. Logs are accessed frequently for the first 30 days, occasionally for days 31–90, and must be retained for 7 years at the **lowest possible cost** before automatic deletion. Which S3 feature automates this entire cost-saving schedule?
- A) S3 Cross-Region Replication
- B) **S3 Lifecycle Policies** (Standard → Standard-IA at 30d → Glacier Deep Archive at 90d → Expire at 7y)
- C) S3 Transfer Acceleration
- D) S3 Versioning

### Q62 [D1]
A company's security team wants stateful, deep Layer 3–7 **intrusion prevention (IPS) and domain-name egress filtering** directly inside its Amazon VPC without managing third-party firewall EC2 appliances. Which AWS-managed service provides this?
- A) Network ACLs
- B) Security Groups
- C) **AWS Network Firewall**
- D) AWS Shield Standard

### Q63 [D2]
A company wants to trigger automated workflows whenever **third-party SaaS partner events** (from Zendesk and Datadog) or AWS EC2 state changes occur, routing matching JSON event patterns to Lambda and Step Functions. Which service should they use?
- A) Amazon SQS
- B) **Amazon EventBridge**
- C) Amazon SES
- D) Amazon Kinesis Data Firehose

### Q64 [D4]
A company has predictable 24/7 steady-state workloads running strictly on `m6i.xlarge` EC2 instances in `us-east-1` for the next 3 years and wants the **deepest possible Savings Plan discount** (up to 72%) while keeping the ability to change instance sizes within the `m6i` family in `us-east-1`. Which plan fits BEST?
- A) Compute Savings Plan (up to 66%)
- B) **EC2 Instance Savings Plan** (up to 72%, locked to family & Region)
- C) On-Demand Instances
- D) Dedicated Hosts

### Q65 [D1]
An enterprise runs a private SaaS API in VPC A and wants to expose it privately to 50 external customer VPCs **without overlapping CIDR conflicts, without VPC Peering, and without exposing the API to the public internet**. Which AWS architecture enables this?
- A) VPC Peering to all 50 customer VPCs
- B) **AWS PrivateLink** (Network Load Balancer in VPC A exposed as an Endpoint Service to Interface Endpoints in customer VPCs)
- C) Public Application Load Balancer with AWS WAF
- D) AWS Direct Connect to every customer

---

## Answer Key & Rationales

- **Q1:** `B` | **Rationale:** Route 53 **active-passive failover** with a health check on the ALB automatically serves a zero-maintenance static error page from **Amazon S3** if the primary ALB fails.
- **Q2:** `A` | **Rationale:** **Cluster placement groups** pack EC2 instances close together in a single AZ for 10 Gbps+ ultra-low-latency HPC networking.
- **Q3:** `A` | **Rationale:** **S3 Transfer Acceleration** routes global uploads/downloads through the nearest CloudFront Edge Location over the AWS backbone to S3.
- **Q4:** `B` | **Rationale:** **Amazon FSx for Windows File Server** is fully managed native Windows SMB storage with Active Directory and **DFSR** support.
- **Q5:** `B` | **Rationale:** **Amazon SQS** decouples microservices with a durable pull-based queue so Microservice 1 and 2 scale independently with zero dropped messages.
- **Q6:** `D, E` | **Rationale:** **Data Firehose** delivers near-real-time streams with zero management (cheaper/simpler than Kinesis Data Streams), paired with **Managed Flink / Kinesis Data Analytics** for streaming SQL.
- **Q7:** `B` | **Rationale:** Because the spike happens on a **known, predictable monthly schedule**, an EC2 Auto Scaling **scheduled scaling policy** pre-scales capacity before midnight.
- **Q8:** `B, D` | **Rationale:** **Aurora Read Replicas** offload database read traffic (and provide failover), while **CloudFront** caches news articles at Edge Locations in front of the ALB.
- **Q9:** `B` | **Rationale:** Whenever reads cause high I/O and slow down writes on RDS/Aurora, offload reads to a **Read Replica** via the reader endpoint. (Multi-AZ standby cannot serve reads.)
- **Q10:** `B` | **Rationale:** **Snowball Edge** handles offline 50 TB initial migration quickly; **AWS Direct Connect** provides private, consistent-throughput ongoing connectivity.
- **Q11:** `B` | **Rationale:** A **Gateway VPC Endpoint** for S3 is **100% FREE ($0)** and eliminates NAT Gateway data processing charges while keeping traffic off the public internet.
- **Q12:** `B` | **Rationale:** CloudFront **Origin Access Control (OAC)** + an S3 bucket policy ensures objects can ONLY be fetched via CloudFront, blocking direct S3 URLs.
- **Q13:** `B` | **Rationale:** **Service Control Policies (SCPs)** in AWS Organizations enforce hard guardrails across OUs that override even member account root users.
- **Q14:** `B` | **Rationale:** **SSM Session Manager** provides audited, IAM-controlled shell access to private EC2s with zero bastion hosts, zero SSH keys, and no port 22.
- **Q15:** `B` | **Rationale:** **S3 Object Lock in Compliance mode** enforces WORM where not even the AWS account root user can delete objects before retention expires.
- **Q16:** `B` | **Rationale:** **SSE-KMS (CMK)** logs every key usage event in CloudTrail and allows separate IAM policies for key administration vs. data access.
- **Q17:** `B` | **Rationale:** **Network Load Balancer (NLB)** handles millions of Layer 4 TCP/UDP requests/sec at ultra-low latency and provides **static Elastic IPs** for firewall allowlisting.
- **Q18:** `B` | **Rationale:** **Application Load Balancer (ALB)** operates at Layer 7 and natively supports path-based (`/orders/*`, `/images/*`) and host-based routing.
- **Q19:** `B` | **Rationale:** **Pilot Light** keeps the core database replicating live in the DR Region while EC2 app servers stay stopped until failover (tens of minutes RTO).
- **Q20:** `C` | **Rationale:** **Warm Standby** runs a scaled-down, always-on full copy of the stack in the DR Region for rapid scale-out (minutes RTO).
- **Q21:** `B` | **Rationale:** **EBS `io2` / `io2 Block Express`** delivers up to 256,000 IOPS, sub-millisecond latency, and 99.999% durability for mission-critical databases.
- **Q22:** `C` | **Rationale:** **EBS `st1` (Throughput Optimized HDD)** is low-cost magnetic storage built for frequent, large sequential throughput workloads like Kafka (non-boot).
- **Q23:** `B` | **Rationale:** **Amazon FSx for Lustre** provides sub-millisecond, hundreds-of-GB/s parallel POSIX storage integrated natively with Amazon S3 for HPC/ML.
- **Q24:** `B` | **Rationale:** **Amazon RDS Proxy** pools and shares thousands of concurrent Lambda database connections so RDS never exhausts max connections.
- **Q25:** `B` | **Rationale:** **DynamoDB Accelerator (DAX)** is a drop-in, API-compatible in-memory cache reducing DynamoDB read latency from milliseconds to microseconds.
- **Q26:** `B` | **Rationale:** **ElastiCache for Redis** provides Multi-AZ automatic failover, persistence, and sorted sets (leaderboards), unlike Memcached.
- **Q27:** `B` | **Rationale:** **AWS Transit Gateway** acts as a regional transitive hub-and-spoke router connecting dozens/hundreds of VPCs and Direct Connect cleanly.
- **Q28:** `B` | **Rationale:** **Interface VPC Endpoints (AWS PrivateLink)** provide private ENI access to AWS services other than S3/DynamoDB (like Secrets Manager and SQS).
- **Q29:** `B` | **Rationale:** **Amazon SQS FIFO** guarantees strict first-in-first-out ordering and exactly-once processing.
- **Q30:** `B` | **Rationale:** The **SNS + SQS Fan-Out** pattern pushes one event to multiple independent SQS queues so each microservice scales and retries independently.
- **Q31:** `B` | **Rationale:** **Route 53 Geolocation routing** routes strictly by user country/continent for legal or licensing compliance.
- **Q32:** `B` | **Rationale:** **Route 53 Latency-based routing** sends users to whichever AWS Region provides the lowest measured round-trip latency.
- **Q33:** `B` | **Rationale:** **DynamoDB On-Demand** bills strictly per request and handles sudden 50x unpredictable traffic spikes with zero manual capacity planning.
- **Q34:** `B` | **Rationale:** **Aurora Serverless v2** scales SQL compute capacity up and down automatically in fine-grained increments for intermittent/business-hours workloads.
- **Q35:** `B` | **Rationale:** **EFS Lifecycle Policies (EFS-IA)** automatically move untouched files to EFS Infrequent Access (up to 92% cheaper) with the same POSIX path.
- **Q36:** `A` | **Rationale:** Migrating `gp2` → **`gp3`** saves ~20% per GB, provides 3,000 baseline IOPS, and decouples IOPS/throughput from volume size with zero downtime.
- **Q37:** `B` | **Rationale:** An **Auto Scaling Mixed Instances Policy** guarantees baseline stability with On-Demand/RIs while bursting onto up-to-90%-off diversified **Spot Instances**.
- **Q38:** `B` | **Rationale:** **S3 Presigned URLs** grant temporary, time-limited upload/download access to a private S3 object without exposing credentials or making the bucket public.
- **Q39:** `B` | **Rationale:** **Security Group referencing** dynamically authorizes any EC2 instance carrying the Web Tier Security Group ID regardless of changing IPs.
- **Q40:** `C` | **Rationale:** **Gateway Load Balancer (GWLB)** transparently routes VPC traffic through horizontally scaled third-party virtual firewall appliances using GENEVE.
- **Q41:** `B` | **Rationale:** An **SQS Dead-Letter Queue (DLQ)** isolates poison-pill messages that fail after `maxReceiveCount` attempts for later debugging.
- **Q42:** `B` | **Rationale:** **DynamoDB Global Tables** provide fully managed active-active multi-Region NoSQL writes and reads with sub-second replication.
- **Q43:** `B` | **Rationale:** **RDS Multi-AZ** synchronously replicates to a standby in another AZ with RPO = 0 and automatic DNS failover.
- **Q44:** `B` | **Rationale:** **Lambda Provisioned Concurrency** keeps execution environments pre-warmed to eliminate cold-start latency.
- **Q45:** `C` | **Rationale:** **Partition placement groups** spread large distributed clusters (Cassandra, HDFS, Kafka) across isolated hardware partitions with topology awareness.
- **Q46:** `B` | **Rationale:** **Spread placement groups** place critical instances (max 7 per AZ) on strictly distinct physical hardware racks.
- **Q47:** `B` | **Rationale:** **S3 Requester Pays** shifts data transfer and request charges from the bucket owner to the external AWS account downloading the data.
- **Q48:** `A` | **Rationale:** **CloudFront** caches assets at Edge Locations (reducing S3 requests and internet egress), and data transfer from S3 to CloudFront is **free ($0)**.
- **Q49:** `B` | **Rationale:** A **cross-account IAM Role** assumed via **STS `AssumeRole`** (with External ID) provides temporary credentials with zero static keys.
- **Q50:** `A, B` | **Rationale:** **SSM Parameter Store (Standard)** stores config strings for free; **AWS Secrets Manager** natively supports automatic DB password rotation.
- **Q51:** `B` | **Rationale:** **S3 Versioning** is a mandatory prerequisite on BOTH the source and destination buckets for S3 Cross-Region Replication (CRR).
- **Q52:** `B` | **Rationale:** **Aurora Global Database** provides <1 second cross-Region storage replication, <1 minute DR failover, and local secondary Region reads.
- **Q53:** `B` | **Rationale:** **Route 53 Weighted routing** splits traffic proportionally (e.g., 90/10) for canary and A/B testing.
- **Q54:** `B` | **Rationale:** **S3 Multipart Upload** splits large files (>100 MB; required >5 GB) into parallel chunks for faster, resumable uploads.
- **Q55:** `A` | **Rationale:** **AWS Graviton (ARM)** delivers up to 40% better price-performance and lower energy/carbon footprint across EC2, ECS, Lambda, and RDS.
- **Q56:** `B` | **Rationale:** **AWS Firewall Manager** centrally configures and enforces WAF, Shield Advanced, and Security Group rules across all accounts in AWS Organizations.
- **Q57:** `B` | **Rationale:** **IAM Permission Boundaries** set the absolute maximum permissions an IAM role or user can ever obtain, even if granted broad policies.
- **Q58:** `B` | **Rationale:** **AWS Step Functions** visually orchestrates complex multi-step workflows with parallel branches, retries, and long-running human approvals (up to 1 year).
- **Q59:** `B` | **Rationale:** Keeping chatty temporary analytics nodes inside the **same Availability Zone** eliminates cross-AZ data transfer charges.
- **Q60:** `B` | **Rationale:** Adding an **AWS Site-to-Site VPN** with BGP failover provides a low-cost, encrypted backup path if a Direct Connect fiber circuit fails.
- **Q61:** `B` | **Rationale:** **S3 Lifecycle Policies** automate tier transitions (Standard → IA → Glacier Deep Archive) and expiration/deletion schedules.
- **Q62:** `C` | **Rationale:** **AWS Network Firewall** is a managed stateful VPC-level IPS supporting deep Layer 3–7 inspection and domain-based egress filtering.
- **Q63:** `B` | **Rationale:** **Amazon EventBridge** is a serverless event bus with native SaaS partner integrations (Zendesk, Datadog) and JSON pattern-matching rules.
- **Q64:** `B` | **Rationale:** **EC2 Instance Savings Plans** offer up to 72% savings for a fixed instance family in a single Region while allowing size/OS flexibility within that family.
- **Q65:** `B` | **Rationale:** **AWS PrivateLink** exposes a service privately across thousands of customer VPCs via NLB + Interface Endpoints without CIDR overlap or public internet exposure.
