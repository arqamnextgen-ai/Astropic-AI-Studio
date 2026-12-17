# ASTROPIC AI STUDIO — System Architecture & Technical Specifications

**Ecosystem:** ASTROPIC
**Product:** ASTROPIC AI STUDIO  
**Status:** Architecture Specification v1.0.0  
**Classification:** Enterprise Engineering Document

---

## 1. Executive Architectural Overview

ASTROPIC AI STUDIO is an independent, enterprise-grade developer platform and unified AI development workspace. It delivers an end-to-end environment for experimenting with foundational and fine-tuned models, crafting prompt pipelines, orchestrating multi-agent systems, experimenting with multimodal artifacts, training/validating datasets, running continuous evaluations, managing API gateways, and deploying production-ready AI applications.

The platform follows an **Editorial Luxury** aesthetic paired with high-performance systems engineering:
- **Canvas:** Soft warm ivory / alabaster (`#fbfbf9`)
- **Typography:** Oxford midnight navy (`#0f172a`) with Bodoni Moda headlines and Tenor Sans / Inter body hierarchy
- **Hairlines & Dividers:** Silk neutral hairlines (`rgba(15, 23, 42, 0.07)`)
- **Accents:** Harvard crimson prestige accents (`#8b0000`) for primary emphasis and refined quantum azure accents (`#0284c7`) dedicated to developer tags, code elements, and API telemetry.

```
+----------------------------------------------------------------------------------------------------+
|                                    ASTROPIC AI STUDIO CLIENT                                       |
|  [Header & Nav] [Hero Editorial] [Studio Workspace Shell] [Left Navigation] [Output & Preview]    |
+----------------------------------------------------------------------------------------------------+
                                                |
                                   HTTP / REST / WebSockets / SSE
                                                v
+----------------------------------------------------------------------------------------------------+
|                                ASTROPIC API GATEWAY & ROUTER LAYER                                 |
|  - Auth & JWT Middleware      - Rate Limiter & Token Meter   - Security Scrubber & Redactor        |
|  - API Key Scoper & Quotas    - Request Routing Engine       - Telemetry & Audit Logger            |
+----------------------------------------------------------------------------------------------------+
                                                |
        +---------------------------------------+---------------------------------------+
        v                                       v                                       v
+-----------------------+       +-------------------------------+       +-----------------------+
|    CORE CONTROLLERS   |       |       AGENT & CODE RUNTIME    |       |  STORAGE & PERSISTENCE|
| - Model Registry Svc  |       | - Directed Graph Execution    |       | - Project Store       |
| - Prompt Lab Svc      |       | - Sandboxed Tool Runner       |       | - Datasets Store      |
| - Model Compare Svc   |       | - Human-in-the-Loop Intercept |       | - Evaluation Store    |
| - Chatbot Builder Svc |       | - Safe App Prototype Runner   |       | - API Key & Usage DB  |
| - Multimodal Engine   |       | - ASTROPIC Code Sandbox       |       | - Subscription Ledger |
+-----------------------+       +-------------------------------+       +-----------------------+
                                                |
                                                v
+----------------------------------------------------------------------------------------------------+
|                                MODEL PROVIDER & ROUTING ADAPTERS                                   |
|   ASTROPIC Foundation Families: ORIGIN, NOVA, QUANTA, SPECTRA, VECTOR, GENESIS,                    |
|   SYNAPSE, ENTROPY, EPOCH, APEX, NEUROLEARN + External Model Provider Adapters                     |
+----------------------------------------------------------------------------------------------------+
```

---

## 2. Core Architectural Subsystems

### 2.1 Independent Frontend Layer
- **Tech Stack:** React 18+ with TypeScript, Vite build pipeline, and custom Vanilla CSS design tokens.
- **Visual Design System:** Astropic Editorial Luxury (`#fbfbf9` canvas, `#0f172a` midnight text, `#8b0000` crimson, `#0284c7` quantum azure).
- **Sticky Glassmorphic Header:** Standardized 36px actions, gradient monogram, desktop baseline alignment, accessible full-width slide-down drawer menu on viewports < 1024px.
- **Dedicated Studio Workspace:** Left sidebar with 16 functional modules, responsive main workspace, tabbed control bars, parameter tuning sliders, real-time response telemetry panels.

### 2.2 Independent Backend & API Gateway
- **Tech Stack:** Express / Node.js runtime with asynchronous streaming (Server-Sent Events) and structured JSON endpoints.
- **API Endpoints:**
  - `GET /api/v1/health` - Health check & subsystem status
  - `GET /api/v1/models` - Dynamic model registry with modality, context limits, and pricing
  - `POST /api/v1/chat/completions` - Unified streaming chat & reasoning gateway
  - `POST /api/v1/prompts/execute` - Variable interpolation & prompt template execution
  - `POST /api/v1/compare/execute` - Parallel multi-model comparative execution
  - `POST /api/v1/agents/execute` - Visual DAG workflow execution engine
  - `POST /api/v1/code/execute` - Sandboxed, isolated JavaScript/Python runtime with timeout protection
  - `POST /api/v1/multimodal/process` - Vision analysis, OCR extraction, audio/speech processing
  - `GET/POST /api/v1/projects` - Full CRUD project management and version snapshots
  - `GET/POST /api/v1/api-keys` - Scoped API key generation, revocation, and hashing
  - `GET /api/v1/metering/usage` - Real-time token analytics, request metrics, and cost tracking
  - `GET/POST /api/v1/billing/subscription` - Tier management and quota limits

### 2.3 Model Registry & Family Taxonomy
ASTROPIC AI STUDIO organizes models into curated operational families:
1. **ORIGIN:** High-context flagship reasoning and multi-turn architectural synthesis.
2. **NOVA:** High-throughput low-latency inference for real-time web applications.
3. **QUANTA:** Scientific, algorithmic, and mathematical formal verification.
4. **SPECTRA:** Vision, image generation, OCR, and multimodal document understanding.
5. **VECTOR:** High-dimensional semantic embeddings, vector search, and dense retrieval.
6. **GENESIS:** Autonomous multi-step code generation and full application synthesis.
7. **SYNAPSE:** Directed agentic planning, autonomous tool-use, and external API calling.
8. **ENTROPY:** Creative, unstructured, and exploratory text generation.
9. **EPOCH:** Historical temporal analysis, multi-document summarization, and long-horizon memory.
10. **APEX:** Low-latency distilled edge inference with deterministic responses.
11. **NEUROLEARN:** Specialized evaluation, feedback aggregation, and synthetic data curation.

### 2.4 Agent Execution Engine & Directed Acyclic Graph (DAG)
The Agent Builder features a visual and programmatically verifiable execution engine with node types:
- `InputNode`: Entry parameters and user prompt injection.
- `RetrievalNode`: Context injection from loaded project knowledge bases.
- `ModelNode`: Inference invocation with dynamic temperature and system instructions.
- `ToolNode`: Authorized sandboxed tool execution (e.g., calculator, weather, web search simulator, code runner).
- `ConditionNode`: Branching logic evaluation based on output schemas or confidence thresholds.
- `TransformNode`: Structured JSON re-formatting, regex parsing, and key extraction.
- `HumanApprovalNode`: Intercept token requiring explicit operator sign-off before proceeding.
- `VerificationNode`: Policy validation against safety and accuracy heuristics.
- `OutputNode`: Final payload delivery to client or webhook.

### 2.5 Sandboxed Code Execution & App Builder
- Safe execution environment enforcing timeout limits (default 5,000ms), memory constraints, and blocked access to node process environment secrets (`process.env.API_SECRET_KEY`).
- App prototyping engine generates file trees, component code, dependency manifests (`package.json`), and provides live in-iframe execution previews.

### 2.6 Security, Audit, and API Key Scoping
- API keys utilize high-entropy prefixing: `astropic_live_` and `astropic_test_`.
- Plaintext keys are shown strictly once upon generation; only SHA-256 hashes and masked prefixes (`astropic_live_...4f8a`) are persisted.
- Role-Based Access Control (RBAC): Developer, Auditor, Administrator.
- Rate limiting: Sliding-window rate limiter per IP / API key.
