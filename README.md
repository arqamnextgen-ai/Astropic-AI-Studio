# ASTROPIC AI STUDIO

**Unified AI Development Workspace, Model Gateway, and Multi-Agent Studio**

ASTROPIC AI STUDIO is a full-stack AI engineering workspace built with React, TypeScript, Vite, and Express. It provides an integrated environment for model experimentation, prompt engineering, side-by-side model comparison, visual DAG agent orchestration, sandboxed code execution, multimodal perception/synthesis, dataset inspection, automated evaluation, API key management, and subscription metering.

---

## Key Capabilities

### Studio Modules
- **AI Playground** (`src/views/PlaygroundView.tsx`) — Interactive chat and reasoning workbench with temperature, max-token, Top-P, system instruction, stop sequence, multimodal input, and live token/cost telemetry.
- **Model Explorer** (`src/views/ModelExplorerView.tsx`) — Browse the 11 AURIX foundation model architectures across modalities, context windows (up to 512k tokens), tool-use support, and pricing.
- **Prompt Lab** (`src/views/PromptLabView.tsx`) — Dynamic `{{variable}}` template interpolation, immutable version snapshots, and code/SDK export.
- **Model Compare** (`src/views/ModelCompareView.tsx`) — Parallel multi-model prompt execution with comparative latency and token economics.
- **Chatbot Builder** (`src/views/ChatbotBuilderView.tsx`) — Configure conversational personas, knowledge attachments, tool hooks, and embeddable snippets.
- **Agent Builder (DAG)** (`src/views/AgentBuilderView.tsx`) — Visual and programmatic Directed Acyclic Graph workflow engine (`Input`, `Retrieval`, `Model`, `Tool`, `Condition`, `Transform`, `HumanApproval`, `Verification`, `Output`) with pause/resume operator approval gates.
- **Multimodal Studio** (`src/views/MultimodalStudioView.tsx`) — Vision OCR & understanding, vector image generation, and speech/audio processing.
- **App Builder & Code Editor** (`src/views/AppBuilderView.tsx`, `src/views/CodeEditorView.tsx`) — Natural-language prototyping and isolated JavaScript execution sandbox with strict timeout enforcement and stripped host secrets.
- **Dataset Lab** (`src/views/DatasetLabView.tsx`) — CSV/JSON ingestion, schema analysis, duplicate detection, and deterministic train/test splitting.
- **Evaluation Lab** (`src/views/EvaluationLabView.tsx`) — Quantitative benchmark runner scoring accuracy, keyword coverage, and cost metrics.
- **API Explorer & Developer Portal** (`src/views/ApiExplorerView.tsx`, `src/views/DeveloperPortalView.tsx`) — Interactive endpoint explorer, scoped API key generation (`astropic_live_` / `astropic_test_`) with SHA-256 hashing, and usage metering.
- **Pricing, Billing & Deployments** (`src/views/PricingView.tsx`, `src/views/DeploymentsView.tsx`, `src/views/DocumentationView.tsx`, `src/views/SettingsView.tsx`) — 9-tier subscription & entitlement matrix (`Free`, `Plus`, `Pro`, `Ultra`, `Ultra Pro`, `Enterprise`, `Education`, `Student`, `Developer`), student `.edu` verification, invoice ledger, and deployment configuration.

---

## Architecture

```
+-------------------------------------------------------------------------+
|                       ASTROPIC AI STUDIO CLIENT                         |
|   React 18 + TypeScript + Vite (Port 3000, proxies /api -> Port 3001)   |
+-------------------------------------------------------------------------+
                                    |
                               HTTP / REST
                                    v
+-------------------------------------------------------------------------+
|                  ASTROPIC API GATEWAY (Express, Port 3001)              |
|  Auth & SHA-256 Key Middleware  |  Rate Limiter  |  Plan Entitlements   |
+-------------------------------------------------------------------------+
          |                         |                         |
          v                         v                         v
+-------------------+   +-----------------------+   +---------------------+
| Model & Prompt    |   | Agent DAG & Code      |   | JSON Persistence    |
| Router & Compare  |   | Execution Sandbox     |   | (.data/ local DB)   |
+-------------------+   +-----------------------+   +---------------------+
```

### Foundation Model Registry (`server/models.ts`)
| Model ID | Name | Family | Context Limit | Max Output |
|---|---|---|---|---|
| `aurix-origin-ultra` | AURIX ORIGIN Ultra | ORIGIN | 256,000 | 8,192 |
| `aurix-nova-flash` | AURIX NOVA Flash | NOVA | 128,000 | 4,096 |
| `aurix-quanta-math` | AURIX QUANTA Math | QUANTA | 64,000 | 8,192 |
| `aurix-spectra-vision` | AURIX SPECTRA Vision | SPECTRA | 128,000 | 4,096 |
| `aurix-vector-embed-01` | AURIX VECTOR Embed | VECTOR | 8,192 | 1,536 |
| `aurix-genesis-coder` | AURIX GENESIS Coder | GENESIS | 128,000 | 8,192 |
| `aurix-synapse-agent` | AURIX SYNAPSE Agent | SYNAPSE | 128,000 | 8,192 |
| `aurix-entropy-creative` | AURIX ENTROPY Creative | ENTROPY | 64,000 | 8,192 |
| `aurix-epoch-scholar` | AURIX EPOCH Scholar | EPOCH | 512,000 | 16,384 |
| `aurix-apex-distill` | AURIX APEX Distill | APEX | 32,000 | 2,048 |
| `aurix-neurolearn-eval` | AURIX NEUROLEARN Eval | NEUROLEARN | 64,000 | 4,096 |

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 6, Lucide React
- **Backend:** Node.js (v20+), Express 4, CORS, `tsx`
- **Persistence:** Local file-backed JSON database initialized automatically in `.data/astropic_studio_db.json`
- **Testing:** Custom TypeScript test runner (`tests/run-tests.ts`)

---

## Getting Started

### Prerequisites
- Node.js 20+
- npm

### Installation
```bash
git clone https://github.com/arqamnextgen-ai/Astropic-AI-Studio.git
cd Astropic-AI-Studio
npm install
```

### Environment Variables
Create a local `.env` file if you need to override defaults (`.env` files are excluded via `.gitignore`):
```env
PORT=3001
```

### Running in Development
Starts both the Express API server (`http://localhost:3001`) and Vite dev server (`http://localhost:3000`):
```bash
npm run dev
```

Or run them separately:
```bash
npm run dev:server
npm run dev:client
```

### Production Build
```bash
npm run build
npm run preview
```

### Running Tests
Runs all 15 test suites (49 assertions) covering model registry, inference routing, agent DAG human-approval gates, sandbox security/timeouts, multimodal processing, dataset splitting, evaluation scoring, API keys, and billing/entitlements:
```bash
npm test
```

---

## API Endpoints (`/api/v1`)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/health` | Subsystem health & uptime check |
| `GET` | `/api/v1/models` | List all registered foundation models |
| `POST` | `/api/v1/chat/completions` | Execute chat completion with plan entitlement & quota checks |
| `POST` | `/api/v1/compare/execute` | Run a prompt across multiple models in parallel |
| `GET` / `POST` | `/api/v1/prompts`, `/api/v1/prompts/:id/snapshot` | Manage prompts and immutable version snapshots |
| `POST` | `/api/v1/agents/execute` | Execute an agent DAG workflow (supports human approval resume) |
| `POST` | `/api/v1/code/execute` | Run code inside the timeout-enforced sandbox |
| `POST` | `/api/v1/multimodal/process` | Process vision OCR, image generation, or audio tasks |
| `GET` / `POST` | `/api/v1/datasets`, `/api/v1/datasets/analyze` | Ingest and analyze CSV/JSON datasets |
| `GET` / `POST` | `/api/v1/evaluations`, `/api/v1/evaluations/run` | Run and list model evaluation suites |
| `GET` / `POST` | `/api/v1/projects` | List and create studio projects |
| `GET` / `POST` | `/api/v1/api-keys`, `/api/v1/api-keys/:id/revoke` | Generate, list, and revoke scoped API keys |
| `GET` | `/api/v1/metering/usage` | Retrieve token, cost, and latency analytics |
| `GET` / `POST` | `/api/v1/plans`, `/api/v1/billing/*` | Plans, subscriptions, checkout, student verification, enquiries, and invoices |
| `GET` / `POST` | `/api/v1/chatbots` | List and save chatbot configurations |

---

## Project Structure

```
Astropic-AI-Studio/
├── docs/                   # Architecture, capabilities, roadmap, security, and test plan docs
├── server/                 # Express API gateway, model router, agent DAG engine, sandbox, plans, DB
├── src/
│   ├── components/         # Header, sidebars, auth modal, landing page, user menu
│   ├── services/           # Frontend API client
│   ├── types/              # TypeScript interfaces for modules, models, plans, and auth
│   └── views/              # 17 Studio workspace views
├── tests/                  # Automated test suite and live API test script
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Documentation

Additional technical documents are available in [`docs/`](./docs):
- [`ASTROPIC_AI_STUDIO_ARCHITECTURE.md`](./docs/ASTROPIC_AI_STUDIO_ARCHITECTURE.md)
- [`ASTROPIC_AI_STUDIO_CAPABILITIES.md`](./docs/ASTROPIC_AI_STUDIO_CAPABILITIES.md)
- [`ASTROPIC_AI_STUDIO_SECURITY.md`](./docs/ASTROPIC_AI_STUDIO_SECURITY.md)
- [`ASTROPIC_AI_STUDIO_ROADMAP.md`](./docs/ASTROPIC_AI_STUDIO_ROADMAP.md)
- [`ASTROPIC_AI_STUDIO_TEST_PLAN.md`](./docs/ASTROPIC_AI_STUDIO_TEST_PLAN.md)
