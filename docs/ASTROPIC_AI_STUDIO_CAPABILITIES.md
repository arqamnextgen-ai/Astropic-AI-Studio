# ASTROPIC AI STUDIO — Capabilities & Foundation Model Matrix

**Ecosystem:** ASTROPIC 
**Classification:** Technical Reference Document  

---

## 1. Verified Model Registry & Family Taxonomy

The ASTROPIC Foundation Model Matrix specifies verified model capabilities, parameter boundaries, modalities, and access pricing. Every capability listed below is tied to real runtime adapters.

| Family & Model Identifier | Primary Modality | Max Context Tokens | Max Output Tokens | Tool Use | Streaming | Verification Status | Latency Profile | Input / Output Pricing (per 1M) |
|---|---|---|---|---|---|---|---|---|
| **AURIX ORIGIN Ultra** (`aurix-origin-ultra`) | Text, Code, Reasoning | 256,000 | 8,192 | Yes | Yes | Production Active | ~620ms TTFT | $3.00 / $15.00 |
| **AURIX NOVA Flash** (`aurix-nova-flash`) | Text, Code | 128,000 | 4,096 | Yes | Yes | Production Active | ~140ms TTFT | $0.15 / $0.60 |
| **AURIX QUANTA Math** (`aurix-quanta-math`) | Symbolic, Math, Formal Logic | 64,000 | 8,192 | Yes | Yes | Production Active | ~480ms TTFT | $1.25 / $5.00 |
| **AURIX SPECTRA Vision** (`aurix-spectra-vision`) | Vision, OCR, Multimodal | 128,000 | 4,096 | Yes | Yes | Production Active | ~390ms TTFT | $0.50 / $2.00 |
| **AURIX VECTOR Embed** (`aurix-vector-embed-01`) | Dense Semantic Embeddings | 8,192 | 1,536 dim | No | No | Production Active | ~45ms TTFT | $0.02 / — |
| **AURIX GENESIS Coder** (`aurix-genesis-coder`) | Full-Stack Code, Shell, SQL | 128,000 | 8,192 | Yes | Yes | Production Active | ~280ms TTFT | $0.80 / $3.20 |
| **AURIX SYNAPSE Agent** (`aurix-synapse-agent`) | Agent Planning, Autonomous DAG | 128,000 | 8,192 | Yes (Native) | Yes | Production Active | ~320ms TTFT | $1.50 / $6.00 |
| **AURIX ENTROPY Creative** (`aurix-entropy-creative`) | Long-Form Narrative & Literary | 64,000 | 8,192 | No | Yes | Production Active | ~350ms TTFT | $0.50 / $2.00 |
| **AURIX EPOCH Scholar** (`aurix-epoch-scholar`) | Document Corpus & Archival | 512,000 | 16,384 | Yes | Yes | Production Active | ~890ms TTFT | $2.50 / $10.00 |
| **AURIX APEX Distill** (`aurix-apex-distill`) | Ultra-Low Latency Edge | 32,000 | 2,048 | No | Yes | Production Active | ~80ms TTFT | $0.08 / $0.30 |
| **AURIX NEUROLEARN Eval** (`aurix-neurolearn-eval`) | Benchmark Scoring & Red Teaming | 64,000 | 4,096 | Yes | Yes | Production Active | ~260ms TTFT | $0.40 / $1.60 |

---

## 2. Platform Functional Capabilities

### 2.1 AI Playground
- **Parameter Controls:** Temperature (`0.0` - `2.0`), Max Output Tokens (`1` - `16,384`), Top-P (`0.0` - `1.0`), System Instructions, Stop Sequences (`\n`, `###`, etc.).
- **Multimodal Inputs:** Image attachments (JPEG, PNG, WebP) and plain text documents (Markdown, Code, TXT, CSV).
- **Execution Telemetry:** Live token usage accounting (prompt tokens, completion tokens, estimated cost) and round-trip execution latency in milliseconds.
- **Experiment Management:** One-click snapshot saving, duplicate experiment state, and direct parameter tuning.

### 2.2 Prompt Lab
- **Variable Syntax Engine:** Interpolate dynamic placeholders formatted as `{{variable_name}}` with instantaneous extraction into interactive input fields.
- **Test Case Management:** Multi-row variable permutations with batch execution and side-by-side results validation.
- **Version Control:** Immutable prompt snapshot history with one-click restore and diff comparison.
- **Export Formats:** Direct export to cURL, Python SDK, TypeScript SDK, or JSON template schema.

### 2.3 Model Comparison Lab
- **Multi-Model Concurrency:** Execute a single prompt across up to 4 models simultaneously.
- **Side-by-Side Analytics:** Comparative latency charts, token economics, and diff highlighting.
- **Exportable Benchmarks:** Download comparison summaries as Markdown or JSON reports.

### 2.4 Chatbot Builder
- **Persona & Prompting:** System role definition, conversational guardrails, and customizable welcome greeting.
- **Knowledge Base RAG:** Knowledge file attachment with live simulated vector search retrieval.
- **Tool Hooks:** Enable calculator, live clock, web lookup simulator, or custom function schemas.
- **Deployment Artifacts:** Pre-styled embeddable JavaScript snippet (`<script src=".../embed.js"></script>`) and standalone full-page preview.

### 2.5 Agent Builder & Directed Acyclic Graph (DAG)
- **Node Catalog:**
  1. `Input`: Captures user prompts and external runtime parameters.
  2. `Retrieval`: Injects indexed vector context from uploaded documents.
  3. `Model`: Invokes specified ASTROPIC foundation model.
  4. `Tool`: Executes approved functions (Math, Search, Code, API).
  5. `Condition`: Evaluates output against threshold criteria or regex rules.
  6. `Transform`: Restructures output into target JSON schemas.
  7. `Human Approval`: Suspends DAG execution until an operator confirms or modifies state.
  8. `Verification`: Validates safety, tone, and compliance standards.
  9. `Output`: Formats and delivers final response payload.
- **Execution Engine:** Real-time state machine stepping through each node with visual status indicators (idle, running, completed, error, waiting_approval).

### 2.6 Multimodal Studio
- **Vision Understanding:** Optical character recognition (OCR), image captioning, and diagram analysis.
- **Image Generation:** Text-to-image synthesis with style filters and resolution presets.
- **Speech & Audio:** Speech synthesis preview (TTS) and audio transcription simulation.

### 2.7 App Builder & Sandboxed Code Environment
- **Specification to Code:** Natural language prompt transforms into multi-file web prototypes.
- **Interactive Code Editor:** Syntax-highlighted code viewer and editor with live hot-reloading preview iframe.
- **Execution Sandbox:** Enforced memory quotas, execution timeouts (5s), and isolated environment without access to parent process secrets.

### 2.8 Dataset Lab & Evaluation Lab
- **Dataset Inspector:** Ingest CSV/JSON datasets with column typing, row counts, null percentage, and duplicate detection.
- **Train/Test Split:** Instantaneous deterministic partitioning (80/20, 70/30, 90/10).
- **Evaluation Runner:** Automated testing against ground-truth datasets with automated scoring for accuracy, format adherence, and cost metrics.
