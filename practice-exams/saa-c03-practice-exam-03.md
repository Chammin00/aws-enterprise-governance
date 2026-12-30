# AWS Certified Solutions Architect – Associate (SAA-C03) — Practice Exam 03 (Marathon Clues + Official Rubric 100% Closure)

> **Questions:** 65 | **Time Limit:** 130 Minutes | **Passing Score:** 720 / 1,000 (~72% / 47+ correct)  
> **Coverage:** Incorporates the extra high-frequency scenario clues from `rbVhe5gJrZs` (including Q133–Q137) PLUS all 41 official Appendix services & 23 deep architectural patterns missing from the YouTube marathon — **every single question aligned to its official SAA-C03 Task Statement (`T1.1`–`T4.4`)**.

---

## Questions

### Q1 [D1] [T1.2]
An application runs on Amazon EC2 instances inside a VPC and reads sensitive data from an Amazon S3 bucket. The bucket must be **protected from all internet access** while **only allowing services within the VPC** to access it. Which **TWO** actions should a solutions architect take? *(Choose TWO)*
- A) Create a Gateway VPC Endpoint for Amazon S3
- B) Attach an Internet Gateway to the S3 bucket
- C) Apply an S3 bucket policy restricting access exclusively to the VPC Endpoint (`aws:SourceVpce`)
- D) Enable S3 Static Website Hosting
- E) Move the S3 bucket inside a private subnet

### Q2 [D2] [T2.1]
A web application on EC2 behind an ALB lets users generate custom historical weather reports that take **up to 5 minutes** to complete. These long-running requests tie up incoming web connections and make the app unresponsive for other users. How should the architect make the system responsive with minimal operational overhead?
- A) Increase the ALB idle timeout to 30 minutes
- B) Decouple report generation using **Amazon SQS** and process jobs asynchronously with **AWS Lambda** (within its 15-minute / 900-second timeout)
- C) Add CloudFront in front of the ALB
- D) Move the database to Amazon Redshift

### Q3 [D2] [T2.2]
A three-tier e-commerce app has a web tier on EC2, a middle tier of three EC2 instances decoupled via **Amazon SQS**, and a DynamoDB backend. During peak sales, orders back up and customers wait too long for confirmation. What is the **MOST cost-effective** way to cut processing delays?
- A) Replace Amazon SQS with Amazon Data Firehose
- B) Configure **EC2 Auto Scaling** to scale out the middle-tier EC2 instances based on **SQS Queue Depth** (`ApproximateNumberOfMessagesVisible`)
- C) Add Amazon ElastiCache in front of DynamoDB
- D) Permanently triple the middle-tier EC2 instance count 24/7

### Q4 [D2] [T2.2]
A solutions architect must build a **highly available SSH bastion host** architecture inside a single AWS Region that requires **minimal effort to maintain** (where SSH is explicitly mandated by legacy tooling). Which design meets this requirement?
- A) Deploy two standalone EC2 bastion hosts with manually updated Route 53 IP records
- B) Create a **Network Load Balancer (NLB)** backed by a **Multi-AZ EC2 Auto Scaling group** of bastion hosts
- C) Place an Application Load Balancer (ALB) in front of SSH port 22
- D) Use Amazon CloudFront in front of the bastion host

### Q5 [D1] [T1.2]
A company deploys EC2 instances using **IPv6** addresses inside private subnets. The instances must initiate **outbound-only** internet connections to download OS patches while blocking all unsolicited inbound IPv6 traffic from the internet. Which VPC component should the architect attach?
- A) NAT Gateway
- B) **Egress-Only Internet Gateway**
- C) Internet Gateway attached directly to the private route table
- D) AWS Direct Connect

### Q6 [D3] [T3.4]
An enterprise connects its on-premises data center to AWS over Direct Connect and needs **bidirectional hybrid DNS resolution**: on-premises servers must resolve private Route 53 domains, and VPC instances must resolve private corporate domains hosted on-premises. Which Route 53 feature enables this?
- A) Route 53 Public Hosted Zones
- B) **Route 53 Resolver Inbound and Outbound Endpoints** (with forwarding rules)
- C) Route 53 Weighted Routing
- D) Amazon CloudFront

### Q7 [D1] [T1.3]
A paid streaming platform delivers premium HLS video streams consisting of hundreds of private media segments through **Amazon CloudFront**. Subscribers must access **multiple restricted files** seamlessly without changing every URL. Which CloudFront access mechanism fits BEST?
- A) Amazon S3 Presigned URLs for every video segment
- B) **CloudFront Signed Cookies**
- C) S3 Public Read ACLs
- D) CloudFront Transfer Acceleration

### Q8 [D1] [T1.3]
An e-commerce checkout form posts sensitive credit card numbers through **Amazon CloudFront** to an origin application. Compliance requires encrypting those specific sensitive form fields **right at the CloudFront Edge** so only the authorized payment processing service holding the private key can decrypt them. Which feature satisfies this?
- A) Standard HTTPS/TLS termination only
- B) **CloudFront Field-Level Encryption**
- C) S3 SSE-S3
- D) AWS Shield Standard

### Q9 [D2] [T2.1]
A company is migrating a legacy enterprise banking application to AWS that relies heavily on **Apache ActiveMQ (JMS and AMQP protocols)**. The team must migrate quickly **without rewriting the application's messaging code**. Which managed AWS service should they choose?
- A) Amazon SQS
- B) **Amazon MQ**
- C) Amazon SNS
- D) Amazon EventBridge

### Q10 [D3] [T3.5]
A sales operations team needs automated, **serverless, bidirectional data synchronization** between **Salesforce, SAP, ServiceNow** and **Amazon S3 / Amazon Redshift** with built-in field mapping and zero custom code. Which AWS service is purpose-built for SaaS data integration?
- A) AWS DataSync
- B) **Amazon AppFlow**
- C) AWS Storage Gateway
- D) AWS Transfer Family

### Q11 [D3] [T3.5]
A fintech company is migrating an existing **Apache Kafka** streaming platform to AWS and wants to keep its exact Kafka client APIs and consumer groups while eliminating broker and ZooKeeper server management. Which AWS service fits BEST?
- A) Amazon SQS FIFO
- B) **Amazon Managed Streaming for Apache Kafka (Amazon MSK)**
- C) Amazon MQ
- D) AWS Glue

### Q12 [D3] [T3.2]
A global enterprise wants to run containerized microservices on AWS while keeping its architecture **cloud-agnostic and portable** to Azure and on-premises data centers in the future. Which AWS container orchestrator should they choose?
- A) Amazon ECS
- B) **Amazon EKS (managed Kubernetes)**
- C) AWS Elastic Beanstalk
- D) AWS App Runner

### Q13 [D3] [T3.1]
A data science team runs a high-performance analytics job on Amazon EC2 that writes a **significant number of large temporary scratch files** requiring the highest possible local disk I/O performance. Data loss on instance stop is acceptable. Which storage option delivers maximum local performance?
- A) Amazon EFS
- B) **EC2 Instance Store (local NVMe)**
- C) Amazon EBS `st1`
- D) Amazon S3 Standard

### Q14 [D3] [T3.5]
A company processes terabytes of **big data** daily using **Apache Spark and Apache Hadoop** frameworks and wants a managed AWS cluster service that scales compute independently and uses Spot Task nodes. Which AWS service is purpose-built for big data processing?
- A) Amazon Athena
- B) **Amazon EMR**
- C) Amazon RDS
- D) Amazon Lightsail

### Q15 [D4] [T4.4]
A startup must establish secure, encrypted connectivity from its office to its Amazon VPC **today** (cannot wait weeks for provisioning) and **does not require high dedicated bandwidth**. Which connectivity option is MOST cost-effective and fastest to deploy?
- A) AWS Direct Connect
- B) **AWS Site-to-Site VPN**
- C) AWS Snowball Edge
- D) AWS Outposts

### Q16 [D1] [T1.2]
A software company has 500 remote engineers working from home on laptops who need secure, managed **OpenVPN-based access** to private resources inside their Amazon VPC. Which AWS networking service provides managed remote-user VPN access?
- A) AWS Site-to-Site VPN
- B) **AWS Client VPN**
- C) AWS Direct Connect
- D) VPC Peering

### Q17 [D2] [T2.2]
An application runs on an **Amazon RDS for PostgreSQL** database and requires both **faster automatic failover (< 35 seconds)** AND the ability to offload **read queries** onto **two readable standby instances** across 3 Availability Zones. Which RDS deployment option provides 1 writer + 2 readable standbys?
- A) Standard RDS Single-AZ
- B) Standard RDS Multi-AZ DB Instance
- C) **RDS Multi-AZ DB Cluster**
- D) RDS Automated Snapshots

### Q18 [D2] [T2.2]
A company must perform a major PostgreSQL engine upgrade and schema change on its production **Amazon RDS** database with **minimal downtime (< 1 minute) and safe instant rollback** if tests fail. Which RDS feature automates a parallel staging environment and fast switchover?
- A) Manual `pg_dump` and restore
- B) **Amazon RDS Blue/Green Deployments**
- C) RDS Read Replica promotion only
- D) AWS DMS full load

### Q19 [D2] [T2.2]
A developer accidentally ran `DELETE FROM orders` without a `WHERE` clause on an **Amazon Aurora** production cluster 12 minutes ago. The DBA wants to **rewind the database in place** to 15 minutes ago within seconds without restoring a full snapshot. Which Aurora feature allows in-place rewinding?
- A) Aurora Global Database
- B) **Amazon Aurora Backtrack**
- C) Aurora Serverless v2
- D) RDS Proxy

### Q20 [D4] [T4.3]
A QA team needs a **near-instant copy** of a 20 TB production **Amazon Aurora** database for performance testing, paying ONLY for modified data pages rather than duplicating all 20 TB of storage. Which Aurora feature uses copy-on-write storage?
- A) Full RDS Snapshot restore
- B) **Amazon Aurora Fast Cloning**
- C) AWS DMS migration
- D) Aurora Read Replica

### Q21 [D3] [T3.3]
An existing production **Amazon DynamoDB** table already stores 50 million user orders partitioned by `UserId`. Product managers now need to query orders efficiently by a **brand-new attribute (`OrderStatus`)** without recreating the table. Which DynamoDB index can be added to an existing table with a different partition key?
- A) Local Secondary Index (LSI)
- B) **Global Secondary Index (GSI)**
- C) DynamoDB Streams
- D) DynamoDB DAX

### Q22 [D3] [T3.1]
A data lake team stores millions of rows of tabular analytics data in Amazon S3 and wants native **Apache Iceberg** ACID transactions, **up to 10x higher TPS**, and **automated file compaction and orphan-file cleanup** without writing custom Spark/Glue maintenance jobs. Which S3 feature fits BEST?
- A) S3 Standard with custom EC2 compaction scripts
- B) **Amazon S3 Tables (Table Buckets)**
- C) S3 Glacier Instant Retrieval
- D) S3 Requester Pays

### Q23 [D2] [T2.2]
An application runs behind a **Network Load Balancer (NLB)** spanning 3 Availability Zones, with 4 targets in AZ-1 and 1 target in AZ-2. The target in AZ-2 is overwhelmed because NLB routes 50% of traffic per AZ by default. Which ELB setting distributes traffic evenly across ALL targets in all AZs?
- A) Sticky Sessions
- B) **Cross-Zone Load Balancing**
- C) Connection Draining
- D) Path-based routing

### Q24 [D2] [T2.2]
During EC2 Auto Scaling scale-in events behind an ALB, users occasionally receive `502 Bad Gateway` errors because instances are terminated while **in-flight HTTP requests** are still finishing. Which ELB setting allows existing requests to complete cleanly before deregistering a target?
- A) Cross-Zone Load Balancing
- B) **Connection Draining (Deregistration Delay)**
- C) Sticky Sessions
- D) Health Check Path

### Q25 [D4] [T4.2]
A company runs a stateless video-transcoding workload that must maintain a target capacity of 500 vCPUs across multiple instance families using a mix of **Spot Instances** (using the `capacityOptimized` strategy) and a small On-Demand baseline. Which EC2 feature manages this fleet automatically?
- A) Legacy Launch Configurations
- B) **EC2 Spot Fleet / Auto Scaling Mixed Instances Policy with Launch Templates**
- C) Dedicated Hosts
- D) Single-AZ On-Demand instances

### Q26 [D3] [T3.3]
A company is migrating an on-premises **Apache Cassandra** wide-column database to AWS and wants a **serverless, Cassandra-compatible** managed service with zero cluster nodes to patch or provision. Which AWS database should they select?
- A) Amazon DynamoDB
- B) **Amazon Keyspaces (for Apache Cassandra)**
- C) Amazon DocumentDB
- D) Amazon Neptune

### Q27 [D1] [T1.3]
A state DMV needs a centralized, **cryptographically verifiable, immutable ledger database** with a complete, tamper-evident history of every vehicle title transfer owned by a central trusted authority. Which AWS database is purpose-built for this?
- A) Amazon RDS for MySQL
- B) **Amazon Quantum Ledger Database (Amazon QLDB)**
- C) Amazon Timestream
- D) Amazon ElastiCache

### Q28 [D3] [T3.1]
A media engineering team is lifting an on-premises **Linux ZFS** file server to AWS and needs sub-millisecond latency, instant copy-on-write snapshots, and up to 1 million IOPS with native ZFS features. Which managed file service fits BEST?
- A) Amazon EFS
- B) **Amazon FSx for OpenZFS**
- C) Amazon EBS `sc1`
- D) AWS Storage Gateway

### Q29 [D1] [T1.3]
A financial firm stores compliance archives in legacy **Amazon S3 Glacier Vaults** and must lock the vault with an immutable WORM policy so nobody can alter or delete the retention rules once locked. Which Glacier feature enforces this?
- A) S3 Lifecycle Policy
- B) **S3 Glacier Vault Lock**
- C) S3 Transfer Acceleration
- D) S3 Versioning

### Q30 [D3] [T3.5]
A data engineering team drops thousands of new Parquet and JSON files into an Amazon S3 data lake every hour and wants an automated way to **discover table schemas and populate the AWS Glue Data Catalog** so Amazon Athena can query them immediately. Which component automates schema discovery?
- A) AWS DMS
- B) **AWS Glue Crawler**
- C) Amazon QuickSight
- D) AWS DataSync

### Q31 [D3] [T3.3]
An e-commerce team notices sporadic **DynamoDB throttling** and wants to identify the exact **top-N hot partition keys** causing the traffic spike in real time. Which CloudWatch feature highlights top heavy hitters?
- A) CloudWatch Synthetics
- B) **Amazon CloudWatch Contributor Insights**
- C) AWS CloudTrail
- D) AWS Artifact

### Q32 [D4] [T4.2]
A finance director wants **machine-learning-based automatic alerts** whenever an AWS service or linked account experiences an unusual, unexpected spending spike (such as a runaway Lambda loop) without manually setting fixed thresholds for every service. Which AWS billing feature provides this?
- A) AWS Pricing Calculator
- B) **AWS Cost Anomaly Detection**
- C) AWS License Manager
- D) AWS Control Tower

### Q33 [D4] [T4.2]
An enterprise with 50 AWS accounts wants to group costs into custom **business-unit categories** using rules combining accounts, cost allocation tags, and AWS services so leadership can view chargebacks consistently in Cost Explorer, Budgets, and CUR. Which billing feature supports rule-based cost grouping?
- A) **AWS Cost Categories**
- B) AWS Trusted Advisor
- C) AWS Compute Optimizer
- D) AWS Artifact

### Q34 [D3] [T3.2]
A manufacturing enterprise must run **Amazon EKS** Kubernetes clusters on its **own on-premises bare-metal servers** using the exact same AWS-supported Kubernetes distribution and tooling for strict data residency. Which AWS offering enables on-premises EKS?
- A) AWS Fargate
- B) **Amazon EKS Anywhere (built on Amazon EKS Distro)**
- C) AWS Lambda
- D) AWS App Runner

### Q35 [D2] [T2.2]
A company currently operates a large on-premises **VMware vSphere** data center and needs to migrate 300 VMs to AWS within 30 days using the **Relocate** strategy with zero VM conversion and native vCenter management. Which AWS offering fits BEST?
- A) AWS Application Migration Service to EC2
- B) **VMware Cloud on AWS**
- C) AWS Elastic Beanstalk
- D) AWS Batch

### Q36 [D3] [T3.2]
A DevOps team running microservices on Amazon ECS and AWS Lambda wants **end-to-end distributed request tracing** with a visual service map to pinpoint which downstream microservice or DynamoDB call is adding latency. Which AWS service provides distributed tracing?
- A) AWS CloudTrail
- B) **AWS X-Ray**
- C) AWS Config
- D) AWS CodePipeline

### Q37 [D3] [T3.2]
A platform engineering team running **Amazon EKS** wants fully managed, open-source **container metrics collection and interactive observability dashboards** compatible with PromQL without managing Prometheus or Grafana servers. Which **TWO** AWS services should they pair? *(Choose TWO)*
- A) **Amazon Managed Service for Prometheus (AMP)**
- B) **Amazon Managed Grafana (AMG)**
- C) AWS Artifact
- D) Amazon Macie
- E) AWS Snowcone

### Q38 [D4] [T4.2]
An enterprise brings existing **BYOL Microsoft SQL Server and Oracle licenses** to AWS Dedicated Hosts and wants a centralized AWS tool to **track license usage and enforce hard licensing limits** across AWS Organizations and on-premises servers. Which service manages BYOL compliance?
- A) AWS Systems Manager Patch Manager
- B) **AWS License Manager**
- C) AWS Budgets
- D) AWS Pricing Calculator

### Q39 [D1] [T1.2]
A company wants to eliminate manual NAT Instance patching on EC2 while giving private subnet workloads highly available outbound internet access with the **LEAST operational overhead**. What should they replace the NAT Instance with?
- A) An Internet Gateway attached to the private subnet
- B) **Managed AWS NAT Gateways** (1 per Availability Zone)
- C) A larger EC2 NAT Instance
- D) VPC Peering

### Q40 [D1] [T1.1]
A security analyst receives a high-severity Amazon GuardDuty alert indicating unusual API calls from an EC2 instance and needs a **visual graph-based tool** to quickly trace the root cause across CloudTrail, VPC Flow Logs, and IAM activity. Which service is purpose-built for this?
- A) Amazon Macie
- B) **Amazon Detective**
- C) AWS Artifact
- D) Amazon Inspector

### Q41 [D1] [T1.3]
A company runs an HTTPS web portal behind an ALB and CloudFront and needs to provision, deploy, and **automatically renew free public SSL/TLS certificates** with zero manual renewal overhead. Which service handles this?
- A) AWS KMS
- B) **AWS Certificate Manager (ACM)**
- C) AWS Secrets Manager
- D) AWS CloudHSM

### Q42 [D3] [T3.5]
A financial analytics firm wants to subscribe to **verified third-party commercial market datasets** (weather, retail foot traffic, ESG scores) and have updates delivered automatically into its Amazon S3 data lake. Which AWS service provides third-party data subscriptions?
- A) AWS DataSync
- B) **AWS Data Exchange**
- C) AWS Glue
- D) Amazon AppFlow

### Q43 [D3] [T3.5]
A smart-home security company needs to securely ingest **live video streams** from 500,000 home security cameras into AWS for live playback, durable storage, and real-time computer vision analysis. Which AWS service is purpose-built for live video streaming?
- A) Amazon Kinesis Data Firehose
- B) **Amazon Kinesis Video Streams**
- C) Amazon SQS
- D) AWS Transfer Family

### Q44 [D3] [T3.1]
A media company uploads raw high-bitrate video files into Amazon S3 and needs a managed AWS service to **convert (transcode) those videos** into optimized MP4/HLS formats for smartphones, tablets, and web browsers. Which in-scope service performs S3 media transcoding?
- A) Amazon Rekognition
- B) **Amazon Elastic Transcoder** (or AWS Elemental MediaConvert)
- C) Amazon Polly
- D) Amazon Athena

### Q45 [D1] [T1.2]
An online retailer experiences high losses from **fake account sign-ups and stolen credit card checkouts** and wants a fully managed ML service to score transactions for **real-time online fraud** without building ML models from scratch. Which service fits BEST?
- A) Amazon GuardDuty
- B) **Amazon Fraud Detector**
- C) Amazon Macie
- D) Amazon Inspector

### Q46 [D3] [T3.2]
A mobile app engineering team wants to test their Android and iOS app builds automatically across **hundreds of real physical smartphones and tablets** hosted in the cloud before every release. Which AWS service provides real-device mobile testing?
- A) AWS Amplify
- B) **AWS Device Farm**
- C) Amazon WorkSpaces
- D) Amazon AppStream 2.0

### Q47 [D2] [T2.1]
A marketing team wants to send **targeted, segmented customer engagement campaigns** (mobile push notifications, two-way SMS, and promotional emails) and track open/click analytics at scale. Which AWS service is built for multichannel marketing engagement?
- A) Amazon SQS
- B) **Amazon Pinpoint**
- C) AWS Step Functions
- D) Amazon Connect

### Q48 [D2] [T2.1]
A company wants to discover and deploy **prebuilt, vetted serverless applications** (like log processors and image resizers packaged in SAM) directly into its AWS account with one click. Which AWS service hosts prebuilt serverless apps?
- A) AWS Marketplace AMIs
- B) **AWS Serverless Application Repository**
- C) AWS CodeArtifact
- D) AWS Service Catalog only

### Q49 [D2] [T2.1]
A platform engineering team wants to publish **standardized, self-service infrastructure and CI/CD templates** so application developers can deploy containerized and serverless microservices safely while platform engineers manage template updates centrally. Which AWS service is built for this?
- A) AWS CodeCommit
- B) **AWS Proton**
- C) AWS CloudShell
- D) AWS X-Ray

### Q50 [D2] [T2.2]
An architecture team wants a free AWS console tool to periodically **review its production workloads against the 6 AWS Well-Architected Pillars**, identify High-Risk Issues (HRIs), and track improvement milestones. Which service provides this?
- A) AWS Trusted Advisor alone
- B) **AWS Well-Architected Tool**
- C) AWS Artifact
- D) AWS Config

### Q51 [D2] [T2.2]
An operations team wants personalized, account-specific alerts whenever AWS schedules **EC2 hardware retirement, RDS maintenance, or regional service disruptions** affecting their exact resources, routed to EventBridge. Which AWS service provides personalized operational health events?
- A) AWS CloudTrail
- B) **AWS Health Dashboard (and AWS Health API)**
- C) AWS Artifact
- D) Amazon Macie

### Q52 [D3] [T3.1]
A company planning a data center exit wants to **automatically collect on-premises server specifications, CPU/RAM utilization, and network dependency maps** before designing its AWS migration plan. Which AWS service gathers discovery telemetry?
- A) AWS Migration Hub alone
- B) **AWS Application Discovery Service**
- C) AWS DMS
- D) AWS DataSync

### Q53 [D2] [T2.2]
A company needs to lift-and-shift (**Rehost**) 80 physical and virtual Linux/Windows servers from on-premises to Amazon EC2 with **continuous block-level replication and minimal cutover downtime**. Which AWS migration service automates server rehosting?
- A) AWS Database Migration Service (DMS)
- B) **AWS Application Migration Service (AWS MGN)**
- C) AWS Storage Gateway
- D) Amazon AppFlow

### Q54 [D3] [T3.2]
A telecommunications provider wants to run AR/VR video processing with **single-digit millisecond latency inside 5G carrier networks** so mobile traffic never leaves the telecom network to reach an AWS Region. Which AWS offering fits?
- A) AWS Outposts
- B) **AWS Wavelength**
- C) AWS Local Zones
- D) Amazon CloudFront

### Q55 [D3] [T3.2]
A hospital must run sensitive patient-imaging compute workloads **physically inside its own hospital basement data center** using AWS-managed racks running native EC2 and EBS APIs. Which AWS offering meets this requirement?
- A) AWS Local Zones
- B) **AWS Outposts**
- C) AWS Wavelength
- D) AWS Direct Connect

### Q56 [D3] [T3.2]
A company has an existing on-premises Docker workload and wants to run **Amazon ECS tasks on its own on-premises servers** managed through the same AWS ECS console without buying AWS Outposts hardware. Which feature enables this?
- A) AWS Fargate
- B) **Amazon ECS Anywhere**
- C) AWS Batch
- D) Amazon Lightsail

### Q57 [D3] [T3.5]
An insurance firm receives thousands of **scanned paper claim forms (PDFs/images)** and wants to automatically extract form fields, handwriting, and tables into JSON with zero custom OCR code. Which AWS AI service fits?
- A) Amazon Comprehend
- B) **Amazon Textract**
- C) Amazon Transcribe
- D) Amazon Polly

### Q58 [D3] [T3.5]
A media company wants to automatically **detect inappropriate video frames, faces, and brand logos** in user-uploaded images and videos stored in Amazon S3. Which AWS AI service fits?
- A) Amazon Textract
- B) **Amazon Rekognition**
- C) Amazon Comprehend
- D) Amazon Kendra

### Q59 [D3] [T3.5]
A call center records customer support phone calls in S3 and wants to **convert the spoken audio into text transcripts**, then **analyze customer sentiment and redact PII** from those transcripts. Which **TWO** AWS AI services should be chained? *(Choose TWO)*
- A) **Amazon Transcribe** (speech-to-text)
- B) **Amazon Comprehend** (sentiment analysis & PII detection)
- C) Amazon Polly
- D) Amazon Rekognition
- E) Amazon Kendra

### Q60 [D3] [T3.5]
An enterprise wants employees to ask natural-language questions across internal SharePoint sites, Confluence wikis, and S3 PDFs using an **ML-powered intelligent enterprise search engine**. Which AWS AI service fits?
- A) Amazon OpenSearch alone
- B) **Amazon Kendra**
- C) Amazon Polly
- D) Amazon Fraud Detector

### Q61 [D3] [T3.5]
A publishing platform wants to convert written articles into **lifelike spoken audio** (Text-to-Speech) using neural voices so commuters can listen in its mobile app. Which AWS AI service fits?
- A) Amazon Transcribe
- B) **Amazon Polly**
- C) Amazon Comprehend
- D) Amazon Textract

### Q62 [D3] [T3.5]
A data science team needs a **fully managed end-to-end machine learning platform** with Jupyter notebooks, distributed GPU training, model registry, and auto-scaling inference endpoints to build custom ML models. Which service fits?
- A) Amazon Kendra
- B) **Amazon SageMaker**
- C) Amazon Rekognition
- D) Amazon Fraud Detector

### Q63 [D3] [T3.2]
A frontend development team wants to rapidly build, host, and deploy a **React web and mobile app** with built-in Git-based CI/CD hosting, Cognito authentication, and GraphQL/REST backend generation. Which service fits?
- A) AWS Amplify
- B) AWS Batch
- C) AWS Proton
- D) Amazon EMR

### Q64 [D3] [T3.1]
A company needs to ship **600 TB** of historical video archives from a remote movie studio with a 50 Mbps internet link to Amazon S3 within 3 weeks. Which AWS Snow Family approach is BEST?
- A) Upload over the 50 Mbps internet link using S3 Transfer Acceleration
- B) Order multiple **AWS Snowball Edge** devices (up to 80 TB usable each) to ship the data offline to AWS
- C) Use AWS DataSync over the 50 Mbps link
- D) Use AWS Client VPN

### Q65 [D4] [T4.2]
A company wants to automate provisioning of identical Auto Scaling groups that support **versioned configurations, mixed On-Demand/Spot instance types, and T3 Unlimited** across dev and prod. Which EC2 resource replaces legacy Launch Configurations?
- A) Legacy Launch Configurations
- B) **EC2 Launch Templates**
- C) Placement Groups
- D) Elastic Network Interfaces

---

## Answer Key & Rationales

- **Q1:** `A, C` | **Rationale:** Exact `rbVhe5gJrZs` Q134 pattern: create a **Gateway VPC Endpoint** for S3 (**A**) for private VPC access and attach an **S3 Bucket Policy restricting access to `aws:SourceVpce`** (**C**) to block internet access.
- **Q2:** `B` | **Rationale:** Exact `rbVhe5gJrZs` Q135 pattern: 5 minutes is well under **Lambda's 15-minute (900s) timeout**; decoupling via **SQS + Lambda** keeps the web tier instantly responsive.
- **Q3:** `B` | **Rationale:** Exact `rbVhe5gJrZs` Q137 pattern: scale middle-tier EC2 instances dynamically using **Auto Scaling on SQS Queue Depth** (`ApproximateNumberOfMessagesVisible`) for optimal cost and speed.
- **Q4:** `B` | **Rationale:** Exact `rbVhe5gJrZs` Q136 pattern: SSH is TCP Layer 4, so an **NLB + Multi-AZ Auto Scaling Group** maintains a highly available bastion fleet with minimal manual effort. (Use SSM Session Manager when SSH itself isn't required.)
- **Q5:** `B` | **Rationale:** NAT Gateways are IPv4-only; private **IPv6** subnets require an **Egress-Only Internet Gateway** for outbound-only internet access.
- **Q6:** `B` | **Rationale:** **Route 53 Resolver Inbound Endpoints** let on-prem resolve private AWS DNS; **Outbound Endpoints** let VPCs resolve on-prem corporate DNS.
- **Q7:** `B` | **Rationale:** **CloudFront Signed Cookies** authorize subscriber access to **multiple** restricted files/HLS segments without rewriting every URL (Signed URL = 1 file).
- **Q8:** `B` | **Rationale:** **CloudFront Field-Level Encryption** encrypts specific sensitive POST fields at the edge using a public key so only authorized backend services can decrypt them.
- **Q9:** `B` | **Rationale:** **Amazon MQ** is managed Apache ActiveMQ/RabbitMQ for migrating legacy JMS/AMQP/MQTT apps without rewriting messaging code for SQS/SNS.
- **Q10:** `B` | **Rationale:** **Amazon AppFlow** provides serverless, bidirectional SaaS integration (Salesforce, SAP, ServiceNow ↔ S3/Redshift) with zero custom code.
- **Q11:** `B` | **Rationale:** **Amazon MSK** runs managed Apache Kafka clusters so existing Kafka clients/consumers work without managing brokers or ZooKeeper.
- **Q12:** `B` | **Rationale:** **Amazon EKS** runs standard open-source Kubernetes, keeping workloads **cloud-agnostic and portable** to Azure/GCP/on-prem (unlike AWS-native ECS).
- **Q13:** `B` | **Rationale:** **EC2 Instance Store** provides local NVMe storage with maximum I/O for large temporary scratch files where ephemeral data loss on stop is acceptable.
- **Q14:** `B` | **Rationale:** **Amazon EMR** is AWS's managed Apache Spark and Hadoop big data processing cluster service.
- **Q15:** `B` | **Rationale:** **AWS Site-to-Site VPN** deploys in minutes over the public internet at low cost when high dedicated bandwidth isn't needed (Direct Connect takes weeks/months).
- **Q16:** `B` | **Rationale:** **AWS Client VPN** is AWS's managed OpenVPN service for remote employees on laptops connecting to VPCs.
- **Q17:** `C` | **Rationale:** **RDS Multi-AZ DB Cluster** deploys 1 writer + **2 readable standbys** across 3 AZs for <35s failover AND read scaling (standard Multi-AZ DB Instance standby cannot serve reads).
- **Q18:** `B` | **Rationale:** **RDS Blue/Green Deployments** create a fully managed parallel staging environment for safe testing and <1-minute switchover during engine/schema upgrades.
- **Q19:** `B` | **Rationale:** **Aurora Backtrack** rewinds an Aurora cluster in place to a previous timestamp in seconds without restoring a full snapshot.
- **Q20:** `B` | **Rationale:** **Aurora Fast Cloning** uses copy-on-write storage to create a near-instant test copy of a multi-TB database, billing only for changed data pages.
- **Q21:** `B` | **Rationale:** A **Global Secondary Index (GSI)** can be added/deleted anytime on an existing DynamoDB table with a new partition key (LSI must be defined at creation time with the same partition key).
- **Q22:** `B` | **Rationale:** **Amazon S3 Tables** provide native Apache Iceberg table buckets with up to 10x higher TPS and built-in automated file compaction & cleanup.
- **Q23:** `B` | **Rationale:** **Cross-Zone Load Balancing** (disabled by default on NLB) distributes requests evenly across all registered targets across all AZs.
- **Q24:** `B` | **Rationale:** **Connection Draining (Deregistration Delay)** lets in-flight requests finish cleanly (default 300s) before an ELB removes or terminates a target.
- **Q25:** `B` | **Rationale:** **EC2 Spot Fleet / Auto Scaling Mixed Instances Policy with Launch Templates** maintains target vCPU capacity across diversified Spot + On-Demand pools.
- **Q26:** `B` | **Rationale:** **Amazon Keyspaces** is AWS's serverless, fully managed Apache Cassandra-compatible wide-column database.
- **Q27:** `B` | **Rationale:** **Amazon QLDB** is a fully managed, cryptographically verifiable, immutable ledger database owned by a central trusted authority.
- **Q28:** `B` | **Rationale:** **Amazon FSx for OpenZFS** delivers native Linux ZFS features, copy-on-write snapshots, sub-ms latency, and up to 1M IOPS.
- **Q29:** `B` | **Rationale:** **S3 Glacier Vault Lock** enforces immutable WORM retention policies on legacy Glacier vaults.
- **Q30:** `B` | **Rationale:** **AWS Glue Crawlers** automatically scan S3 files, infer schemas, and update the Glue Data Catalog for Athena/Redshift Spectrum.
- **Q31:** `B` | **Rationale:** **CloudWatch Contributor Insights** identifies top-N heavy hitters such as DynamoDB hot partition keys or noisy VPC IPs in real time.
- **Q32:** `B` | **Rationale:** **AWS Cost Anomaly Detection** uses ML to automatically spot unusual spend spikes and alert via SNS/email without manual thresholds.
- **Q33:** `A` | **Rationale:** **AWS Cost Categories** group spend into business-unit rules across accounts, tags, and services in Cost Explorer, Budgets, and CUR.
- **Q34:** `B` | **Rationale:** **Amazon EKS Anywhere** (built on **EKS Distro**) lets you run AWS-supported Kubernetes clusters on your own on-premises hardware.
- **Q35:** `B` | **Rationale:** **VMware Cloud on AWS** enables the **Relocate** strategy—moving VMware vSphere VMs to AWS bare metal with zero conversion and native vCenter tools.
- **Q36:** `B` | **Rationale:** **AWS X-Ray** provides end-to-end distributed tracing and visual service maps to pinpoint microservice latency bottlenecks.
- **Q37:** `A, B` | **Rationale:** **Amazon Managed Service for Prometheus (AMP)** collects PromQL container metrics and **Amazon Managed Grafana (AMG)** visualizes them without managing servers.
- **Q38:** `B` | **Rationale:** **AWS License Manager** tracks and enforces BYOL software license rules (SQL Server, Oracle, Windows) across AWS and on-prem.
- **Q39:** `B` | **Rationale:** **Managed AWS NAT Gateways** (1 per AZ) eliminate OS patching and manual scaling required by self-managed EC2 NAT Instances.
- **Q40:** `B` | **Rationale:** **Amazon Detective** provides visual graph-based root-cause investigation of GuardDuty/Security Hub alerts.
- **Q41:** `B` | **Rationale:** **AWS Certificate Manager (ACM)** provisions and automatically renews free public SSL/TLS certificates for ALB and CloudFront.
- **Q42:** `B` | **Rationale:** **AWS Data Exchange** lets you subscribe to and automatically ingest third-party commercial datasets directly into S3.
- **Q43:** `B` | **Rationale:** **Amazon Kinesis Video Streams** ingests live video streams from millions of cameras for playback, storage, and real-time ML analytics.
- **Q44:** `B` | **Rationale:** **Amazon Elastic Transcoder** converts raw video/audio files stored in S3 into playback formats optimized for mobile, tablet, and web devices.
- **Q45:** `B` | **Rationale:** **Amazon Fraud Detector** is a managed ML service purpose-built to score real-time online fraud (fake accounts, payment fraud).
- **Q46:** `B` | **Rationale:** **AWS Device Farm** runs automated tests across hundreds of real physical iOS and Android devices in the AWS Cloud.
- **Q47:** `B` | **Rationale:** **Amazon Pinpoint** delivers targeted, segmented multichannel marketing campaigns (push, SMS, email, voice) with engagement analytics.
- **Q48:** `B` | **Rationale:** **AWS Serverless Application Repository** is AWS's managed catalog of prebuilt SAM serverless applications ready for one-click deployment.
- **Q49:** `B` | **Rationale:** **AWS Proton** lets platform teams publish self-service container and serverless infrastructure/CI-CD templates for developers.
- **Q50:** `B` | **Rationale:** **AWS Well-Architected Tool** reviews workloads against the 6 Pillars, flags High-Risk Issues, and tracks architectural improvements.
- **Q51:** `B` | **Rationale:** **AWS Health Dashboard / API** delivers personalized operational alerts on account-specific outages and scheduled hardware/DB maintenance.
- **Q52:** `B` | **Rationale:** **AWS Application Discovery Service** collects on-prem server specs, utilization, and network dependency maps prior to migration.
- **Q53:** `B` | **Rationale:** **AWS Application Migration Service (MGN)** automates continuous block-level Rehost (lift-and-shift) server migrations to EC2.
- **Q54:** `B` | **Rationale:** **AWS Wavelength** embeds AWS compute and storage directly inside 5G mobile carrier networks for ultra-low-latency mobile edge apps.
- **Q55:** `B` | **Rationale:** **AWS Outposts** delivers physical AWS-managed hardware racks directly inside your own on-premises building/data center.
- **Q56:** `B` | **Rationale:** **Amazon ECS Anywhere** lets you run and manage ECS container tasks on your own on-premises servers without purchasing Outposts hardware.
- **Q57:** `B` | **Rationale:** **Amazon Textract** extracts printed text, handwriting, forms, and tables from scanned PDFs and images automatically.
- **Q58:** `B` | **Rationale:** **Amazon Rekognition** provides computer vision analysis on images and video (objects, faces, brand logos, content moderation).
- **Q59:** `A, B` | **Rationale:** **Amazon Transcribe** converts call audio to text (**A**), and **Amazon Comprehend** runs NLP sentiment analysis and PII redaction (**B**).
- **Q60:** `B` | **Rationale:** **Amazon Kendra** is AWS's ML-powered intelligent enterprise search engine across SharePoint, wikis, and S3 documents.
- **Q61:** `B` | **Rationale:** **Amazon Polly** converts written text into lifelike spoken neural audio (Text-to-Speech).
- **Q62:** `B` | **Rationale:** **Amazon SageMaker** is AWS's end-to-end managed platform to build, train, register, and deploy custom ML models.
- **Q63:** `A` | **Rationale:** **AWS Amplify** accelerates building, hosting, and deploying full-stack web and mobile frontend apps with built-in CI/CD and auth.
- **Q64:** `B` | **Rationale:** Transferring 600 TB over 50 Mbps would take >3 years — shipping multiple **AWS Snowball Edge** devices moves 600 TB offline within weeks.
- **Q65:** `B` | **Rationale:** **EC2 Launch Templates** replace legacy Launch Configurations and support versioning, Mixed Instances Policies (On-Demand + Spot), and T3 Unlimited.
