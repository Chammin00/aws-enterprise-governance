# Microsoft AI-102 + Azure AI Foundry + MCP — 4-Week Mastery Path

> **Target Certification:** Microsoft Certified: Azure AI Engineer Associate (**`AI-102`**)  
> **Exam Format:** 40–60 Questions | **100 Minutes** | **Open-Book (Microsoft Learn)** | **Passing Score:** 700 / 1,000 | **Cost:** $165  
> **Target Roles:** Azure AI Agent Engineer, Enterprise AI Infrastructure & Security Architect (**$170k–$250k+**)  
> **Your Unfair Advantage:** Python + C#/.NET + Entra ID + Enterprise Security + existing MCP / *Aegis-AI* background.

---

## Official Free Training & Lab Resources

1. **Microsoft Learn Official AI-102 Study Guide & Modules (Free):**
   - [Exam AI-102 Official Study Guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-102)
   - [Microsoft Learn: Develop Generative AI Apps in Azure](https://learn.microsoft.com/en-us/training/paths/develop-ai-agents-on-azure/)
   - [Microsoft Learn: Develop AI Agents on Azure (Foundry Agent Service + Semantic Kernel)](https://learn.microsoft.com/en-us/training/paths/develop-ai-agents-on-azure/)
   - [Microsoft Learn: Free Official Practice Assessment for AI-102](https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-engineer/practice/assessment?assessment-type=practice&assessmentId=61)
2. **Official Hands-On GitHub Lab Repos (Free):**
   - `MicrosoftLearning/mslearn-ai-studio` — Azure AI Foundry, Prompt Flow, RAG, Evaluation, Content Safety
   - `MicrosoftLearning/mslearn-ai-agents` — Azure AI Foundry Agent Service, multi-agent orchestration, tool calling, MCP
   - `MicrosoftLearning/mslearn-ai-services` — NLP, Speech, Document Intelligence, Vision, AI Search
3. **Azure Free / Pay-As-You-Go Sandbox:**
   - Create an Azure subscription ($200 free credit for 30 days) — delete/stop Azure AI Search & compute instances after each lab so total lab spend stays under ~$10–$20.

---

## 4-Week Execution Path

### Week 1: Azure AI Foundry Architecture, Security, & Governance (`20–25%` of AI-102)
*Fastest win for you — maps directly to your AWS/Entra/Enterprise Security skills.*
- **Core Concepts to Master:**
  - **Azure AI Foundry Hub vs. Project** (Hub = shared security, networking, connections; Project = workspace for models, evaluations, agents).
  - **Security & Networking:** **Entra ID RBAC + Managed Identities** (never hardcode API keys!), **Azure Key Vault**, **Private Endpoints + VNET integration**, Customer-Managed Keys (CMK).
  - **Responsible AI & Guardrails:** **Azure AI Content Safety** (Hate, Self-Harm, Sexual, Violence severity thresholds 0–6), **Prompt Shields** (direct + indirect prompt injection defense), Groundedness Detection.
  - **Monitoring & Containers:** Azure Monitor diagnostics, cost alerts, and **disconnected / Docker containers** for Azure AI services (huge enterprise/defense exam topic!).
- **Hands-On Lab:** Provision an Azure AI Foundry Hub + Project with Managed Identity, deploy a GPT-4o / o-series model, and test **Prompt Shields** against a simulated jailbreak.

### Week 2: Generative AI, RAG, Foundry Agents, & MCP (`20–30%` of AI-102 + High-Pay Career Core)
*This is the exact stack hiring managers pay $180k–$250k+ for.*
- **RAG & Knowledge Grounding:**
  - **Azure AI Search:** Indexes, Indexers, Data Sources, Skillsets (chunking + embeddings), **Hybrid Search** (Keyword + Vector) + **Semantic Ranker**.
  - **Azure AI Foundry Evaluation:** Automated metrics (Groundedness, Relevance, Coherence, Fluency) before promoting prompts/agents to prod.
- **Agentic Solutions (Foundry + Semantic Kernel + MCP):**
  - **Azure AI Foundry Agent Service:** Threads, Runs, File Search, Code Interpreter, OpenAPI tool calling, and **Model Context Protocol (MCP) server connections**.
  - **Multi-Agent Orchestration:** **Semantic Kernel** (Python / C#/.NET) & **AutoGen** — planner patterns, human-in-the-loop approvals, stateful handoffs.
  - **Copilot Studio Bridge:** Connecting a low-code **Microsoft Copilot Studio** front-end (Teams/M365) to your pro-code **Azure AI Foundry Agent** or **MCP Server** backend via Custom Connectors.
- **Hands-On Lab (MCP + Foundry):**
  - Build a minimal **Streamable HTTP MCP Server** (Python FastMCP or Node/TS) exposing 2 scoped read-only tools (e.g., `check_cve_advisory` and `inspect_system_health`).
  - Host it on **Azure Container Apps** (with Entra ID auth / Private Ingress) and connect it to an **Azure AI Foundry Agent** so the agent calls your MCP tools live!

### Week 3: Applied AI Services & Open-Book Mastery (`40–55%` of AI-102)
*Don't memorize every REST endpoint — learn WHEN to use each service and how to look up SDK syntax in 15 seconds on Microsoft Learn.*
- **Knowledge Mining & Info Extraction (`15–20%`):**
  - **Azure AI Document Intelligence** (Prebuilt Invoice/Receipt/ID models vs. Custom Extraction/Classification models — Azure's equivalent of AWS Textract).
  - **Azure AI Search** custom skills (calling an Azure Function inside an indexing pipeline).
- **NLP & Speech (`15–20%`):**
  - **Azure AI Language:** Sentiment, Key Phrase, **PII Detection/Redaction**, Custom Named Entity Recognition (NER), Conversational Language Understanding (CLU), Custom Question Answering.
  - **Azure AI Speech:** Speech-to-Text (batch vs. real-time), Text-to-Speech (SSML), Speech Translation.
  - **Azure AI Translator:** Text vs. Document Translation (custom glossaries).
- **Computer Vision (`10–15%`):**
  - **Azure AI Vision (Image Analysis 4.0):** Captions, Tags, Object Detection, **Read API (OCR)**.
  - **Custom Vision:** Image Classification vs. Object Detection (multiclass vs. multilabel; compact domains for edge export).
  - **Azure AI Video Indexer:** Transcripts, faces, keyframes, sentiment from video.
- **Open-Book Exam Drill:** During the real `AI-102` exam, you have live access to **Microsoft Learn** in a split pane. Practice searching exact SDK classes (`SearchClient`, `DocumentAnalysisClient`, `TextAnalyticsClient`, `AIProjectClient`) so you never guess parameter names.

### Week 4: Flagship Portfolio Build + Timed Mock Exams → Pass `AI-102`
- **Days 22–24 (Flagship Portfolio Project — Resume Gold):**
  - Upgrade your Week 2 lab into **"Zero-Trust Azure AI Foundry + MCP Ops Agent"**:
    - **Architecture:** Copilot Studio / Web UI → **Azure AI Foundry Agent** (Prompt Shields + Content Safety) → **Azure Container Apps MCP Server** (Managed Identity + Private Endpoint + schema validation + audit logs to Azure Monitor).
    - **Demo Capabilities:** Read-only CVE/NVD triage + Linux/Windows health diagnostics + **human-in-the-loop approval** before any remediation command.
    - Push clean architecture diagram + README + Terraform/Bicep IaC to GitHub.
- **Days 25–27 (Mock Exams):**
  - Take the **Free Microsoft Learn AI-102 Practice Assessment** + 2 timed 100-minute practice exams (target **80%+**).
  - Practice using Microsoft Learn search *only* on flagged questions (don't waste time looking up every question!).
- **Day 28:** Sit for **`AI-102`** → Walk out **Microsoft Certified: Azure AI Engineer Associate**!

---

## Quick AWS-to-Azure Service Translator (Leverage Your CLF-C02 Knowledge!)

| What You Know in AWS | Exact Azure `AI-102` Equivalent |
| :--- | :--- |
| Amazon Bedrock + Bedrock Agents | **Azure AI Foundry + Foundry Agent Service** |
| Bedrock Guardrails | **Azure AI Content Safety + Prompt Shields** |
| Amazon OpenSearch / Kendra | **Azure AI Search** (Hybrid Vector + Semantic Ranker) |
| Amazon Textract | **Azure AI Document Intelligence** |
| Amazon Comprehend | **Azure AI Language** (NLP, PII, Sentiment, CLU) |
| Amazon Polly / Transcribe | **Azure AI Speech** (TTS / STT) |
| Amazon Translate | **Azure AI Translator** |
| Amazon Rekognition | **Azure AI Vision + Video Indexer** |
| AWS IAM Role / Secrets Manager / VPC Endpoint | **Managed Identity / Azure Key Vault / Private Endpoint** |
