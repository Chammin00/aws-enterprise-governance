# Multi-Cloud Secure AI Agent Roadmap (AWS SAA-C03 + Azure AI-102 + MCP)

> **Target Role:** Senior Cloud / Enterprise AI Agent & Security Architect (**$170k – $250k+ Base / $220k – $360k TC**)  
> **Starting Point (Dec 2, 2026):** AWS Certified Cloud Practitioner (`CLF-C02`) + VMware `VCP6` + 12+ yrs Enterprise Infra/Security + Python/.NET C# + MCP + *Aegis-AI*

---

## 1. Exam Comparison: `AI-102` vs. `AIF-C01` vs. `SAA-C03`

| Feature | **Microsoft `AI-102`** *(Azure AI Engineer Associate)* | **AWS `AIF-C01`** *(AI Practitioner)* | **AWS `SAA-C03`** *(Solutions Architect Associate)* |
| :--- | :--- | :--- | :--- |
| **Level** | **Associate (Pro-Code Builder)** | Foundational (Conceptual) | **Associate (Architecture)** |
| **Cost** | $165 | $100 *(or $50 w/ voucher)* | $150 *(**$75 w/ your CLF voucher**)* |
| **Format & Time** | 40–60 Qs, 100 min, **Open-Book (Microsoft Learn)** | 65 Qs, 90 min, Closed-book | 65 Qs, 130 min, Closed-book |
| **Passing Score** | 700 / 1,000 | 700 / 1,000 | 720 / 1,000 |
| **Coding Required?** | **Yes** — Python or C#/.NET SDK snippets *(your strength!)* | No | No (Architecture scenarios) |
| **Salary / Resume Impact** | **Very High** — directly qualifies you for Azure AI Foundry & Agent Engineer roles | Moderate (good intro, but foundational) | **Very High** — #1 cloud cert on enterprise job boards |
| **Verdict for You** | **Take #2 (Weeks 5–8)** | *Optional / Skip* (SAA-C03 + AI-102 outranks it) | **Take #1 (Weeks 1–4)** using your $75 voucher |

---

## 2. Official 2026 `AI-102` Blueprint (Azure AI Foundry & Agents)

1. **Plan and manage an Azure AI solution (20–25%)**
   - Azure AI Foundry hubs/projects, Private Endpoints, VNET integration, Managed Identities, Entra ID RBAC, Azure Key Vault, Responsible AI & Azure AI Content Safety, cost/monitoring (Azure Monitor). *(Huge overlap with your infra & security background!)*
2. **Implement generative AI solutions (15–20%)**
   - Azure AI Foundry Model Catalog, Azure OpenAI Service, Prompt Flow, **RAG** with Azure AI Search (hybrid vector + keyword), evaluation & prompt shields against jailbreaks/prompt injection.
3. **Implement natural language processing solutions (15–20%)**
   - Azure AI Language (sentiment, PII redaction, NER, CLU), Azure AI Speech (STT/TTS), Azure AI Translator.
4. **Implement knowledge mining & information extraction (15–20%)**
   - Azure AI Search (indexers, skillsets, semantic ranking) & Azure AI Document Intelligence (invoices/forms — Azure's equivalent of AWS Textract).
5. **Implement computer vision solutions (10–15%)**
   - Azure AI Vision (OCR, image analysis, Custom Vision, Video Indexer).
6. **Implement an agentic solution (5–10%)**
   - **Azure AI Foundry Agent Service**, **Semantic Kernel / AutoGen**, tool/function calling, **MCP tool integration**, multi-agent orchestration, and **Copilot Studio** custom connectors.

---

## 3. 8-Week Execution Plan (Dec 2026 – Jan 2027)

### Phase 1: Weeks 1–4 — Lock In AWS `SAA-C03` ($75)
- Follow [saa-c03-4-week-study-plan.md](file:///g:/My%20Drive/Antigravity/Projects/aws/saa-c03-4-week-study-plan.md) + drill [saa-c03-matching-arena.html](file:///g:/My%20Drive/Antigravity/Projects/aws/saa-c03-matching-arena.html) + use your 262-question hub (`start-study-app.bat`).
- **Outcome:** Multi-domain AWS architecture mastery (VPC Endpoints, IAM/SCPs, ALB/NLB, DR, RDS/DynamoDB, Cost Optimization).

### Phase 2: Weeks 5–8 — Earn Microsoft `AI-102` (Azure AI Engineer Associate)
- **Week 5:** Azure AI Foundry architecture, Private Endpoints, Managed Identities, Content Safety, Key Vault (20–25% — fastest win for you).
- **Week 6:** Generative AI, RAG with Azure AI Search, Prompt Flow, Prompt Shields, & **Azure AI Foundry Agent Service + Semantic Kernel** (Python / C#).
- **Week 7:** NLP, Speech, Document Intelligence, & Computer Vision SDK patterns + Microsoft Learn open-book navigation drills.
- **Week 8:** 2–3 timed `AI-102` mock exams → pass `AI-102`.

---

## 4. Flagship Portfolio Build (The $200k+ Differentiator)

Build **one** production-grade, resume-headline project combining your *Aegis-AI* work with Azure AI Foundry:

> **"Zero-Trust Enterprise Infrastructure Agent (Azure AI Foundry + MCP + Private Endpoints)"**
- **Agent Layer:** Azure AI Foundry Agent (or Copilot Studio front-end) orchestrated via Python/C# Semantic Kernel.
- **Tooling Layer:** Scoped **MCP Server** exposing read-only infrastructure diagnostics (Linux/Windows host health, CVE triage from NVD, storage/EBS/SAN alerts) with human-in-the-loop approval before any write/remediation action.
- **Security Layer:** Zero public internet exposure (Private Endpoints + Managed Identity + Entra ID RBAC + Prompt Shield + DNS egress containment + audit logging).
- **Why Hiring Managers Love It:** Proves you aren't a prompt wrapper — you are an **Enterprise Security & Infrastructure Architect** who can put autonomous AI agents safely into regulated production environments.
