// Auto-compiled AWS SAA-C03 Practice Exams 01-05 (325 Clean Task-Aligned Questions)
window.SAA_TASKS = {
  "T1.1": "Task 1.1: Design secure access to AWS resources",
  "T1.2": "Task 1.2: Design secure workloads and applications",
  "T1.3": "Task 1.3: Determine appropriate data security controls",
  "T2.1": "Task 2.1: Design scalable and loosely coupled architectures",
  "T2.2": "Task 2.2: Design highly available and/or fault-tolerant architectures",
  "T3.1": "Task 3.1: Determine high-performing and/or scalable storage solutions",
  "T3.2": "Task 3.2: Design high-performing and elastic compute solutions",
  "T3.3": "Task 3.3: Determine high-performing database solutions",
  "T3.4": "Task 3.4: Determine high-performing and/or scalable network architectures",
  "T3.5": "Task 3.5: Determine high-performing data ingestion and transformation solutions",
  "T4.1": "Task 4.1: Design cost-optimized storage solutions",
  "T4.2": "Task 4.2: Design cost-optimized compute solutions",
  "T4.3": "Task 4.3: Design cost-optimized database solutions",
  "T4.4": "Task 4.4: Design cost-optimized network architectures"
};
window.SAA_EXAMS = {
  "saa01": {
    "id": "saa01",
    "title": "SAA-C03 Practice Exam 01 (ONE SHOT Marathon Core)",
    "subtitle": "65 Questions - 130 Min - Pass: 720/1000 - Aligned to Tasks 1.1-4.4",
    "durationMinutes": 130,
    "questions": [
      {
        "id": 1,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A solutions architect is designing a solution where users are automatically directed to a backup static error page if the primary website becomes unavailable. The primary website's DNS records are hosted in Amazon Route 53 and point to an Application Load Balancer (ALB). Which configuration meets these requirements while minimizing changes and infrastructure overhead?",
        "options": [
          {
            "key": "A",
            "text": "Configure Amazon CloudFront with a custom origin pointing to an EC2 instance running Apache"
          },
          {
            "key": "B",
            "text": "Configure a Route 53 active-passive failover routing policy directing traffic to a static error page hosted in Amazon S3 when Route 53 health checks detect the ALB is unhealthy"
          },
          {
            "key": "C",
            "text": "Configure a Route 53 latency-based routing policy pointing to an EC2 error server in another Region"
          },
          {
            "key": "D",
            "text": "Configure a Route 53 active-active policy across the ALB and an Auto Scaling group of EC2 error servers"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Route 53 **active-passive failover** with a health check on the ALB automatically serves a zero-maintenance static error page from **Amazon S3** if the primary ALB fails."
      },
      {
        "id": 2,
        "domain": "D3",
        "task": "T3.4",
        "prompt": "A solutions architect is designing a high-performance computing (HPC) workload on Amazon EC2. The EC2 instances must communicate frequently with each other and require ultra-low latency and high 10 Gbps+ network throughput. Which EC2 placement configuration meets this requirement?",
        "options": [
          {
            "key": "A",
            "text": "Launch the EC2 instances in a Cluster placement group within a single Availability Zone"
          },
          {
            "key": "B",
            "text": "Launch the EC2 instances in a Spread placement group across multiple Availability Zones"
          },
          {
            "key": "C",
            "text": "Launch the EC2 instances in a Partition placement group across two Regions"
          },
          {
            "key": "D",
            "text": "Launch the EC2 instances in an Auto Scaling group spanning three Availability Zones"
          }
        ],
        "answers": [
          "A"
        ],
        "rationale": "**Cluster placement groups** pack EC2 instances close together in a single AZ for 10 Gbps+ ultra-low-latency HPC networking."
      },
      {
        "id": 3,
        "domain": "D3",
        "task": "T3.4",
        "prompt": "A company hosts a global web application where users across six continents upload and download unique media files up to several gigabytes in size. The team wants a cost-effective solution to minimize long-distance upload and download latency to Amazon S3. What should a solutions architect recommend?",
        "options": [
          {
            "key": "A",
            "text": "Enable Amazon S3 Transfer Acceleration on the S3 bucket"
          },
          {
            "key": "B",
            "text": "Deploy Amazon EC2 instances in every AWS Region to proxy uploads to S3"
          },
          {
            "key": "C",
            "text": "Use AWS Direct Connect from every customer location"
          },
          {
            "key": "D",
            "text": "Enable S3 Cross-Region Replication (CRR) to five AWS Regions"
          }
        ],
        "answers": [
          "A"
        ],
        "rationale": "**S3 Transfer Acceleration** routes global uploads/downloads through the nearest CloudFront Edge Location over the AWS backbone to S3."
      },
      {
        "id": 4,
        "domain": "D3",
        "task": "T3.1",
        "prompt": "A company is migrating an on-premises Windows file server farm that relies on SMB shares and Distributed File System Replication (DFSR) to keep files synchronized across sites. Which AWS managed storage service should replace the Windows file server farm with the LEAST operational overhead?",
        "options": [
          {
            "key": "A",
            "text": "Amazon EFS"
          },
          {
            "key": "B",
            "text": "Amazon FSx for Windows File Server"
          },
          {
            "key": "C",
            "text": "Amazon S3"
          },
          {
            "key": "D",
            "text": "AWS Storage Gateway Volume Gateway"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon FSx for Windows File Server** is fully managed native Windows SMB storage with Active Directory and **DFSR** support."
      },
      {
        "id": 5,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "A legacy application processes data in two stages, where Stage 2 takes significantly longer than Stage 1. The company is rewriting the app as two microservices on Amazon ECS that must scale independently without dropping messages during traffic bursts. How should a solutions architect decouple the microservices?",
        "options": [
          {
            "key": "A",
            "text": "Write Stage 1 output to an Amazon S3 bucket and trigger Stage 2 on a nightly cron job"
          },
          {
            "key": "B",
            "text": "Have Microservice 1 send messages to an Amazon SQS queue and have Microservice 2 poll and process messages from the queue"
          },
          {
            "key": "C",
            "text": "Have Microservice 1 publish to Amazon SNS and have Microservice 2 pull from SNS"
          },
          {
            "key": "D",
            "text": "Have Microservice 1 write directly to Microservice 2 over synchronous HTTP REST calls"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon SQS** decouples microservices with a durable pull-based queue so Microservice 1 and 2 scale independently with zero dropped messages."
      },
      {
        "id": 6,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "A company captures clickstream data from multiple websites and previously loaded it nightly into Amazon Redshift. They want to move to **near-real-time** streaming ingestion and SQL analytics with **minimal operational overhead and lowest cost**. Which **TWO** AWS services should they combine? *(Choose TWO)*",
        "options": [
          {
            "key": "A",
            "text": "Amazon EC2 running self-managed Apache Kafka"
          },
          {
            "key": "B",
            "text": "AWS Lambda polling Amazon S3 every minute"
          },
          {
            "key": "C",
            "text": "Amazon Kinesis Data Streams with custom EC2 consumers"
          },
          {
            "key": "D",
            "text": "Amazon Data Firehose (Kinesis Data Firehose)"
          },
          {
            "key": "E",
            "text": "Amazon Managed Service for Apache Flink (Kinesis Data Analytics)"
          }
        ],
        "answers": [
          "D",
          "E"
        ],
        "rationale": "**Data Firehose** delivers near-real-time streams with zero management (cheaper/simpler than Kinesis Data Streams), paired with **Managed Flink / Kinesis Data Analytics** for streaming SQL."
      },
      {
        "id": 7,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "An application runs on Amazon EC2 instances behind an ALB in a Multi-AZ Auto Scaling group. On the **first day of every month at midnight**, a financial batch job runs and immediately spikes CPU to 100%, causing downtime before reactive scaling finishes. What should the solutions architect recommend?",
        "options": [
          {
            "key": "A",
            "text": "Place Amazon CloudFront in front of the ALB"
          },
          {
            "key": "B",
            "text": "Configure an EC2 Auto Scaling scheduled scaling policy based on the monthly schedule"
          },
          {
            "key": "C",
            "text": "Switch to a simple scaling policy with a 15-minute cooldown"
          },
          {
            "key": "D",
            "text": "Move the EC2 instances into a single Availability Zone"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Because the spike happens on a **known, predictable monthly schedule**, an EC2 Auto Scaling **scheduled scaling policy** pre-scales capacity before midnight."
      },
      {
        "id": 8,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A multi-tier news website runs on EC2 behind an ALB in an Auto Scaling group across multiple AZs and uses an **Amazon Aurora** database. The architect must make the site more resilient to sudden surges in **read requests** for articles. Which **TWO** changes should they implement? *(Choose TWO)*",
        "options": [
          {
            "key": "A",
            "text": "Add AWS Direct Connect"
          },
          {
            "key": "B",
            "text": "Add Amazon Aurora Read Replicas"
          },
          {
            "key": "C",
            "text": "Add AWS Shield Standard"
          },
          {
            "key": "D",
            "text": "Place an Amazon CloudFront distribution in front of the ALB"
          },
          {
            "key": "E",
            "text": "Move Aurora to a Single-AZ deployment"
          }
        ],
        "answers": [
          "B",
          "D"
        ],
        "rationale": "**Aurora Read Replicas** offload database read traffic (and provide failover), while **CloudFront** caches news articles at Edge Locations in front of the ALB."
      },
      {
        "id": 9,
        "domain": "D3",
        "task": "T3.3",
        "prompt": "An application uses an Amazon Aurora Multi-AZ database. Performance metrics reveal that heavy **read queries** are causing high I/O and adding latency to **write requests** on the primary instance. What is the MOST economical way to separate reads from writes?",
        "options": [
          {
            "key": "A",
            "text": "Upgrade the primary DB instance to the largest memory-optimized class"
          },
          {
            "key": "B",
            "text": "Create an Aurora Read Replica and update the application to send read queries to the reader endpoint"
          },
          {
            "key": "C",
            "text": "Enable Multi-AZ standby read routing on the primary instance"
          },
          {
            "key": "D",
            "text": "Migrate the database to Amazon Redshift"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Whenever reads cause high I/O and slow down writes on RDS/Aurora, offload reads to a **Read Replica** via the reader endpoint. (Multi-AZ standby cannot serve reads.)"
      },
      {
        "id": 10,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A recently acquired company must migrate **50 TB** of application data to AWS within 3 weeks. After migration, both the company and its parent company require **private, secure network connectivity with consistent throughput** from their on-premises data centers to AWS. Which combination meets both requirements?",
        "options": [
          {
            "key": "A",
            "text": "AWS Site-to-Site VPN for initial transfer and Amazon S3 Transfer Acceleration for ongoing access"
          },
          {
            "key": "B",
            "text": "AWS Snowball Edge for the initial 50 TB transfer and AWS Direct Connect for ongoing private connectivity"
          },
          {
            "key": "C",
            "text": "AWS DataSync over public internet for initial transfer and Internet Gateway for ongoing access"
          },
          {
            "key": "D",
            "text": "AWS Storage Gateway for initial transfer and VPC Peering for ongoing connectivity"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Snowball Edge** handles offline 50 TB initial migration quickly; **AWS Direct Connect** provides private, consistent-throughput ongoing connectivity."
      },
      {
        "id": 11,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A company runs EC2 instances in **private subnets** that continuously read and write terabytes of objects in **Amazon S3**. Currently, traffic routes through a NAT Gateway, creating high per-GB processing fees. Security mandates that S3 traffic never traverse the public internet. What is the MOST cost-effective solution?",
        "options": [
          {
            "key": "A",
            "text": "Create an Interface VPC Endpoint for Amazon S3 in each subnet"
          },
          {
            "key": "B",
            "text": "Create a Gateway VPC Endpoint for Amazon S3 and associate it with the private subnet route tables"
          },
          {
            "key": "C",
            "text": "Attach Elastic IPs to the private EC2 instances"
          },
          {
            "key": "D",
            "text": "Deploy a third-party NAT appliance on EC2"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "A **Gateway VPC Endpoint** for S3 is **100% FREE ($0)** and eliminates NAT Gateway data processing charges while keeping traffic off the public internet."
      },
      {
        "id": 12,
        "domain": "D1",
        "task": "T1.1",
        "prompt": "A media company hosts downloadable video courses in a private Amazon S3 bucket behind **Amazon CloudFront**. Users recently discovered the direct S3 bucket URLs and bypassed CloudFront paywalls. How should the architect restrict access so objects are ONLY accessible through CloudFront?",
        "options": [
          {
            "key": "A",
            "text": "Enable S3 Transfer Acceleration on the bucket"
          },
          {
            "key": "B",
            "text": "Configure CloudFront Origin Access Control (OAC) and update the S3 bucket policy to allow access only from the CloudFront distribution"
          },
          {
            "key": "C",
            "text": "Move the S3 bucket into a private VPC subnet"
          },
          {
            "key": "D",
            "text": "Enable S3 Versioning and delete public ACLs only"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "CloudFront **Origin Access Control (OAC)** + an S3 bucket policy ensures objects can ONLY be fetched via CloudFront, blocking direct S3 URLs."
      },
      {
        "id": 13,
        "domain": "D1",
        "task": "T1.1",
        "prompt": "An enterprise manages 40 AWS accounts in **AWS Organizations**. The security officer wants to ensure that **no IAM user or even the root user** in any member account can disable AWS CloudTrail or launch EC2 instances outside `us-east-1`. What should the architect implement?",
        "options": [
          {
            "key": "A",
            "text": "IAM Permission Boundaries on every IAM user"
          },
          {
            "key": "B",
            "text": "Service Control Policies (SCPs) attached to the Organizational Units (OUs) with explicit `Deny` statements"
          },
          {
            "key": "C",
            "text": "Amazon GuardDuty suppression rules"
          },
          {
            "key": "D",
            "text": "VPC Network ACLs in every account"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Service Control Policies (SCPs)** in AWS Organizations enforce hard guardrails across OUs that override even member account root users."
      },
      {
        "id": 14,
        "domain": "D1",
        "task": "T1.1",
        "prompt": "Security auditors found that engineers are using an SSH bastion host in a public subnet with shared `.pem` private keys to troubleshoot private EC2 instances. The CISO mandates **removing port 22, eliminating SSH keys, and logging every shell command** to CloudWatch Logs. Which solution meets these requirements with the LEAST operational overhead?",
        "options": [
          {
            "key": "A",
            "text": "Move the bastion host to a private subnet behind an NLB"
          },
          {
            "key": "B",
            "text": "Use AWS Systems Manager (SSM) Session Manager with an IAM Instance Profile on the EC2 instances and decommission the bastion host"
          },
          {
            "key": "C",
            "text": "Rotate the `.pem` keys weekly using AWS Secrets Manager"
          },
          {
            "key": "D",
            "text": "Place AWS WAF in front of the bastion host"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**SSM Session Manager** provides audited, IAM-controlled shell access to private EC2s with zero bastion hosts, zero SSH keys, and no port 22."
      },
      {
        "id": 15,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A financial services firm must store trade confirmation records in Amazon S3 for **7 years** under SEC Rule 17a-4 (WORM — Write-Once-Read-Many). **Not even the AWS account root user** may delete or overwrite any record before the 7-year period expires. Which S3 feature satisfies this?",
        "options": [
          {
            "key": "A",
            "text": "S3 Versioning with MFA Delete"
          },
          {
            "key": "B",
            "text": "S3 Object Lock in Compliance mode"
          },
          {
            "key": "C",
            "text": "S3 Object Lock in Governance mode"
          },
          {
            "key": "D",
            "text": "S3 Glacier Vault with IAM Deny policy"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**S3 Object Lock in Compliance mode** enforces WORM where not even the AWS account root user can delete objects before retention expires."
      },
      {
        "id": 16,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A company needs to encrypt sensitive customer files at rest in Amazon S3 and must maintain a **complete audit trail in AWS CloudTrail** showing every time an encryption key is used, plus enforce separate IAM permissions for key administration vs. data access. Which S3 encryption option should be selected?",
        "options": [
          {
            "key": "A",
            "text": "SSE-S3 (Amazon S3-managed keys)"
          },
          {
            "key": "B",
            "text": "SSE-KMS with a Customer Managed Key (CMK)"
          },
          {
            "key": "C",
            "text": "Client-side encryption without KMS"
          },
          {
            "key": "D",
            "text": "TLS 1.3 only"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**SSE-KMS (CMK)** logs every key usage event in CloudTrail and allows separate IAM policies for key administration vs. data access."
      },
      {
        "id": 17,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A trading platform requires a load balancer that handles **millions of TCP requests per second** with ultra-low latency and provides **static Elastic IP addresses** so external banking partners can allowlist the endpoints in their corporate firewalls. Which load balancer should be chosen?",
        "options": [
          {
            "key": "A",
            "text": "Application Load Balancer (ALB)"
          },
          {
            "key": "B",
            "text": "Network Load Balancer (NLB)"
          },
          {
            "key": "C",
            "text": "Gateway Load Balancer (GWLB)"
          },
          {
            "key": "D",
            "text": "Classic Load Balancer"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Network Load Balancer (NLB)** handles millions of Layer 4 TCP/UDP requests/sec at ultra-low latency and provides **static Elastic IPs** for firewall allowlisting."
      },
      {
        "id": 18,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "A microservices web application routes `/orders/*` to an ECS cluster, `/images/*` to a Lambda function, and `/admin/*` to an EC2 Auto Scaling group—all behind a single HTTPS domain. Which Elastic Load Balancer supports path-based Layer 7 routing?",
        "options": [
          {
            "key": "A",
            "text": "Network Load Balancer (NLB)"
          },
          {
            "key": "B",
            "text": "Application Load Balancer (ALB)"
          },
          {
            "key": "C",
            "text": "Gateway Load Balancer (GWLB)"
          },
          {
            "key": "D",
            "text": "AWS Global Accelerator alone"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Application Load Balancer (ALB)** operates at Layer 7 and natively supports path-based (`/orders/*`, `/images/*`) and host-based routing."
      },
      {
        "id": 19,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A company runs a mission-critical application in `us-east-1` and requires a disaster recovery strategy in `us-west-2` with an **RTO of tens of minutes** and low ongoing cost. The core database must replicate continuously in `us-west-2`, while the EC2 application servers remain **stopped** until a disaster occurs. Which DR strategy is this?",
        "options": [
          {
            "key": "A",
            "text": "Backup and Restore"
          },
          {
            "key": "B",
            "text": "Pilot Light"
          },
          {
            "key": "C",
            "text": "Warm Standby"
          },
          {
            "key": "D",
            "text": "Multi-Site Active-Active"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Pilot Light** keeps the core database replicating live in the DR Region while EC2 app servers stay stopped until failover (tens of minutes RTO)."
      },
      {
        "id": 20,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A global e-commerce application requires an **RTO of under 5 minutes** in a secondary AWS Region. A **scaled-down, fully functional copy** of the web, app, and database tiers must run continuously in the DR Region and scale out rapidly during failover. Which DR strategy should the architect design?",
        "options": [
          {
            "key": "A",
            "text": "Backup and Restore"
          },
          {
            "key": "B",
            "text": "Pilot Light"
          },
          {
            "key": "C",
            "text": "Warm Standby"
          },
          {
            "key": "D",
            "text": "Cold Standby"
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "**Warm Standby** runs a scaled-down, always-on full copy of the stack in the DR Region for rapid scale-out (minutes RTO)."
      },
      {
        "id": 21,
        "domain": "D3",
        "task": "T3.3",
        "prompt": "A mission-critical relational database hosted on Amazon EC2 requires **sub-millisecond latency, 80,000 sustained IOPS, and 99.999% volume durability**. Which Amazon EBS volume type meets these requirements?",
        "options": [
          {
            "key": "A",
            "text": "`gp3` (General Purpose SSD)"
          },
          {
            "key": "B",
            "text": "`io2` / `io2 Block Express` (Provisioned IOPS SSD)"
          },
          {
            "key": "C",
            "text": "`st1` (Throughput Optimized HDD)"
          },
          {
            "key": "D",
            "text": "`sc1` (Cold HDD)"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**EBS `io2` / `io2 Block Express`** delivers up to 256,000 IOPS, sub-millisecond latency, and 99.999% durability for mission-critical databases."
      },
      {
        "id": 22,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "A big-data analytics cluster running Apache Kafka on Amazon EC2 processes large, frequent **sequential reads and writes** across 10 TB volumes and does NOT boot from these volumes. Which EBS volume type delivers the best throughput per dollar?",
        "options": [
          {
            "key": "A",
            "text": "`gp3`"
          },
          {
            "key": "B",
            "text": "`io2`"
          },
          {
            "key": "C",
            "text": "`st1` (Throughput Optimized HDD)"
          },
          {
            "key": "D",
            "text": "`sc1` (Cold HDD)"
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "**EBS `st1` (Throughput Optimized HDD)** is low-cost magnetic storage built for frequent, large sequential throughput workloads like Kafka (non-boot)."
      },
      {
        "id": 23,
        "domain": "D3",
        "task": "T3.1",
        "prompt": "A machine learning team runs a high-performance computing (HPC) training cluster on EC2 that needs **sub-millisecond latency and hundreds of GB/s throughput** from a POSIX-compliant parallel file system directly synchronized with training datasets in Amazon S3. Which service should they deploy?",
        "options": [
          {
            "key": "A",
            "text": "Amazon EFS"
          },
          {
            "key": "B",
            "text": "Amazon FSx for Lustre"
          },
          {
            "key": "C",
            "text": "Amazon FSx for Windows File Server"
          },
          {
            "key": "D",
            "text": "AWS Storage Gateway"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon FSx for Lustre** provides sub-millisecond, hundreds-of-GB/s parallel POSIX storage integrated natively with Amazon S3 for HPC/ML."
      },
      {
        "id": 24,
        "domain": "D3",
        "task": "T3.3",
        "prompt": "A serverless application uses **AWS Lambda** functions that experience sudden bursts of 5,000 concurrent executions, each querying an **Amazon RDS for PostgreSQL** database. During spikes, the database crashes with `\"too many connections\"` errors. What is the MOST effective architectural fix with the LEAST operational overhead?",
        "options": [
          {
            "key": "A",
            "text": "Increase the Lambda timeout to 15 minutes"
          },
          {
            "key": "B",
            "text": "Deploy Amazon RDS Proxy between the Lambda functions and the RDS database to pool and share connections"
          },
          {
            "key": "C",
            "text": "Switch the RDS instance to Multi-AZ"
          },
          {
            "key": "D",
            "text": "Move the Lambda functions into a public subnet"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon RDS Proxy** pools and shares thousands of concurrent Lambda database connections so RDS never exhausts max connections."
      },
      {
        "id": 25,
        "domain": "D3",
        "task": "T3.3",
        "prompt": "An online gaming leaderboard backed by **Amazon DynamoDB** experiences heavy read spikes during tournaments and needs read latency reduced from **single-digit milliseconds down to microseconds** without rewriting DynamoDB API calls. Which service should be added?",
        "options": [
          {
            "key": "A",
            "text": "Amazon ElastiCache for Memcached"
          },
          {
            "key": "B",
            "text": "Amazon DynamoDB Accelerator (DAX)"
          },
          {
            "key": "C",
            "text": "Amazon CloudFront"
          },
          {
            "key": "D",
            "text": "Amazon RDS Proxy"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**DynamoDB Accelerator (DAX)** is a drop-in, API-compatible in-memory cache reducing DynamoDB read latency from milliseconds to microseconds."
      },
      {
        "id": 26,
        "domain": "D3",
        "task": "T3.3",
        "prompt": "An e-commerce site uses an RDS PostgreSQL database and wants to offload repetitive product-catalog reads to an in-memory cache that supports **Multi-AZ automatic failover, data persistence, and sorted sets** for real-time top-seller leaderboards. Which caching engine fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "Amazon ElastiCache for Memcached"
          },
          {
            "key": "B",
            "text": "Amazon ElastiCache for Redis"
          },
          {
            "key": "C",
            "text": "Amazon DAX"
          },
          {
            "key": "D",
            "text": "Amazon S3"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**ElastiCache for Redis** provides Multi-AZ automatic failover, persistence, and sorted sets (leaderboards), unlike Memcached."
      },
      {
        "id": 27,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "An enterprise has 35 VPCs across multiple accounts and an on-premises data center connected via AWS Direct Connect. Maintaining a full mesh of VPC Peering connections has become unmanageable because VPC Peering is non-transitive. Which service simplifies this into a **central hub-and-spoke network**?",
        "options": [
          {
            "key": "A",
            "text": "AWS Direct Connect Gateway alone"
          },
          {
            "key": "B",
            "text": "AWS Transit Gateway"
          },
          {
            "key": "C",
            "text": "AWS PrivateLink"
          },
          {
            "key": "D",
            "text": "Amazon Route 53 Resolver"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Transit Gateway** acts as a regional transitive hub-and-spoke router connecting dozens/hundreds of VPCs and Direct Connect cleanly."
      },
      {
        "id": 28,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A company's private EC2 instances need to read secrets from **AWS Secrets Manager** and send messages to **Amazon SQS** without traversing the public internet or paying NAT Gateway data transfer fees. Which VPC feature enables private access to these two services?",
        "options": [
          {
            "key": "A",
            "text": "Gateway VPC Endpoints"
          },
          {
            "key": "B",
            "text": "Interface VPC Endpoints (AWS PrivateLink)"
          },
          {
            "key": "C",
            "text": "Internet Gateway"
          },
          {
            "key": "D",
            "text": "VPC Peering"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Interface VPC Endpoints (AWS PrivateLink)** provide private ENI access to AWS services other than S3/DynamoDB (like Secrets Manager and SQS)."
      },
      {
        "id": 29,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "An order-processing workflow must guarantee that every payment message is processed **exactly once and in strict chronological order**. Which messaging service configuration satisfies this requirement?",
        "options": [
          {
            "key": "A",
            "text": "Amazon SQS Standard Queue"
          },
          {
            "key": "B",
            "text": "Amazon SQS FIFO Queue"
          },
          {
            "key": "C",
            "text": "Amazon SNS Standard Topic"
          },
          {
            "key": "D",
            "text": "Amazon EventBridge"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon SQS FIFO** guarantees strict first-in-first-out ordering and exactly-once processing."
      },
      {
        "id": 30,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "An application publishes a single `OrderCreated` event that must trigger **three independent downstream microservices** (Billing, Shipping, and Fraud Detection) simultaneously, where each service scales at its own pace and retries failed messages without losing data. Which pattern is BEST?",
        "options": [
          {
            "key": "A",
            "text": "Single Amazon SQS queue polled by all three services"
          },
          {
            "key": "B",
            "text": "SNS + SQS Fan-Out (publish to an SNS topic subscribed by three separate SQS queues)"
          },
          {
            "key": "C",
            "text": "Synchronous REST calls from Order service to all three services"
          },
          {
            "key": "D",
            "text": "Amazon S3 Event Notification to one Lambda function"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "The **SNS + SQS Fan-Out** pattern pushes one event to multiple independent SQS queues so each microservice scales and retries independently."
      },
      {
        "id": 31,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A media streaming platform has strict regional licensing laws: users in Germany must be routed ONLY to servers in `eu-central-1`, while users in the US must be routed to `us-east-1`. Which **Amazon Route 53** routing policy enforces country-based routing?",
        "options": [
          {
            "key": "A",
            "text": "Latency-based routing"
          },
          {
            "key": "B",
            "text": "Geolocation routing"
          },
          {
            "key": "C",
            "text": "Weighted routing"
          },
          {
            "key": "D",
            "text": "Failover routing"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Route 53 Geolocation routing** routes strictly by user country/continent for legal or licensing compliance."
      },
      {
        "id": 32,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A global SaaS company runs identical application stacks in `us-east-1`, `eu-west-1`, and `ap-southeast-1`. They want Route 53 to automatically send every user to whichever Region delivers the **fastest round-trip network response**. Which Route 53 policy should they configure?",
        "options": [
          {
            "key": "A",
            "text": "Geolocation routing"
          },
          {
            "key": "B",
            "text": "Latency-based routing"
          },
          {
            "key": "C",
            "text": "Simple routing"
          },
          {
            "key": "D",
            "text": "Multivalue answer routing"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Route 53 Latency-based routing** sends users to whichever AWS Region provides the lowest measured round-trip latency."
      },
      {
        "id": 33,
        "domain": "D4",
        "task": "T4.3",
        "prompt": "A startup launches a new mobile game backed by **Amazon DynamoDB**. Traffic is completely unpredictable—quiet overnight and spiking 50x when influencers stream the game. Which DynamoDB capacity mode minimizes cost and eliminates manual capacity planning?",
        "options": [
          {
            "key": "A",
            "text": "Provisioned capacity with fixed RCUs/WCUs"
          },
          {
            "key": "B",
            "text": "DynamoDB On-Demand capacity mode"
          },
          {
            "key": "C",
            "text": "DynamoDB Reserved Capacity (3-year)"
          },
          {
            "key": "D",
            "text": "Migrating to Amazon RDS Multi-AZ"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**DynamoDB On-Demand** bills strictly per request and handles sudden 50x unpredictable traffic spikes with zero manual capacity planning."
      },
      {
        "id": 34,
        "domain": "D4",
        "task": "T4.3",
        "prompt": "A company runs a development and reporting **Amazon Aurora** database that is heavily used from 9 AM to 5 PM on weekdays and completely idle nights and weekends. Which option minimizes database costs with the LEAST operational overhead?",
        "options": [
          {
            "key": "A",
            "text": "Aurora Provisioned with 3-year Reserved Instances"
          },
          {
            "key": "B",
            "text": "Amazon Aurora Serverless v2"
          },
          {
            "key": "C",
            "text": "Self-managed PostgreSQL on EC2 Dedicated Hosts"
          },
          {
            "key": "D",
            "text": "Amazon Redshift RA3 multi-node cluster"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Aurora Serverless v2** scales SQL compute capacity up and down automatically in fine-grained increments for intermittent/business-hours workloads."
      },
      {
        "id": 35,
        "domain": "D4",
        "task": "T4.1",
        "prompt": "A company stores 500 TB of user-uploaded files on **Amazon EFS**. Analytics show that 85% of files are never accessed after 30 days, though they must remain instantly accessible via the same POSIX file path. How can the architect cut EFS storage costs by up to 92% with zero application changes?",
        "options": [
          {
            "key": "A",
            "text": "Copy old files manually to S3 Glacier Deep Archive"
          },
          {
            "key": "B",
            "text": "Enable an EFS Lifecycle Policy to transition files to EFS Infrequent Access (EFS-IA) after 30 days"
          },
          {
            "key": "C",
            "text": "Migrate EFS to Amazon EBS `io2`"
          },
          {
            "key": "D",
            "text": "Switch EFS to Provisioned Throughput mode"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**EFS Lifecycle Policies (EFS-IA)** automatically move untouched files to EFS Infrequent Access (up to 92% cheaper) with the same POSIX path."
      },
      {
        "id": 36,
        "domain": "D4",
        "task": "T4.1",
        "prompt": "A company runs a fleet of 200 legacy Amazon EBS `gp2` volumes. The architect wants to reduce per-GB storage cost by ~20% AND independently provision 5,000 IOPS without over-provisioning volume size. What should they do?",
        "options": [
          {
            "key": "A",
            "text": "Migrate the volumes to Amazon EBS `gp3` using Elastic Volumes (zero downtime)"
          },
          {
            "key": "B",
            "text": "Migrate the volumes to Amazon EBS `io2`"
          },
          {
            "key": "C",
            "text": "Migrate the volumes to Amazon EBS `st1`"
          },
          {
            "key": "D",
            "text": "Move the data to EC2 Instance Store"
          }
        ],
        "answers": [
          "A"
        ],
        "rationale": "Migrating `gp2` → **`gp3`** saves ~20% per GB, provides 3,000 baseline IOPS, and decouples IOPS/throughput from volume size with zero downtime."
      },
      {
        "id": 37,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "A stateless image-processing fleet runs on Amazon EC2 Auto Scaling. The company needs a guaranteed baseline of 4 instances 24/7, while burst capacity up to 40 instances can tolerate interruptions. What is the MOST cost-effective Auto Scaling configuration?",
        "options": [
          {
            "key": "A",
            "text": "Run all 40 instances as On-Demand"
          },
          {
            "key": "B",
            "text": "Use an Auto Scaling Mixed Instances Policy (4 On-Demand/RI baseline + diversified EC2 Spot Instances for burst capacity)"
          },
          {
            "key": "C",
            "text": "Run all 40 instances on Dedicated Hosts"
          },
          {
            "key": "D",
            "text": "Purchase 40 Standard Reserved Instances for 3 years"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "An **Auto Scaling Mixed Instances Policy** guarantees baseline stability with On-Demand/RIs while bursting onto up-to-90%-off diversified **Spot Instances**."
      },
      {
        "id": 38,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A web application needs to allow authenticated mobile users to upload large profile videos directly to a **private Amazon S3 bucket** for 10 minutes without exposing AWS credentials or making the bucket public. What should the architect implement?",
        "options": [
          {
            "key": "A",
            "text": "Embed an IAM user's access key in the mobile app"
          },
          {
            "key": "B",
            "text": "Have the backend generate an Amazon S3 Presigned URL valid for 10 minutes"
          },
          {
            "key": "C",
            "text": "Enable S3 Static Website Hosting"
          },
          {
            "key": "D",
            "text": "Create a public S3 bucket policy"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**S3 Presigned URLs** grant temporary, time-limited upload/download access to a private S3 object without exposing credentials or making the bucket public."
      },
      {
        "id": 39,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A security architect needs to ensure that an Amazon RDS database in a private subnet ONLY accepts PostgreSQL port 5432 connections originating from EC2 instances in the Web Tier Auto Scaling group (whose IP addresses change constantly). What is the BEST Security Group rule?",
        "options": [
          {
            "key": "A",
            "text": "Allow inbound port 5432 from `0.0.0.0/0`"
          },
          {
            "key": "B",
            "text": "Allow inbound port 5432 from the Web Tier Security Group ID"
          },
          {
            "key": "C",
            "text": "Allow inbound port 5432 from the VPC CIDR block"
          },
          {
            "key": "D",
            "text": "Configure a Network ACL allowing all ephemeral ports only"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Security Group referencing** dynamically authorizes any EC2 instance carrying the Web Tier Security Group ID regardless of changing IPs."
      },
      {
        "id": 40,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A company must inspect all inbound and outbound VPC traffic through a fleet of **third-party Palo Alto virtual firewall appliances** in a transparent bump-in-the-wire architecture with automatic horizontal scaling. Which AWS load balancer is purpose-built for this?",
        "options": [
          {
            "key": "A",
            "text": "Application Load Balancer (ALB)"
          },
          {
            "key": "B",
            "text": "Network Load Balancer (NLB)"
          },
          {
            "key": "C",
            "text": "Gateway Load Balancer (GWLB)"
          },
          {
            "key": "D",
            "text": "AWS WAF"
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "**Gateway Load Balancer (GWLB)** transparently routes VPC traffic through horizontally scaled third-party virtual firewall appliances using GENEVE."
      },
      {
        "id": 41,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "An application uses Amazon SQS to process customer invoices. Occasionally, a corrupted message fails processing repeatedly and blocks worker threads. How should the architect isolate failed messages after 3 attempts for developer investigation?",
        "options": [
          {
            "key": "A",
            "text": "Reduce the queue retention period to 1 minute"
          },
          {
            "key": "B",
            "text": "Configure an SQS Dead-Letter Queue (DLQ) with `maxReceiveCount` set to 3"
          },
          {
            "key": "C",
            "text": "Switch from SQS to Amazon SNS"
          },
          {
            "key": "D",
            "text": "Disable Visibility Timeout"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "An **SQS Dead-Letter Queue (DLQ)** isolates poison-pill messages that fail after `maxReceiveCount` attempts for later debugging."
      },
      {
        "id": 42,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A global banking application requires **active-active multi-Region writes and reads** with sub-second cross-Region replication for its NoSQL user-profile store. Which AWS database feature provides this natively?",
        "options": [
          {
            "key": "A",
            "text": "Amazon RDS Read Replicas"
          },
          {
            "key": "B",
            "text": "Amazon DynamoDB Global Tables"
          },
          {
            "key": "C",
            "text": "Amazon ElastiCache for Memcached"
          },
          {
            "key": "D",
            "text": "Amazon EBS Multi-Attach"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**DynamoDB Global Tables** provide fully managed active-active multi-Region NoSQL writes and reads with sub-second replication."
      },
      {
        "id": 43,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A company runs an **Amazon RDS for MySQL** database in `us-east-1` and wants automatic failover to a synchronous standby in another Availability Zone if the primary AZ loses power—with zero data loss (RPO = 0) and automatic DNS endpoint update. What should they enable?",
        "options": [
          {
            "key": "A",
            "text": "RDS Read Replicas"
          },
          {
            "key": "B",
            "text": "RDS Multi-AZ deployment"
          },
          {
            "key": "C",
            "text": "Automated daily snapshots to S3"
          },
          {
            "key": "D",
            "text": "AWS Database Migration Service (DMS)"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**RDS Multi-AZ** synchronously replicates to a standby in another AZ with RPO = 0 and automatic DNS failover."
      },
      {
        "id": 44,
        "domain": "D3",
        "task": "T3.2",
        "prompt": "A financial company runs a low-latency **AWS Lambda** API written in Java. Users complain about occasional 3-second delays on the first request after idle periods (cold starts). How can the architect eliminate cold-start latency?",
        "options": [
          {
            "key": "A",
            "text": "Decrease Lambda memory to 128 MB"
          },
          {
            "key": "B",
            "text": "Enable Lambda Provisioned Concurrency"
          },
          {
            "key": "C",
            "text": "Move Lambda into a VPC with a NAT Gateway"
          },
          {
            "key": "D",
            "text": "Increase the Lambda timeout to 15 minutes"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Lambda Provisioned Concurrency** keeps execution environments pre-warmed to eliminate cold-start latency."
      },
      {
        "id": 45,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "A distributed Apache Cassandra database cluster runs on 24 Amazon EC2 instances in a single Region. The architect wants to minimize the risk of correlated rack hardware failures while allowing Cassandra to remain **topology-aware** of hardware groupings. Which EC2 Placement Group should be used?",
        "options": [
          {
            "key": "A",
            "text": "Cluster placement group"
          },
          {
            "key": "B",
            "text": "Spread placement group"
          },
          {
            "key": "C",
            "text": "Partition placement group"
          },
          {
            "key": "D",
            "text": "Dedicated Host group"
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "**Partition placement groups** spread large distributed clusters (Cassandra, HDFS, Kafka) across isolated hardware partitions with topology awareness."
      },
      {
        "id": 46,
        "domain": "D3",
        "task": "T3.2",
        "prompt": "A critical high-availability application runs on **5 Amazon EC2 instances** in a single Availability Zone. Every single instance must reside on **strictly separate physical hardware racks** to minimize simultaneous failures. Which placement group fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "Cluster placement group"
          },
          {
            "key": "B",
            "text": "Spread placement group"
          },
          {
            "key": "C",
            "text": "Partition placement group"
          },
          {
            "key": "D",
            "text": "Auto Scaling default placement"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Spread placement groups** place critical instances (max 7 per AZ) on strictly distinct physical hardware racks."
      },
      {
        "id": 47,
        "domain": "D4",
        "task": "T4.4",
        "prompt": "A research university publishes a 200 TB public genomics dataset in Amazon S3. External researchers from other AWS accounts download terabytes daily, driving up the university's outbound data transfer bill. How can the university keep the dataset in S3 while shifting download costs to the researchers?",
        "options": [
          {
            "key": "A",
            "text": "Move the bucket to S3 Glacier Deep Archive"
          },
          {
            "key": "B",
            "text": "Enable S3 Requester Pays on the bucket"
          },
          {
            "key": "C",
            "text": "Enable S3 Transfer Acceleration"
          },
          {
            "key": "D",
            "text": "Add a Gateway VPC Endpoint"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**S3 Requester Pays** shifts data transfer and request charges from the bucket owner to the external AWS account downloading the data."
      },
      {
        "id": 48,
        "domain": "D4",
        "task": "T4.4",
        "prompt": "A company serves millions of static product images daily from Amazon S3 directly to global users over the public internet, resulting in high S3 GET request and internet egress charges. What architecture reduces outbound data transfer costs AND improves page load speed?",
        "options": [
          {
            "key": "A",
            "text": "Place Amazon CloudFront in front of Amazon S3 (S3-to-CloudFront transfer is free, and CloudFront caches assets at Edge Locations)"
          },
          {
            "key": "B",
            "text": "Replicate the S3 bucket to 6 AWS Regions"
          },
          {
            "key": "C",
            "text": "Move the images to Amazon EFS"
          },
          {
            "key": "D",
            "text": "Put an Application Load Balancer in front of S3"
          }
        ],
        "answers": [
          "A"
        ],
        "rationale": "**CloudFront** caches assets at Edge Locations (reducing S3 requests and internet egress), and data transfer from S3 to CloudFront is **free ($0)**."
      },
      {
        "id": 49,
        "domain": "D1",
        "task": "T1.1",
        "prompt": "A SaaS company needs to grant an external auditing partner **read-only access** to specific resources in its AWS account without creating long-term IAM users or sharing static access keys. What is the AWS security best practice?",
        "options": [
          {
            "key": "A",
            "text": "Create an IAM user for the partner and email the access keys"
          },
          {
            "key": "B",
            "text": "Create a cross-account IAM Role with a trust policy (and External ID) that the partner assumes via AWS STS `AssumeRole`"
          },
          {
            "key": "C",
            "text": "Share the AWS root account credentials temporarily"
          },
          {
            "key": "D",
            "text": "Make the S3 buckets publicly readable for 24 hours"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "A **cross-account IAM Role** assumed via **STS `AssumeRole`** (with External ID) provides temporary credentials with zero static keys."
      },
      {
        "id": 50,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A company wants to store application configuration strings (non-sensitive URLs and feature flags) at **no cost**, while storing RDS database passwords with **automatic 30-day rotation**. Which **TWO** services should they use? *(Choose TWO)*",
        "options": [
          {
            "key": "A",
            "text": "AWS Systems Manager Parameter Store (Standard tier) for free config strings"
          },
          {
            "key": "B",
            "text": "AWS Secrets Manager for auto-rotated DB passwords"
          },
          {
            "key": "C",
            "text": "AWS KMS for storing plaintext config strings"
          },
          {
            "key": "D",
            "text": "AWS Artifact for DB passwords"
          },
          {
            "key": "E",
            "text": "Amazon S3 public bucket for feature flags"
          }
        ],
        "answers": [
          "A",
          "B"
        ],
        "rationale": "**SSM Parameter Store (Standard)** stores config strings for free; **AWS Secrets Manager** natively supports automatic DB password rotation."
      },
      {
        "id": 51,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A regulated healthcare company requires an S3 bucket to automatically replicate newly uploaded patient files to a **different AWS Region AND a different AWS account** for compliance isolation. What prerequisite must be enabled on **both** the source and destination S3 buckets?",
        "options": [
          {
            "key": "A",
            "text": "S3 Transfer Acceleration"
          },
          {
            "key": "B",
            "text": "S3 Versioning"
          },
          {
            "key": "C",
            "text": "S3 Static Website Hosting"
          },
          {
            "key": "D",
            "text": "S3 Intelligent-Tiering"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**S3 Versioning** is a mandatory prerequisite on BOTH the source and destination buckets for S3 Cross-Region Replication (CRR)."
      },
      {
        "id": 52,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A company runs a global application on **Amazon Aurora** in `us-east-1` and needs disaster recovery in `eu-west-1` with **RPO under 1 second and RTO under 1 minute**, plus low-latency local reads for European users. Which feature meets these requirements?",
        "options": [
          {
            "key": "A",
            "text": "Standard RDS daily snapshots copied to `eu-west-1`"
          },
          {
            "key": "B",
            "text": "Amazon Aurora Global Database"
          },
          {
            "key": "C",
            "text": "RDS Multi-AZ in `us-east-1`"
          },
          {
            "key": "D",
            "text": "AWS DMS continuous replication to EC2"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Aurora Global Database** provides <1 second cross-Region storage replication, <1 minute DR failover, and local secondary Region reads."
      },
      {
        "id": 53,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A DevOps team wants to roll out a new version (v2) of a web application by sending **10% of user traffic to v2 and 90% to v1** via DNS before shifting 100% over. Which Route 53 routing policy supports percentage-based canary testing?",
        "options": [
          {
            "key": "A",
            "text": "Failover routing"
          },
          {
            "key": "B",
            "text": "Weighted routing"
          },
          {
            "key": "C",
            "text": "Latency routing"
          },
          {
            "key": "D",
            "text": "Geolocation routing"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Route 53 Weighted routing** splits traffic proportionally (e.g., 90/10) for canary and A/B testing."
      },
      {
        "id": 54,
        "domain": "D3",
        "task": "T3.1",
        "prompt": "A company needs to upload 50 GB video archive files from an application into Amazon S3 as quickly and reliably as possible, with the ability to resume individual failed parts rather than restarting the entire 50 GB upload. Which S3 capability should the developers implement?",
        "options": [
          {
            "key": "A",
            "text": "S3 Single-PUT upload"
          },
          {
            "key": "B",
            "text": "S3 Multipart Upload"
          },
          {
            "key": "C",
            "text": "S3 Lifecycle Policy"
          },
          {
            "key": "D",
            "text": "S3 Select"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**S3 Multipart Upload** splits large files (>100 MB; required >5 GB) into parallel chunks for faster, resumable uploads."
      },
      {
        "id": 55,
        "domain": "D4",
        "task": "T4.3",
        "prompt": "A company migrates its Linux containerized microservices on Amazon ECS and its AWS Lambda functions from x86 processors to **AWS Graviton (ARM)** processors. What is the PRIMARY architectural benefit?",
        "options": [
          {
            "key": "A",
            "text": "Up to 40% better price-performance and lower energy/carbon footprint"
          },
          {
            "key": "B",
            "text": "Automatic Multi-Region Active-Active failover"
          },
          {
            "key": "C",
            "text": "Elimination of IAM Roles"
          },
          {
            "key": "D",
            "text": "Free outbound internet data transfer"
          }
        ],
        "answers": [
          "A"
        ],
        "rationale": "**AWS Graviton (ARM)** delivers up to 40% better price-performance and lower energy/carbon footprint across EC2, ECS, Lambda, and RDS."
      },
      {
        "id": 56,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "An enterprise has 25 AWS accounts in AWS Organizations and wants to centrally deploy and automatically enforce **AWS WAF web ACLs and AWS Shield Advanced** protections across all existing and newly created accounts. Which service automates this?",
        "options": [
          {
            "key": "A",
            "text": "AWS Security Hub"
          },
          {
            "key": "B",
            "text": "AWS Firewall Manager"
          },
          {
            "key": "C",
            "text": "AWS Config alone"
          },
          {
            "key": "D",
            "text": "Amazon GuardDuty"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Firewall Manager** centrally configures and enforces WAF, Shield Advanced, and Security Group rules across all accounts in AWS Organizations."
      },
      {
        "id": 57,
        "domain": "D1",
        "task": "T1.1",
        "prompt": "A company wants to delegate IAM user and role creation to its application development teams, **while guaranteeing** that developers can NEVER grant any newly created role permissions to delete CloudTrail or modify VPCs—even if they attach `AdministratorAccess`. What IAM feature enforces this ceiling?",
        "options": [
          {
            "key": "A",
            "text": "IAM Groups"
          },
          {
            "key": "B",
            "text": "IAM Permission Boundaries"
          },
          {
            "key": "C",
            "text": "Amazon Cognito"
          },
          {
            "key": "D",
            "text": "AWS Artifact"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**IAM Permission Boundaries** set the absolute maximum permissions an IAM role or user can ever obtain, even if granted broad policies."
      },
      {
        "id": 58,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "An event-driven architecture must coordinate a 6-step order fulfillment workflow—including parallel inventory checks, retries with exponential backoff, and a human approval pause lasting 48 hours—without writing custom state-tracking code. Which AWS service should orchestrate this?",
        "options": [
          {
            "key": "A",
            "text": "Amazon SQS"
          },
          {
            "key": "B",
            "text": "AWS Step Functions"
          },
          {
            "key": "C",
            "text": "Amazon SNS"
          },
          {
            "key": "D",
            "text": "Amazon EventBridge alone"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Step Functions** visually orchestrates complex multi-step workflows with parallel branches, retries, and long-running human approvals (up to 1 year)."
      },
      {
        "id": 59,
        "domain": "D4",
        "task": "T4.4",
        "prompt": "A company has a high-throughput analytics cluster where 12 chatty EC2 worker nodes exchange **50 TB of intermediate shuffle data per day** between nodes. To **minimize inter-node data transfer costs**, how should the architect place these temporary analytics nodes?",
        "options": [
          {
            "key": "A",
            "text": "Spread them across 3 Availability Zones"
          },
          {
            "key": "B",
            "text": "Place them inside the same Availability Zone (eliminates cross-AZ data transfer fees)"
          },
          {
            "key": "C",
            "text": "Spread them across 2 AWS Regions"
          },
          {
            "key": "D",
            "text": "Route traffic between nodes through a NAT Gateway"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Keeping chatty temporary analytics nodes inside the **same Availability Zone** eliminates cross-AZ data transfer charges."
      },
      {
        "id": 60,
        "domain": "D3",
        "task": "T3.4",
        "prompt": "An enterprise runs an application on Amazon EC2 that connects to an on-premises Oracle database over **AWS Direct Connect**. Because Direct Connect is a single physical fiber circuit, the architect must add an **encrypted, low-cost backup failover path** in case the Direct Connect fiber is cut. What should they configure?",
        "options": [
          {
            "key": "A",
            "text": "A second Internet Gateway"
          },
          {
            "key": "B",
            "text": "An AWS Site-to-Site VPN backup connection over the public internet with BGP failover"
          },
          {
            "key": "C",
            "text": "Amazon CloudFront"
          },
          {
            "key": "D",
            "text": "An Interface VPC Endpoint"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Adding an **AWS Site-to-Site VPN** with BGP failover provides a low-cost, encrypted backup path if a Direct Connect fiber circuit fails."
      },
      {
        "id": 61,
        "domain": "D4",
        "task": "T4.1",
        "prompt": "A company stores petabytes of historical logs in Amazon S3. Logs are accessed frequently for the first 30 days, occasionally for days 31–90, and must be retained for 7 years at the **lowest possible cost** before automatic deletion. Which S3 feature automates this entire cost-saving schedule?",
        "options": [
          {
            "key": "A",
            "text": "S3 Cross-Region Replication"
          },
          {
            "key": "B",
            "text": "S3 Lifecycle Policies (Standard → Standard-IA at 30d → Glacier Deep Archive at 90d → Expire at 7y)"
          },
          {
            "key": "C",
            "text": "S3 Transfer Acceleration"
          },
          {
            "key": "D",
            "text": "S3 Versioning"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**S3 Lifecycle Policies** automate tier transitions (Standard → IA → Glacier Deep Archive) and expiration/deletion schedules."
      },
      {
        "id": 62,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A company's security team wants stateful, deep Layer 3–7 **intrusion prevention (IPS) and domain-name egress filtering** directly inside its Amazon VPC without managing third-party firewall EC2 appliances. Which AWS-managed service provides this?",
        "options": [
          {
            "key": "A",
            "text": "Network ACLs"
          },
          {
            "key": "B",
            "text": "Security Groups"
          },
          {
            "key": "C",
            "text": "AWS Network Firewall"
          },
          {
            "key": "D",
            "text": "AWS Shield Standard"
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "**AWS Network Firewall** is a managed stateful VPC-level IPS supporting deep Layer 3–7 inspection and domain-based egress filtering."
      },
      {
        "id": 63,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "A company wants to trigger automated workflows whenever **third-party SaaS partner events** (from Zendesk and Datadog) or AWS EC2 state changes occur, routing matching JSON event patterns to Lambda and Step Functions. Which service should they use?",
        "options": [
          {
            "key": "A",
            "text": "Amazon SQS"
          },
          {
            "key": "B",
            "text": "Amazon EventBridge"
          },
          {
            "key": "C",
            "text": "Amazon SES"
          },
          {
            "key": "D",
            "text": "Amazon Kinesis Data Firehose"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon EventBridge** is a serverless event bus with native SaaS partner integrations (Zendesk, Datadog) and JSON pattern-matching rules."
      },
      {
        "id": 64,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "A company has predictable 24/7 steady-state workloads running strictly on `m6i.xlarge` EC2 instances in `us-east-1` for the next 3 years and wants the **deepest possible Savings Plan discount** (up to 72%) while keeping the ability to change instance sizes within the `m6i` family in `us-east-1`. Which plan fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "Compute Savings Plan (up to 66%)"
          },
          {
            "key": "B",
            "text": "EC2 Instance Savings Plan (up to 72%, locked to family & Region)"
          },
          {
            "key": "C",
            "text": "On-Demand Instances"
          },
          {
            "key": "D",
            "text": "Dedicated Hosts"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**EC2 Instance Savings Plans** offer up to 72% savings for a fixed instance family in a single Region while allowing size/OS flexibility within that family."
      },
      {
        "id": 65,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "An enterprise runs a private SaaS API in VPC A and wants to expose it privately to 50 external customer VPCs **without overlapping CIDR conflicts, without VPC Peering, and without exposing the API to the public internet**. Which AWS architecture enables this?",
        "options": [
          {
            "key": "A",
            "text": "VPC Peering to all 50 customer VPCs"
          },
          {
            "key": "B",
            "text": "AWS PrivateLink (Network Load Balancer in VPC A exposed as an Endpoint Service to Interface Endpoints in customer VPCs)"
          },
          {
            "key": "C",
            "text": "Public Application Load Balancer with AWS WAF"
          },
          {
            "key": "D",
            "text": "AWS Direct Connect to every customer"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS PrivateLink** exposes a service privately across thousands of customer VPCs via NLB + Interface Endpoints without CIDR overlap or public internet exposure."
      }
    ]
  },
  "saa02": {
    "id": "saa02",
    "title": "SAA-C03 Practice Exam 02 (Enterprise & Edge-Case Mock)",
    "subtitle": "65 Questions - 130 Min - Pass: 720/1000 - Aligned to Tasks 1.1-4.4",
    "durationMinutes": 130,
    "questions": [
      {
        "id": 1,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A company runs a three-tier web application inside a VPC. EC2 instances in private subnets must connect to **Amazon DynamoDB** with zero internet exposure and **zero per-GB data processing fees**. Which VPC component should the architect deploy?",
        "options": [
          {
            "key": "A",
            "text": "NAT Gateway in every Availability Zone"
          },
          {
            "key": "B",
            "text": "Gateway VPC Endpoint for Amazon DynamoDB"
          },
          {
            "key": "C",
            "text": "Interface VPC Endpoint for Amazon DynamoDB"
          },
          {
            "key": "D",
            "text": "Internet Gateway with a strict Security Group"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "A **Gateway VPC Endpoint** for DynamoDB (and S3) is **100% FREE ($0)** and routes traffic privately without NAT Gateway fees."
      },
      {
        "id": 2,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A global retail company wants its e-commerce checkout API to remain **active-active across two AWS Regions** (`us-east-1` and `eu-west-1`) with near-zero RTO and RPO, serving live traffic simultaneously from both Regions. Which disaster recovery strategy is this?",
        "options": [
          {
            "key": "A",
            "text": "Backup and Restore"
          },
          {
            "key": "B",
            "text": "Pilot Light"
          },
          {
            "key": "C",
            "text": "Warm Standby"
          },
          {
            "key": "D",
            "text": "Multi-Site Active-Active"
          }
        ],
        "answers": [
          "D"
        ],
        "rationale": "**Multi-Site Active-Active** serves live production traffic simultaneously from two or more Regions for near-zero RTO and RPO."
      },
      {
        "id": 3,
        "domain": "D3",
        "task": "T3.4",
        "prompt": "A company runs a high-frequency financial trading application on EC2 that requires **OS-bypass, ultra-low-latency inter-node networking** for tightly coupled MPI/HPC jobs. Which network interface feature should be attached?",
        "options": [
          {
            "key": "A",
            "text": "Elastic IP"
          },
          {
            "key": "B",
            "text": "Elastic Fabric Adapter (EFA)"
          },
          {
            "key": "C",
            "text": "NAT Gateway"
          },
          {
            "key": "D",
            "text": "AWS Global Accelerator"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Elastic Fabric Adapter (EFA)** provides OS-bypass, ultra-low-latency inter-node networking for tightly coupled HPC/MPI clusters on EC2."
      },
      {
        "id": 4,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A company stores sensitive PII documents in Amazon S3 and wants to automatically discover if any S3 bucket contains unencrypted Social Security Numbers or becomes publicly accessible, sending findings to **AWS Security Hub**. Which service performs automated S3 PII discovery?",
        "options": [
          {
            "key": "A",
            "text": "Amazon Inspector"
          },
          {
            "key": "B",
            "text": "Amazon Macie"
          },
          {
            "key": "C",
            "text": "Amazon GuardDuty"
          },
          {
            "key": "D",
            "text": "AWS Artifact"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon Macie** uses ML to discover PII (SSNs, credit cards) and public exposure in Amazon S3 and sends findings to Security Hub."
      },
      {
        "id": 5,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "An application behind an Application Load Balancer occasionally experiences malformed HTTP requests, **SQL injection probes, and credential-stuffing bots** from specific countries. Which service should be associated directly with the ALB to block these attacks at Layer 7?",
        "options": [
          {
            "key": "A",
            "text": "AWS Shield Standard"
          },
          {
            "key": "B",
            "text": "AWS WAF"
          },
          {
            "key": "C",
            "text": "VPC Network ACLs"
          },
          {
            "key": "D",
            "text": "Amazon GuardDuty"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS WAF** attaches directly to an ALB (or CloudFront/API Gateway) to block Layer 7 SQLi, bots, and geo-restricted requests."
      },
      {
        "id": 6,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "A company runs an internal reporting web app on EC2 that is only used by 20 finance analysts for **2 hours every Friday**. What is the MOST cost-effective compute redesign with the LEAST operational overhead?",
        "options": [
          {
            "key": "A",
            "text": "Purchase 1-year Standard Reserved Instances for the EC2 fleet"
          },
          {
            "key": "B",
            "text": "Refactor the backend to AWS Lambda + Amazon API Gateway (serverless pay-per-request)"
          },
          {
            "key": "C",
            "text": "Move the EC2 instances to Dedicated Hosts"
          },
          {
            "key": "D",
            "text": "Enable EC2 Auto Scaling with a minimum of 2 instances"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "For an app used only 2 hours per week, **AWS Lambda + API Gateway** eliminates idle server costs completely."
      },
      {
        "id": 7,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "A company stores 100 TB of Parquet analytics data in Amazon S3 and wants a **centralized governance layer** to enforce column-level and row-level SQL permissions across Amazon Athena, Amazon Redshift Spectrum, and Amazon EMR without duplicating S3 buckets. Which AWS service provides fine-grained data lake permissions?",
        "options": [
          {
            "key": "A",
            "text": "AWS Glue DataBrew"
          },
          {
            "key": "B",
            "text": "AWS Lake Formation"
          },
          {
            "key": "C",
            "text": "Amazon QuickSight"
          },
          {
            "key": "D",
            "text": "Amazon S3 Access Points alone"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Lake Formation** provides centralized table-, column-, and row-level security across S3 data lakes queried by Athena, Redshift, and EMR."
      },
      {
        "id": 8,
        "domain": "D1",
        "task": "T1.1",
        "prompt": "A company's security team requires that **every single AWS API call** across all 15 accounts in AWS Organizations be logged immutably into a centralized, dedicated Security Archive account's S3 bucket. What is the BEST way to configure this?",
        "options": [
          {
            "key": "A",
            "text": "Manually configure a separate trail in each account"
          },
          {
            "key": "B",
            "text": "Create an AWS Organizations Trail in AWS CloudTrail from the management account delivering to the centralized S3 bucket"
          },
          {
            "key": "C",
            "text": "Enable Amazon CloudWatch Logs on every EC2 instance"
          },
          {
            "key": "D",
            "text": "Enable VPC Flow Logs in every subnet"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "An **AWS Organizations Trail in CloudTrail** automatically logs API activity across all current and future member accounts into one centralized S3 bucket."
      },
      {
        "id": 9,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A company hosts an application on EC2 instances across 2 AZs behind an ALB. The architect wants Route 53 to return **up to 8 healthy IP addresses randomly** to DNS clients while performing health checks on each endpoint. Which Route 53 routing policy fits?",
        "options": [
          {
            "key": "A",
            "text": "Simple routing"
          },
          {
            "key": "B",
            "text": "Multivalue Answer routing"
          },
          {
            "key": "C",
            "text": "Failover routing"
          },
          {
            "key": "D",
            "text": "Geoproximity routing"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Route 53 Multivalue Answer** returns up to 8 healthy IP records randomly with health checking enabled."
      },
      {
        "id": 10,
        "domain": "D3",
        "task": "T3.1",
        "prompt": "A media production studio runs Linux rendering nodes on EC2 that need a shared POSIX file system across multiple AZs. Workloads experience unpredictable spikes in I/O throughput, and the team wants throughput to **scale automatically without provisioning capacity in advance**. Which Amazon EFS throughput mode fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "Provisioned Throughput mode"
          },
          {
            "key": "B",
            "text": "Elastic Throughput mode"
          },
          {
            "key": "C",
            "text": "Bursting Throughput mode with fixed small storage"
          },
          {
            "key": "D",
            "text": "Single-AZ EBS `gp3`"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**EFS Elastic Throughput** automatically scales throughput up and down for unpredictable workloads without manual provisioning."
      },
      {
        "id": 11,
        "domain": "D4",
        "task": "T4.1",
        "prompt": "An enterprise has 500 TB of cold archival log data stored in Amazon S3 that is accessed once every few years for legal discovery, where a **12-to-48-hour retrieval time** is acceptable. Which S3 storage class minimizes monthly storage cost?",
        "options": [
          {
            "key": "A",
            "text": "S3 Standard-IA"
          },
          {
            "key": "B",
            "text": "S3 Glacier Instant Retrieval"
          },
          {
            "key": "C",
            "text": "S3 Glacier Flexible Retrieval"
          },
          {
            "key": "D",
            "text": "S3 Glacier Deep Archive"
          }
        ],
        "answers": [
          "D"
        ],
        "rationale": "**S3 Glacier Deep Archive** is the lowest-cost storage tier in AWS for long-term archives where 12–48 hr retrieval is acceptable."
      },
      {
        "id": 12,
        "domain": "D1",
        "task": "T1.1",
        "prompt": "A company wants to allow its **corporate Okta users** (employees) to sign in once and assume role-based permissions across 30 AWS accounts in AWS Organizations with zero IAM users created in individual accounts. Which service should they configure?",
        "options": [
          {
            "key": "A",
            "text": "Amazon Cognito User Pools"
          },
          {
            "key": "B",
            "text": "AWS IAM Identity Center (AWS Single Sign-On)"
          },
          {
            "key": "C",
            "text": "AWS Secrets Manager"
          },
          {
            "key": "D",
            "text": "AWS Directory Service Simple AD"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS IAM Identity Center (AWS SSO)** federates corporate IdPs (like Okta/Entra ID) to provide role-based SSO across all AWS Organizations accounts."
      },
      {
        "id": 13,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A company runs an on-premises VMware environment and wants continuous block-level replication into AWS so that in the event of a data center disaster, it can launch fully recovered EC2 instances in AWS within minutes using **automated disaster recovery orchestration**. Which AWS service is purpose-built for this?",
        "options": [
          {
            "key": "A",
            "text": "AWS Backup alone"
          },
          {
            "key": "B",
            "text": "AWS Elastic Disaster Recovery (AWS DRS)"
          },
          {
            "key": "C",
            "text": "AWS Snowball Edge"
          },
          {
            "key": "D",
            "text": "AWS Migration Hub"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Elastic Disaster Recovery (DRS)** continuously replicates on-premises/VMware servers at the block level for fast automated recovery in AWS."
      },
      {
        "id": 14,
        "domain": "D3",
        "task": "T3.3",
        "prompt": "A company runs an e-commerce search bar that must perform **full-text search, autocomplete, and faceted filtering** across 10 million product records with sub-second latency. Which managed AWS service is purpose-built for full-text search and log analytics?",
        "options": [
          {
            "key": "A",
            "text": "Amazon DynamoDB"
          },
          {
            "key": "B",
            "text": "Amazon OpenSearch Service"
          },
          {
            "key": "C",
            "text": "Amazon Redshift"
          },
          {
            "key": "D",
            "text": "Amazon RDS"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon OpenSearch Service** is purpose-built for full-text search, autocomplete, faceted filtering, and log analytics."
      },
      {
        "id": 15,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "A company has 10 AWS accounts under AWS Organizations. One account purchased 20 Reserved Instances (`m6i.large`), but only uses 12 of them. Another member account runs 8 On-Demand `m6i.large` instances in the same Region. What happens by default with Consolidated Billing?",
        "options": [
          {
            "key": "A",
            "text": "The unused 8 RIs are wasted unless manually transferred"
          },
          {
            "key": "B",
            "text": "The unused RI discount automatically applies to the 8 matching instances in the other member account"
          },
          {
            "key": "C",
            "text": "Both accounts are billed at On-Demand rates"
          },
          {
            "key": "D",
            "text": "AWS automatically converts the RIs to Spot Instances"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Under AWS Organizations Consolidated Billing, **unused Reserved Instance (and Savings Plan) discounts automatically share** across member accounts in the same Region."
      },
      {
        "id": 16,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A company runs an application on Amazon EC2 that accesses an encrypted Amazon EBS volume using a **Customer Managed Key (CMK) in AWS KMS**. The CISO wants automatic cryptographic key rotation every year without re-encrypting existing data manually. What should the architect enable?",
        "options": [
          {
            "key": "A",
            "text": "Create a new KMS key every year and copy all EBS snapshots manually"
          },
          {
            "key": "B",
            "text": "Enable Automatic Key Rotation on the AWS KMS Customer Managed Key"
          },
          {
            "key": "C",
            "text": "Migrate the key to AWS CloudHSM"
          },
          {
            "key": "D",
            "text": "Switch to S3 SSE-C"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Enabling **Automatic Key Rotation** on a KMS Customer Managed Key rotates backing key material annually while retaining older versions to decrypt existing data."
      },
      {
        "id": 17,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A company runs a stateless container API on **Amazon ECS with AWS Fargate** behind an ALB. During flash sales, traffic jumps 10x in 2 minutes. How should the architect ensure the container tier scales automatically?",
        "options": [
          {
            "key": "A",
            "text": "Manually increase the ECS desired task count before sales"
          },
          {
            "key": "B",
            "text": "Configure ECS Service Auto Scaling using a Target Tracking policy based on ALB RequestCountPerTarget or CPU utilization"
          },
          {
            "key": "C",
            "text": "Add an EC2 Auto Scaling group for Fargate nodes"
          },
          {
            "key": "D",
            "text": "Place Amazon SQS in front of the ALB"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**ECS Service Auto Scaling** with a Target Tracking policy automatically scales Fargate tasks based on ALB RequestCountPerTarget or CPU."
      },
      {
        "id": 18,
        "domain": "D3",
        "task": "T3.4",
        "prompt": "A company needs to migrate **30 TB of active NFS files** from an on-premises NAS to **Amazon EFS** over a 10 Gbps AWS Direct Connect link with automated incremental synchronization, encryption in transit, and data integrity verification. Which AWS service is purpose-built for automated online file transfer?",
        "options": [
          {
            "key": "A",
            "text": "AWS Snowball Edge"
          },
          {
            "key": "B",
            "text": "AWS DataSync"
          },
          {
            "key": "C",
            "text": "AWS Transfer Family"
          },
          {
            "key": "D",
            "text": "Amazon S3 Transfer Acceleration"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS DataSync** automates fast, encrypted, verified online file transfers between on-premises NFS/SMB and EFS/S3/FSx."
      },
      {
        "id": 19,
        "domain": "D4",
        "task": "T4.1",
        "prompt": "A company stores 50 TB of data in Amazon S3 with **unknown and constantly shifting access patterns**—some files are hot for 2 weeks, cold for 4 months, then suddenly hot again. The team wants automatic cost savings with **zero retrieval fees and minimal operational overhead**. Which S3 storage class fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "S3 Standard-IA with manual Lifecycle rules"
          },
          {
            "key": "B",
            "text": "S3 Intelligent-Tiering"
          },
          {
            "key": "C",
            "text": "S3 One Zone-IA"
          },
          {
            "key": "D",
            "text": "S3 Glacier Flexible Retrieval"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**S3 Intelligent-Tiering** automatically optimizes costs for unknown/shifting access patterns with zero retrieval fees."
      },
      {
        "id": 20,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A company's legacy partners require uploading nightly sales CSVs to Amazon S3 using the **SFTP protocol** without changing their existing SFTP client software. The company wants a fully managed, serverless SFTP endpoint backed directly by Amazon S3. Which service should they deploy?",
        "options": [
          {
            "key": "A",
            "text": "Self-managed OpenSSH server on Amazon EC2"
          },
          {
            "key": "B",
            "text": "AWS Transfer Family (SFTP)"
          },
          {
            "key": "C",
            "text": "AWS DataSync"
          },
          {
            "key": "D",
            "text": "AWS Storage Gateway"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Transfer Family** provides fully managed, serverless SFTP, FTPS, and FTP endpoints backed directly by Amazon S3 or EFS."
      },
      {
        "id": 21,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "An application runs on EC2 instances in private subnets across **3 Availability Zones**. Each AZ needs highly available outbound internet access to call external payment APIs so that the failure of a single AZ does **NOT** break outbound internet for the other two AZs. How should NAT Gateways be deployed?",
        "options": [
          {
            "key": "A",
            "text": "Deploy one NAT Gateway in AZ-1 and route all 3 AZs through it"
          },
          {
            "key": "B",
            "text": "Deploy one NAT Gateway in a public subnet in EACH of the 3 Availability Zones with AZ-specific private route tables"
          },
          {
            "key": "C",
            "text": "Deploy one NAT Instance on a `t3.micro` EC2"
          },
          {
            "key": "D",
            "text": "Attach an Internet Gateway directly to the private subnets"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "NAT Gateways are AZ-scoped — for Multi-AZ high availability, deploy **one NAT Gateway per AZ** with AZ-local private route tables."
      },
      {
        "id": 22,
        "domain": "D3",
        "task": "T3.2",
        "prompt": "A mobile application hits an **Amazon API Gateway** REST API backed by AWS Lambda to fetch public sports scores that only update every 60 seconds. During championship games, Lambda invocations skyrocket unnecessarily. How can the architect reduce Lambda load and latency with minimal code changes?",
        "options": [
          {
            "key": "A",
            "text": "Increase Lambda memory to 10 GB"
          },
          {
            "key": "B",
            "text": "Enable Amazon API Gateway caching with a 60-second TTL"
          },
          {
            "key": "C",
            "text": "Put an NLB in front of API Gateway"
          },
          {
            "key": "D",
            "text": "Replace Lambda with an EC2 Dedicated Host"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**API Gateway Caching** with a 60-second TTL serves repeated requests directly from cache, slashing Lambda invocations and latency."
      },
      {
        "id": 23,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "A company runs a batch ETL job on **Amazon EMR** that processes 20 TB of data nightly and can tolerate task-node interruptions without failing the job. How can the architect minimize EMR compute costs while keeping the cluster stable?",
        "options": [
          {
            "key": "A",
            "text": "Run Primary, Core, and Task nodes all on On-Demand Instances"
          },
          {
            "key": "B",
            "text": "Run Primary and Core nodes on On-Demand/RIs and run Task nodes on EC2 Spot Instances"
          },
          {
            "key": "C",
            "text": "Run the Primary node on a Spot Instance"
          },
          {
            "key": "D",
            "text": "Move the EMR job to Amazon RDS"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "On **Amazon EMR**, Primary and Core nodes hold cluster state/HDFS (use On-Demand/RIs), while **Task nodes** are pure compute ideal for **Spot Instances**."
      },
      {
        "id": 24,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A healthcare startup must ensure that **no Amazon S3 bucket in the entire AWS account** can ever be accidentally configured as public—even if a developer attaches a public bucket policy or public ACL. What is the single MOST effective control?",
        "options": [
          {
            "key": "A",
            "text": "Configure an AWS Config rule to send an email alert after a bucket becomes public"
          },
          {
            "key": "B",
            "text": "Enable Amazon S3 Block Public Access at the AWS Account level"
          },
          {
            "key": "C",
            "text": "Enable Amazon Macie"
          },
          {
            "key": "D",
            "text": "Enable S3 Object Lock"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**S3 Block Public Access at the Account level** overrides any public bucket policy or ACL across all current and future buckets."
      },
      {
        "id": 25,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "A web application stores user shopping-cart sessions in memory on individual EC2 instances behind an ALB. Whenever Auto Scaling terminates an instance, users lose their shopping carts. How should the architect make the web tier **stateless and resilient**?",
        "options": [
          {
            "key": "A",
            "text": "Enable ALB Sticky Sessions so users never leave their EC2 instance"
          },
          {
            "key": "B",
            "text": "Externalize session state into Amazon ElastiCache for Redis or Amazon DynamoDB"
          },
          {
            "key": "C",
            "text": "Store sessions on EC2 Instance Store volumes"
          },
          {
            "key": "D",
            "text": "Disable Auto Scaling scale-in policies"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Decoupling session state into **ElastiCache for Redis** or **DynamoDB** makes the EC2 web tier truly stateless and resilient to scale-in/failures."
      },
      {
        "id": 26,
        "domain": "D3",
        "task": "T3.2",
        "prompt": "A company needs a **serverless, zero-infrastructure** way to deploy a containerized Python web API directly from a GitHub repository or Amazon ECR image, with built-in HTTPS, load balancing, and automatic scaling—without configuring ECS task definitions or ALBs manually. Which service fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "Amazon EKS"
          },
          {
            "key": "B",
            "text": "AWS App Runner"
          },
          {
            "key": "C",
            "text": "Amazon EC2"
          },
          {
            "key": "D",
            "text": "AWS Batch"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS App Runner** deploys containerized web apps directly from source/ECR with built-in HTTPS, load balancing, and auto scaling with zero infrastructure setup."
      },
      {
        "id": 27,
        "domain": "D4",
        "task": "T4.3",
        "prompt": "A company runs an **Amazon Redshift** data warehouse and has 10 years of historical cold sales data stored as Parquet files in Amazon S3. Analysts rarely query the 10-year archive, so loading it into Redshift local storage is too expensive. How can analysts run SQL joins across Redshift tables AND S3 archive files without loading S3 data into Redshift?",
        "options": [
          {
            "key": "A",
            "text": "Copy all 10 years of Parquet files into Redshift SSD storage"
          },
          {
            "key": "B",
            "text": "Use Amazon Redshift Spectrum to query S3 data directly alongside Redshift tables"
          },
          {
            "key": "C",
            "text": "Migrate Redshift to Amazon DynamoDB"
          },
          {
            "key": "D",
            "text": "Move the S3 files to Amazon EBS `sc1`"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon Redshift Spectrum** runs SQL queries directly against exabytes of Parquet/CSV data in S3 alongside Redshift tables without loading it into Redshift."
      },
      {
        "id": 28,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A security team wants to ensure that **unencrypted EBS volumes** are automatically prevented from ever being created in a specific AWS Region across the account. What setting enforces this automatically?",
        "options": [
          {
            "key": "A",
            "text": "Enable EBS Encryption by Default at the Region level"
          },
          {
            "key": "B",
            "text": "Manually check the encrypt box during each EC2 launch"
          },
          {
            "key": "C",
            "text": "Enable Amazon Inspector"
          },
          {
            "key": "D",
            "text": "Attach an IAM ReadOnly policy"
          }
        ],
        "answers": [
          "A"
        ],
        "rationale": "Enabling **EBS Encryption by Default** at the Region level automatically encrypts every newly created EBS volume and snapshot."
      },
      {
        "id": 29,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "A financial company runs a batch job on Amazon SQS where workers take **4 minutes** to process each message. However, messages are being processed twice because another worker picks up the same message after 30 seconds. Which SQS setting must be increased?",
        "options": [
          {
            "key": "A",
            "text": "Message Retention Period"
          },
          {
            "key": "B",
            "text": "Visibility Timeout (increase to >4 minutes, e.g., 5–6 minutes)"
          },
          {
            "key": "C",
            "text": "Delivery Delay"
          },
          {
            "key": "D",
            "text": "Long Polling Wait Time"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Increasing the **SQS Visibility Timeout** beyond the 4-minute processing time prevents another worker from picking up the same in-flight message."
      },
      {
        "id": 30,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "An IoT platform collects 1 million sensor readings per second (timestamped temperature and pressure metrics) and needs a **purpose-built, serverless time-series database** that automatically tiers recent data in memory and historical data in cost-effective magnetic storage. Which AWS database fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "Amazon Neptune"
          },
          {
            "key": "B",
            "text": "Amazon Timestream"
          },
          {
            "key": "C",
            "text": "Amazon RDS for MySQL"
          },
          {
            "key": "D",
            "text": "Amazon DocumentDB"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon Timestream** is a serverless time-series database built for millions of IoT/telemetry metrics per second with automatic memory/magnetic tiering."
      },
      {
        "id": 31,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "A company uses Amazon SQS with short polling (`ReceiveMessageWaitTimeSeconds = 0`), resulting in millions of empty `ReceiveMessage` API responses and unnecessary SQS request charges. How can the architect reduce empty receives and cut SQS costs?",
        "options": [
          {
            "key": "A",
            "text": "Switch from Standard Queue to FIFO Queue"
          },
          {
            "key": "B",
            "text": "Enable SQS Long Polling (set `ReceiveMessageWaitTimeSeconds` up to 20 seconds)"
          },
          {
            "key": "C",
            "text": "Decrease Visibility Timeout to 1 second"
          },
          {
            "key": "D",
            "text": "Replace SQS with Amazon Kinesis Data Streams"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**SQS Long Polling** (up to 20 seconds) waits for messages to arrive before returning, eliminating empty receives and cutting SQS costs."
      },
      {
        "id": 32,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A company runs a public web application on Amazon CloudFront and wants to defend against **sophisticated, massive DDoS attacks** while getting **24/7 access to the AWS Shield Response Team (SRT)** and **DDoS cost protection** against scaling bills during an attack. Which service is required?",
        "options": [
          {
            "key": "A",
            "text": "AWS Shield Standard"
          },
          {
            "key": "B",
            "text": "AWS Shield Advanced"
          },
          {
            "key": "C",
            "text": "AWS WAF alone"
          },
          {
            "key": "D",
            "text": "Amazon GuardDuty"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Shield Advanced** adds 24/7 Shield Response Team (SRT) support and DDoS cost protection on top of Shield Standard."
      },
      {
        "id": 33,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A company needs to share an **Amazon VPC subnet** owned by a central Networking account with 10 application accounts in AWS Organizations so application teams can launch EC2 instances directly into the shared subnets without creating duplicate VPCs or paying cross-VPC data charges. Which service enables VPC subnet sharing?",
        "options": [
          {
            "key": "A",
            "text": "AWS Transit Gateway"
          },
          {
            "key": "B",
            "text": "AWS Resource Access Manager (AWS RAM)"
          },
          {
            "key": "C",
            "text": "AWS PrivateLink"
          },
          {
            "key": "D",
            "text": "VPC Peering"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Resource Access Manager (RAM)** securely shares VPC subnets, Transit Gateways, and Route 53 rules across accounts in AWS Organizations."
      },
      {
        "id": 34,
        "domain": "D3",
        "task": "T3.3",
        "prompt": "A company has a MongoDB-compatible JSON document workload on-premises and wants to migrate to a **fully managed, highly available, MongoDB-compatible document database** on AWS with minimal code changes. Which service should they choose?",
        "options": [
          {
            "key": "A",
            "text": "Amazon Neptune"
          },
          {
            "key": "B",
            "text": "Amazon DocumentDB (with MongoDB compatibility)"
          },
          {
            "key": "C",
            "text": "Amazon RDS for Oracle"
          },
          {
            "key": "D",
            "text": "Amazon Redshift"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon DocumentDB** is a fully managed, highly available, MongoDB-compatible JSON document database."
      },
      {
        "id": 35,
        "domain": "D4",
        "task": "T4.1",
        "prompt": "A company stores secondary, **easily recreatable** image thumbnails in Amazon S3 that are rarely accessed after creation. They want the **lowest cost** for infrequent-access storage with millisecond retrieval and accept single-AZ availability. Which S3 storage class fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "S3 Standard"
          },
          {
            "key": "B",
            "text": "S3 Standard-IA"
          },
          {
            "key": "C",
            "text": "S3 One Zone-IA"
          },
          {
            "key": "D",
            "text": "S3 Glacier Deep Archive"
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "**S3 One Zone-IA** is 20% cheaper than Standard-IA with millisecond retrieval, designed specifically for easily recreatable infrequent data."
      },
      {
        "id": 36,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A developer needs to pass an AWS KMS-encrypted database connection string to an ECS Fargate task securely. What is the AWS best practice for injecting secrets into **Amazon ECS** tasks?",
        "options": [
          {
            "key": "A",
            "text": "Hardcode the plaintext password in the Dockerfile"
          },
          {
            "key": "B",
            "text": "Store the secret in AWS Secrets Manager and reference it in the ECS Task Definition `secrets` field using an ECS Task Execution IAM Role"
          },
          {
            "key": "C",
            "text": "Store the password in a public S3 bucket"
          },
          {
            "key": "D",
            "text": "Pass the root user's access key as a container environment variable"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Store DB passwords in **AWS Secrets Manager** and inject them securely via the ECS Task Definition `secrets` parameter using an **ECS Task Execution Role**."
      },
      {
        "id": 37,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "An application running on Amazon EC2 needs to automatically recover if the **underlying physical host hardware fails** while preserving the same Instance ID, private IP address, Elastic IP, and EBS volumes. Which feature automates this?",
        "options": [
          {
            "key": "A",
            "text": "Amazon CloudWatch Alarm with an EC2 Recover Action (or Automatic Recovery)"
          },
          {
            "key": "B",
            "text": "S3 Cross-Region Replication"
          },
          {
            "key": "C",
            "text": "Route 53 Weighted Routing"
          },
          {
            "key": "D",
            "text": "AWS CloudTrail"
          }
        ],
        "answers": [
          "A"
        ],
        "rationale": "**EC2 Automatic Recovery / CloudWatch Recover Alarm** migrates an EC2 instance off failed host hardware while preserving its Instance ID, IPs, and EBS volumes."
      },
      {
        "id": 38,
        "domain": "D3",
        "task": "T3.4",
        "prompt": "A global video platform runs on Amazon CloudFront and needs to perform **lightweight URL redirects and HTTP header rewrites** in under 1 millisecond at every CloudFront Edge Location at the lowest cost. Which edge compute feature fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "AWS Lambda in `us-east-1`"
          },
          {
            "key": "B",
            "text": "CloudFront Functions"
          },
          {
            "key": "C",
            "text": "Amazon EC2 behind an NLB"
          },
          {
            "key": "D",
            "text": "AWS Fargate"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**CloudFront Functions** execute lightweight sub-millisecond JavaScript (URL redirects, header rewrites) at all Edge Locations at 1/6th the cost of Lambda@Edge."
      },
      {
        "id": 39,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "A company runs a 24/7 production web fleet across multiple EC2 instance families (`c6i`, `m6i`, `r6i`) and plans to migrate half of those workloads to **AWS Fargate** over the next 12 months. Which commitment model maximizes savings without locking them into specific EC2 families?",
        "options": [
          {
            "key": "A",
            "text": "Standard Reserved Instances"
          },
          {
            "key": "B",
            "text": "Compute Savings Plans"
          },
          {
            "key": "C",
            "text": "EC2 Instance Savings Plans"
          },
          {
            "key": "D",
            "text": "On-Demand Capacity Reservations"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Compute Savings Plans** automatically apply discounts across EC2 instance families, Regions, **AWS Fargate**, and AWS Lambda."
      },
      {
        "id": 40,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A company wants to continuously audit its AWS resources and **automatically remediate** non-compliant configurations—for example, automatically revoking any Security Group rule that opens SSH port 22 to `0.0.0.0/0`. Which combination achieves automated remediation?",
        "options": [
          {
            "key": "A",
            "text": "AWS CloudTrail + Amazon SNS"
          },
          {
            "key": "B",
            "text": "AWS Config Rules + AWS Systems Manager (SSM) Automation Remediation"
          },
          {
            "key": "C",
            "text": "AWS Artifact + AWS Budgets"
          },
          {
            "key": "D",
            "text": "Amazon Macie + Amazon S3"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Config Rules** detect non-compliant Security Groups and trigger **SSM Automation Remediation** to automatically revoke port 22."
      },
      {
        "id": 41,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A company runs a legacy enterprise application that requires **multi-node active-active clustered block storage** where up to 16 Linux EC2 instances in the **same Availability Zone** attach to the same high-IOPS EBS volume simultaneously. Which EBS feature enables this?",
        "options": [
          {
            "key": "A",
            "text": "Amazon EFS"
          },
          {
            "key": "B",
            "text": "Amazon EBS Multi-Attach (on `io2` volumes)"
          },
          {
            "key": "C",
            "text": "EBS `gp3` snapshots"
          },
          {
            "key": "D",
            "text": "EC2 Instance Store"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**EBS Multi-Attach** (on `io2` volumes) allows up to 16 Nitro EC2 instances in the same AZ to attach to one shared block volume for clustered apps."
      },
      {
        "id": 42,
        "domain": "D3",
        "task": "T3.2",
        "prompt": "A company wants to run **hundreds of thousands of parallel scientific batch computing jobs** using Docker containers on AWS without manually provisioning or scaling compute clusters, automatically selecting optimal EC2/Spot capacity for each job queue. Which service fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "AWS Lambda"
          },
          {
            "key": "B",
            "text": "AWS Batch"
          },
          {
            "key": "C",
            "text": "Amazon Lightsail"
          },
          {
            "key": "D",
            "text": "AWS Elastic Beanstalk"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Batch** dynamically provisions and scales optimal EC2/Spot/Fargate compute for hundreds of thousands of parallel container batch jobs."
      },
      {
        "id": 43,
        "domain": "D4",
        "task": "T4.1",
        "prompt": "A company's architecture team wants an automated weekly report identifying **underutilized EC2 instances, idle EBS volumes, and over-provisioned Lambda memory** using machine learning analysis of CloudWatch metrics. Which free AWS service provides these rightsizing recommendations?",
        "options": [
          {
            "key": "A",
            "text": "AWS Pricing Calculator"
          },
          {
            "key": "B",
            "text": "AWS Compute Optimizer"
          },
          {
            "key": "C",
            "text": "AWS Billing Conductor"
          },
          {
            "key": "D",
            "text": "AWS CloudFormation"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Compute Optimizer** uses ML on CloudWatch metrics to recommend rightsizing for EC2, EBS, ECS Fargate, and Lambda at no cost."
      },
      {
        "id": 44,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A company requires that **all data stored in Amazon S3** be encrypted using keys generated and managed strictly by the **customer's own on-premises HSM**, passing the raw encryption key with every S3 PUT/GET API request so AWS never stores the key. Which S3 encryption method is this?",
        "options": [
          {
            "key": "A",
            "text": "SSE-S3"
          },
          {
            "key": "B",
            "text": "SSE-KMS"
          },
          {
            "key": "C",
            "text": "SSE-C (Server-Side Encryption with Customer-Provided Keys)"
          },
          {
            "key": "D",
            "text": "Default S3 bucket encryption"
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "**SSE-C** lets customers manage keys completely outside AWS, passing the encryption key on every request so AWS never stores it."
      },
      {
        "id": 45,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A company runs an **Amazon DynamoDB** table and wants to automatically capture every item insert, update, and delete in near-real time to trigger an AWS Lambda function that updates an OpenSearch index. Which DynamoDB feature enables this event-driven pipeline?",
        "options": [
          {
            "key": "A",
            "text": "DynamoDB Accelerator (DAX)"
          },
          {
            "key": "B",
            "text": "DynamoDB Streams"
          },
          {
            "key": "C",
            "text": "DynamoDB On-Demand Backup"
          },
          {
            "key": "D",
            "text": "DynamoDB Local Secondary Index"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**DynamoDB Streams** captures time-ordered item-level changes (inserts/updates/deletes) to trigger Lambda functions in near-real time."
      },
      {
        "id": 46,
        "domain": "D3",
        "task": "T3.4",
        "prompt": "A company wants to query a 10 GB CSV file in Amazon S3 and retrieve **only the 2 columns and rows where `status = 'FAILED'`** to reduce network transfer and speed up processing by up to 400%. Which S3 feature filters object data at the storage layer?",
        "options": [
          {
            "key": "A",
            "text": "S3 Multipart Upload"
          },
          {
            "key": "B",
            "text": "Amazon S3 Select (or Amazon Athena for multi-file SQL)"
          },
          {
            "key": "C",
            "text": "S3 Transfer Acceleration"
          },
          {
            "key": "D",
            "text": "S3 Byte-Range Fetch only"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon S3 Select** filters CSV/JSON/Parquet data at the S3 storage layer using SQL expressions, returning only matching rows/columns."
      },
      {
        "id": 47,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "A company manages a centralized multi-account AWS environment and needs to enforce **tag compliance** and track exact monthly spend per project (`Project=Alpha`, `Project=Beta`) inside AWS Cost Explorer and CUR. Which **TWO** steps are required? *(Choose TWO)*",
        "options": [
          {
            "key": "A",
            "text": "Apply consistent key-value tags to AWS resources (enforced via AWS Organizations Tag Policies)"
          },
          {
            "key": "B",
            "text": "Activate the user-defined Cost Allocation Tags in the Billing and Cost Management console"
          },
          {
            "key": "C",
            "text": "Move all projects into a single VPC subnet"
          },
          {
            "key": "D",
            "text": "Enable AWS Shield Advanced"
          },
          {
            "key": "E",
            "text": "Convert all EC2 instances to Spot Instances"
          }
        ],
        "answers": [
          "A",
          "B"
        ],
        "rationale": "You must apply consistent resource tags (**A**) AND explicitly **activate user-defined Cost Allocation Tags** in the Billing Console (**B**)."
      },
      {
        "id": 48,
        "domain": "D1",
        "task": "T1.1",
        "prompt": "A security architect needs to grant an Amazon EC2 instance in Account A permission to read objects from an Amazon S3 bucket in **Account B** with the LEAST operational overhead. Which **TWO** policies must allow the access for cross-account S3 access to succeed? *(Choose TWO)*",
        "options": [
          {
            "key": "A",
            "text": "The IAM Role policy attached to the EC2 instance in Account A"
          },
          {
            "key": "B",
            "text": "The S3 Bucket Policy on the bucket in Account B"
          },
          {
            "key": "C",
            "text": "A VPC Network ACL in Account A"
          },
          {
            "key": "D",
            "text": "An AWS Artifact agreement"
          },
          {
            "key": "E",
            "text": "A Route 53 Hosted Zone policy"
          }
        ],
        "answers": [
          "A",
          "B"
        ],
        "rationale": "Cross-account S3 access requires **BOTH** the IAM Role policy in Account A AND the S3 Bucket Policy in Account B to allow the action."
      },
      {
        "id": 49,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A global media company uses **AWS Global Accelerator** in front of ALBs in `us-east-1` and `eu-west-1`. If the `us-east-1` ALB fails its health check, how fast does Global Accelerator reroute traffic to `eu-west-1` without waiting for client DNS TTL caches to expire?",
        "options": [
          {
            "key": "A",
            "text": "Within 24 hours"
          },
          {
            "key": "B",
            "text": "Almost instantaneously (seconds) via static Anycast IPs without relying on DNS TTL"
          },
          {
            "key": "C",
            "text": "Only after manual Route 53 failover"
          },
          {
            "key": "D",
            "text": "It cannot reroute across Regions"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Global Accelerator** uses static Anycast IPs and health checks to reroute traffic across Regions in seconds without waiting for DNS TTLs."
      },
      {
        "id": 50,
        "domain": "D3",
        "task": "T3.3",
        "prompt": "A gaming company needs a **simple, multi-threaded, volatile in-memory cache** to store temporary HTML fragments across horizontally sharded nodes with zero need for data persistence, snapshots, or Multi-AZ replication. Which ElastiCache engine fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "Amazon ElastiCache for Redis"
          },
          {
            "key": "B",
            "text": "Amazon ElastiCache for Memcached"
          },
          {
            "key": "C",
            "text": "Amazon MemoryDB for Redis"
          },
          {
            "key": "D",
            "text": "Amazon RDS"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**ElastiCache for Memcached** is a simple, multi-threaded, volatile in-memory cache with horizontal sharding and zero persistence overhead."
      },
      {
        "id": 51,
        "domain": "D4",
        "task": "T4.1",
        "prompt": "A company is building a **data lake** in Amazon S3 and wants to inspect storage growth, identify incomplete multipart uploads wasting money, and spot buckets without encryption across its entire AWS Organization from one dashboard. Which S3 feature provides organization-wide storage analytics?",
        "options": [
          {
            "key": "A",
            "text": "S3 Access Logs"
          },
          {
            "key": "B",
            "text": "Amazon S3 Storage Lens"
          },
          {
            "key": "C",
            "text": "S3 Transfer Acceleration"
          },
          {
            "key": "D",
            "text": "S3 Event Notifications"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon S3 Storage Lens** gives organization-wide visibility into S3 usage, incomplete multipart uploads, and encryption metrics."
      },
      {
        "id": 52,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A company runs an **AWS Lambda** function inside a private VPC subnet that needs to call an external HTTPS API on the internet. Currently, the Lambda function times out. What is the most likely missing VPC component?",
        "options": [
          {
            "key": "A",
            "text": "An Internet Gateway attached directly to the private subnet"
          },
          {
            "key": "B",
            "text": "A NAT Gateway in a public subnet with a route (`0.0.0.0/0`) from the Lambda private subnet route table"
          },
          {
            "key": "C",
            "text": "A Gateway VPC Endpoint for Lambda"
          },
          {
            "key": "D",
            "text": "An Application Load Balancer"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "A Lambda function in a private VPC subnet needs a **NAT Gateway** in a public subnet (with a `0.0.0.0/0` route) to reach the public internet."
      },
      {
        "id": 53,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A company runs an application on EC2 Auto Scaling where newly launched instances require **3 minutes** to install agents and warm caches before they should receive live traffic from the ALB. Which Auto Scaling setting prevents premature health-check terminations during boot?",
        "options": [
          {
            "key": "A",
            "text": "Decrease the ALB health check interval to 5 seconds"
          },
          {
            "key": "B",
            "text": "Configure the Auto Scaling Health Check Grace Period (and/or Lifecycle Hooks) to at least 180–240 seconds"
          },
          {
            "key": "C",
            "text": "Switch to Scheduled Scaling"
          },
          {
            "key": "D",
            "text": "Disable ELB health checks"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Setting the **Auto Scaling Health Check Grace Period** (e.g., 240s) prevents Auto Scaling from terminating instances while they are still booting/warming up."
      },
      {
        "id": 54,
        "domain": "D3",
        "task": "T3.1",
        "prompt": "A company needs to migrate an on-premises **NetApp ONTAP** storage cluster (supporting both NFS and SMB multiprotocol access, snapshots, and deduplication) to AWS without re-architecting applications. Which managed storage service fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "Amazon EFS"
          },
          {
            "key": "B",
            "text": "Amazon FSx for NetApp ONTAP"
          },
          {
            "key": "C",
            "text": "Amazon EBS `gp3`"
          },
          {
            "key": "D",
            "text": "Amazon S3 Standard"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon FSx for NetApp ONTAP** delivers native ONTAP multiprotocol (NFS/SMB/iSCSI), snapshots, and deduplication with zero app rewrites."
      },
      {
        "id": 55,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "A company runs a steady 10-instance Linux web tier on EC2 and wants to **avoid paying Windows/SQL licensing fees** while lowering compute spend by moving from `m5.xlarge` (x86) to ARM-based instances. Which instance family should they evaluate?",
        "options": [
          {
            "key": "A",
            "text": "`m5a`"
          },
          {
            "key": "B",
            "text": "`m7g` / `m6g` (AWS Graviton)"
          },
          {
            "key": "C",
            "text": "`i3en`"
          },
          {
            "key": "D",
            "text": "`p4d`"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**`m7g` / `m6g` (AWS Graviton)** ARM instances deliver up to 40% better price-performance for Linux workloads."
      },
      {
        "id": 56,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "An auditor asks for proof that a company's **AWS KMS** keys and **CloudTrail** log files stored in Amazon S3 have **NOT been tampered with or modified** after delivery. Which CloudTrail feature provides cryptographic verification of log integrity?",
        "options": [
          {
            "key": "A",
            "text": "CloudTrail Insights"
          },
          {
            "key": "B",
            "text": "CloudTrail Log File Integrity Validation"
          },
          {
            "key": "C",
            "text": "CloudWatch Metric Filters"
          },
          {
            "key": "D",
            "text": "S3 Transfer Acceleration"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**CloudTrail Log File Integrity Validation** uses SHA-256 digests and RSA digital signatures to prove logs were never altered after delivery."
      },
      {
        "id": 57,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A company needs to shift traffic gradually between two geographic Regions while applying a **configurable geographic bias** (for example, expanding the `us-east-1` catchment area slightly into Canada without changing physical server locations). Which Route 53 routing policy supports bias values?",
        "options": [
          {
            "key": "A",
            "text": "Geolocation routing"
          },
          {
            "key": "B",
            "text": "Geoproximity routing"
          },
          {
            "key": "C",
            "text": "Latency routing"
          },
          {
            "key": "D",
            "text": "Simple routing"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Route 53 Geoproximity routing** shifts geographic traffic boundaries using a configurable positive or negative **bias** value."
      },
      {
        "id": 58,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "An enterprise has a monolithic on-premises database that needs **continuous real-time streaming of row-level changes (CDC)** into an Amazon S3 data lake with minimal impact on the source database. Which AWS service supports Change Data Capture (CDC) replication to S3?",
        "options": [
          {
            "key": "A",
            "text": "AWS Snowball Edge"
          },
          {
            "key": "B",
            "text": "AWS Database Migration Service (AWS DMS)"
          },
          {
            "key": "C",
            "text": "AWS DataSync"
          },
          {
            "key": "D",
            "text": "Amazon Athena"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS DMS** supports continuous **Change Data Capture (CDC)** replication from relational databases directly into Amazon S3 data lakes."
      },
      {
        "id": 59,
        "domain": "D4",
        "task": "T4.1",
        "prompt": "A company runs an Amazon S3 bucket containing millions of old temporary export files that are never needed after **14 days**. What is the MOST cost-effective, zero-maintenance way to delete them automatically?",
        "options": [
          {
            "key": "A",
            "text": "Run a daily EC2 cron script using `aws s3 rm`"
          },
          {
            "key": "B",
            "text": "Configure an S3 Lifecycle Expiration Rule to automatically delete objects after 14 days"
          },
          {
            "key": "C",
            "text": "Move them to S3 Glacier Deep Archive for 14 days"
          },
          {
            "key": "D",
            "text": "Enable S3 Object Lock"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "An **S3 Lifecycle Expiration Rule** automatically deletes expired objects after 14 days at zero operational cost."
      },
      {
        "id": 60,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A company has a strict requirement that **all outbound HTTPS traffic** from private EC2 instances to the internet must be filtered by **specific allowlisted FQDNs** (e.g., `*.github.com`, `*.pypi.org`) and all other domains blocked. Security Groups and NACLs only filter IPs/ports. Which AWS service filters outbound traffic by domain name?",
        "options": [
          {
            "key": "A",
            "text": "VPC Security Groups"
          },
          {
            "key": "B",
            "text": "AWS Network Firewall (or Route 53 Resolver DNS Firewall)"
          },
          {
            "key": "C",
            "text": "Network ACLs"
          },
          {
            "key": "D",
            "text": "AWS Shield Standard"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Network Firewall** (and Route 53 Resolver DNS Firewall) supports stateful **FQDN/domain-name egress filtering**, unlike IP/port-only SGs and NACLs."
      },
      {
        "id": 61,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A company uses **AWS Backup** to manage backups across EBS, RDS, DynamoDB, and EFS. They want to ensure that backups in a secondary AWS Region **cannot be deleted by a ransomware attacker** even if the attacker compromises an admin account. Which AWS Backup feature provides WORM protection for backups?",
        "options": [
          {
            "key": "A",
            "text": "AWS Backup Audit Manager"
          },
          {
            "key": "B",
            "text": "AWS Backup Vault Lock (Compliance mode)"
          },
          {
            "key": "C",
            "text": "S3 Versioning alone"
          },
          {
            "key": "D",
            "text": "EBS Snapshots Archive"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Backup Vault Lock (Compliance mode)** enforces WORM immutability on backups so ransomware or compromised admins cannot delete them."
      },
      {
        "id": 62,
        "domain": "D3",
        "task": "T3.3",
        "prompt": "A mobile app team wants a **fully managed GraphQL API** that aggregates data from DynamoDB, Aurora, and Lambda in a single request and supports **real-time WebSocket subscriptions and offline mobile data sync**. Which AWS service is purpose-built for this?",
        "options": [
          {
            "key": "A",
            "text": "Amazon API Gateway REST API"
          },
          {
            "key": "B",
            "text": "AWS AppSync"
          },
          {
            "key": "C",
            "text": "Amazon SQS"
          },
          {
            "key": "D",
            "text": "Amazon EventBridge"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS AppSync** is AWS's fully managed serverless **GraphQL API** with real-time WebSocket subscriptions and offline sync."
      },
      {
        "id": 63,
        "domain": "D4",
        "task": "T4.1",
        "prompt": "A company's finance team notices unexpected monthly charges from **unattached Amazon EBS volumes and forgotten Elastic IP addresses** left behind after EC2 instances were terminated. Which AWS service flags idle/unassociated Elastic IPs and underutilized EBS volumes out of the box?",
        "options": [
          {
            "key": "A",
            "text": "AWS Trusted Advisor (Cost Optimization checks)"
          },
          {
            "key": "B",
            "text": "AWS CloudTrail"
          },
          {
            "key": "C",
            "text": "AWS Artifact"
          },
          {
            "key": "D",
            "text": "Amazon GuardDuty"
          }
        ],
        "answers": [
          "A"
        ],
        "rationale": "**AWS Trusted Advisor** Cost Optimization checks automatically flag unassociated Elastic IPs, idle load balancers, and underutilized EBS/EC2 resources."
      },
      {
        "id": 64,
        "domain": "D1",
        "task": "T1.1",
        "prompt": "A company wants to deploy a **zero-trust, multi-account AWS landing zone** following AWS best practices with pre-configured Guardrails (SCPs + AWS Config rules), centralized CloudTrail/Config logging, IAM Identity Center, and an automated Account Factory. Which AWS service automates this entire setup?",
        "options": [
          {
            "key": "A",
            "text": "AWS CloudFormation manually per account"
          },
          {
            "key": "B",
            "text": "AWS Control Tower"
          },
          {
            "key": "C",
            "text": "AWS Service Catalog alone"
          },
          {
            "key": "D",
            "text": "AWS Systems Manager"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Control Tower** automates provisioning a secure multi-account landing zone with pre-configured guardrails, centralized logging, and Account Factory."
      },
      {
        "id": 65,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A company runs an Amazon RDS PostgreSQL database with **Multi-AZ enabled** AND **2 Read Replicas**. During a sudden Availability Zone outage affecting the primary instance, what happens automatically?",
        "options": [
          {
            "key": "A",
            "text": "All write traffic is routed to the two Read Replicas simultaneously"
          },
          {
            "key": "B",
            "text": "RDS automatically fails over to the synchronous Multi-AZ standby and updates the primary DNS endpoint (typically in 60–120 seconds) with zero data loss"
          },
          {
            "key": "C",
            "text": "The database stays offline until an administrator manually promotes a Read Replica"
          },
          {
            "key": "D",
            "text": "RDS automatically migrates to Amazon DynamoDB"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**RDS Multi-AZ** automatically fails over to the synchronous standby in another AZ (60–120s) and updates the DNS endpoint with zero data loss."
      }
    ]
  },
  "saa03": {
    "id": "saa03",
    "title": "SAA-C03 Practice Exam 03 (Marathon Clues + 100% Rubric Closure)",
    "subtitle": "65 Questions - 130 Min - Pass: 720/1000 - Q133-137 + All 41 Gap Services",
    "durationMinutes": 130,
    "questions": [
      {
        "id": 1,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "An application runs on Amazon EC2 instances inside a VPC and reads sensitive data from an Amazon S3 bucket. The bucket must be **protected from all internet access** while **only allowing services within the VPC** to access it. Which **TWO** actions should a solutions architect take? *(Choose TWO)*",
        "options": [
          {
            "key": "A",
            "text": "Create a Gateway VPC Endpoint for Amazon S3"
          },
          {
            "key": "B",
            "text": "Attach an Internet Gateway to the S3 bucket"
          },
          {
            "key": "C",
            "text": "Apply an S3 bucket policy restricting access exclusively to the VPC Endpoint (`aws:SourceVpce`)"
          },
          {
            "key": "D",
            "text": "Enable S3 Static Website Hosting"
          },
          {
            "key": "E",
            "text": "Move the S3 bucket inside a private subnet"
          }
        ],
        "answers": [
          "A",
          "C"
        ],
        "rationale": "Exact `rbVhe5gJrZs` Q134 pattern: create a **Gateway VPC Endpoint** for S3 (**A**) for private VPC access and attach an **S3 Bucket Policy restricting access to `aws:SourceVpce`** (**C**) to block internet access."
      },
      {
        "id": 2,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "A web application on EC2 behind an ALB lets users generate custom historical weather reports that take **up to 5 minutes** to complete. These long-running requests tie up incoming web connections and make the app unresponsive for other users. How should the architect make the system responsive with minimal operational overhead?",
        "options": [
          {
            "key": "A",
            "text": "Increase the ALB idle timeout to 30 minutes"
          },
          {
            "key": "B",
            "text": "Decouple report generation using Amazon SQS and process jobs asynchronously with AWS Lambda (within its 15-minute / 900-second timeout)"
          },
          {
            "key": "C",
            "text": "Add CloudFront in front of the ALB"
          },
          {
            "key": "D",
            "text": "Move the database to Amazon Redshift"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Exact `rbVhe5gJrZs` Q135 pattern: 5 minutes is well under **Lambda's 15-minute (900s) timeout**; decoupling via **SQS + Lambda** keeps the web tier instantly responsive."
      },
      {
        "id": 3,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A three-tier e-commerce app has a web tier on EC2, a middle tier of three EC2 instances decoupled via **Amazon SQS**, and a DynamoDB backend. During peak sales, orders back up and customers wait too long for confirmation. What is the **MOST cost-effective** way to cut processing delays?",
        "options": [
          {
            "key": "A",
            "text": "Replace Amazon SQS with Amazon Data Firehose"
          },
          {
            "key": "B",
            "text": "Configure EC2 Auto Scaling to scale out the middle-tier EC2 instances based on SQS Queue Depth (`ApproximateNumberOfMessagesVisible`)"
          },
          {
            "key": "C",
            "text": "Add Amazon ElastiCache in front of DynamoDB"
          },
          {
            "key": "D",
            "text": "Permanently triple the middle-tier EC2 instance count 24/7"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Exact `rbVhe5gJrZs` Q137 pattern: scale middle-tier EC2 instances dynamically using **Auto Scaling on SQS Queue Depth** (`ApproximateNumberOfMessagesVisible`) for optimal cost and speed."
      },
      {
        "id": 4,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A solutions architect must build a **highly available SSH bastion host** architecture inside a single AWS Region that requires **minimal effort to maintain** (where SSH is explicitly mandated by legacy tooling). Which design meets this requirement?",
        "options": [
          {
            "key": "A",
            "text": "Deploy two standalone EC2 bastion hosts with manually updated Route 53 IP records"
          },
          {
            "key": "B",
            "text": "Create a Network Load Balancer (NLB) backed by a Multi-AZ EC2 Auto Scaling group of bastion hosts"
          },
          {
            "key": "C",
            "text": "Place an Application Load Balancer (ALB) in front of SSH port 22"
          },
          {
            "key": "D",
            "text": "Use Amazon CloudFront in front of the bastion host"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Exact `rbVhe5gJrZs` Q136 pattern: SSH is TCP Layer 4, so an **NLB + Multi-AZ Auto Scaling Group** maintains a highly available bastion fleet with minimal manual effort. (Use SSM Session Manager when SSH itself isn't required.)"
      },
      {
        "id": 5,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A company deploys EC2 instances using **IPv6** addresses inside private subnets. The instances must initiate **outbound-only** internet connections to download OS patches while blocking all unsolicited inbound IPv6 traffic from the internet. Which VPC component should the architect attach?",
        "options": [
          {
            "key": "A",
            "text": "NAT Gateway"
          },
          {
            "key": "B",
            "text": "Egress-Only Internet Gateway"
          },
          {
            "key": "C",
            "text": "Internet Gateway attached directly to the private route table"
          },
          {
            "key": "D",
            "text": "AWS Direct Connect"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "NAT Gateways are IPv4-only; private **IPv6** subnets require an **Egress-Only Internet Gateway** for outbound-only internet access."
      },
      {
        "id": 6,
        "domain": "D3",
        "task": "T3.4",
        "prompt": "An enterprise connects its on-premises data center to AWS over Direct Connect and needs **bidirectional hybrid DNS resolution**: on-premises servers must resolve private Route 53 domains, and VPC instances must resolve private corporate domains hosted on-premises. Which Route 53 feature enables this?",
        "options": [
          {
            "key": "A",
            "text": "Route 53 Public Hosted Zones"
          },
          {
            "key": "B",
            "text": "Route 53 Resolver Inbound and Outbound Endpoints (with forwarding rules)"
          },
          {
            "key": "C",
            "text": "Route 53 Weighted Routing"
          },
          {
            "key": "D",
            "text": "Amazon CloudFront"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Route 53 Resolver Inbound Endpoints** let on-prem resolve private AWS DNS; **Outbound Endpoints** let VPCs resolve on-prem corporate DNS."
      },
      {
        "id": 7,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A paid streaming platform delivers premium HLS video streams consisting of hundreds of private media segments through **Amazon CloudFront**. Subscribers must access **multiple restricted files** seamlessly without changing every URL. Which CloudFront access mechanism fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "Amazon S3 Presigned URLs for every video segment"
          },
          {
            "key": "B",
            "text": "CloudFront Signed Cookies"
          },
          {
            "key": "C",
            "text": "S3 Public Read ACLs"
          },
          {
            "key": "D",
            "text": "CloudFront Transfer Acceleration"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**CloudFront Signed Cookies** authorize subscriber access to **multiple** restricted files/HLS segments without rewriting every URL (Signed URL = 1 file)."
      },
      {
        "id": 8,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "An e-commerce checkout form posts sensitive credit card numbers through **Amazon CloudFront** to an origin application. Compliance requires encrypting those specific sensitive form fields **right at the CloudFront Edge** so only the authorized payment processing service holding the private key can decrypt them. Which feature satisfies this?",
        "options": [
          {
            "key": "A",
            "text": "Standard HTTPS/TLS termination only"
          },
          {
            "key": "B",
            "text": "CloudFront Field-Level Encryption"
          },
          {
            "key": "C",
            "text": "S3 SSE-S3"
          },
          {
            "key": "D",
            "text": "AWS Shield Standard"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**CloudFront Field-Level Encryption** encrypts specific sensitive POST fields at the edge using a public key so only authorized backend services can decrypt them."
      },
      {
        "id": 9,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "A company is migrating a legacy enterprise banking application to AWS that relies heavily on **Apache ActiveMQ (JMS and AMQP protocols)**. The team must migrate quickly **without rewriting the application's messaging code**. Which managed AWS service should they choose?",
        "options": [
          {
            "key": "A",
            "text": "Amazon SQS"
          },
          {
            "key": "B",
            "text": "Amazon MQ"
          },
          {
            "key": "C",
            "text": "Amazon SNS"
          },
          {
            "key": "D",
            "text": "Amazon EventBridge"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon MQ** is managed Apache ActiveMQ/RabbitMQ for migrating legacy JMS/AMQP/MQTT apps without rewriting messaging code for SQS/SNS."
      },
      {
        "id": 10,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "A sales operations team needs automated, **serverless, bidirectional data synchronization** between **Salesforce, SAP, ServiceNow** and **Amazon S3 / Amazon Redshift** with built-in field mapping and zero custom code. Which AWS service is purpose-built for SaaS data integration?",
        "options": [
          {
            "key": "A",
            "text": "AWS DataSync"
          },
          {
            "key": "B",
            "text": "Amazon AppFlow"
          },
          {
            "key": "C",
            "text": "AWS Storage Gateway"
          },
          {
            "key": "D",
            "text": "AWS Transfer Family"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon AppFlow** provides serverless, bidirectional SaaS integration (Salesforce, SAP, ServiceNow ↔ S3/Redshift) with zero custom code."
      },
      {
        "id": 11,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "A fintech company is migrating an existing **Apache Kafka** streaming platform to AWS and wants to keep its exact Kafka client APIs and consumer groups while eliminating broker and ZooKeeper server management. Which AWS service fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "Amazon SQS FIFO"
          },
          {
            "key": "B",
            "text": "Amazon Managed Streaming for Apache Kafka (Amazon MSK)"
          },
          {
            "key": "C",
            "text": "Amazon MQ"
          },
          {
            "key": "D",
            "text": "AWS Glue"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon MSK** runs managed Apache Kafka clusters so existing Kafka clients/consumers work without managing brokers or ZooKeeper."
      },
      {
        "id": 12,
        "domain": "D3",
        "task": "T3.2",
        "prompt": "A global enterprise wants to run containerized microservices on AWS while keeping its architecture **cloud-agnostic and portable** to Azure and on-premises data centers in the future. Which AWS container orchestrator should they choose?",
        "options": [
          {
            "key": "A",
            "text": "Amazon ECS"
          },
          {
            "key": "B",
            "text": "Amazon EKS (managed Kubernetes)"
          },
          {
            "key": "C",
            "text": "AWS Elastic Beanstalk"
          },
          {
            "key": "D",
            "text": "AWS App Runner"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon EKS** runs standard open-source Kubernetes, keeping workloads **cloud-agnostic and portable** to Azure/GCP/on-prem (unlike AWS-native ECS)."
      },
      {
        "id": 13,
        "domain": "D3",
        "task": "T3.1",
        "prompt": "A data science team runs a high-performance analytics job on Amazon EC2 that writes a **significant number of large temporary scratch files** requiring the highest possible local disk I/O performance. Data loss on instance stop is acceptable. Which storage option delivers maximum local performance?",
        "options": [
          {
            "key": "A",
            "text": "Amazon EFS"
          },
          {
            "key": "B",
            "text": "EC2 Instance Store (local NVMe)"
          },
          {
            "key": "C",
            "text": "Amazon EBS `st1`"
          },
          {
            "key": "D",
            "text": "Amazon S3 Standard"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**EC2 Instance Store** provides local NVMe storage with maximum I/O for large temporary scratch files where ephemeral data loss on stop is acceptable."
      },
      {
        "id": 14,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "A company processes terabytes of **big data** daily using **Apache Spark and Apache Hadoop** frameworks and wants a managed AWS cluster service that scales compute independently and uses Spot Task nodes. Which AWS service is purpose-built for big data processing?",
        "options": [
          {
            "key": "A",
            "text": "Amazon Athena"
          },
          {
            "key": "B",
            "text": "Amazon EMR"
          },
          {
            "key": "C",
            "text": "Amazon RDS"
          },
          {
            "key": "D",
            "text": "Amazon Lightsail"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon EMR** is AWS's managed Apache Spark and Hadoop big data processing cluster service."
      },
      {
        "id": 15,
        "domain": "D4",
        "task": "T4.4",
        "prompt": "A startup must establish secure, encrypted connectivity from its office to its Amazon VPC **today** (cannot wait weeks for provisioning) and **does not require high dedicated bandwidth**. Which connectivity option is MOST cost-effective and fastest to deploy?",
        "options": [
          {
            "key": "A",
            "text": "AWS Direct Connect"
          },
          {
            "key": "B",
            "text": "AWS Site-to-Site VPN"
          },
          {
            "key": "C",
            "text": "AWS Snowball Edge"
          },
          {
            "key": "D",
            "text": "AWS Outposts"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Site-to-Site VPN** deploys in minutes over the public internet at low cost when high dedicated bandwidth isn't needed (Direct Connect takes weeks/months)."
      },
      {
        "id": 16,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A software company has 500 remote engineers working from home on laptops who need secure, managed **OpenVPN-based access** to private resources inside their Amazon VPC. Which AWS networking service provides managed remote-user VPN access?",
        "options": [
          {
            "key": "A",
            "text": "AWS Site-to-Site VPN"
          },
          {
            "key": "B",
            "text": "AWS Client VPN"
          },
          {
            "key": "C",
            "text": "AWS Direct Connect"
          },
          {
            "key": "D",
            "text": "VPC Peering"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Client VPN** is AWS's managed OpenVPN service for remote employees on laptops connecting to VPCs."
      },
      {
        "id": 17,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "An application runs on an **Amazon RDS for PostgreSQL** database and requires both **faster automatic failover (< 35 seconds)** AND the ability to offload **read queries** onto **two readable standby instances** across 3 Availability Zones. Which RDS deployment option provides 1 writer + 2 readable standbys?",
        "options": [
          {
            "key": "A",
            "text": "Standard RDS Single-AZ"
          },
          {
            "key": "B",
            "text": "Standard RDS Multi-AZ DB Instance"
          },
          {
            "key": "C",
            "text": "RDS Multi-AZ DB Cluster"
          },
          {
            "key": "D",
            "text": "RDS Automated Snapshots"
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "**RDS Multi-AZ DB Cluster** deploys 1 writer + **2 readable standbys** across 3 AZs for <35s failover AND read scaling (standard Multi-AZ DB Instance standby cannot serve reads)."
      },
      {
        "id": 18,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A company must perform a major PostgreSQL engine upgrade and schema change on its production **Amazon RDS** database with **minimal downtime (< 1 minute) and safe instant rollback** if tests fail. Which RDS feature automates a parallel staging environment and fast switchover?",
        "options": [
          {
            "key": "A",
            "text": "Manual `pg_dump` and restore"
          },
          {
            "key": "B",
            "text": "Amazon RDS Blue/Green Deployments"
          },
          {
            "key": "C",
            "text": "RDS Read Replica promotion only"
          },
          {
            "key": "D",
            "text": "AWS DMS full load"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**RDS Blue/Green Deployments** create a fully managed parallel staging environment for safe testing and <1-minute switchover during engine/schema upgrades."
      },
      {
        "id": 19,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A developer accidentally ran `DELETE FROM orders` without a `WHERE` clause on an **Amazon Aurora** production cluster 12 minutes ago. The DBA wants to **rewind the database in place** to 15 minutes ago within seconds without restoring a full snapshot. Which Aurora feature allows in-place rewinding?",
        "options": [
          {
            "key": "A",
            "text": "Aurora Global Database"
          },
          {
            "key": "B",
            "text": "Amazon Aurora Backtrack"
          },
          {
            "key": "C",
            "text": "Aurora Serverless v2"
          },
          {
            "key": "D",
            "text": "RDS Proxy"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Aurora Backtrack** rewinds an Aurora cluster in place to a previous timestamp in seconds without restoring a full snapshot."
      },
      {
        "id": 20,
        "domain": "D4",
        "task": "T4.3",
        "prompt": "A QA team needs a **near-instant copy** of a 20 TB production **Amazon Aurora** database for performance testing, paying ONLY for modified data pages rather than duplicating all 20 TB of storage. Which Aurora feature uses copy-on-write storage?",
        "options": [
          {
            "key": "A",
            "text": "Full RDS Snapshot restore"
          },
          {
            "key": "B",
            "text": "Amazon Aurora Fast Cloning"
          },
          {
            "key": "C",
            "text": "AWS DMS migration"
          },
          {
            "key": "D",
            "text": "Aurora Read Replica"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Aurora Fast Cloning** uses copy-on-write storage to create a near-instant test copy of a multi-TB database, billing only for changed data pages."
      },
      {
        "id": 21,
        "domain": "D3",
        "task": "T3.3",
        "prompt": "An existing production **Amazon DynamoDB** table already stores 50 million user orders partitioned by `UserId`. Product managers now need to query orders efficiently by a **brand-new attribute (`OrderStatus`)** without recreating the table. Which DynamoDB index can be added to an existing table with a different partition key?",
        "options": [
          {
            "key": "A",
            "text": "Local Secondary Index (LSI)"
          },
          {
            "key": "B",
            "text": "Global Secondary Index (GSI)"
          },
          {
            "key": "C",
            "text": "DynamoDB Streams"
          },
          {
            "key": "D",
            "text": "DynamoDB DAX"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "A **Global Secondary Index (GSI)** can be added/deleted anytime on an existing DynamoDB table with a new partition key (LSI must be defined at creation time with the same partition key)."
      },
      {
        "id": 22,
        "domain": "D3",
        "task": "T3.1",
        "prompt": "A data lake team stores millions of rows of tabular analytics data in Amazon S3 and wants native **Apache Iceberg** ACID transactions, **up to 10x higher TPS**, and **automated file compaction and orphan-file cleanup** without writing custom Spark/Glue maintenance jobs. Which S3 feature fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "S3 Standard with custom EC2 compaction scripts"
          },
          {
            "key": "B",
            "text": "Amazon S3 Tables (Table Buckets)"
          },
          {
            "key": "C",
            "text": "S3 Glacier Instant Retrieval"
          },
          {
            "key": "D",
            "text": "S3 Requester Pays"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon S3 Tables** provide native Apache Iceberg table buckets with up to 10x higher TPS and built-in automated file compaction & cleanup."
      },
      {
        "id": 23,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "An application runs behind a **Network Load Balancer (NLB)** spanning 3 Availability Zones, with 4 targets in AZ-1 and 1 target in AZ-2. The target in AZ-2 is overwhelmed because NLB routes 50% of traffic per AZ by default. Which ELB setting distributes traffic evenly across ALL targets in all AZs?",
        "options": [
          {
            "key": "A",
            "text": "Sticky Sessions"
          },
          {
            "key": "B",
            "text": "Cross-Zone Load Balancing"
          },
          {
            "key": "C",
            "text": "Connection Draining"
          },
          {
            "key": "D",
            "text": "Path-based routing"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Cross-Zone Load Balancing** (disabled by default on NLB) distributes requests evenly across all registered targets across all AZs."
      },
      {
        "id": 24,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "During EC2 Auto Scaling scale-in events behind an ALB, users occasionally receive `502 Bad Gateway` errors because instances are terminated while **in-flight HTTP requests** are still finishing. Which ELB setting allows existing requests to complete cleanly before deregistering a target?",
        "options": [
          {
            "key": "A",
            "text": "Cross-Zone Load Balancing"
          },
          {
            "key": "B",
            "text": "Connection Draining (Deregistration Delay)"
          },
          {
            "key": "C",
            "text": "Sticky Sessions"
          },
          {
            "key": "D",
            "text": "Health Check Path"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Connection Draining (Deregistration Delay)** lets in-flight requests finish cleanly (default 300s) before an ELB removes or terminates a target."
      },
      {
        "id": 25,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "A company runs a stateless video-transcoding workload that must maintain a target capacity of 500 vCPUs across multiple instance families using a mix of **Spot Instances** (using the `capacityOptimized` strategy) and a small On-Demand baseline. Which EC2 feature manages this fleet automatically?",
        "options": [
          {
            "key": "A",
            "text": "Legacy Launch Configurations"
          },
          {
            "key": "B",
            "text": "EC2 Spot Fleet / Auto Scaling Mixed Instances Policy with Launch Templates"
          },
          {
            "key": "C",
            "text": "Dedicated Hosts"
          },
          {
            "key": "D",
            "text": "Single-AZ On-Demand instances"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**EC2 Spot Fleet / Auto Scaling Mixed Instances Policy with Launch Templates** maintains target vCPU capacity across diversified Spot + On-Demand pools."
      },
      {
        "id": 26,
        "domain": "D3",
        "task": "T3.3",
        "prompt": "A company is migrating an on-premises **Apache Cassandra** wide-column database to AWS and wants a **serverless, Cassandra-compatible** managed service with zero cluster nodes to patch or provision. Which AWS database should they select?",
        "options": [
          {
            "key": "A",
            "text": "Amazon DynamoDB"
          },
          {
            "key": "B",
            "text": "Amazon Keyspaces (for Apache Cassandra)"
          },
          {
            "key": "C",
            "text": "Amazon DocumentDB"
          },
          {
            "key": "D",
            "text": "Amazon Neptune"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon Keyspaces** is AWS's serverless, fully managed Apache Cassandra-compatible wide-column database."
      },
      {
        "id": 27,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A state DMV needs a centralized, **cryptographically verifiable, immutable ledger database** with a complete, tamper-evident history of every vehicle title transfer owned by a central trusted authority. Which AWS database is purpose-built for this?",
        "options": [
          {
            "key": "A",
            "text": "Amazon RDS for MySQL"
          },
          {
            "key": "B",
            "text": "Amazon Quantum Ledger Database (Amazon QLDB)"
          },
          {
            "key": "C",
            "text": "Amazon Timestream"
          },
          {
            "key": "D",
            "text": "Amazon ElastiCache"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon QLDB** is a fully managed, cryptographically verifiable, immutable ledger database owned by a central trusted authority."
      },
      {
        "id": 28,
        "domain": "D3",
        "task": "T3.1",
        "prompt": "A media engineering team is lifting an on-premises **Linux ZFS** file server to AWS and needs sub-millisecond latency, instant copy-on-write snapshots, and up to 1 million IOPS with native ZFS features. Which managed file service fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "Amazon EFS"
          },
          {
            "key": "B",
            "text": "Amazon FSx for OpenZFS"
          },
          {
            "key": "C",
            "text": "Amazon EBS `sc1`"
          },
          {
            "key": "D",
            "text": "AWS Storage Gateway"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon FSx for OpenZFS** delivers native Linux ZFS features, copy-on-write snapshots, sub-ms latency, and up to 1M IOPS."
      },
      {
        "id": 29,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A financial firm stores compliance archives in legacy **Amazon S3 Glacier Vaults** and must lock the vault with an immutable WORM policy so nobody can alter or delete the retention rules once locked. Which Glacier feature enforces this?",
        "options": [
          {
            "key": "A",
            "text": "S3 Lifecycle Policy"
          },
          {
            "key": "B",
            "text": "S3 Glacier Vault Lock"
          },
          {
            "key": "C",
            "text": "S3 Transfer Acceleration"
          },
          {
            "key": "D",
            "text": "S3 Versioning"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**S3 Glacier Vault Lock** enforces immutable WORM retention policies on legacy Glacier vaults."
      },
      {
        "id": 30,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "A data engineering team drops thousands of new Parquet and JSON files into an Amazon S3 data lake every hour and wants an automated way to **discover table schemas and populate the AWS Glue Data Catalog** so Amazon Athena can query them immediately. Which component automates schema discovery?",
        "options": [
          {
            "key": "A",
            "text": "AWS DMS"
          },
          {
            "key": "B",
            "text": "AWS Glue Crawler"
          },
          {
            "key": "C",
            "text": "Amazon QuickSight"
          },
          {
            "key": "D",
            "text": "AWS DataSync"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Glue Crawlers** automatically scan S3 files, infer schemas, and update the Glue Data Catalog for Athena/Redshift Spectrum."
      },
      {
        "id": 31,
        "domain": "D3",
        "task": "T3.3",
        "prompt": "An e-commerce team notices sporadic **DynamoDB throttling** and wants to identify the exact **top-N hot partition keys** causing the traffic spike in real time. Which CloudWatch feature highlights top heavy hitters?",
        "options": [
          {
            "key": "A",
            "text": "CloudWatch Synthetics"
          },
          {
            "key": "B",
            "text": "Amazon CloudWatch Contributor Insights"
          },
          {
            "key": "C",
            "text": "AWS CloudTrail"
          },
          {
            "key": "D",
            "text": "AWS Artifact"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**CloudWatch Contributor Insights** identifies top-N heavy hitters such as DynamoDB hot partition keys or noisy VPC IPs in real time."
      },
      {
        "id": 32,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "A finance director wants **machine-learning-based automatic alerts** whenever an AWS service or linked account experiences an unusual, unexpected spending spike (such as a runaway Lambda loop) without manually setting fixed thresholds for every service. Which AWS billing feature provides this?",
        "options": [
          {
            "key": "A",
            "text": "AWS Pricing Calculator"
          },
          {
            "key": "B",
            "text": "AWS Cost Anomaly Detection"
          },
          {
            "key": "C",
            "text": "AWS License Manager"
          },
          {
            "key": "D",
            "text": "AWS Control Tower"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Cost Anomaly Detection** uses ML to automatically spot unusual spend spikes and alert via SNS/email without manual thresholds."
      },
      {
        "id": 33,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "An enterprise with 50 AWS accounts wants to group costs into custom **business-unit categories** using rules combining accounts, cost allocation tags, and AWS services so leadership can view chargebacks consistently in Cost Explorer, Budgets, and CUR. Which billing feature supports rule-based cost grouping?",
        "options": [
          {
            "key": "A",
            "text": "AWS Cost Categories"
          },
          {
            "key": "B",
            "text": "AWS Trusted Advisor"
          },
          {
            "key": "C",
            "text": "AWS Compute Optimizer"
          },
          {
            "key": "D",
            "text": "AWS Artifact"
          }
        ],
        "answers": [
          "A"
        ],
        "rationale": "**AWS Cost Categories** group spend into business-unit rules across accounts, tags, and services in Cost Explorer, Budgets, and CUR."
      },
      {
        "id": 34,
        "domain": "D3",
        "task": "T3.2",
        "prompt": "A manufacturing enterprise must run **Amazon EKS** Kubernetes clusters on its **own on-premises bare-metal servers** using the exact same AWS-supported Kubernetes distribution and tooling for strict data residency. Which AWS offering enables on-premises EKS?",
        "options": [
          {
            "key": "A",
            "text": "AWS Fargate"
          },
          {
            "key": "B",
            "text": "Amazon EKS Anywhere (built on Amazon EKS Distro)"
          },
          {
            "key": "C",
            "text": "AWS Lambda"
          },
          {
            "key": "D",
            "text": "AWS App Runner"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon EKS Anywhere** (built on **EKS Distro**) lets you run AWS-supported Kubernetes clusters on your own on-premises hardware."
      },
      {
        "id": 35,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A company currently operates a large on-premises **VMware vSphere** data center and needs to migrate 300 VMs to AWS within 30 days using the **Relocate** strategy with zero VM conversion and native vCenter management. Which AWS offering fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "AWS Application Migration Service to EC2"
          },
          {
            "key": "B",
            "text": "VMware Cloud on AWS"
          },
          {
            "key": "C",
            "text": "AWS Elastic Beanstalk"
          },
          {
            "key": "D",
            "text": "AWS Batch"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**VMware Cloud on AWS** enables the **Relocate** strategy—moving VMware vSphere VMs to AWS bare metal with zero conversion and native vCenter tools."
      },
      {
        "id": 36,
        "domain": "D3",
        "task": "T3.2",
        "prompt": "A DevOps team running microservices on Amazon ECS and AWS Lambda wants **end-to-end distributed request tracing** with a visual service map to pinpoint which downstream microservice or DynamoDB call is adding latency. Which AWS service provides distributed tracing?",
        "options": [
          {
            "key": "A",
            "text": "AWS CloudTrail"
          },
          {
            "key": "B",
            "text": "AWS X-Ray"
          },
          {
            "key": "C",
            "text": "AWS Config"
          },
          {
            "key": "D",
            "text": "AWS CodePipeline"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS X-Ray** provides end-to-end distributed tracing and visual service maps to pinpoint microservice latency bottlenecks."
      },
      {
        "id": 37,
        "domain": "D3",
        "task": "T3.2",
        "prompt": "A platform engineering team running **Amazon EKS** wants fully managed, open-source **container metrics collection and interactive observability dashboards** compatible with PromQL without managing Prometheus or Grafana servers. Which **TWO** AWS services should they pair? *(Choose TWO)*",
        "options": [
          {
            "key": "A",
            "text": "Amazon Managed Service for Prometheus (AMP)"
          },
          {
            "key": "B",
            "text": "Amazon Managed Grafana (AMG)"
          },
          {
            "key": "C",
            "text": "AWS Artifact"
          },
          {
            "key": "D",
            "text": "Amazon Macie"
          },
          {
            "key": "E",
            "text": "AWS Snowcone"
          }
        ],
        "answers": [
          "A",
          "B"
        ],
        "rationale": "**Amazon Managed Service for Prometheus (AMP)** collects PromQL container metrics and **Amazon Managed Grafana (AMG)** visualizes them without managing servers."
      },
      {
        "id": 38,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "An enterprise brings existing **BYOL Microsoft SQL Server and Oracle licenses** to AWS Dedicated Hosts and wants a centralized AWS tool to **track license usage and enforce hard licensing limits** across AWS Organizations and on-premises servers. Which service manages BYOL compliance?",
        "options": [
          {
            "key": "A",
            "text": "AWS Systems Manager Patch Manager"
          },
          {
            "key": "B",
            "text": "AWS License Manager"
          },
          {
            "key": "C",
            "text": "AWS Budgets"
          },
          {
            "key": "D",
            "text": "AWS Pricing Calculator"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS License Manager** tracks and enforces BYOL software license rules (SQL Server, Oracle, Windows) across AWS and on-prem."
      },
      {
        "id": 39,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A company wants to eliminate manual NAT Instance patching on EC2 while giving private subnet workloads highly available outbound internet access with the **LEAST operational overhead**. What should they replace the NAT Instance with?",
        "options": [
          {
            "key": "A",
            "text": "An Internet Gateway attached to the private subnet"
          },
          {
            "key": "B",
            "text": "Managed AWS NAT Gateways (1 per Availability Zone)"
          },
          {
            "key": "C",
            "text": "A larger EC2 NAT Instance"
          },
          {
            "key": "D",
            "text": "VPC Peering"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Managed AWS NAT Gateways** (1 per AZ) eliminate OS patching and manual scaling required by self-managed EC2 NAT Instances."
      },
      {
        "id": 40,
        "domain": "D1",
        "task": "T1.1",
        "prompt": "A security analyst receives a high-severity Amazon GuardDuty alert indicating unusual API calls from an EC2 instance and needs a **visual graph-based tool** to quickly trace the root cause across CloudTrail, VPC Flow Logs, and IAM activity. Which service is purpose-built for this?",
        "options": [
          {
            "key": "A",
            "text": "Amazon Macie"
          },
          {
            "key": "B",
            "text": "Amazon Detective"
          },
          {
            "key": "C",
            "text": "AWS Artifact"
          },
          {
            "key": "D",
            "text": "Amazon Inspector"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon Detective** provides visual graph-based root-cause investigation of GuardDuty/Security Hub alerts."
      },
      {
        "id": 41,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A company runs an HTTPS web portal behind an ALB and CloudFront and needs to provision, deploy, and **automatically renew free public SSL/TLS certificates** with zero manual renewal overhead. Which service handles this?",
        "options": [
          {
            "key": "A",
            "text": "AWS KMS"
          },
          {
            "key": "B",
            "text": "AWS Certificate Manager (ACM)"
          },
          {
            "key": "C",
            "text": "AWS Secrets Manager"
          },
          {
            "key": "D",
            "text": "AWS CloudHSM"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Certificate Manager (ACM)** provisions and automatically renews free public SSL/TLS certificates for ALB and CloudFront."
      },
      {
        "id": 42,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "A financial analytics firm wants to subscribe to **verified third-party commercial market datasets** (weather, retail foot traffic, ESG scores) and have updates delivered automatically into its Amazon S3 data lake. Which AWS service provides third-party data subscriptions?",
        "options": [
          {
            "key": "A",
            "text": "AWS DataSync"
          },
          {
            "key": "B",
            "text": "AWS Data Exchange"
          },
          {
            "key": "C",
            "text": "AWS Glue"
          },
          {
            "key": "D",
            "text": "Amazon AppFlow"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Data Exchange** lets you subscribe to and automatically ingest third-party commercial datasets directly into S3."
      },
      {
        "id": 43,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "A smart-home security company needs to securely ingest **live video streams** from 500,000 home security cameras into AWS for live playback, durable storage, and real-time computer vision analysis. Which AWS service is purpose-built for live video streaming?",
        "options": [
          {
            "key": "A",
            "text": "Amazon Kinesis Data Firehose"
          },
          {
            "key": "B",
            "text": "Amazon Kinesis Video Streams"
          },
          {
            "key": "C",
            "text": "Amazon SQS"
          },
          {
            "key": "D",
            "text": "AWS Transfer Family"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon Kinesis Video Streams** ingests live video streams from millions of cameras for playback, storage, and real-time ML analytics."
      },
      {
        "id": 44,
        "domain": "D3",
        "task": "T3.1",
        "prompt": "A media company uploads raw high-bitrate video files into Amazon S3 and needs a managed AWS service to **convert (transcode) those videos** into optimized MP4/HLS formats for smartphones, tablets, and web browsers. Which in-scope service performs S3 media transcoding?",
        "options": [
          {
            "key": "A",
            "text": "Amazon Rekognition"
          },
          {
            "key": "B",
            "text": "Amazon Elastic Transcoder (or AWS Elemental MediaConvert)"
          },
          {
            "key": "C",
            "text": "Amazon Polly"
          },
          {
            "key": "D",
            "text": "Amazon Athena"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon Elastic Transcoder** converts raw video/audio files stored in S3 into playback formats optimized for mobile, tablet, and web devices."
      },
      {
        "id": 45,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "An online retailer experiences high losses from **fake account sign-ups and stolen credit card checkouts** and wants a fully managed ML service to score transactions for **real-time online fraud** without building ML models from scratch. Which service fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "Amazon GuardDuty"
          },
          {
            "key": "B",
            "text": "Amazon Fraud Detector"
          },
          {
            "key": "C",
            "text": "Amazon Macie"
          },
          {
            "key": "D",
            "text": "Amazon Inspector"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon Fraud Detector** is a managed ML service purpose-built to score real-time online fraud (fake accounts, payment fraud)."
      },
      {
        "id": 46,
        "domain": "D3",
        "task": "T3.2",
        "prompt": "A mobile app engineering team wants to test their Android and iOS app builds automatically across **hundreds of real physical smartphones and tablets** hosted in the cloud before every release. Which AWS service provides real-device mobile testing?",
        "options": [
          {
            "key": "A",
            "text": "AWS Amplify"
          },
          {
            "key": "B",
            "text": "AWS Device Farm"
          },
          {
            "key": "C",
            "text": "Amazon WorkSpaces"
          },
          {
            "key": "D",
            "text": "Amazon AppStream 2.0"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Device Farm** runs automated tests across hundreds of real physical iOS and Android devices in the AWS Cloud."
      },
      {
        "id": 47,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "A marketing team wants to send **targeted, segmented customer engagement campaigns** (mobile push notifications, two-way SMS, and promotional emails) and track open/click analytics at scale. Which AWS service is built for multichannel marketing engagement?",
        "options": [
          {
            "key": "A",
            "text": "Amazon SQS"
          },
          {
            "key": "B",
            "text": "Amazon Pinpoint"
          },
          {
            "key": "C",
            "text": "AWS Step Functions"
          },
          {
            "key": "D",
            "text": "Amazon Connect"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon Pinpoint** delivers targeted, segmented multichannel marketing campaigns (push, SMS, email, voice) with engagement analytics."
      },
      {
        "id": 48,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "A company wants to discover and deploy **prebuilt, vetted serverless applications** (like log processors and image resizers packaged in SAM) directly into its AWS account with one click. Which AWS service hosts prebuilt serverless apps?",
        "options": [
          {
            "key": "A",
            "text": "AWS Marketplace AMIs"
          },
          {
            "key": "B",
            "text": "AWS Serverless Application Repository"
          },
          {
            "key": "C",
            "text": "AWS CodeArtifact"
          },
          {
            "key": "D",
            "text": "AWS Service Catalog only"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Serverless Application Repository** is AWS's managed catalog of prebuilt SAM serverless applications ready for one-click deployment."
      },
      {
        "id": 49,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "A platform engineering team wants to publish **standardized, self-service infrastructure and CI/CD templates** so application developers can deploy containerized and serverless microservices safely while platform engineers manage template updates centrally. Which AWS service is built for this?",
        "options": [
          {
            "key": "A",
            "text": "AWS CodeCommit"
          },
          {
            "key": "B",
            "text": "AWS Proton"
          },
          {
            "key": "C",
            "text": "AWS CloudShell"
          },
          {
            "key": "D",
            "text": "AWS X-Ray"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Proton** lets platform teams publish self-service container and serverless infrastructure/CI-CD templates for developers."
      },
      {
        "id": 50,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "An architecture team wants a free AWS console tool to periodically **review its production workloads against the 6 AWS Well-Architected Pillars**, identify High-Risk Issues (HRIs), and track improvement milestones. Which service provides this?",
        "options": [
          {
            "key": "A",
            "text": "AWS Trusted Advisor alone"
          },
          {
            "key": "B",
            "text": "AWS Well-Architected Tool"
          },
          {
            "key": "C",
            "text": "AWS Artifact"
          },
          {
            "key": "D",
            "text": "AWS Config"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Well-Architected Tool** reviews workloads against the 6 Pillars, flags High-Risk Issues, and tracks architectural improvements."
      },
      {
        "id": 51,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "An operations team wants personalized, account-specific alerts whenever AWS schedules **EC2 hardware retirement, RDS maintenance, or regional service disruptions** affecting their exact resources, routed to EventBridge. Which AWS service provides personalized operational health events?",
        "options": [
          {
            "key": "A",
            "text": "AWS CloudTrail"
          },
          {
            "key": "B",
            "text": "AWS Health Dashboard (and AWS Health API)"
          },
          {
            "key": "C",
            "text": "AWS Artifact"
          },
          {
            "key": "D",
            "text": "Amazon Macie"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Health Dashboard / API** delivers personalized operational alerts on account-specific outages and scheduled hardware/DB maintenance."
      },
      {
        "id": 52,
        "domain": "D3",
        "task": "T3.1",
        "prompt": "A company planning a data center exit wants to **automatically collect on-premises server specifications, CPU/RAM utilization, and network dependency maps** before designing its AWS migration plan. Which AWS service gathers discovery telemetry?",
        "options": [
          {
            "key": "A",
            "text": "AWS Migration Hub alone"
          },
          {
            "key": "B",
            "text": "AWS Application Discovery Service"
          },
          {
            "key": "C",
            "text": "AWS DMS"
          },
          {
            "key": "D",
            "text": "AWS DataSync"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Application Discovery Service** collects on-prem server specs, utilization, and network dependency maps prior to migration."
      },
      {
        "id": 53,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A company needs to lift-and-shift (**Rehost**) 80 physical and virtual Linux/Windows servers from on-premises to Amazon EC2 with **continuous block-level replication and minimal cutover downtime**. Which AWS migration service automates server rehosting?",
        "options": [
          {
            "key": "A",
            "text": "AWS Database Migration Service (DMS)"
          },
          {
            "key": "B",
            "text": "AWS Application Migration Service (AWS MGN)"
          },
          {
            "key": "C",
            "text": "AWS Storage Gateway"
          },
          {
            "key": "D",
            "text": "Amazon AppFlow"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Application Migration Service (MGN)** automates continuous block-level Rehost (lift-and-shift) server migrations to EC2."
      },
      {
        "id": 54,
        "domain": "D3",
        "task": "T3.2",
        "prompt": "A telecommunications provider wants to run AR/VR video processing with **single-digit millisecond latency inside 5G carrier networks** so mobile traffic never leaves the telecom network to reach an AWS Region. Which AWS offering fits?",
        "options": [
          {
            "key": "A",
            "text": "AWS Outposts"
          },
          {
            "key": "B",
            "text": "AWS Wavelength"
          },
          {
            "key": "C",
            "text": "AWS Local Zones"
          },
          {
            "key": "D",
            "text": "Amazon CloudFront"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Wavelength** embeds AWS compute and storage directly inside 5G mobile carrier networks for ultra-low-latency mobile edge apps."
      },
      {
        "id": 55,
        "domain": "D3",
        "task": "T3.2",
        "prompt": "A hospital must run sensitive patient-imaging compute workloads **physically inside its own hospital basement data center** using AWS-managed racks running native EC2 and EBS APIs. Which AWS offering meets this requirement?",
        "options": [
          {
            "key": "A",
            "text": "AWS Local Zones"
          },
          {
            "key": "B",
            "text": "AWS Outposts"
          },
          {
            "key": "C",
            "text": "AWS Wavelength"
          },
          {
            "key": "D",
            "text": "AWS Direct Connect"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Outposts** delivers physical AWS-managed hardware racks directly inside your own on-premises building/data center."
      },
      {
        "id": 56,
        "domain": "D3",
        "task": "T3.2",
        "prompt": "A company has an existing on-premises Docker workload and wants to run **Amazon ECS tasks on its own on-premises servers** managed through the same AWS ECS console without buying AWS Outposts hardware. Which feature enables this?",
        "options": [
          {
            "key": "A",
            "text": "AWS Fargate"
          },
          {
            "key": "B",
            "text": "Amazon ECS Anywhere"
          },
          {
            "key": "C",
            "text": "AWS Batch"
          },
          {
            "key": "D",
            "text": "Amazon Lightsail"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon ECS Anywhere** lets you run and manage ECS container tasks on your own on-premises servers without purchasing Outposts hardware."
      },
      {
        "id": 57,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "An insurance firm receives thousands of **scanned paper claim forms (PDFs/images)** and wants to automatically extract form fields, handwriting, and tables into JSON with zero custom OCR code. Which AWS AI service fits?",
        "options": [
          {
            "key": "A",
            "text": "Amazon Comprehend"
          },
          {
            "key": "B",
            "text": "Amazon Textract"
          },
          {
            "key": "C",
            "text": "Amazon Transcribe"
          },
          {
            "key": "D",
            "text": "Amazon Polly"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon Textract** extracts printed text, handwriting, forms, and tables from scanned PDFs and images automatically."
      },
      {
        "id": 58,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "A media company wants to automatically **detect inappropriate video frames, faces, and brand logos** in user-uploaded images and videos stored in Amazon S3. Which AWS AI service fits?",
        "options": [
          {
            "key": "A",
            "text": "Amazon Textract"
          },
          {
            "key": "B",
            "text": "Amazon Rekognition"
          },
          {
            "key": "C",
            "text": "Amazon Comprehend"
          },
          {
            "key": "D",
            "text": "Amazon Kendra"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon Rekognition** provides computer vision analysis on images and video (objects, faces, brand logos, content moderation)."
      },
      {
        "id": 59,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "A call center records customer support phone calls in S3 and wants to **convert the spoken audio into text transcripts**, then **analyze customer sentiment and redact PII** from those transcripts. Which **TWO** AWS AI services should be chained? *(Choose TWO)*",
        "options": [
          {
            "key": "A",
            "text": "Amazon Transcribe (speech-to-text)"
          },
          {
            "key": "B",
            "text": "Amazon Comprehend (sentiment analysis & PII detection)"
          },
          {
            "key": "C",
            "text": "Amazon Polly"
          },
          {
            "key": "D",
            "text": "Amazon Rekognition"
          },
          {
            "key": "E",
            "text": "Amazon Kendra"
          }
        ],
        "answers": [
          "A",
          "B"
        ],
        "rationale": "**Amazon Transcribe** converts call audio to text (**A**), and **Amazon Comprehend** runs NLP sentiment analysis and PII redaction (**B**)."
      },
      {
        "id": 60,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "An enterprise wants employees to ask natural-language questions across internal SharePoint sites, Confluence wikis, and S3 PDFs using an **ML-powered intelligent enterprise search engine**. Which AWS AI service fits?",
        "options": [
          {
            "key": "A",
            "text": "Amazon OpenSearch alone"
          },
          {
            "key": "B",
            "text": "Amazon Kendra"
          },
          {
            "key": "C",
            "text": "Amazon Polly"
          },
          {
            "key": "D",
            "text": "Amazon Fraud Detector"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon Kendra** is AWS's ML-powered intelligent enterprise search engine across SharePoint, wikis, and S3 documents."
      },
      {
        "id": 61,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "A publishing platform wants to convert written articles into **lifelike spoken audio** (Text-to-Speech) using neural voices so commuters can listen in its mobile app. Which AWS AI service fits?",
        "options": [
          {
            "key": "A",
            "text": "Amazon Transcribe"
          },
          {
            "key": "B",
            "text": "Amazon Polly"
          },
          {
            "key": "C",
            "text": "Amazon Comprehend"
          },
          {
            "key": "D",
            "text": "Amazon Textract"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon Polly** converts written text into lifelike spoken neural audio (Text-to-Speech)."
      },
      {
        "id": 62,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "A data science team needs a **fully managed end-to-end machine learning platform** with Jupyter notebooks, distributed GPU training, model registry, and auto-scaling inference endpoints to build custom ML models. Which service fits?",
        "options": [
          {
            "key": "A",
            "text": "Amazon Kendra"
          },
          {
            "key": "B",
            "text": "Amazon SageMaker"
          },
          {
            "key": "C",
            "text": "Amazon Rekognition"
          },
          {
            "key": "D",
            "text": "Amazon Fraud Detector"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon SageMaker** is AWS's end-to-end managed platform to build, train, register, and deploy custom ML models."
      },
      {
        "id": 63,
        "domain": "D3",
        "task": "T3.2",
        "prompt": "A frontend development team wants to rapidly build, host, and deploy a **React web and mobile app** with built-in Git-based CI/CD hosting, Cognito authentication, and GraphQL/REST backend generation. Which service fits?",
        "options": [
          {
            "key": "A",
            "text": "AWS Amplify"
          },
          {
            "key": "B",
            "text": "AWS Batch"
          },
          {
            "key": "C",
            "text": "AWS Proton"
          },
          {
            "key": "D",
            "text": "Amazon EMR"
          }
        ],
        "answers": [
          "A"
        ],
        "rationale": "**AWS Amplify** accelerates building, hosting, and deploying full-stack web and mobile frontend apps with built-in CI/CD and auth."
      },
      {
        "id": 64,
        "domain": "D3",
        "task": "T3.1",
        "prompt": "A company needs to ship **600 TB** of historical video archives from a remote movie studio with a 50 Mbps internet link to Amazon S3 within 3 weeks. Which AWS Snow Family approach is BEST?",
        "options": [
          {
            "key": "A",
            "text": "Upload over the 50 Mbps internet link using S3 Transfer Acceleration"
          },
          {
            "key": "B",
            "text": "Order multiple AWS Snowball Edge devices (up to 80 TB usable each) to ship the data offline to AWS"
          },
          {
            "key": "C",
            "text": "Use AWS DataSync over the 50 Mbps link"
          },
          {
            "key": "D",
            "text": "Use AWS Client VPN"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Transferring 600 TB over 50 Mbps would take >3 years — shipping multiple **AWS Snowball Edge** devices moves 600 TB offline within weeks."
      },
      {
        "id": 65,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "A company wants to automate provisioning of identical Auto Scaling groups that support **versioned configurations, mixed On-Demand/Spot instance types, and T3 Unlimited** across dev and prod. Which EC2 resource replaces legacy Launch Configurations?",
        "options": [
          {
            "key": "A",
            "text": "Legacy Launch Configurations"
          },
          {
            "key": "B",
            "text": "EC2 Launch Templates"
          },
          {
            "key": "C",
            "text": "Placement Groups"
          },
          {
            "key": "D",
            "text": "Elastic Network Interfaces"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**EC2 Launch Templates** replace legacy Launch Configurations and support versioning, Mixed Instances Policies (On-Demand + Spot), and T3 Unlimited."
      }
    ]
  },
  "saa04": {
    "id": "saa04",
    "title": "SAA-C03 Practice Exam 04 (306-Q Blind-Spot & Networking Deep-Dive)",
    "subtitle": "Mined from Wr_V8vOcH2Y (306 Qs), Oct 2026 Networking & Glue ETL — EventBridge, RDS Proxy, Cognito, Object Lock, WAF, MQ, AI/ML & CIDR",
    "durationMinutes": 130,
    "questions": [
      {
        "id": 1,
        "domain": "D1",
        "task": "T1.1",
        "prompt": "A company hosts an application on AWS using **Amazon Cognito** to manage user sign-in. Logged-in users query DynamoDB through an **Amazon API Gateway REST API**. The company wants an AWS-managed way to control access to the REST API with **minimal development effort**. Which solution meets this requirement?",
        "options": [
          {
            "key": "A",
            "text": "Build a custom EC2 authentication proxy in front of API Gateway"
          },
          {
            "key": "B",
            "text": "Create an API Gateway Lambda Authorizer to manually decode JWTs"
          },
          {
            "key": "C",
            "text": "Configure an Amazon Cognito User Pool Authorizer directly on the API Gateway REST API"
          },
          {
            "key": "D",
            "text": "Use AWS IAM Access Analyzer on the API Gateway stage"
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` Q237 pattern: an **Amazon Cognito User Pool Authorizer** natively validates Cognito JWTs directly on API Gateway REST APIs with zero custom code or proxy servers."
      },
      {
        "id": 2,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A company evaluates Amazon S3 for sensitive accounting reports. Corporate policy mandates **envelope encryption**, **automatic annual key rotation**, **fine-grained permissions controlling who can use the encryption key**, and an **audit trail showing when and by whom the key was used**. Which encryption option meets all requirements?",
        "options": [
          {
            "key": "A",
            "text": "Server-side encryption with Amazon S3 managed keys (SSE-S3)"
          },
          {
            "key": "B",
            "text": "Server-side encryption with AWS KMS AWS managed keys (`aws/s3`)"
          },
          {
            "key": "C",
            "text": "Server-side encryption with AWS KMS Customer Managed Keys (SSE-KMS CMK) with automatic key rotation enabled"
          },
          {
            "key": "D",
            "text": "Client-side encryption using an application-hardcoded AES-256 key"
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` Q118 pattern: **SSE-KMS with a Customer Managed Key (CMK)** delivers envelope encryption, automatic annual key rotation, custom key access policies, and CloudTrail audit logs showing who used the key and when."
      },
      {
        "id": 3,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A serverless application runs AWS Lambda functions that write customer orders into an Amazon Aurora PostgreSQL database. During planned database engine upgrades or unexpected primary failovers, the Lambda functions experience connection timeouts and drop customer writes. How should an architect minimize disruption and failover time with the **least operational overhead**?",
        "options": [
          {
            "key": "A",
            "text": "Increase Lambda timeout to 15 minutes and add exponential backoff retry loops in every function"
          },
          {
            "key": "B",
            "text": "Place Amazon RDS Proxy between the Lambda functions and the Aurora cluster so RDS Proxy pools connections and routes seamlessly to the new writer on failover"
          },
          {
            "key": "C",
            "text": "Deploy a Network Load Balancer in front of the Aurora writer endpoint"
          },
          {
            "key": "D",
            "text": "Move the database to a single-AZ EC2 instance running PostgreSQL"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` Q94+ pattern: **Amazon RDS Proxy** pools serverless connections AND automatically routes to the new writer during upgrades/failovers, cutting failover disruption by up to 66% without app code changes."
      },
      {
        "id": 4,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "An application on Amazon EC2 reads an encrypted database password stored as a **`SecureString`** parameter in **AWS Systems Manager Parameter Store**. Which **TWO** IAM permissions must be attached to the EC2 instance's IAM Role so the application can read the plaintext secret? *(Choose TWO)*",
        "options": [
          {
            "key": "A",
            "text": "`ssm:GetParameter` (or `ssm:GetParameters`) on the parameter ARN"
          },
          {
            "key": "B",
            "text": "`secretsmanager:GetSecretValue` on the parameter ARN"
          },
          {
            "key": "C",
            "text": "`kms:Decrypt` on the KMS key that encrypted the `SecureString` parameter"
          },
          {
            "key": "D",
            "text": "`s3:GetObject` on the SSM default bucket"
          },
          {
            "key": "E",
            "text": "`ec2:DescribeInstances` on the VPC"
          }
        ],
        "answers": [
          "A",
          "C"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` Parameter Store trap: reading an encrypted `SecureString` parameter requires **both** `ssm:GetParameter` (**A**) AND `kms:Decrypt` (**C**) on the KMS key that encrypted it."
      },
      {
        "id": 5,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A security team operates API Gateway REST APIs across **two AWS Regions** and multiple accounts inside **AWS Organizations**. The team must protect every API stage from **SQL injection and cross-site scripting (XSS)** with the **LEAST administrative effort**. What should the architect deploy?",
        "options": [
          {
            "key": "A",
            "text": "Configure separate manual AWS WAF Web ACLs in every account and Region"
          },
          {
            "key": "B",
            "text": "Enable AWS Firewall Manager to centrally configure and enforce AWS WAF rules across all accounts and Regions"
          },
          {
            "key": "C",
            "text": "Enable AWS Shield Standard on every API stage"
          },
          {
            "key": "D",
            "text": "Attach a Network ACL denying port 80 on the API Gateway subnet"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` WAF/Firewall Manager pattern: **AWS Firewall Manager** centrally configures, deploys, and enforces AWS WAF Web ACL rules across multiple Regions and AWS Organizations accounts with the least admin effort."
      },
      {
        "id": 6,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A static website is served from Amazon S3 through **Amazon CloudFront**. Security policy requires that **100% of website HTTP requests be inspected by AWS WAF**, and users must not be able to bypass WAF by requesting the S3 bucket directly. Which architecture complies?",
        "options": [
          {
            "key": "A",
            "text": "Attach AWS WAF directly to the S3 bucket and keep CloudFront public"
          },
          {
            "key": "B",
            "text": "Enable S3 Static Website Hosting with a bucket policy allowing `0.0.0.0/0`"
          },
          {
            "key": "C",
            "text": "Configure CloudFront Origin Access Control (OAC) with an S3 bucket policy allowing only the CloudFront distribution, and attach an AWS WAF Web ACL to CloudFront"
          },
          {
            "key": "D",
            "text": "Put the S3 bucket behind a Network Load Balancer with AWS WAF"
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` WAF+S3 pattern: **CloudFront OAC** + S3 bucket policy prevents users from bypassing CloudFront to hit S3 directly, ensuring 100% of traffic passes through **AWS WAF** on CloudFront."
      },
      {
        "id": 7,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A healthcare provider stores scanned patient intake PDFs in Amazon S3. A compliance rule requires extracting the printed text and **identifying Protected Health Information (PHI)** inside the extracted text with **minimal operational overhead**. Which pair of services should the architect use?",
        "options": [
          {
            "key": "A",
            "text": "Amazon Rekognition to extract text and Amazon SageMaker to find PHI"
          },
          {
            "key": "B",
            "text": "Amazon Textract to extract text from the PDFs and Amazon Comprehend Medical to detect PHI"
          },
          {
            "key": "C",
            "text": "Custom Python OCR scripts on EC2 and Amazon Macie"
          },
          {
            "key": "D",
            "text": "Amazon Transcribe and Amazon Translate"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` AI/ML pattern: **Amazon Textract** extracts printed/handwritten text from scanned PDFs, and **Amazon Comprehend Medical** detects Protected Health Information (PHI) with minimal overhead."
      },
      {
        "id": 8,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "An e-commerce company sees a surge in fake account registrations and stolen credit card checkouts. The security team wants an AWS-managed ML service to **automatically score and flag fraudulent online activities in real time** without training custom models from scratch. Which service fits best?",
        "options": [
          {
            "key": "A",
            "text": "Amazon GuardDuty"
          },
          {
            "key": "B",
            "text": "Amazon Inspector"
          },
          {
            "key": "C",
            "text": "Amazon Fraud Detector"
          },
          {
            "key": "D",
            "text": "AWS Security Hub"
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` Fraud pattern: **Amazon Fraud Detector** is a fully managed ML service purpose-built to detect fraudulent online registrations and payment transactions in real time."
      },
      {
        "id": 9,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A media company allows users to upload photos to S3 and must automatically flag **inappropriate or unsafe image content**. When the ML model returns a **low-confidence prediction**, the photo must be routed to **human reviewers** with minimal development effort. Which solution meets this requirement?",
        "options": [
          {
            "key": "A",
            "text": "Amazon Rekognition content moderation integrated with Amazon Augmented AI (Amazon A2I) human review workflows"
          },
          {
            "key": "B",
            "text": "Amazon Comprehend with Amazon SQS manual review queues"
          },
          {
            "key": "C",
            "text": "Train a custom PyTorch CNN on Amazon SageMaker and build a React review portal"
          },
          {
            "key": "D",
            "text": "Amazon Textract with AWS Step Functions"
          }
        ],
        "answers": [
          "A"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` Content Moderation pattern: **Amazon Rekognition** moderates inappropriate image/video content and natively integrates with **Amazon A2I (Augmented AI)** to send low-confidence predictions to human reviewers."
      },
      {
        "id": 10,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A financial firm must retain audit records in Amazon S3 for **10 years**. Records are accessed frequently during Year 1, then rarely accessed in Years 2–10. During the entire 10-year period, **no one — not even the AWS account root user — may modify or delete the records**. What is the **MOST cost-effective** compliant solution?",
        "options": [
          {
            "key": "A",
            "text": "Enable S3 Versioning and MFA Delete; transition to S3 Standard-IA after 1 year"
          },
          {
            "key": "B",
            "text": "Enable S3 Object Lock in Compliance Mode for 10 years and configure an S3 Lifecycle rule to transition objects to S3 Glacier Deep Archive after 1 year"
          },
          {
            "key": "C",
            "text": "Enable S3 Object Lock in Governance Mode for 10 years and transition to S3 One Zone-IA after 1 year"
          },
          {
            "key": "D",
            "text": "Store records on encrypted EBS snapshots with IAM deny policies"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` Object Lock pattern: **S3 Object Lock in Compliance Mode** prevents even the root user from deleting objects for 10 years, and **S3 Glacier Deep Archive** is the lowest-cost storage class for years 2–10."
      },
      {
        "id": 11,
        "domain": "D1",
        "task": "T1.1",
        "prompt": "A company must allow a third-party marketing agency (with its own AWS account) to read daily campaign reports stored in the company's S3 bucket **without duplicating the data** and **without sharing long-term IAM user access keys**. What is the most secure, cost-effective solution?",
        "options": [
          {
            "key": "A",
            "text": "Configure S3 Cross-Region Replication to copy the bucket into the marketing agency's account"
          },
          {
            "key": "B",
            "text": "Create a cross-account IAM Role (or S3 Bucket Policy granting the agency's AWS account least-privilege read access) so the agency assumes temporary STS credentials to read the bucket directly"
          },
          {
            "key": "C",
            "text": "Create an IAM user in the company's account and email the CSV access keys to the agency"
          },
          {
            "key": "D",
            "text": "Make the S3 bucket public and obscure the object key names"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` cross-account S3 pattern: granting **cross-account IAM Role / bucket policy access** lets the external AWS account read directly via temporary STS credentials with zero duplication cost or leaked static keys."
      },
      {
        "id": 12,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "Administrators currently connect to private Linux EC2 instances by SSHing through a public bastion host using shared `.pem` key files. Security audit mandates **eliminating bastion hosts, closing inbound TCP port 22 completely, removing SSH keys, and logging every shell command**. What should the architect implement?",
        "options": [
          {
            "key": "A",
            "text": "Move the bastion host behind a Network Load Balancer and rotate `.pem` keys monthly"
          },
          {
            "key": "B",
            "text": "Attach an IAM instance profile with `AmazonSSMManagedInstanceCore` to the EC2 instances and use AWS Systems Manager Session Manager with CloudWatch/S3 session logging"
          },
          {
            "key": "C",
            "text": "Deploy AWS Site-to-Site VPN and keep SSH port 22 open internally"
          },
          {
            "key": "D",
            "text": "Enable EC2 Instance Connect on public IPs"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` Session Manager pattern: **AWS Systems Manager Session Manager** eliminates bastion hosts, inbound TCP port 22, and `.pem` SSH keys while logging every shell session to CloudWatch/S3."
      },
      {
        "id": 13,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A regulatory rule mandates encrypting all data **in transit** over HTTPS between public internet users and an Application Load Balancer, with **automatic certificate renewal** and zero manual renewal toil. Which AWS service should the architect use?",
        "options": [
          {
            "key": "A",
            "text": "AWS KMS"
          },
          {
            "key": "B",
            "text": "AWS Certificate Manager (ACM)"
          },
          {
            "key": "C",
            "text": "AWS Secrets Manager"
          },
          {
            "key": "D",
            "text": "AWS WAF"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` TLS pattern: **AWS Certificate Manager (ACM)** provisions and automatically renews free public SSL/TLS certificates for ALB and CloudFront to encrypt data in transit."
      },
      {
        "id": 14,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A company must store Amazon RDS database credentials so that applications retrieve them dynamically and **RDS passwords rotate automatically every 30 days** across multiple Regions. Which service natively supports automatic RDS password rotation and multi-Region replication?",
        "options": [
          {
            "key": "A",
            "text": "AWS Systems Manager Parameter Store Standard Tier"
          },
          {
            "key": "B",
            "text": "Encrypted JSON file in Amazon S3 with EventBridge triggers"
          },
          {
            "key": "C",
            "text": "AWS Secrets Manager (with automatic rotation and Multi-Region Secret Replication enabled)"
          },
          {
            "key": "D",
            "text": "AWS KMS Multi-Region Keys alone"
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` Secrets vs Parameter Store pattern: **AWS Secrets Manager** natively supports automatic RDS password rotation and multi-Region secret replication (Parameter Store has no built-in RDS rotation)."
      },
      {
        "id": 15,
        "domain": "D1",
        "task": "T1.1",
        "prompt": "An enterprise manages 45 AWS accounts under **AWS Organizations**. The CISO wants a hard security guardrail ensuring **no user — including member account root users — can launch EC2 instances outside `us-east-1` and `us-west-2`**. How should the architect enforce this?",
        "options": [
          {
            "key": "A",
            "text": "Attach an IAM permission boundary to every IAM user"
          },
          {
            "key": "B",
            "text": "Attach a Service Control Policy (SCP) to the Organization Root or target OUs with an explicit `Deny` when `aws:RequestedRegion` is not in `us-east-1` or `us-west-2`"
          },
          {
            "key": "C",
            "text": "Enable AWS Config conformance packs in read-only mode"
          },
          {
            "key": "D",
            "text": "Configure AWS CloudTrail alerts to notify the CISO after launch"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Service Control Policies (SCPs)** in AWS Organizations enforce hard region/service guardrails that restrict even member account root users."
      },
      {
        "id": 16,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "In a VPC subnet with CIDR `10.0.1.0/24`, a security engineer sees a sudden flood of port-scanning packets from a single external IP `203.0.113.45`. The engineer needs to **explicitly DENY all traffic from `203.0.113.45`** immediately at the subnet boundary. Which control supports explicit `DENY` rules?",
        "options": [
          {
            "key": "A",
            "text": "Attach an inbound Deny rule to the EC2 Security Group"
          },
          {
            "key": "B",
            "text": "Add a low-numbered Network ACL (NACL) Deny rule for `203.0.113.45/32` on the subnet (remembering NACLs are stateless and evaluated in ascending rule order)"
          },
          {
            "key": "C",
            "text": "Add a blackhole route for `203.0.113.45/32` in the Security Group"
          },
          {
            "key": "D",
            "text": "Enable VPC Flow Logs"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Network ACLs (NACLs)** operate at the subnet boundary and support explicit **DENY** rules (evaluated in ascending order); Security Groups are allow-only."
      },
      {
        "id": 17,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "Private EC2 instances in a VPC use **IPv6** addresses (`2001:db8:1234::/64`) and must download security patches from the internet while **blocking all unsolicited inbound IPv6 connections**. Why will a NAT Gateway NOT solve this, and what should be used instead?",
        "options": [
          {
            "key": "A",
            "text": "NAT Gateways only support HTTP; use an Application Load Balancer"
          },
          {
            "key": "B",
            "text": "NAT Gateways are IPv4-only; attach an Egress-Only Internet Gateway and point the private subnet's `::/0` IPv6 route to it"
          },
          {
            "key": "C",
            "text": "NAT Gateways cannot sit in public subnets; attach an Internet Gateway directly to the private subnet"
          },
          {
            "key": "D",
            "text": "Use a Gateway VPC Endpoint for IPv6 internet access"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "NAT Gateways only support IPv4; private **IPv6** subnets require an **Egress-Only Internet Gateway** for outbound-only internet access."
      },
      {
        "id": 18,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A company runs DynamoDB tables across multiple accounts and must automate **scheduled cross-account and cross-Region backups** stored in immutable backup vaults to protect against ransomware. Which AWS service provides centralized cross-account/cross-Region DynamoDB backup plans with Vault Lock?",
        "options": [
          {
            "key": "A",
            "text": "DynamoDB Point-in-Time Recovery (PITR) alone"
          },
          {
            "key": "B",
            "text": "AWS Backup (with Cross-Account, Cross-Region Copy, and AWS Backup Vault Lock)"
          },
          {
            "key": "C",
            "text": "Manual DynamoDB Export to S3 scripts on EC2"
          },
          {
            "key": "D",
            "text": "Amazon Data Lifecycle Manager (DLM)"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` Backup pattern: **AWS Backup** provides scheduled cross-account and cross-Region DynamoDB backup plans plus immutable **AWS Backup Vault Lock**."
      },
      {
        "id": 19,
        "domain": "D1",
        "task": "T1.1",
        "prompt": "A workforce of 2,000 corporate employees needs **Single Sign-On (SSO)** to access dozens of AWS accounts in AWS Organizations plus business SaaS apps using their existing Okta/Active Directory identities. Which service is purpose-built for workforce SSO?",
        "options": [
          {
            "key": "A",
            "text": "Amazon Cognito User Pools"
          },
          {
            "key": "B",
            "text": "AWS IAM Identity Center (AWS Single Sign-On)"
          },
          {
            "key": "C",
            "text": "Individual IAM Users per account"
          },
          {
            "key": "D",
            "text": "AWS STS `GetFederationToken` scripts"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS IAM Identity Center (AWS SSO)** is purpose-built for corporate workforce Single Sign-On across AWS Organizations accounts and SaaS apps (Cognito is for external app customers)."
      },
      {
        "id": 20,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A security architect inspects a VPC route table for a public subnet `10.0.10.0/24` inside VPC `10.0.0.0/16`. An EC2 instance in that subnet has a public IPv4 address and Security Group allowing TCP 443 inbound, yet external HTTPS traffic still times out. Which missing piece explains the failure?",
        "options": [
          {
            "key": "A",
            "text": "Missing VPC Peering connection"
          },
          {
            "key": "B",
            "text": "Missing route `0.0.0.0/0 -> Internet Gateway (igw-...)` in the subnet's route table (or a NACL blocking ephemeral return ports `1024–65535`)"
          },
          {
            "key": "C",
            "text": "Missing NAT Gateway in the public subnet"
          },
          {
            "key": "D",
            "text": "Missing Interface VPC Endpoint for EC2"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "A public subnet requires a route `0.0.0.0/0 -> Internet Gateway (igw-...)` AND stateless NACLs must allow outbound ephemeral return ports (`1024–65535`) for HTTPS responses to return."
      },
      {
        "id": 21,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "A company runs a compute cluster where a primary server receives batch jobs and dispatches them to EC2 worker nodes in an Auto Scaling group. Jobs occasionally spike 10x and fail if workers are busy. How should the architect decouple the primary server from the worker nodes with **high durability and automatic worker scaling**?",
        "options": [
          {
            "key": "A",
            "text": "Send jobs directly via HTTP POST to the worker Auto Scaling group"
          },
          {
            "key": "B",
            "text": "Configure Amazon SQS as the job destination and scale the EC2 worker Auto Scaling group based on SQS Queue Depth (`ApproximateNumberOfMessagesVisible`)"
          },
          {
            "key": "C",
            "text": "Send jobs to Amazon EventBridge and scale workers on primary server CPU"
          },
          {
            "key": "D",
            "text": "Store jobs in a local text file on the primary server"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` SQS decoupling pattern: **Amazon SQS** durably buffers burst jobs and **EC2 Auto Scaling on SQS Queue Depth** scales worker nodes dynamically to match backlog."
      },
      {
        "id": 22,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "An e-commerce backend requires a multi-step order fulfillment workflow: validate inventory → charge payment → reserve shipping → notify customer. If payment fails, the workflow must automatically execute a compensating rollback step with visual execution tracking and **least operational overhead**. Which service should orchestrate this workflow?",
        "options": [
          {
            "key": "A",
            "text": "Chain five Lambda functions together via synchronous SDK invokes"
          },
          {
            "key": "B",
            "text": "Build a state machine in AWS Step Functions invoking AWS Lambda tasks with built-in retry, Catch, and compensation states"
          },
          {
            "key": "C",
            "text": "Run cron scripts on an EC2 instance polling RDS every 10 seconds"
          },
          {
            "key": "D",
            "text": "Use Amazon Kinesis Data Firehose"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` Step Functions pattern: **AWS Step Functions** visually orchestrates stateful multi-step serverless workflows with automatic retries, error handling, and Saga rollback patterns."
      },
      {
        "id": 23,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "A legacy enterprise application uses **Apache ActiveMQ over JMS/AMQP** to communicate between internal microservices. Leadership mandates migrating to AWS quickly **without rewriting the application's messaging code** to use proprietary APIs. Which managed service should the architect select?",
        "options": [
          {
            "key": "A",
            "text": "Amazon SQS FIFO"
          },
          {
            "key": "B",
            "text": "Amazon SNS + SQS Fan-Out"
          },
          {
            "key": "C",
            "text": "Amazon MQ"
          },
          {
            "key": "D",
            "text": "Amazon EventBridge"
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "**Amazon MQ** runs managed Apache ActiveMQ and RabbitMQ so legacy JMS/AMQP/MQTT apps migrate without rewriting messaging code for SQS/SNS."
      },
      {
        "id": 24,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "A company uses **Salesforce** as its CRM and **ServiceNow** for support tickets. Analytics teams need **bidirectional, serverless, scheduled synchronization** between these SaaS platforms and Amazon S3 / Redshift with **zero custom code or servers to maintain**. Which service fits?",
        "options": [
          {
            "key": "A",
            "text": "Amazon AppFlow"
          },
          {
            "key": "B",
            "text": "AWS DataSync"
          },
          {
            "key": "C",
            "text": "AWS Transfer Family"
          },
          {
            "key": "D",
            "text": "Custom Python cron scripts on EC2"
          }
        ],
        "answers": [
          "A"
        ],
        "rationale": "**Amazon AppFlow** provides serverless bidirectional data sync between SaaS apps (Salesforce, ServiceNow, SAP) and S3/Redshift with zero custom code."
      },
      {
        "id": 25,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "An application publishes order-created events that must route selectively based on JSON payload fields (e.g., `country: \"US\"` vs. `priority: \"HIGH\"`) to different downstream AWS accounts, Lambda functions, and third-party SaaS webhooks. Which serverless event bus is purpose-built for content-based event routing?",
        "options": [
          {
            "key": "A",
            "text": "Amazon SQS Standard"
          },
          {
            "key": "B",
            "text": "Amazon EventBridge"
          },
          {
            "key": "C",
            "text": "AWS Direct Connect"
          },
          {
            "key": "D",
            "text": "Amazon Kinesis Video Streams"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon EventBridge** supports content-based JSON event filtering rules and cross-account / SaaS event bus routing."
      },
      {
        "id": 26,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A global online multiplayer game uses the **UDP protocol** and deploys EC2 Auto Scaling groups across three AWS Regions (`us-east-1`, `eu-west-1`, `ap-northeast-1`). Players need ultra-low latency, **2 static Anycast IP addresses**, and automatic failover if a Region becomes unhealthy. Which architecture meets all requirements?",
        "options": [
          {
            "key": "A",
            "text": "Deploy an Application Load Balancer in each Region behind Amazon CloudFront"
          },
          {
            "key": "B",
            "text": "Deploy a Network Load Balancer (NLB) in front of the EC2 Auto Scaling group in each Region, and route global UDP traffic through AWS Global Accelerator"
          },
          {
            "key": "C",
            "text": "Use Route 53 Geolocation routing pointing directly to EC2 public IPs"
          },
          {
            "key": "D",
            "text": "Use S3 Transfer Acceleration with an ALB"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` Multiplayer UDP pattern: **AWS Global Accelerator** provides 2 static Anycast IPs and routes global **UDP/TCP** traffic over the AWS backbone to regional **Network Load Balancers (NLB)**."
      },
      {
        "id": 27,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A web application serves static images/JavaScript from Amazon S3 AND dynamic non-HTTP TCP/UDP telemetry from EC2 fleets across multiple Regions. How should an architect optimize **both** static HTTP delivery and global non-HTTP TCP/UDP routing?",
        "options": [
          {
            "key": "A",
            "text": "Put both S3 and UDP endpoints behind CloudFront"
          },
          {
            "key": "B",
            "text": "Serve static S3 content via Amazon CloudFront (HTTP edge caching) and route multi-Region TCP/UDP traffic via AWS Global Accelerator (Anycast AWS backbone)"
          },
          {
            "key": "C",
            "text": "Route static S3 images through AWS Global Accelerator only"
          },
          {
            "key": "D",
            "text": "Use a single Region ALB for all static and UDP traffic"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` CloudFront + Global Accelerator pattern: use **CloudFront** for cacheable HTTP static S3 assets and **Global Accelerator** for non-HTTP global TCP/UDP traffic."
      },
      {
        "id": 28,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A development team runs Kubernetes microservices on AWS using **Amazon EKS**, but compliance requires continuing to run identical EKS Kubernetes clusters on their **existing on-premises VMware vSphere servers** for local testing without purchasing AWS hardware racks. Which AWS option solves this?",
        "options": [
          {
            "key": "A",
            "text": "AWS Outposts"
          },
          {
            "key": "B",
            "text": "Amazon EKS Anywhere"
          },
          {
            "key": "C",
            "text": "Amazon ECS on Fargate"
          },
          {
            "key": "D",
            "text": "AWS Wavelength"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` EKS Anywhere pattern: **Amazon EKS Anywhere** deploys and operates AWS-supported Kubernetes clusters directly on existing on-premises VMware vSphere hardware (no Outposts rack purchase needed)."
      },
      {
        "id": 29,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A company has three VPCs (`VPC-A`, `VPC-B`, `VPC-C`) connected via **VPC Peering**: `VPC-A ↔ VPC-B` and `VPC-B ↔ VPC-C`. An engineer notices EC2 instances in `VPC-A` cannot ping instances in `VPC-C` even though route tables point to `VPC-B`. Why is traffic failing, and how do you fix it cleanly for future growth to 25 VPCs?",
        "options": [
          {
            "key": "A",
            "text": "VPC Peering blocks ICMP; enable ICMP in NACLs"
          },
          {
            "key": "B",
            "text": "VPC Peering is strictly non-transitive — either create a direct `VPC-A ↔ VPC-C` peering link, or replace peering with AWS Transit Gateway for hub-and-spoke transitive routing across 25 VPCs"
          },
          {
            "key": "C",
            "text": "VPC Peering requires an Internet Gateway in `VPC-B`"
          },
          {
            "key": "D",
            "text": "Enable DNS hostnames on `VPC-B`"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**VPC Peering is strictly non-transitive** (`A↔B` + `B↔C` never routes `A→C`). Use **AWS Transit Gateway** for hub-and-spoke transitive routing across many VPCs."
      },
      {
        "id": 30,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "In VPC `10.10.0.0/16`, a solutions architect needs **4 equal-sized subnets** (2 public, 2 private across 2 AZs) each supporting at least **1,000 usable EC2 IP addresses**. Which subnet prefix length is the smallest CIDR block that provides >= 1,000 usable IPs per subnet (accounting for AWS's 5 reserved IPs)?",
        "options": [
          {
            "key": "A",
            "text": "`/24` (251 usable IPs)"
          },
          {
            "key": "B",
            "text": "`/23` (507 usable IPs)"
          },
          {
            "key": "C",
            "text": "`/22` (1,024 total − 5 AWS reserved = 1,019 usable IPs)"
          },
          {
            "key": "D",
            "text": "`/26` (59 usable IPs)"
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "AWS reserves 5 IPs per subnet: `/24` = 251 usable, `/23` = 507 usable, **`/22` = 1,024 − 5 = 1,019 usable IPs** (smallest prefix >= 1,000)."
      },
      {
        "id": 31,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A mission-critical relational database runs on Amazon RDS for PostgreSQL. The architect must ensure **automatic failover within ~60 seconds with zero data loss (`RPO = 0`)** if an entire Availability Zone goes offline. Which feature guarantees this?",
        "options": [
          {
            "key": "A",
            "text": "Create an RDS Read Replica in another AZ"
          },
          {
            "key": "B",
            "text": "Enable Amazon RDS Multi-AZ Deployment (synchronous physical replication to a standby in another AZ)"
          },
          {
            "key": "C",
            "text": "Schedule hourly automated RDS snapshots to S3"
          },
          {
            "key": "D",
            "text": "Enable Amazon ElastiCache in front of RDS"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**RDS Multi-AZ Deployment** replicates synchronously to a standby in another AZ for automatic failover (~60s) with `RPO = 0`."
      },
      {
        "id": 32,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A company runs stateful microservices across AWS Lambda, API Gateway, and DynamoDB. Latency spikes sporadically, and developers cannot tell which downstream microservice hop is causing the slowdown. Which AWS observability service provides **end-to-end distributed tracing and visual service maps**?",
        "options": [
          {
            "key": "A",
            "text": "AWS CloudTrail"
          },
          {
            "key": "B",
            "text": "AWS X-Ray"
          },
          {
            "key": "C",
            "text": "AWS Config"
          },
          {
            "key": "D",
            "text": "AWS Trusted Advisor"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS X-Ray** traces requests end-to-end across Lambda, API Gateway, and DynamoDB to visualize service maps and pinpoint latency bottlenecks."
      },
      {
        "id": 33,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "An application stores critical files in Amazon S3 in `us-east-1`. A disaster recovery requirement mandates that **every newly uploaded object is automatically replicated asynchronously to `eu-west-1` within minutes**. Which prerequisite MUST be configured on **both** buckets?",
        "options": [
          {
            "key": "A",
            "text": "S3 Transfer Acceleration enabled on both buckets"
          },
          {
            "key": "B",
            "text": "S3 Versioning enabled on BOTH the source and destination buckets before configuring S3 Cross-Region Replication (CRR)"
          },
          {
            "key": "C",
            "text": "S3 Static Website Hosting enabled on both buckets"
          },
          {
            "key": "D",
            "text": "CloudFront OAC attached to both buckets"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**S3 Cross-Region Replication (CRR)** requires **S3 Versioning** enabled on **both** the source and destination buckets."
      },
      {
        "id": 34,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A company wants a multi-Region disaster recovery plan for its e-commerce stack with a **10-minute RTO** and **1-minute RPO** while keeping standby costs much lower than full Active-Active. In the DR Region, the database continuously replicates and a **scaled-down copy of the web and app servers runs live** ready to scale out immediately on failover. Which DR pattern is this?",
        "options": [
          {
            "key": "A",
            "text": "Backup and Restore"
          },
          {
            "key": "B",
            "text": "Pilot Light (app servers turned OFF)"
          },
          {
            "key": "C",
            "text": "Warm Standby"
          },
          {
            "key": "D",
            "text": "Multi-Site Active-Active"
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "**Warm Standby** runs a scaled-down live copy of the full stack in the DR Region for minute-level RTO (Pilot Light keeps app servers OFF)."
      },
      {
        "id": 35,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "An Amazon SQS Standard queue feeds EC2 worker instances. Each job takes **3 minutes** to finish, but the queue uses the default **30-second Visibility Timeout**. As a result, multiple workers keep processing the exact same order repeatedly. How should the architect fix this immediately?",
        "options": [
          {
            "key": "A",
            "text": "Switch to an SQS FIFO queue while keeping Visibility Timeout at 30 seconds"
          },
          {
            "key": "B",
            "text": "Increase the SQS Visibility Timeout to exceed the maximum job processing time (e.g., 5–6 minutes)"
          },
          {
            "key": "C",
            "text": "Reduce SQS Message Retention Period to 60 seconds"
          },
          {
            "key": "D",
            "text": "Enable SQS Short Polling"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "If a job exceeds the default 30-second **SQS Visibility Timeout**, the message becomes visible again and another worker duplicates processing; raise Visibility Timeout above max job duration."
      },
      {
        "id": 36,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "When a new PDF invoice lands in an S3 bucket, **three independent downstream microservices** (Billing, Archiving, and Analytics) must each receive a durable copy of the notification and retry independently if one microservice is temporarily down. Which architecture pattern solves this cleanly?",
        "options": [
          {
            "key": "A",
            "text": "Point S3 Event Notifications directly to a single SQS queue shared by all three services"
          },
          {
            "key": "B",
            "text": "Use the SNS + SQS Fan-Out Pattern: publish S3 events to an Amazon SNS topic with three separate Amazon SQS queues subscribed (one per microservice)"
          },
          {
            "key": "C",
            "text": "Invoke all three microservices synchronously from one Lambda function"
          },
          {
            "key": "D",
            "text": "Use Amazon EFS as a message bus"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "The **SNS + SQS Fan-Out Pattern** delivers an independent durable copy of every event to multiple downstream microservices with isolated retries and DLQs."
      },
      {
        "id": 37,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "An architect configures an EC2 Auto Scaling group behind an ALB. Newly launched EC2 instances need 4 minutes to run user-data bootstrapping scripts, but the ALB marks them unhealthy at 90 seconds and Auto Scaling terminates them in an endless loop. What is the simplest fix?",
        "options": [
          {
            "key": "A",
            "text": "Disable ELB health checks permanently"
          },
          {
            "key": "B",
            "text": "Increase the Auto Scaling Health Check Grace Period (e.g., to 300+ seconds) so instances finish bootstrapping before health checks trigger replacement"
          },
          {
            "key": "C",
            "text": "Switch from ALB to Gateway Load Balancer"
          },
          {
            "key": "D",
            "text": "Enable Sticky Sessions on the ALB"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Raising the **Auto Scaling Health Check Grace Period** gives slow-booting instances enough time to finish user-data initialization before ELB health checks terminate them."
      },
      {
        "id": 38,
        "domain": "D3",
        "task": "T3.3",
        "prompt": "A mobile gaming leaderboard uses **Amazon DynamoDB** and faces millions of repetitive read requests per second. Average read latency is 6 ms, but the team needs **sub-millisecond (microsecond) read latency WITHOUT rewriting application DynamoDB API calls**. Which caching service fits?",
        "options": [
          {
            "key": "A",
            "text": "Amazon ElastiCache for Memcached"
          },
          {
            "key": "B",
            "text": "Amazon DynamoDB Accelerator (DAX) (DynamoDB API-compatible in-memory write-through cache)"
          },
          {
            "key": "C",
            "text": "Amazon CloudFront"
          },
          {
            "key": "D",
            "text": "Amazon RDS Proxy"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**DynamoDB Accelerator (DAX)** reduces DynamoDB read latency from milliseconds to microseconds with zero application code changes (API-compatible)."
      },
      {
        "id": 39,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "A call center records multi-speaker support phone calls in S3 and must convert the audio into searchable text while **automatically labeling which speaker is talking (`Speaker 0`, `Speaker 1`)** in the output transcript. Which AWS AI service provides built-in speaker diarization?",
        "options": [
          {
            "key": "A",
            "text": "Amazon Polly"
          },
          {
            "key": "B",
            "text": "Amazon Transcribe (with Speaker Identification / Diarization enabled)"
          },
          {
            "key": "C",
            "text": "Amazon Comprehend"
          },
          {
            "key": "D",
            "text": "Amazon Lex"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` Transcribe pattern: **Amazon Transcribe** converts speech to text and supports **Speaker Diarization** to label individual speakers in multi-person calls."
      },
      {
        "id": 40,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "A data engineering team drops daily nested JSON and CSV sales files into an S3 data lake. Analysts need to run ad-hoc SQL queries on the data using **Amazon Athena** without manually defining schemas or managing ETL servers. Which AWS Glue workflow automates schema discovery and Parquet conversion?",
        "options": [
          {
            "key": "A",
            "text": "Load all files into an EC2 MySQL instance manually"
          },
          {
            "key": "B",
            "text": "Run an AWS Glue Crawler to infer schemas into the AWS Glue Data Catalog, and run serverless AWS Glue ETL jobs to convert raw files into compressed Apache Parquet for fast Athena queries"
          },
          {
            "key": "C",
            "text": "Store raw JSON inside DynamoDB and scan the entire table"
          },
          {
            "key": "D",
            "text": "Use AWS DMS to replicate S3 to S3"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Glue Crawlers** automatically populate the **Glue Data Catalog**, and **Glue ETL** converts raw JSON/CSV to compressed **Apache Parquet** for fast, low-cost Athena SQL queries."
      },
      {
        "id": 41,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "A media streaming platform ingests clickstream telemetry from millions of viewers and needs **near-real-time delivery (60-second buffering)** into Amazon S3 converted automatically to Apache Parquet with **ZERO consumer infrastructure to manage**. Which service meets this requirement?",
        "options": [
          {
            "key": "A",
            "text": "Amazon Kinesis Data Streams with custom EC2 KCL consumers"
          },
          {
            "key": "B",
            "text": "Amazon Data Firehose (Kinesis Data Firehose) with built-in Parquet format conversion"
          },
          {
            "key": "C",
            "text": "Amazon SQS Standard Queue"
          },
          {
            "key": "D",
            "text": "AWS DataSync"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon Data Firehose** buffers near-real-time streams into S3 and converts records to Parquet/ORC natively with zero consumer servers to manage."
      },
      {
        "id": 42,
        "domain": "D3",
        "task": "T3.1",
        "prompt": "A financial modeling cluster on Linux EC2 instances requires a **shared POSIX parallel file system** capable of **hundreds of GB/s throughput and sub-millisecond latency**, natively synchronized with an Amazon S3 data lake. Which storage service should the architect choose?",
        "options": [
          {
            "key": "A",
            "text": "Amazon EFS Standard"
          },
          {
            "key": "B",
            "text": "Amazon FSx for Lustre (linked to the S3 bucket)"
          },
          {
            "key": "C",
            "text": "Amazon FSx for Windows File Server"
          },
          {
            "key": "D",
            "text": "Amazon EBS `st1`"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon FSx for Lustre** delivers sub-ms, hundreds-of-GB/s POSIX parallel HPC file storage natively synced with Amazon S3."
      },
      {
        "id": 43,
        "domain": "D3",
        "task": "T3.1",
        "prompt": "An on-premises scientific agency in a remote mining region with **zero internet connectivity** collects **200 TB** of sensor data over several weeks and must move it to Amazon S3 with **minimal physical device shipments**. Which AWS Snow Family option is best?",
        "options": [
          {
            "key": "A",
            "text": "AWS Snowcone (8 TB usable per device — requires 25+ shipments)"
          },
          {
            "key": "B",
            "text": "AWS Snowball Edge Storage Optimized (80 TB usable per device — only 3 devices needed)"
          },
          {
            "key": "C",
            "text": "AWS Snowmobile (exabyte-scale 100 PB truck — overkill for 200 TB)"
          },
          {
            "key": "D",
            "text": "AWS Direct Connect"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` 200 TB Mining Site pattern: **AWS Snowball Edge Storage Optimized** holds ~80 TB usable per device (only 3 devices for 200 TB, vs. 25+ Snowcones or an exabyte Snowmobile truck)."
      },
      {
        "id": 44,
        "domain": "D3",
        "task": "T3.2",
        "prompt": "An HPC computational fluid dynamics workload runs tightly coupled MPI jobs across 32 EC2 instances requiring **100 Gbps ultra-low-latency inter-node networking** inside a single Availability Zone. Which **TWO** EC2 features should be combined? *(Choose TWO)*",
        "options": [
          {
            "key": "A",
            "text": "Cluster Placement Group"
          },
          {
            "key": "B",
            "text": "Spread Placement Group"
          },
          {
            "key": "C",
            "text": "Elastic Fabric Adapter (EFA)"
          },
          {
            "key": "D",
            "text": "AWS Global Accelerator"
          },
          {
            "key": "E",
            "text": "EC2 T3 Burstable instances"
          }
        ],
        "answers": [
          "A",
          "C"
        ],
        "rationale": "Combining a **Cluster Placement Group** (**A**) with **Elastic Fabric Adapter (EFA)** (**C**) provides OS-bypass ultra-low-latency inter-node HPC networking for tightly coupled MPI jobs."
      },
      {
        "id": 45,
        "domain": "D3",
        "task": "T3.2",
        "prompt": "A latency-sensitive Java microservice runs on **AWS Lambda** behind API Gateway. Most requests finish in 80 ms, but after periods of inactivity the first requests suffer **2.5-second cold starts** that violate SLA. How do you eliminate Lambda cold starts?",
        "options": [
          {
            "key": "A",
            "text": "Set Lambda Reserved Concurrency to 50"
          },
          {
            "key": "B",
            "text": "Configure Lambda Provisioned Concurrency to keep pre-initialized execution environments warm"
          },
          {
            "key": "C",
            "text": "Increase Lambda timeout to 15 minutes"
          },
          {
            "key": "D",
            "text": "Place SQS in front of API Gateway"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Lambda Provisioned Concurrency** keeps execution environments pre-initialized and warm to eliminate cold starts (Reserved Concurrency only caps max scale)."
      },
      {
        "id": 46,
        "domain": "D3",
        "task": "T3.3",
        "prompt": "A reporting portal runs heavy analytical `SELECT` queries against an Amazon RDS for MySQL production database, causing CPU to hit 99% and slowing down customer checkout writes. How should the architect offload read traffic cleanly?",
        "options": [
          {
            "key": "A",
            "text": "Enable RDS Multi-AZ Deployment and point reports to the standby"
          },
          {
            "key": "B",
            "text": "Create an Amazon RDS Read Replica and direct reporting queries to the Read Replica endpoint"
          },
          {
            "key": "C",
            "text": "Upgrade the EBS volume from `gp3` to `sc1`"
          },
          {
            "key": "D",
            "text": "Enable RDS Automated Backups"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**RDS Read Replicas** offload heavy read queries from the primary writer (RDS Multi-AZ standbys cannot serve read traffic)."
      },
      {
        "id": 47,
        "domain": "D3",
        "task": "T3.3",
        "prompt": "An engineering team needs an in-memory cache in front of RDS that supports **Multi-AZ automatic failover, data persistence snapshots, and Sorted Sets for real-time gaming leaderboards**. Which ElastiCache engine fits?",
        "options": [
          {
            "key": "A",
            "text": "Amazon ElastiCache for Memcached"
          },
          {
            "key": "B",
            "text": "Amazon ElastiCache for Redis (or Valkey)"
          },
          {
            "key": "C",
            "text": "Amazon DynamoDB DAX"
          },
          {
            "key": "D",
            "text": "Amazon S3 Standard"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**ElastiCache for Redis** (or Valkey) provides Multi-AZ failover, persistence, and rich data structures like Sorted Sets for leaderboards (Memcached is volatile and multi-threaded only)."
      },
      {
        "id": 48,
        "domain": "D3",
        "task": "T3.4",
        "prompt": "A SaaS provider wants to expose its internal REST API privately to **40 enterprise customer VPCs** — many of which have **overlapping `10.0.0.0/16` CIDR blocks** — without exposing traffic to the public internet. Which AWS networking pattern works with overlapping CIDRs?",
        "options": [
          {
            "key": "A",
            "text": "VPC Peering to all 40 customer VPCs"
          },
          {
            "key": "B",
            "text": "AWS PrivateLink (Network Load Balancer + VPC Endpoint Service, accessed via customer Interface VPC Endpoints)"
          },
          {
            "key": "C",
            "text": "AWS Transit Gateway routing tables"
          },
          {
            "key": "D",
            "text": "Public Internet Gateway with IP allowlists"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS PrivateLink** (NLB + Endpoint Service) exposes services privately across VPCs even when customer VPCs have overlapping CIDRs (VPC Peering fails on overlapping CIDRs)."
      },
      {
        "id": 49,
        "domain": "D3",
        "task": "T3.4",
        "prompt": "An on-premises data center has a 10 Gbps **AWS Direct Connect** link to AWS. Corporate policy requires an **encrypted, low-cost failover backup path** that automatically takes over via BGP if the physical Direct Connect fiber is cut. What should the architect configure?",
        "options": [
          {
            "key": "A",
            "text": "Order a second Direct Connect line only"
          },
          {
            "key": "B",
            "text": "Configure an AWS Site-to-Site VPN with BGP dynamic routing as a secondary failover path alongside Direct Connect"
          },
          {
            "key": "C",
            "text": "Use AWS Client VPN on every server"
          },
          {
            "key": "D",
            "text": "Enable S3 Transfer Acceleration"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Site-to-Site VPN** with BGP failover provides a low-cost, encrypted backup path if the primary Direct Connect physical link drops."
      },
      {
        "id": 50,
        "domain": "D3",
        "task": "T3.1",
        "prompt": "A media production team runs a legacy Windows application that requires a shared **SMB file system with Active Directory integration, NTFS ACLs, and Multi-AZ availability**. Which managed AWS file system meets every requirement?",
        "options": [
          {
            "key": "A",
            "text": "Amazon EFS"
          },
          {
            "key": "B",
            "text": "Amazon FSx for Windows File Server (Multi-AZ)"
          },
          {
            "key": "C",
            "text": "Amazon S3 File Gateway without AD"
          },
          {
            "key": "D",
            "text": "Amazon EBS Multi-Attach `io2`"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon FSx for Windows File Server** delivers native Windows SMB, Active Directory integration, NTFS ACLs, and Multi-AZ HA."
      },
      {
        "id": 51,
        "domain": "D3",
        "task": "T3.2",
        "prompt": "A Kubernetes DevOps team runs containerized services on Amazon EKS and wants **open-source PromQL metric scraping and rich Grafana dashboards** without operating or patching Prometheus or Grafana servers themselves. Which **TWO** AWS managed services should they use? *(Choose TWO)*",
        "options": [
          {
            "key": "A",
            "text": "Amazon Managed Service for Prometheus (AMP)"
          },
          {
            "key": "B",
            "text": "Amazon Managed Grafana (AMG)"
          },
          {
            "key": "C",
            "text": "AWS CloudTrail Lake"
          },
          {
            "key": "D",
            "text": "Amazon Inspector"
          },
          {
            "key": "E",
            "text": "AWS Config"
          }
        ],
        "answers": [
          "A",
          "B"
        ],
        "rationale": "**Amazon Managed Service for Prometheus (AMP)** (**A**) ingests PromQL container metrics and **Amazon Managed Grafana (AMG)** (**B**) visualizes dashboards serverlessly."
      },
      {
        "id": 52,
        "domain": "D3",
        "task": "T3.4",
        "prompt": "A global e-commerce site serves personalized content from US and EU Regions. Users in Germany must legally be routed ONLY to EU servers due to data residency laws, while US/Canada users should be routed to whichever US Region has the fastest ping. Which two Route 53 routing policies apply?",
        "options": [
          {
            "key": "A",
            "text": "Weighted Routing for Germany and Simple Routing for US"
          },
          {
            "key": "B",
            "text": "Geolocation Routing for country/legal residency compliance and Latency-Based Routing for lowest ping"
          },
          {
            "key": "C",
            "text": "Multivalue Answer Routing for both"
          },
          {
            "key": "D",
            "text": "Failover Routing for both"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Geolocation Routing** enforces country/legal residency rules, while **Latency-Based Routing** sends users to the AWS Region with the lowest network latency."
      },
      {
        "id": 53,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "A CFO is concerned about rising cloud bills and overloaded workloads across **Amazon ECS services on EC2, standalone EC2 instances, EBS volumes, and AWS Lambda functions**. Which **free** AWS service uses machine learning to recommend exact rightsizing changes to cut cost and improve performance?",
        "options": [
          {
            "key": "A",
            "text": "AWS CloudTrail"
          },
          {
            "key": "B",
            "text": "AWS Compute Optimizer"
          },
          {
            "key": "C",
            "text": "AWS Artifact"
          },
          {
            "key": "D",
            "text": "Amazon Inspector"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` Q73 pattern: **AWS Compute Optimizer** is free and uses ML to recommend rightsizing for EC2, Auto Scaling, EBS, ECS on Fargate/EC2, and Lambda."
      },
      {
        "id": 54,
        "domain": "D4",
        "task": "T4.3",
        "prompt": "A development team runs a resource-intensive integration test against an Amazon RDS for MySQL database for **48 hours once per month** — the database sits completely idle the other 28 days of the month. What is the **MOST cost-effective** way to run this monthly 48-hour test database?",
        "options": [
          {
            "key": "A",
            "text": "Leave a large Multi-AZ RDS instance running 24/7 with a 3-year Reserved Instance"
          },
          {
            "key": "B",
            "text": "Restore the RDS database from an automated/manual snapshot (or use Aurora Serverless v2) only for the 48-hour test window, then snapshot and delete/pause it afterward"
          },
          {
            "key": "C",
            "text": "Migrate the test database to Amazon Redshift Provisioned nodes"
          },
          {
            "key": "D",
            "text": "Add two RDS Read Replicas permanently"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Exact `Wr_V8vOcH2Y` Q41 pattern: for a database used only 48 hours once a month, **restoring from a snapshot (or Aurora Serverless v2)** and tearing down after testing eliminates 93% of idle DB charges."
      },
      {
        "id": 55,
        "domain": "D4",
        "task": "T4.1",
        "prompt": "An analytics bucket in Amazon S3 holds 120 TB of customer documents with **unknown, unpredictable access patterns** that change drastically from month to month. Leadership wants to minimize storage costs **without incurring retrieval fees or writing complex Lifecycle transition rules**. Which S3 storage class is ideal?",
        "options": [
          {
            "key": "A",
            "text": "Amazon S3 Standard-IA"
          },
          {
            "key": "B",
            "text": "Amazon S3 Intelligent-Tiering"
          },
          {
            "key": "C",
            "text": "Amazon S3 Glacier Flexible Retrieval"
          },
          {
            "key": "D",
            "text": "Amazon S3 Glacier Deep Archive"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**S3 Intelligent-Tiering** automatically optimizes costs for unknown or changing access patterns with zero retrieval fees."
      },
      {
        "id": 56,
        "domain": "D4",
        "task": "T4.1",
        "prompt": "A media pipeline generates derived thumbnail images stored in Amazon S3 that are **infrequently accessed** after 30 days and can be **easily recreated** from original master videos if an Availability Zone fails. What is the **MOST cost-effective** storage class with millisecond retrieval?",
        "options": [
          {
            "key": "A",
            "text": "Amazon S3 Standard"
          },
          {
            "key": "B",
            "text": "Amazon S3 Standard-IA"
          },
          {
            "key": "C",
            "text": "Amazon S3 One Zone-IA (20% cheaper than Standard-IA, millisecond access)"
          },
          {
            "key": "D",
            "text": "Amazon S3 Glacier Deep Archive"
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "**S3 One Zone-IA** costs 20% less than Standard-IA with millisecond retrieval — ideal for infrequent, easily recreatable data like thumbnails."
      },
      {
        "id": 57,
        "domain": "D4",
        "task": "T4.1",
        "prompt": "A Linux web fleet shares 40 TB of user uploads on **Amazon EFS**. Monitoring reveals 85% of files are never accessed after 30 days. How can the architect cut EFS storage costs by up to 92% with **minimal operational effort**?",
        "options": [
          {
            "key": "A",
            "text": "Manually tar old files and upload them to S3 every night via cron"
          },
          {
            "key": "B",
            "text": "Enable an EFS Lifecycle Management policy to automatically transition untouched files after 30 days to EFS Infrequent Access (EFS-IA)"
          },
          {
            "key": "C",
            "text": "Migrate all shared Linux files onto single-AZ EBS `sc1` volumes"
          },
          {
            "key": "D",
            "text": "Delete files older than 30 days"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**EFS Lifecycle Management** automatically transitions cold files into **EFS Infrequent Access (EFS-IA)**, cutting storage costs by up to 92% with zero app changes."
      },
      {
        "id": 58,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "An **Amazon EMR** cluster processes 50 TB of nightly Apache Spark jobs. The jobs must never lose HDFS state or fail mid-run, yet management wants maximum EC2 compute savings. Which node purchasing mix follows AWS best practices?",
        "options": [
          {
            "key": "A",
            "text": "Run Primary, Core, and Task nodes 100% on EC2 Spot Instances"
          },
          {
            "key": "B",
            "text": "Run Primary and Core nodes on On-Demand / Reserved Instances (preserving cluster stability and HDFS) and run Task nodes on EC2 Spot Instances"
          },
          {
            "key": "C",
            "text": "Run all nodes on Dedicated Hosts"
          },
          {
            "key": "D",
            "text": "Run Primary nodes on Spot and Task nodes on On-Demand"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "On **Amazon EMR**, keep Primary and Core nodes on On-Demand/RI to protect cluster stability and HDFS, and put only stateless **Task nodes** on Spot Instances."
      },
      {
        "id": 59,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "A stateless web application runs on an EC2 Auto Scaling group requiring a predictable baseline of 6 instances 24/7, plus unpredictable daytime traffic bursts up to 24 instances. What is the **MOST cost-effective** purchasing strategy that protects baseline availability?",
        "options": [
          {
            "key": "A",
            "text": "Run 100% On-Demand Instances"
          },
          {
            "key": "B",
            "text": "Run 100% EC2 Spot Instances"
          },
          {
            "key": "C",
            "text": "Use an Auto Scaling Mixed Instances Policy combining Compute Savings Plans / Reserved Instances for the 6-instance baseline with diversified EC2 Spot Instances for burst capacity"
          },
          {
            "key": "D",
            "text": "Purchase 24 Dedicated Hosts for 3 years"
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "An Auto Scaling **Mixed Instances Policy** combines Savings Plans/RIs for steady baseline availability with diversified Spot Instances for cheapest burst capacity."
      },
      {
        "id": 60,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "A company commits to steady baseline compute usage across EC2, AWS Fargate, and AWS Lambda for 3 years, but plans to modernize from EC2 to Fargate and change instance families (`m6i` → `c7g` Graviton) next year. Which commitment gives up to 66% savings while preserving full flexibility across families, Regions, Fargate, and Lambda?",
        "options": [
          {
            "key": "A",
            "text": "Standard EC2 Reserved Instances"
          },
          {
            "key": "B",
            "text": "Compute Savings Plans"
          },
          {
            "key": "C",
            "text": "EC2 Instance Savings Plans"
          },
          {
            "key": "D",
            "text": "Dedicated Instances"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Compute Savings Plans** deliver up to 66% savings while automatically applying across EC2 families, sizes, OS, Regions, **AWS Fargate**, and **AWS Lambda**."
      },
      {
        "id": 61,
        "domain": "D4",
        "task": "T4.4",
        "prompt": "Private EC2 instances in a VPC upload and download 80 TB/month to Amazon S3. Currently all traffic routes through a **NAT Gateway**, resulting in over \\$3,600/month in NAT Gateway data processing charges. How do you eliminate those NAT charges immediately at **zero hourly endpoint cost**?",
        "options": [
          {
            "key": "A",
            "text": "Deploy an Interface VPC Endpoint (PrivateLink) for S3"
          },
          {
            "key": "B",
            "text": "Create a Gateway VPC Endpoint for Amazon S3 (FREE) and attach it to the private subnets' route tables"
          },
          {
            "key": "C",
            "text": "Replace the NAT Gateway with a larger EC2 NAT Instance"
          },
          {
            "key": "D",
            "text": "Enable CloudFront in front of S3"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Gateway VPC Endpoints for S3 (and DynamoDB)** are completely **FREE** (zero hourly or per-GB charges), immediately eliminating NAT Gateway processing bills."
      },
      {
        "id": 62,
        "domain": "D4",
        "task": "T4.4",
        "prompt": "A research institute hosts a 500 TB public genomics dataset in Amazon S3. External researchers from other AWS accounts download petabytes monthly, driving massive S3 egress bills for the institute. How can the institute keep the data available while **shifting data transfer charges to the external downloaders**?",
        "options": [
          {
            "key": "A",
            "text": "Enable S3 Intelligent-Tiering"
          },
          {
            "key": "B",
            "text": "Enable S3 Requester Pays on the bucket so downloading AWS accounts pay their own request and egress transfer fees"
          },
          {
            "key": "C",
            "text": "Enable S3 Cross-Region Replication to every researcher"
          },
          {
            "key": "D",
            "text": "Move the data to Amazon EFS"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**S3 Requester Pays** shifts request and egress data transfer charges from the bucket owner to the external AWS accounts downloading the dataset."
      },
      {
        "id": 63,
        "domain": "D4",
        "task": "T4.1",
        "prompt": "A company runs 150 legacy **`gp2` EBS volumes** where teams over-provisioned volume sizes solely to gain higher baseline IOPS. How can the architect cut EBS storage costs by ~20% and **decouple IOPS from volume size with zero downtime**?",
        "options": [
          {
            "key": "A",
            "text": "Migrate volumes online to EBS `gp3` using Elastic Volumes (3,000 baseline IOPS included, independently scalable up to 16,000 IOPS)"
          },
          {
            "key": "B",
            "text": "Migrate all volumes to EBS `io2 Block Express`"
          },
          {
            "key": "C",
            "text": "Migrate all volumes to EBS `sc1` Cold HDD"
          },
          {
            "key": "D",
            "text": "Snapshot, terminate EC2 instances, and rebuild on Instance Store"
          }
        ],
        "answers": [
          "A"
        ],
        "rationale": "Migrating legacy `gp2` volumes online to **EBS `gp3`** saves ~20% per GB and decouples IOPS (3,000 free baseline, up to 16,000) and throughput from volume size with zero downtime."
      },
      {
        "id": 64,
        "domain": "D4",
        "task": "T4.3",
        "prompt": "A startup launches a brand-new serverless API backed by **Amazon DynamoDB**. Traffic is completely unpredictable — zero requests overnight and sudden 50x spikes when marketing emails go out. Which DynamoDB capacity mode minimizes cost and eliminates throttling without capacity planning?",
        "options": [
          {
            "key": "A",
            "text": "Provisioned Capacity with fixed 5,000 RCU/WCU"
          },
          {
            "key": "B",
            "text": "DynamoDB On-Demand Capacity Mode (pay strictly per read/write request with instant scaling)"
          },
          {
            "key": "C",
            "text": "3-Year DynamoDB Reserved Capacity"
          },
          {
            "key": "D",
            "text": "Migrate to Amazon Redshift"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**DynamoDB On-Demand Capacity Mode** bills strictly per request and scales instantly for unpredictable, spiky workloads with zero capacity planning."
      },
      {
        "id": 65,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "An engineering organization with 25 AWS accounts under AWS Organizations wants to **automatically detect unexpected daily spend spikes** (such as a runaway NAT Gateway or forgotten GPU cluster) using ML and immediately notify FinOps via SNS **without manually setting dozens of static thresholds**. Which AWS Cost Management feature solves this?",
        "options": [
          {
            "key": "A",
            "text": "AWS Cost and Usage Report (CUR) manual CSV exports"
          },
          {
            "key": "B",
            "text": "AWS Cost Anomaly Detection (free ML anomaly monitors + SNS/email alerts)"
          },
          {
            "key": "C",
            "text": "AWS Trusted Advisor Security checks"
          },
          {
            "key": "D",
            "text": "AWS License Manager"
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Cost Anomaly Detection** uses ML to automatically spot unusual spend spikes across AWS Organizations and alert via SNS/email with no static thresholds."
      }
    ]
  },
  "saa05": {
    "id": "saa05",
    "title": "SAA-C03 Practice Exam 05 (Instant Review Mastery)",
    "subtitle": "65 Fresh Multi-Service Scenarios - 130 Min - All 14 Tasks (T1.1-T4.4) & Top Exam Traps",
    "durationMinutes": 130,
    "questions": [
      {
        "id": 1,
        "domain": "D1",
        "task": "T1.1",
        "prompt": "A company runs EC2 instances inside private subnets that download 40 TB/month of datasets from Amazon S3 in the same Region. Traffic currently routes through a NAT Gateway, creating high monthly data-processing costs. Security requires S3 traffic to stay off the public internet and only allow access from this VPC. Which solution meets these requirements at the LOWEST cost?",
        "options": [
          {
            "key": "A",
            "text": "Create an Interface VPC Endpoint for Amazon S3 and update EC2 Security Groups."
          },
          {
            "key": "B",
            "text": "Create a Gateway VPC Endpoint for Amazon S3, add its route to the private subnet route tables, and restrict the S3 bucket policy with aws:SourceVpce."
          },
          {
            "key": "C",
            "text": "Move the EC2 instances to public subnets with Elastic IPs and route through an Internet Gateway."
          },
          {
            "key": "D",
            "text": "Deploy a self-managed NAT instance on an EC2 c6i.xlarge instance in the public subnet."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Gateway VPC Endpoints** for S3 and DynamoDB are **FREE** (zero hourly or per-GB charges), keep traffic on the private AWS network, and enforce VPC-only bucket access via `aws:SourceVpce`."
      },
      {
        "id": 2,
        "domain": "D1",
        "task": "T1.1",
        "prompt": "An organization manages 60 AWS accounts under AWS Organizations. Compliance dictates that NO accountâ€”not even a member account root userâ€”may disable AWS CloudTrail or launch EC2 instances outside us-east-1 and us-west-2. What should a solutions architect implement?",
        "options": [
          {
            "key": "A",
            "text": "Create IAM Permission Boundaries and attach them to every IAM user in all 60 accounts."
          },
          {
            "key": "B",
            "text": "Attach Service Control Policies (SCPs) to the target Organizational Units (OUs) explicitly denying cloudtrail:StopLogging and EC2 actions outside approved Regions."
          },
          {
            "key": "C",
            "text": "Deploy AWS Config rules in each account to alert Security Hub after unapproved launches."
          },
          {
            "key": "D",
            "text": "Attach an S3 Bucket Policy blocking CloudTrail changes in the management account."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Service Control Policies (SCPs)** enforce hard maximum-permission guardrails across OUs and member accountsâ€”including blocking member account root users."
      },
      {
        "id": 3,
        "domain": "D1",
        "task": "T1.1",
        "prompt": "A mobile gaming studio expects 5 million external players to sign up with Apple, Google, or email credentials and upload custom profile avatars directly to their own private Amazon S3 prefix without routing image bytes through backend EC2 servers. Which combination meets this securely with minimal code?",
        "options": [
          {
            "key": "A",
            "text": "AWS IAM Identity Center with SAML 2.0 federation and long-term IAM Access Keys."
          },
          {
            "key": "B",
            "text": "Amazon Cognito User Pools for player sign-up/social login paired with Cognito Identity Pools issuing temporary least-privilege IAM credentials scoped to each user prefix in S3."
          },
          {
            "key": "C",
            "text": "Create an individual IAM User per player and generate temporary STS tokens via Lambda."
          },
          {
            "key": "D",
            "text": "Make the S3 bucket publicly writable and validate filenames with a nightly AWS Batch job."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Cognito User Pools** handle millions of external players + social login, while **Cognito Identity Pools** vend temporary scoped IAM credentials for direct S3 uploads."
      },
      {
        "id": 4,
        "domain": "D1",
        "task": "T1.1",
        "prompt": "An application running on Amazon EC2 reads an encrypted SecureString database password from AWS Systems Manager Parameter Store encrypted with a Customer Managed Key (CMK) in AWS KMS. The app receives AccessDeniedException despite having ssm:GetParameter attached to its IAM Role. What is missing?",
        "options": [
          {
            "key": "A",
            "text": "Attach an S3 read-only policy to the EC2 IAM Role."
          },
          {
            "key": "B",
            "text": "Grant kms:Decrypt permission on the KMS Customer Managed Key to the EC2 IAM Role (in both the IAM policy and KMS Key Policy if cross-account)."
          },
          {
            "key": "C",
            "text": "Enable Amazon GuardDuty in the same Region."
          },
          {
            "key": "D",
            "text": "Switch the parameter from SecureString to StringList."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Reading an encrypted SSM Parameter Store `SecureString` requires **BOTH** `ssm:GetParameter` **AND** `kms:Decrypt` on the encrypting KMS key."
      },
      {
        "id": 5,
        "domain": "D1",
        "task": "T1.1",
        "prompt": "A company wants to eliminate all SSH bastion hosts, close inbound port 22 across every EC2 Security Group, stop distributing .pem keys, and record every administrator shell command to Amazon S3 for auditing. Which solution meets these requirements with the LEAST operational overhead?",
        "options": [
          {
            "key": "A",
            "text": "Place an Auto Scaling group of hardened SSH bastion hosts behind a Network Load Balancer."
          },
          {
            "key": "B",
            "text": "Attach an IAM Role with AmazonSSMManagedInstanceCore to EC2 instances, use AWS Systems Manager Session Manager, and enable S3/CloudWatch session logging."
          },
          {
            "key": "C",
            "text": "Configure AWS Client VPN and require admins to SSH over private IPs."
          },
          {
            "key": "D",
            "text": "Install a third-party jump box from AWS Marketplace in a DMZ subnet."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Systems Manager Session Manager** eliminates inbound port 22, bastions, and `.pem` keys entirely while logging every shell session to S3 or CloudWatch Logs."
      },
      {
        "id": 6,
        "domain": "D1",
        "task": "T1.1",
        "prompt": "A cross-account partner needs read-only access to specific objects in your Amazon S3 bucket without you creating permanent IAM Users or sharing access keys. Security also wants to prevent the \"confused deputy\" problem. What should you configure?",
        "options": [
          {
            "key": "A",
            "text": "Create an IAM Role in your account trusting the partner AWS account with a required ExternalId condition, and grant least-privilege s3:GetObject."
          },
          {
            "key": "B",
            "text": "Create an IAM User for the partner and email them rotated access keys every 90 days."
          },
          {
            "key": "C",
            "text": "Set the S3 bucket ACL to AuthenticatedUsers read-only."
          },
          {
            "key": "D",
            "text": "Create a VPC Peering connection between your VPC and the partner VPC."
          }
        ],
        "answers": [
          "A"
        ],
        "rationale": "Cross-account access always uses an **IAM Role** (temporary STS credentials), and specifying an **`ExternalId`** condition prevents the third-party confused deputy attack."
      },
      {
        "id": 7,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "Users are bypassing an Amazon CloudFront distribution and downloading paid video thumbnails directly from the Amazon S3 origin URL. How should a solutions architect lock down S3 so ONLY CloudFront can fetch objects?",
        "options": [
          {
            "key": "A",
            "text": "Enable S3 Transfer Acceleration and remove the S3 bucket website endpoint."
          },
          {
            "key": "B",
            "text": "Block all S3 public access, create a CloudFront Origin Access Control (OAC), and update the S3 Bucket Policy to allow s3:GetObject solely from the CloudFront distribution ARN."
          },
          {
            "key": "C",
            "text": "Attach a Security Group to the Amazon S3 bucket allowing only CloudFront IP ranges."
          },
          {
            "key": "D",
            "text": "Move the objects to Amazon S3 One Zone-IA and enable S3 Versioning."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**CloudFront Origin Access Control (OAC)** paired with Block Public Access and a scoped S3 Bucket Policy blocks all direct S3 URL bypasses."
      },
      {
        "id": 8,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A financial web application behind an Application Load Balancer is experiencing targeted SQL injection attempts and credential-stuffing bot floods from a few rotating IP ranges. The security team wants centralized rule enforcement across 15 AWS accounts in AWS Organizations. Which services should they pair?",
        "options": [
          {
            "key": "A",
            "text": "Network ACLs and VPC Flow Logs."
          },
          {
            "key": "B",
            "text": "AWS WAF (managed SQLi and bot-control rules) managed centrally across accounts with AWS Firewall Manager."
          },
          {
            "key": "C",
            "text": "AWS Shield Standard and Amazon Inspector."
          },
          {
            "key": "D",
            "text": "Amazon GuardDuty and AWS Artifact."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS WAF** blocks Layer 7 SQLi/bots on ALB/CloudFront, and **AWS Firewall Manager** centrally enforces consistent WAF rules across all AWS Organizations accounts."
      },
      {
        "id": 9,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A private subnet contains EC2 instances running an IPv6-only microservice that must download software patches from public IPv6 repositories on the internet, while strictly blocking any unsolicited inbound connections from the internet. What should the architect attach to the VPC?",
        "options": [
          {
            "key": "A",
            "text": "A Managed NAT Gateway in a public subnet."
          },
          {
            "key": "B",
            "text": "An Egress-Only Internet Gateway with a private subnet IPv6 default route (::/0) pointing to it."
          },
          {
            "key": "C",
            "text": "A standard Internet Gateway with a Security Group blocking port 80."
          },
          {
            "key": "D",
            "text": "A Gateway VPC Endpoint."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "NAT Gateways are **IPv4-only**. For private **IPv6** outbound-only internet access, always deploy an **Egress-Only Internet Gateway**."
      },
      {
        "id": 10,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A compliance officer requires blocking all outbound traffic from private VPC subnets to unauthorized internet domains while permitting outbound HTTPS strictly to *.trustedpartner.com and *.github.com. Security Groups and NACLs cannot filter by domain name. Which AWS service solves this?",
        "options": [
          {
            "key": "A",
            "text": "AWS WAF attached to the VPC Internet Gateway."
          },
          {
            "key": "B",
            "text": "AWS Network Firewall (stateful domain list inspection) or Route 53 Resolver DNS Firewall."
          },
          {
            "key": "C",
            "text": "Amazon GuardDuty with custom threat lists."
          },
          {
            "key": "D",
            "text": "AWS Shield Advanced."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Network Firewall** performs stateful FQDN/domain filtering for VPC egress traffic (unlike IP/port-only Security Groups and NACLs)."
      },
      {
        "id": 11,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A SaaS vendor wants to privately expose an internal REST API hosted in their VPC to 45 external customer VPCs whose IPv4 CIDR blocks overlap with the vendor VPC. Traffic must flow unidirectionally from customer to vendor without exposing the rest of the vendor network. Which service fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "AWS Transit Gateway connecting all 45 customer VPCs."
          },
          {
            "key": "B",
            "text": "VPC Peering connections with custom route tables."
          },
          {
            "key": "C",
            "text": "AWS PrivateLink (Network Load Balancer + VPC Endpoint Service consumed via Interface Endpoints in customer VPCs)."
          },
          {
            "key": "D",
            "text": "AWS Site-to-Site VPN tunnels to each customer VPC."
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "**AWS PrivateLink** works seamlessly even with **overlapping CIDRs**, exposes only a single NLB-backed service unidirectionally, and scales to hundreds of consumer VPCs."
      },
      {
        "id": 12,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A security team notices an EC2 instance inside a VPC is being probed repeatedly by a single external malicious IPv4 address on port 443 and needs to explicitly DENY that IP at the subnet boundary immediately. Which VPC control supports explicit DENY rules?",
        "options": [
          {
            "key": "A",
            "text": "Add an inbound DENY rule to the EC2 instance Security Group."
          },
          {
            "key": "B",
            "text": "Add a low-numbered inbound DENY rule for that /32 IP in the subnet Network ACL (NACL)."
          },
          {
            "key": "C",
            "text": "Disable DNS resolution in the VPC settings."
          },
          {
            "key": "D",
            "text": "Attach an IAM inline deny policy to the EC2 instance profile."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Security Groups** are allow-only; **Network ACLs (NACLs)** are evaluated in rule-number order at the subnet level and support **explicit DENY** rules."
      },
      {
        "id": 13,
        "domain": "D1",
        "task": "T1.2",
        "prompt": "A company deploys third-party virtual firewall and intrusion prevention appliances (Palo Alto / Fortinet) in a centralized inspection VPC and needs transparent inline Layer 3 inspection that scales horizontally without source-NAT complexity. Which load balancer should they use?",
        "options": [
          {
            "key": "A",
            "text": "Application Load Balancer (ALB)."
          },
          {
            "key": "B",
            "text": "Network Load Balancer (NLB)."
          },
          {
            "key": "C",
            "text": "Gateway Load Balancer (GWLB) using GENEVE encapsulation and GWLB Endpoints."
          },
          {
            "key": "D",
            "text": "Classic Load Balancer (CLB)."
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "**Gateway Load Balancer (GWLB)** operates at Layer 3 using GENEVE (port 6081) specifically to deploy, scale, and manage inline third-party virtual security appliances."
      },
      {
        "id": 14,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A broker-dealer must retain trade confirmation records in Amazon S3 for 7 years under SEC Rule 17a-4 WORM rules so that NO userâ€”including the AWS account root userâ€”can delete or overwrite objects before retention expires. What must be configured?",
        "options": [
          {
            "key": "A",
            "text": "Enable S3 Versioning and S3 MFA Delete on the bucket."
          },
          {
            "key": "B",
            "text": "Enable S3 Object Lock in Compliance Mode with a 7-year retention period."
          },
          {
            "key": "C",
            "text": "Enable S3 Object Lock in Governance Mode and deny s3:DeleteObject in IAM."
          },
          {
            "key": "D",
            "text": "Encrypt the bucket with SSE-KMS and disable the KMS key."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**S3 Object Lock in Compliance Mode** enforces strict WORM immutability that not even the AWS root user can override (unlike Governance Mode or MFA Delete)."
      },
      {
        "id": 15,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A legacy unencrypted Amazon RDS for PostgreSQL production database must be encrypted at rest using AWS KMS with minimal data loss. What is the ONLY valid procedure?",
        "options": [
          {
            "key": "A",
            "text": "Modify the RDS DB instance in the console and toggle Enable Encryption directly in place."
          },
          {
            "key": "B",
            "text": "Take a DB snapshot, copy the snapshot with KMS encryption enabled, restore a new encrypted RDS instance from the encrypted snapshot, and cut over traffic."
          },
          {
            "key": "C",
            "text": "Enable SSE-KMS on the underlying EBS volume while RDS is running."
          },
          {
            "key": "D",
            "text": "Create an encrypted RDS Read Replica directly from the unencrypted primary."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "You cannot encrypt an existing unencrypted RDS instance in placeâ€”you MUST **Snapshot â†’ Copy Snapshot (Encrypted) â†’ Restore new encrypted RDS**."
      },
      {
        "id": 16,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "An audit requires that every S3 object encryption key support annual automatic key rotation, a custom key policy restricting decrypt access to a single IAM role, and full CloudTrail auditing of every key usage. Which S3 encryption option satisfies all requirements?",
        "options": [
          {
            "key": "A",
            "text": "SSE-S3 (AES-256)."
          },
          {
            "key": "B",
            "text": "SSE-KMS with a Customer Managed Key (CMK) and automatic key rotation enabled."
          },
          {
            "key": "C",
            "text": "SSE-KMS with the default AWS Managed Key (aws/s3)."
          },
          {
            "key": "D",
            "text": "SSE-C (Customer-Provided Keys)."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Only **SSE-KMS with a Customer Managed Key (CMK)** allows custom key policies, CloudTrail usage auditing, and automatic annual key rotation."
      },
      {
        "id": 17,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A production web application connects to Amazon Aurora PostgreSQL and must automatically rotate database passwords every 30 days with zero application downtime and zero hardcoded credentials. Which AWS service provides built-in Aurora password rotation?",
        "options": [
          {
            "key": "A",
            "text": "AWS Systems Manager Parameter Store Standard tier."
          },
          {
            "key": "B",
            "text": "AWS Secrets Manager with native Lambda-backed automatic rotation."
          },
          {
            "key": "C",
            "text": "AWS KMS Data Key caching."
          },
          {
            "key": "D",
            "text": "AWS Certificate Manager (ACM)."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Secrets Manager** natively integrates with RDS, Aurora, Redshift, and DocumentDB for zero-downtime automatic credential rotation."
      },
      {
        "id": 18,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A healthcare company stores 200 TB of patient files across dozens of Amazon S3 buckets and needs an automated way to continuously scan buckets for accidentally exposed SSNs and protected health information (PHI), sending alerts into a single security dashboard. Which TWO services should they enable? (Choose TWO)",
        "options": [
          {
            "key": "A",
            "text": "Amazon Macie to discover and classify sensitive PII/PHI inside S3."
          },
          {
            "key": "B",
            "text": "Amazon Inspector to scan S3 objects for PII."
          },
          {
            "key": "C",
            "text": "AWS Security Hub to aggregate and prioritize security findings in one console."
          },
          {
            "key": "D",
            "text": "AWS Artifact to scan buckets automatically."
          },
          {
            "key": "E",
            "text": "Amazon CloudWatch Logs Insights."
          }
        ],
        "answers": [
          "A",
          "C"
        ],
        "rationale": "**Amazon Macie** uses ML specifically to detect sensitive PII/PHI in S3, and **AWS Security Hub** aggregates findings centrally."
      },
      {
        "id": 19,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "A media platform streams paid courses via Amazon CloudFront where each course consists of 40 private HLS video segments and PDF handouts. Learners should authenticate once and access all 40 files seamlessly without modifying every segment URL. Which CloudFront feature fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "Amazon S3 Presigned URLs for every video segment."
          },
          {
            "key": "B",
            "text": "CloudFront Signed Cookies paired with Origin Access Control (OAC)."
          },
          {
            "key": "C",
            "text": "CloudFront Signed URLs generated per HTTP range request."
          },
          {
            "key": "D",
            "text": "S3 Requester Pays."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**CloudFront Signed Cookies** authorize access to **multiple** restricted files/HLS streams without changing individual URLs (Signed URLs are for 1 specific file)."
      },
      {
        "id": 20,
        "domain": "D1",
        "task": "T1.3",
        "prompt": "An organization must prove to external auditors that its AWS CloudTrail API audit logs archived in Amazon S3 have NEVER been modified or deleted after delivery. Which TWO controls provide cryptographic tamper-evidence and immutability? (Choose TWO)",
        "options": [
          {
            "key": "A",
            "text": "Enable CloudTrail Log File Integrity Validation (SHA-256 digest files)."
          },
          {
            "key": "B",
            "text": "Enable S3 Object Lock (Compliance Mode) on the centralized CloudTrail S3 bucket."
          },
          {
            "key": "C",
            "text": "Enable S3 Transfer Acceleration on the log bucket."
          },
          {
            "key": "D",
            "text": "Store CloudTrail logs on EC2 Instance Store volumes."
          },
          {
            "key": "E",
            "text": "Enable CloudWatch Detailed Monitoring."
          }
        ],
        "answers": [
          "A",
          "B"
        ],
        "rationale": "**CloudTrail Log File Validation** detects any modification cryptographically, and **S3 Object Lock Compliance Mode** prevents deletion."
      },
      {
        "id": 21,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "An e-commerce checkout API calls three downstream microservices (Inventory, Shipping, Loyalty Points). When Loyalty Points slows down, checkout timeouts spike. The architect wants ONE checkout event to fan out reliably to all three independent services with automatic retries and zero lost orders. Which pattern fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "Send all checkout events into a single Amazon SQS Standard queue polled by all three services."
          },
          {
            "key": "B",
            "text": "Publish the checkout event to an Amazon SNS topic subscribed by three separate Amazon SQS queues (SNS + SQS Fan-Out), each with its own Dead-Letter Queue."
          },
          {
            "key": "C",
            "text": "Increase the Application Load Balancer idle timeout to 300 seconds."
          },
          {
            "key": "D",
            "text": "Use Amazon CloudFront to cache checkout POST requests."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**SNS + SQS Fan-Out** delivers a copy of each event simultaneously to independent durable queuesâ€”whereas a single SQS queue delivers each message to only ONE consumer!"
      },
      {
        "id": 22,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "Workers polling an Amazon SQS queue take 4 minutes to render each PDF invoice, but the queue uses the default 30-second Visibility Timeout. As a result, multiple workers render and email the exact same invoice repeatedly. What is the simplest fix?",
        "options": [
          {
            "key": "A",
            "text": "Convert the queue from SQS Standard to SQS FIFO without changing timeouts."
          },
          {
            "key": "B",
            "text": "Increase the SQS queue Visibility Timeout to greater than the maximum processing time (e.g., 6 minutes) and enable a Dead-Letter Queue for failed poison pills."
          },
          {
            "key": "C",
            "text": "Switch from Long Polling to Short Polling."
          },
          {
            "key": "D",
            "text": "Replace SQS with Amazon SNS."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "When processing takes longer than the **Visibility Timeout**, the message reappears in the queue and another worker grabs it. Raise Visibility Timeout above job duration."
      },
      {
        "id": 23,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "A legacy Java enterprise app migrating to AWS relies on an on-premises Apache ActiveMQ broker using JMS and AMQP protocols. The team must migrate to a managed AWS broker in 2 weeks WITHOUT rewriting application messaging code. Which service should they choose?",
        "options": [
          {
            "key": "A",
            "text": "Amazon SQS FIFO."
          },
          {
            "key": "B",
            "text": "Amazon SNS."
          },
          {
            "key": "C",
            "text": "Amazon MQ (ActiveMQ / RabbitMQ compatible managed broker)."
          },
          {
            "key": "D",
            "text": "Amazon EventBridge."
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "**Amazon MQ** supports industry-standard JMS, AMQP, MQTT, and STOMP protocols for lift-and-shift broker migrations without rewriting code."
      },
      {
        "id": 24,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "A fleet of EC2 worker instances pulls image-processing jobs from an Amazon SQS queue. Traffic bursts randomly 10x during evening hours, causing queue backlog delays. How should the architect scale the EC2 Auto Scaling group most cost-effectively?",
        "options": [
          {
            "key": "A",
            "text": "Keep twice as many On-Demand EC2 instances running 24/7."
          },
          {
            "key": "B",
            "text": "Configure an EC2 Auto Scaling Target Tracking policy based on a custom CloudWatch metric for SQS ApproximateNumberOfMessagesVisible per instance (backlog per instance)."
          },
          {
            "key": "C",
            "text": "Scale strictly on EC2 NetworkIn bytes."
          },
          {
            "key": "D",
            "text": "Replace SQS with Amazon Kinesis Data Streams."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Scaling an ASG on **SQS Queue Depth** (`ApproximateNumberOfMessagesVisible` / backlog per instance) adds capacity strictly proportional to pending work."
      },
      {
        "id": 25,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "A serverless order fulfillment pipeline must validate payment, wait up to 24 hours for optional manual fraud review, retry transient inventory API errors, and branch cleanly on failure. Which AWS service should orchestrate this workflow?",
        "options": [
          {
            "key": "A",
            "text": "Chain 5 AWS Lambda functions calling each other synchronously inside a loop."
          },
          {
            "key": "B",
            "text": "AWS Step Functions Standard Workflow with task tokens/callbacks and built-in retry/catch blocks."
          },
          {
            "key": "C",
            "text": "Amazon CloudWatch Alarms."
          },
          {
            "key": "D",
            "text": "AWS Elastic Beanstalk."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Step Functions Standard Workflows** run up to 1 year, support human-approval callback tokens cleanly, and handle retries/branching with zero idle Lambda billing."
      },
      {
        "id": 26,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "A retail website runs stateless EC2 instances behind an Application Load Balancer inside an Auto Scaling group. Whenever Auto Scaling scales in during off-peak hours, shoppers complain that their shopping carts vanishâ€”even though ALB Sticky Sessions are enabled. How should the architect fix this?",
        "options": [
          {
            "key": "A",
            "text": "Increase the ALB Sticky Session cookie duration to 7 days."
          },
          {
            "key": "B",
            "text": "Externalize shopping-cart session state out of EC2 memory into Amazon ElastiCache for Redis or Amazon DynamoDB."
          },
          {
            "key": "C",
            "text": "Disable Auto Scaling scale-in actions permanently."
          },
          {
            "key": "D",
            "text": "Attach an Amazon EBS gp3 volume to each EC2 instance for local session storage."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Sticky Sessions still lose state when an EC2 terminates! Externalizing sessions to **ElastiCache for Redis** or **DynamoDB** makes the web tier truly stateless."
      },
      {
        "id": 27,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "A business analytics team needs a serverless, no-code bidirectional integration that pulls customer records from Salesforce and ServiceNow into Amazon S3 and Amazon Redshift on a schedule with automatic field mapping and encryption. Which AWS service fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "Custom Python cron jobs running on Amazon EC2."
          },
          {
            "key": "B",
            "text": "Amazon AppFlow."
          },
          {
            "key": "C",
            "text": "AWS Direct Connect."
          },
          {
            "key": "D",
            "text": "AWS DataSync."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon AppFlow** is AWS's fully managed bidirectional SaaS-to-AWS integration service for Salesforce, SAP, ServiceNow, and Zendesk."
      },
      {
        "id": 28,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "An EC2 Auto Scaling group launches complex Java servers that require 4 minutes to bootstrap and warm caches before responding HTTP 200. Currently, the ALB marks new instances unhealthy after 60 seconds and terminates them in an endless loop. What should be adjusted?",
        "options": [
          {
            "key": "A",
            "text": "Disable ELB health checks on the Auto Scaling group."
          },
          {
            "key": "B",
            "text": "Increase the Auto Scaling Health Check Grace Period to at least 300 seconds (5 minutes) so instances finish booting before health checks act."
          },
          {
            "key": "C",
            "text": "Switch from an ALB to a Gateway Load Balancer."
          },
          {
            "key": "D",
            "text": "Enable Termination Protection on the Launch Template."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Raising the **Auto Scaling Health Check Grace Period** gives slow-booting instances time to initialize before ELB health checks trigger replacement."
      },
      {
        "id": 29,
        "domain": "D2",
        "task": "T2.1",
        "prompt": "An application behind an Application Load Balancer drops active long-polling HTTP uploads whenever Auto Scaling scales in an EC2 instance. Which ELB setting allows in-flight requests to finish cleanly before the instance shuts down?",
        "options": [
          {
            "key": "A",
            "text": "Enable ALB Sticky Sessions."
          },
          {
            "key": "B",
            "text": "Configure ELB Deregistration Delay (Connection Draining) on the target group."
          },
          {
            "key": "C",
            "text": "Enable Cross-Zone Load Balancing."
          },
          {
            "key": "D",
            "text": "Attach a Network ACL allowing ephemeral ports."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**ELB Deregistration Delay (Connection Draining)** stops sending *new* requests to a draining target while giving in-flight requests time to finish."
      },
      {
        "id": 30,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A mission-critical payment API requires a multi-Region disaster recovery strategy with an RTO of ~10 minutes and RPO of < 1 minute, while keeping standby compute costs significantly lower than full Active-Active production. The database is replicated live in the DR Region, and a scaled-down copy of the stateless app servers stays running ready to scale out. Which DR strategy is this?",
        "options": [
          {
            "key": "A",
            "text": "Backup and Restore."
          },
          {
            "key": "B",
            "text": "Pilot Light."
          },
          {
            "key": "C",
            "text": "Warm Standby."
          },
          {
            "key": "D",
            "text": "Multi-Site Active-Active."
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "**Warm Standby** keeps the replicated DB live **AND** a scaled-down core app stack running (minutes RTO). **Pilot Light** keeps DB live with app servers **OFF**."
      },
      {
        "id": 31,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A global application uses Amazon Aurora PostgreSQL and requires automatic replication to a secondary AWS Region with less than 1-second replication lag and fast DR promotion (< 1 minute RTO). Which Aurora feature meets this requirement?",
        "options": [
          {
            "key": "A",
            "text": "Standard nightly RDS automated snapshots copied via Lambda."
          },
          {
            "key": "B",
            "text": "Amazon Aurora Global Database."
          },
          {
            "key": "C",
            "text": "Single-Region Aurora Multi-AZ."
          },
          {
            "key": "D",
            "text": "AWS Database Migration Service (DMS) full-load tasks."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Aurora Global Database** uses storage-level cross-Region replication with **< 1 second** typical lag and sub-minute DR promotion."
      },
      {
        "id": 32,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A developer accidentally ran a DELETE query without a WHERE clause on an Amazon Aurora MySQL database 20 minutes ago. The DBA wants to rewind the database IN PLACE to 25 minutes ago in seconds without restoring a full snapshot into a new cluster. Which Aurora feature allows this?",
        "options": [
          {
            "key": "A",
            "text": "Aurora Fast Cloning."
          },
          {
            "key": "B",
            "text": "Aurora Backtrack."
          },
          {
            "key": "C",
            "text": "RDS Multi-AZ Failover."
          },
          {
            "key": "D",
            "text": "AWS Backup Vault Lock."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Aurora Backtrack** rewinds an Aurora MySQL cluster **in place** within seconds; **Aurora Fast Cloning** creates a copy-on-write staging copy."
      },
      {
        "id": 33,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A multi-tier app runs in private subnets across 3 Availability Zones and sends outbound API calls to a payment processor via a single NAT Gateway located in AZ-A. During an AZ-A outage, instances in AZ-B and AZ-C lose all outbound internet connectivity. How do you make egress highly available?",
        "options": [
          {
            "key": "A",
            "text": "Attach an Internet Gateway directly to the private subnets."
          },
          {
            "key": "B",
            "text": "Deploy one NAT Gateway in a public subnet in EACH Availability Zone (AZ-A, AZ-B, AZ-C) and update each AZ's private route table to route 0.0.0.0/0 to its local AZ NAT Gateway."
          },
          {
            "key": "C",
            "text": "Enable Multi-AZ mode on the existing NAT Gateway."
          },
          {
            "key": "D",
            "text": "Add a second Elastic IP to the NAT Gateway in AZ-A."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "NAT Gateways are AZ-scopedâ€”always deploy **1 NAT Gateway per AZ** with AZ-local private route tables to remove single-AZ failure points."
      },
      {
        "id": 34,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A global multiplayer game uses UDP traffic and requires instant automatic failover across 3 AWS Regions with 2 fixed static IP addresses that players' corporate firewalls can allowlistâ€”without waiting for DNS TTL expiration. Which service meets this?",
        "options": [
          {
            "key": "A",
            "text": "Amazon CloudFront."
          },
          {
            "key": "B",
            "text": "Amazon Route 53 Latency-Based Routing."
          },
          {
            "key": "C",
            "text": "AWS Global Accelerator with endpoint groups in all 3 Regions."
          },
          {
            "key": "D",
            "text": "Amazon S3 Transfer Acceleration."
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "**AWS Global Accelerator** provides **2 static Anycast IPs** supporting TCP & **UDP** with instant health-checked regional failover independent of DNS TTLs."
      },
      {
        "id": 35,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A compliance policy requires duplicating every newly uploaded object in an Amazon S3 bucket in us-east-1 automatically into eu-west-1 for disaster recovery. The architect tries to create a Cross-Region Replication (CRR) rule, but AWS rejects it. What prerequisite is missing?",
        "options": [
          {
            "key": "A",
            "text": "S3 Transfer Acceleration must be enabled on both buckets."
          },
          {
            "key": "B",
            "text": "S3 Versioning must be enabled on BOTH the source and destination buckets."
          },
          {
            "key": "C",
            "text": "Both buckets must be in the S3 Glacier Flexible Retrieval class."
          },
          {
            "key": "D",
            "text": "Both buckets must have public read ACLs."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**S3 Cross-Region Replication (CRR)** strictly requires **S3 Versioning** enabled on **BOTH** source and destination buckets."
      },
      {
        "id": 36,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A critical high-frequency trading engine runs 6 specialized EC2 nodes in a single Availability Zone. To minimize correlated hardware failure risk, each node MUST run on completely distinct physical server racks with separate power and network switches. Which EC2 Placement Group should be selected?",
        "options": [
          {
            "key": "A",
            "text": "Cluster Placement Group."
          },
          {
            "key": "B",
            "text": "Spread Placement Group (supports up to 7 instances per AZ on strictly separate hardware)."
          },
          {
            "key": "C",
            "text": "Partition Placement Group."
          },
          {
            "key": "D",
            "text": "Dedicated Hosts in a single rack."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Spread Placement Groups** place up to **7 critical instances per AZ** on distinct underlying hardware racks. (**Partition** is for large HDFS/Kafka/Cassandra clusters; **Cluster** packs nodes close for HPC latency.)"
      },
      {
        "id": 37,
        "domain": "D2",
        "task": "T2.2",
        "prompt": "A company uses an AWS Direct Connect link from its headquarters to AWS for mission-critical ERP workloads and needs an automatic, cost-effective encrypted backup path if the physical fiber is cut by construction. What is the recommended resilient hybrid design?",
        "options": [
          {
            "key": "A",
            "text": "Order a second Direct Connect link only after an outage occurs."
          },
          {
            "key": "B",
            "text": "Configure an AWS Site-to-Site VPN connection over the internet as a BGP failover backup alongside Direct Connect (e.g., via Transit Gateway or VGW)."
          },
          {
            "key": "C",
            "text": "Route traffic through Amazon S3 Transfer Acceleration."
          },
          {
            "key": "D",
            "text": "Attach an Egress-Only Internet Gateway to the VPC."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Direct Connect + Site-to-Site VPN failover** provides automatic BGP failover over encrypted public internet at minimal monthly backup cost."
      },
      {
        "id": 38,
        "domain": "D3",
        "task": "T3.1",
        "prompt": "A genomics research team runs a tightly coupled Linux HPC cluster across 80 EC2 instances that requires sub-millisecond parallel POSIX file system throughput exceeding 100 GB/s, reading input datasets directly from Amazon S3 and writing results back to S3. Which storage service fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "Amazon EFS in Bursting Throughput mode."
          },
          {
            "key": "B",
            "text": "Amazon FSx for Lustre linked to the Amazon S3 bucket."
          },
          {
            "key": "C",
            "text": "Amazon FSx for Windows File Server."
          },
          {
            "key": "D",
            "text": "Amazon EBS st1 volumes attached via Multi-Attach."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon FSx for Lustre** delivers sub-ms, hundreds-of-GB/s parallel POSIX storage natively synchronized with Amazon S3 for HPC and ML workloads."
      },
      {
        "id": 39,
        "domain": "D3",
        "task": "T3.1",
        "prompt": "A clustered enterprise database running on 4 Linux EC2 instances inside a single Availability Zone requires a shared high-performance block storage volume capable of 100,000 IOPS with concurrent block-level attachment to all 4 nodes. Which EBS configuration supports this?",
        "options": [
          {
            "key": "A",
            "text": "Amazon EBS gp3 with Multi-Attach enabled."
          },
          {
            "key": "B",
            "text": "Amazon EBS io2 Block Express with EBS Multi-Attach enabled."
          },
          {
            "key": "C",
            "text": "Amazon EBS st1 Throughput Optimized HDD."
          },
          {
            "key": "D",
            "text": "EC2 Instance Store NVMe RAID 0."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Only **Provisioned IOPS SSD (`io1` / `io2` / `io2 Block Express`)** supports **EBS Multi-Attach** (up to 16 Nitro EC2s in 1 AZ) and > 64,000 IOPS."
      },
      {
        "id": 40,
        "domain": "D3",
        "task": "T3.1",
        "prompt": "A Windows enterprise file server migration requires native SMB protocol support, Active Directory NTFS permissions, Distributed File System Replication (DFSR), and Multi-AZ high availability without managing Windows OS servers. Which AWS service should be used?",
        "options": [
          {
            "key": "A",
            "text": "Amazon EFS."
          },
          {
            "key": "B",
            "text": "Amazon FSx for Windows File Server (Multi-AZ)."
          },
          {
            "key": "C",
            "text": "Amazon S3 File Gateway."
          },
          {
            "key": "D",
            "text": "Amazon EBS gp3."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon FSx for Windows File Server** is purpose-built for native Windows **SMB**, NTFS ACLs, Active Directory, and Multi-AZ HA (EFS is Linux NFS only)."
      },
      {
        "id": 41,
        "domain": "D3",
        "task": "T3.1",
        "prompt": "An Apache Kafka streaming cluster running on EC2 instances writes continuous, large sequential log batches (non-boot data volumes) requiring high MB/s throughput at lower cost than SSDs. Which EBS volume type is optimized specifically for frequent sequential throughput?",
        "options": [
          {
            "key": "A",
            "text": "Amazon EBS io2."
          },
          {
            "key": "B",
            "text": "Amazon EBS gp3."
          },
          {
            "key": "C",
            "text": "Amazon EBS st1 (Throughput Optimized HDD)."
          },
          {
            "key": "D",
            "text": "Amazon EBS sc1 (Cold HDD)."
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "**EBS `st1` (Throughput Optimized HDD)** is designed for frequent, large sequential throughput workloads like Kafka, Big Data, and log processing (non-boot)."
      },
      {
        "id": 42,
        "domain": "D3",
        "task": "T3.1",
        "prompt": "Global photographers upload 15 GB RAW photo archives from Asia and Europe into a single Amazon S3 bucket in us-east-1, complaining of slow transfers and frequent disconnects. Which TWO S3 features maximize upload speed and resilience? (Choose TWO)",
        "options": [
          {
            "key": "A",
            "text": "Enable S3 Transfer Acceleration (uploads via nearest CloudFront Edge Location over the AWS backbone)."
          },
          {
            "key": "B",
            "text": "Use S3 Multipart Upload (parallel chunks with chunk-level retries for objects > 100 MB)."
          },
          {
            "key": "C",
            "text": "Move the bucket to S3 Glacier Instant Retrieval."
          },
          {
            "key": "D",
            "text": "Enable S3 Intelligent-Tiering."
          },
          {
            "key": "E",
            "text": "Configure S3 Static Website Hosting."
          }
        ],
        "answers": [
          "A",
          "B"
        ],
        "rationale": "**S3 Transfer Acceleration** speeds long-distance uploads via Edge Locations, and **S3 Multipart Upload** parallelizes multi-GB files and retries only failed parts."
      },
      {
        "id": 43,
        "domain": "D3",
        "task": "T3.2",
        "prompt": "A latency-sensitive Java microservice hosted on AWS Lambda experiences 2-second latency spikes on the first requests each morning due to JVM initialization cold starts. How should the architect guarantee sub-100ms response times consistently?",
        "options": [
          {
            "key": "A",
            "text": "Configure Lambda Reserved Concurrency to 50."
          },
          {
            "key": "B",
            "text": "Configure Lambda Provisioned Concurrency (optionally scheduled with Application Auto Scaling for business hours)."
          },
          {
            "key": "C",
            "text": "Increase Lambda ephemeral /tmp storage to 10 GB."
          },
          {
            "key": "D",
            "text": "Place the Lambda inside a public VPC subnet."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Lambda Provisioned Concurrency** keeps execution environments pre-warmed to eliminate cold starts. (**Reserved Concurrency** only sets a max concurrency cap!)"
      },
      {
        "id": 44,
        "domain": "D3",
        "task": "T3.2",
        "prompt": "A video transcoding workflow takes 35 to 50 minutes per 4K file and must run in a completely serverless container environment with zero EC2 patching. Which compute option fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "AWS Lambda with a 60-minute timeout."
          },
          {
            "key": "B",
            "text": "Amazon ECS with AWS Fargate launch type triggered via EventBridge or Step Functions."
          },
          {
            "key": "C",
            "text": "Amazon Lightsail."
          },
          {
            "key": "D",
            "text": "Amazon CloudFront Functions."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "AWS Lambda has a hard **15-minute** max runtime. For 35â€“50 minute serverless container workloads, choose **ECS + AWS Fargate** (or AWS Batch on Fargate)."
      },
      {
        "id": 45,
        "domain": "D3",
        "task": "T3.2",
        "prompt": "A payroll SaaS platform experiences a massive predictable traffic surge at exactly 8:00 AM on the 1st and 15th of every month. Reactive target-tracking scaling launches EC2 instances too late, causing 5 minutes of slowness. What Auto Scaling policy eliminates the lag?",
        "options": [
          {
            "key": "A",
            "text": "Simple Scaling policy on CPU > 70%."
          },
          {
            "key": "B",
            "text": "EC2 Auto Scaling Scheduled Scaling policy pre-warming capacity at 7:45 AM on the 1st and 15th."
          },
          {
            "key": "C",
            "text": "Step Scaling policy with a 10-minute cooldown."
          },
          {
            "key": "D",
            "text": "Disable Auto Scaling and manually start EC2s."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Known calendar/clock spikes always map to **Scheduled Scaling** so capacity is ready *before* users arrive."
      },
      {
        "id": 46,
        "domain": "D3",
        "task": "T3.3",
        "prompt": "A serverless API using AWS Lambda connects directly to an Amazon RDS for MySQL database. During flash sales, thousands of concurrent Lambda invocations exhaust max_connections and crash the database. Which managed AWS feature resolves connection exhaustion with minimal code changes?",
        "options": [
          {
            "key": "A",
            "text": "Add an Application Load Balancer in front of RDS."
          },
          {
            "key": "B",
            "text": "Deploy Amazon RDS Proxy to pool and multiplex Lambda database connections cleanly."
          },
          {
            "key": "C",
            "text": "Increase Lambda memory from 256 MB to 10 GB."
          },
          {
            "key": "D",
            "text": "Convert RDS to Multi-AZ."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon RDS Proxy** pools and shares database connections across thousands of ephemeral Lambda functions and reduces failover time up to 66%."
      },
      {
        "id": 47,
        "domain": "D3",
        "task": "T3.3",
        "prompt": "A gaming leaderboard powered by Amazon DynamoDB gets 10x read spikes during tournaments and needs read latency reduced from single-digit milliseconds down to MICROSECONDS without rewriting existing DynamoDB API calls. Which service should be added?",
        "options": [
          {
            "key": "A",
            "text": "Amazon ElastiCache for Memcached."
          },
          {
            "key": "B",
            "text": "Amazon DynamoDB Accelerator (DAX)."
          },
          {
            "key": "C",
            "text": "DynamoDB Global Tables."
          },
          {
            "key": "D",
            "text": "Amazon RDS Read Replicas."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**DynamoDB Accelerator (DAX)** is an in-memory DynamoDB-API-compatible cache cutting reads from milliseconds to **microseconds** with zero app query rewrite."
      },
      {
        "id": 48,
        "domain": "D3",
        "task": "T3.3",
        "prompt": "A worldwide mobile app requires active-active multi-Region READS AND WRITES with local single-digit millisecond latency in North America, Europe, and Asia using a serverless NoSQL database. What should the architect enable?",
        "options": [
          {
            "key": "A",
            "text": "Amazon RDS Multi-AZ."
          },
          {
            "key": "B",
            "text": "Amazon DynamoDB Global Tables."
          },
          {
            "key": "C",
            "text": "Amazon Redshift Multi-Node cluster."
          },
          {
            "key": "D",
            "text": "Amazon ElastiCache for Redis."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**DynamoDB Global Tables** deliver fully managed multi-Region, **active-active** reads and writes."
      },
      {
        "id": 49,
        "domain": "D3",
        "task": "T3.4",
        "prompt": "An enterprise operates 35 AWS VPCs across 3 Regions plus an on-premises data center connected via Direct Connect. They need transitive hub-and-spoke routing between all VPCs and on-prem without maintaining a full mesh of hundreds of peering links. Which networking service solves this?",
        "options": [
          {
            "key": "A",
            "text": "Full-mesh VPC Peering."
          },
          {
            "key": "B",
            "text": "AWS Transit Gateway (with Inter-Region Peering and Direct Connect Gateway)."
          },
          {
            "key": "C",
            "text": "AWS PrivateLink."
          },
          {
            "key": "D",
            "text": "Amazon CloudFront."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**AWS Transit Gateway** acts as a scalable cloud hub-and-spoke router supporting transitive routing across dozens or thousands of VPCs and Direct Connect."
      },
      {
        "id": 50,
        "domain": "D3",
        "task": "T3.4",
        "prompt": "A hybrid company needs on-premises servers to resolve private DNS hostnames inside AWS Route 53 Private Hosted Zones AND needs AWS EC2 instances to resolve on-premises corp.internal DNS names over Direct Connect. Which Route 53 feature enables two-way hybrid DNS?",
        "options": [
          {
            "key": "A",
            "text": "Route 53 Public Hosted Zones with Alias records."
          },
          {
            "key": "B",
            "text": "Route 53 Resolver Inbound Endpoints (on-prem -> AWS) and Outbound Endpoints with Forwarding Rules (AWS -> on-prem)."
          },
          {
            "key": "C",
            "text": "Route 53 Geoproximity Routing."
          },
          {
            "key": "D",
            "text": "VPC Peering DNS resolution."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Route 53 Resolver Inbound Endpoints** accept queries from on-prem into AWS, while **Outbound Endpoints + Forwarding Rules** forward AWS queries to on-prem DNS."
      },
      {
        "id": 51,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "A clickstream analytics team ingests 50,000 JSON events/sec and needs them automatically converted to Apache Parquet and landed in Amazon S3 every 60 seconds with LEAST operational overhead so analysts can query them via SQL. Which serverless stack fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "Kinesis Data Streams + custom EC2 consumers + Amazon Redshift."
          },
          {
            "key": "B",
            "text": "Amazon Data Firehose (auto-converting JSON to Parquet via AWS Glue Data Catalog) -> Amazon S3 -> Amazon Athena."
          },
          {
            "key": "C",
            "text": "Amazon SQS + AWS Batch -> Amazon EFS."
          },
          {
            "key": "D",
            "text": "AWS DMS -> Amazon RDS."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon Data Firehose** handles near-real-time ingestion + built-in Parquet conversion directly into S3 with zero servers, queried serverlessly by **Amazon Athena**."
      },
      {
        "id": 52,
        "domain": "D3",
        "task": "T3.5",
        "prompt": "A data engineering team stores high-volume Apache Iceberg tabular datasets in Amazon S3 and spends significant Spark/Glue engineering hours scheduling compaction, snapshot expiration, and unreferenced file cleanup to maintain query TPS. Which native S3 capability automates this?",
        "options": [
          {
            "key": "A",
            "text": "Amazon S3 Standard-IA."
          },
          {
            "key": "B",
            "text": "Amazon S3 Tables (Table Buckets with built-in Apache Iceberg maintenance, auto-compaction, and up to 10x TPS)."
          },
          {
            "key": "C",
            "text": "Amazon S3 Glacier Flexible Retrieval."
          },
          {
            "key": "D",
            "text": "Amazon S3 Transfer Acceleration."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Amazon S3 Tables** provide purpose-built Apache Iceberg storage with automated table compaction, snapshot management, and significantly higher query performance."
      },
      {
        "id": 53,
        "domain": "D4",
        "task": "T4.1",
        "prompt": "A company stores 300 TB of user-generated documents in Amazon S3 whose access frequency is completely unpredictableâ€”some old documents suddenly spike months later. They want to cut storage costs automatically with ZERO retrieval fees and zero engineering effort. Which storage class should they choose?",
        "options": [
          {
            "key": "A",
            "text": "Amazon S3 Standard-IA."
          },
          {
            "key": "B",
            "text": "Amazon S3 Intelligent-Tiering."
          },
          {
            "key": "C",
            "text": "Amazon S3 Glacier Instant Retrieval."
          },
          {
            "key": "D",
            "text": "Amazon S3 One Zone-IA."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**S3 Intelligent-Tiering** automatically shifts objects across frequent/infrequent/archive tiers based on changing access patterns with **zero retrieval fees**."
      },
      {
        "id": 54,
        "domain": "D4",
        "task": "T4.1",
        "prompt": "A media workflow generates low-resolution video thumbnails stored in Amazon S3 that are rarely viewed after 30 days and can be trivially regenerated from original master videos if an Availability Zone fails. What is the MOST cost-effective S3 storage class with millisecond retrieval?",
        "options": [
          {
            "key": "A",
            "text": "Amazon S3 Standard."
          },
          {
            "key": "B",
            "text": "Amazon S3 Standard-IA."
          },
          {
            "key": "C",
            "text": "Amazon S3 One Zone-IA (20% cheaper than Standard-IA for easily recreatable data)."
          },
          {
            "key": "D",
            "text": "Amazon S3 Glacier Deep Archive."
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "**S3 One Zone-IA** saves 20% over Standard-IA with millisecond retrievalâ€”ideal specifically for **easily recreatable** secondary data."
      },
      {
        "id": 55,
        "domain": "D4",
        "task": "T4.1",
        "prompt": "Hundreds of legacy Amazon EBS gp2 volumes across an AWS account are over-provisioned strictly to gain extra IOPS. The team wants to cut EBS spend by ~20% with zero downtime while decoupling IOPS from volume size. What should they do?",
        "options": [
          {
            "key": "A",
            "text": "Snapshot every gp2 volume, terminate the EC2 instances, and rebuild on io2."
          },
          {
            "key": "B",
            "text": "Modify the volumes live via Elastic Volumes from gp2 to gp3 and configure exact IOPS independently of storage capacity."
          },
          {
            "key": "C",
            "text": "Migrate all OS boot volumes to Amazon EBS st1."
          },
          {
            "key": "D",
            "text": "Move root volumes to EC2 Instance Store."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Migrating **`gp2` â†’ `gp3`** live via Elastic Volumes cuts storage cost ~20%, gives 3,000 baseline IOPS free, and decouples IOPS from GB size with zero downtime."
      },
      {
        "id": 56,
        "domain": "D4",
        "task": "T4.1",
        "prompt": "A shared Linux Amazon EFS file system holds 40 TB of historical research files, 85% of which have not been opened in over 60 days. How can the architect slash EFS storage costs automatically without changing any application mount paths?",
        "options": [
          {
            "key": "A",
            "text": "Copy old files manually to Amazon EBS sc1 every month."
          },
          {
            "key": "B",
            "text": "Enable an EFS Lifecycle Management policy transitioning files untouched for 30 or 60 days to EFS Infrequent Access (EFS-IA) or EFS Archive."
          },
          {
            "key": "C",
            "text": "Migrate the Linux NFS mount to Amazon FSx for Windows."
          },
          {
            "key": "D",
            "text": "Turn off EFS Multi-AZ encryption."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**EFS Lifecycle Management -> EFS-IA / Archive** automatically slashes costs up to 92% on cold files while keeping them transparently accessible on the exact same mount path."
      },
      {
        "id": 57,
        "domain": "D4",
        "task": "T4.1",
        "prompt": "A university hosts a 50 TB public climate dataset in Amazon S3 that external researchers in other AWS accounts download heavily, causing huge S3 outbound data transfer charges for the university. How can the university shift download egress fees onto the downloading researchers?",
        "options": [
          {
            "key": "A",
            "text": "Enable S3 Requester Pays on the bucket so authenticated AWS requesters pay for data transfer and request costs."
          },
          {
            "key": "B",
            "text": "Enable S3 Cross-Region Replication to every AWS Region."
          },
          {
            "key": "C",
            "text": "Switch the bucket to S3 Intelligent-Tiering."
          },
          {
            "key": "D",
            "text": "Place an Application Load Balancer in front of S3."
          }
        ],
        "answers": [
          "A"
        ],
        "rationale": "**S3 Requester Pays** shifts data transfer and request charges onto the requester's AWS account (bucket owner pays only for storage)."
      },
      {
        "id": 58,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "A stateless web application needs a guaranteed baseline of 4 EC2 instances 24/7 plus burst capacity up to 20 instances during unpredictable daily peaks at the LOWEST cost without risking a complete outage if spare capacity is reclaimed. Which Auto Scaling configuration fits BEST?",
        "options": [
          {
            "key": "A",
            "text": "100% On-Demand Instances."
          },
          {
            "key": "B",
            "text": "100% Spot Instances across a single instance type."
          },
          {
            "key": "C",
            "text": "EC2 Auto Scaling Mixed Instances Policy using On-Demand/Savings Plan for the 4-instance baseline and capacity-optimized Spot Instances across multiple families for burst."
          },
          {
            "key": "D",
            "text": "Dedicated Hosts for all 20 instances."
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "A **Mixed Instances Policy** guarantees availability via an On-Demand/RI/Savings-Plan baseline while slashing burst cost up to 90% with diversified **Spot Instances**."
      },
      {
        "id": 59,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "A company plans to commit to consistent compute spend for 3 years, but expects to shift workloads from Intel EC2 to ARM Graviton EC2, move several microservices to AWS Fargate and AWS Lambda, and expand into a new AWS Region next year. Which pricing option preserves their discount across ALL changes?",
        "options": [
          {
            "key": "A",
            "text": "Standard Reserved Instances."
          },
          {
            "key": "B",
            "text": "EC2 Instance Savings Plans."
          },
          {
            "key": "C",
            "text": "Compute Savings Plans (applies automatically across EC2 families, OS, Regions, Fargate, and Lambda)."
          },
          {
            "key": "D",
            "text": "EC2 Spot Fleet."
          }
        ],
        "answers": [
          "C"
        ],
        "rationale": "**Compute Savings Plans** deliver up to 66% savings with maximum flexibility across EC2 instance families, Regions, **AWS Fargate**, and **AWS Lambda**."
      },
      {
        "id": 60,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "An Amazon EMR cluster runs nightly 3-hour Apache Spark ETL jobs processing 10 TB in Amazon S3. How can the architect cut EMR compute costs dramatically WITHOUT risking HDFS data loss or cluster failure?",
        "options": [
          {
            "key": "A",
            "text": "Run the EMR Primary (Master) and Core nodes on Spot Instances."
          },
          {
            "key": "B",
            "text": "Use On-Demand for Primary and Core nodes (which hold HDFS state) and use EC2 Spot Instances ONLY on EMR Task nodes."
          },
          {
            "key": "C",
            "text": "Run the entire cluster on a single Dedicated Host."
          },
          {
            "key": "D",
            "text": "Replace EMR with AWS Lambda."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "In **Amazon EMR**, never put Spot on Primary/Core nodes (Core holds HDFS); use **Spot ONLY on Task nodes** for safe, massive cost savings."
      },
      {
        "id": 61,
        "domain": "D4",
        "task": "T4.2",
        "prompt": "An internal QA staging environment runs on Amazon EC2 and Amazon RDS only from 8:00 AM to 6:00 PM Mondayâ€“Friday. It currently runs 24/7, wasting over 65% of monthly spend. What is the lowest-effort AWS-native automation to cut idle waste?",
        "options": [
          {
            "key": "A",
            "text": "Ask engineers to manually terminate and rebuild the environment every Friday."
          },
          {
            "key": "B",
            "text": "Use AWS Instance Scheduler (or EventBridge scheduled rules + Lambda/SSM Automation) to automatically stop EC2 and RDS outside business hours."
          },
          {
            "key": "C",
            "text": "Purchase 3-Year All Upfront Reserved Instances for the idle nights."
          },
          {
            "key": "D",
            "text": "Migrate QA to AWS Outposts."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "Automated start/stop scheduling via **AWS Instance Scheduler** or **EventBridge + Lambda** immediately eliminates 65%+ idle non-prod compute costs."
      },
      {
        "id": 62,
        "domain": "D4",
        "task": "T4.3",
        "prompt": "A new startup launches a DynamoDB-backed app with completely unknown, wildly spiky trafficâ€”near zero overnight and sudden viral surges during livestreams. Which DynamoDB capacity mode prevents throttling while minimizing idle cost?",
        "options": [
          {
            "key": "A",
            "text": "Provisioned mode set permanently to peak livestream capacity."
          },
          {
            "key": "B",
            "text": "DynamoDB On-Demand capacity mode (pay strictly per read/write request with instant scaling)."
          },
          {
            "key": "C",
            "text": "DynamoDB Reserved Capacity (3-year commitment)."
          },
          {
            "key": "D",
            "text": "Move DynamoDB tables to Amazon Redshift."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**DynamoDB On-Demand** fits unknown or highly spiky workloads bestâ€”you pay strictly per request with zero idle provisioned capacity."
      },
      {
        "id": 63,
        "domain": "D4",
        "task": "T4.3",
        "prompt": "An internal financial reporting application uses PostgreSQL heavily for 2 hours every Monday morning and sits completely idle the rest of the week. Which AWS database option minimizes cost while supporting instant scaling on Monday mornings?",
        "options": [
          {
            "key": "A",
            "text": "Amazon RDS Multi-AZ db.r6g.8xlarge running 24/7."
          },
          {
            "key": "B",
            "text": "Amazon Aurora Serverless v2 (auto-scales ACUs smoothly down to minimal/0 capacity during idle periods)."
          },
          {
            "key": "C",
            "text": "Self-managed PostgreSQL on Dedicated Hosts."
          },
          {
            "key": "D",
            "text": "Amazon Redshift ra3.16xlarge."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Aurora Serverless v2** scales compute granularity automatically in fractions of a second for intermittent, variable SQL workloads."
      },
      {
        "id": 64,
        "domain": "D4",
        "task": "T4.4",
        "prompt": "An enterprise runs EC2 workloads in private subnets that call Amazon SQS, AWS Secrets Manager, and AWS KMS heavily, incurring high NAT Gateway per-GB processing charges. Security also requires zero internet traversal. Which VPC configuration eliminates NAT Gateway egress fees for these AWS APIs?",
        "options": [
          {
            "key": "A",
            "text": "Deploy Gateway VPC Endpoints for SQS, Secrets Manager, and KMS."
          },
          {
            "key": "B",
            "text": "Deploy Interface VPC Endpoints (AWS PrivateLink) for SQS, Secrets Manager, and KMS inside the VPC."
          },
          {
            "key": "C",
            "text": "Route all AWS API calls through an Internet Gateway."
          },
          {
            "key": "D",
            "text": "Enable VPC Peering to the AWS public IP range."
          }
        ],
        "answers": [
          "B"
        ],
        "rationale": "**Gateway Endpoints** ONLY support S3 and DynamoDB. For SQS, Secrets Manager, KMS, SSM, and other AWS APIs, deploy **Interface VPC Endpoints (AWS PrivateLink)**."
      },
      {
        "id": 65,
        "domain": "D4",
        "task": "T4.4",
        "prompt": "A media company distributes 100 TB/month of 4K video files directly from Amazon S3 to global viewers, resulting in steep S3 internet data-transfer-out charges. How can they simultaneously cut egress cost AND improve viewer latency?",
        "options": [
          {
            "key": "A",
            "text": "Place Amazon CloudFront in front of Amazon S3 (S3 -> CloudFront origin fetch is FREE and CloudFront egress pricing is lower + edge-cached)."
          },
          {
            "key": "B",
            "text": "Enable S3 Transfer Acceleration for viewer downloads."
          },
          {
            "key": "C",
            "text": "Replicate the S3 bucket to 10 AWS Regions and serve directly from S3."
          },
          {
            "key": "D",
            "text": "Route viewer downloads through a NAT Gateway."
          }
        ],
        "answers": [
          "A"
        ],
        "rationale": "Origin fetches from **Amazon S3 â†’ Amazon CloudFront are FREE**, and CloudFront includes a generous free egress tier + lower global per-GB rates + faster edge caching."
      }
    ]
  }
};
