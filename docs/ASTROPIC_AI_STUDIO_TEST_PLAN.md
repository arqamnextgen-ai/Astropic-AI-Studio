# ASTROPIC AI STUDIO — Quality Assurance & Automated Test Plan

**Ecosystem:** ASTROPIC
**Standard:** Enterprise Quality & Reliability Standards  
**Status:** Approved for Execution  

---

## 1. Scope of Testing

The test plan validates all sixteen functional modules of ASTROPIC AI STUDIO, its API Gateway, authentication subsystems, agent runtime, sandboxed code executor, and data persistence layers.

```
+-----------------------------------------------------------------------------------------+
|                               TEST SUITE COMPOSITION                                    |
|  - Unit Tests: Model Router, Parameter Validation, Variable Interpolator, Token Meter   |
|  - Integration Tests: API Gateway Endpoints, DAG Execution Engine, Sandbox Timeout     |
|  - Security Tests: Key Hashing, RBAC Enforcement, Environment Secret Redaction         |
|  - UI/UX & Visual Regression: Glassmorphic Nav, Mobile Drawer, 36px Action Heights      |
+-----------------------------------------------------------------------------------------+
```

---

## 2. Test Matrix & Verification Cases

| Test Suite ID | Subsystem | Test Objective | Pass Criteria |
|---|---|---|---|
| **TST-01** | Architecture & Shell | Verify independent workspace layout, sticky glassmorphic header, and typography hierarchy | Canvas `#fbfbf9`, Midnight `#0f172a`, Bodoni Moda + Tenor Sans, 36px button heights |
| **TST-02** | Responsive Nav | Verify mobile hamburger drawer toggle on viewports < 1024px | Zero horizontal page scroll, drawer slides down with full-width navigation links |
| **TST-03** | Model Explorer | Query registry across all 11 model families | Returns validated metadata, context limits, pricing, and modality tags |
| **TST-04** | AI Playground | Execute prompt with parameters (temperature, max tokens, top-p, system instruction) | Request completes, returns real response, updates token count & latency |
| **TST-05** | Prompt Lab | Variable interpolation (`{{topic}}`, `{{language}}`) and version snapshotting | Variables extract to form inputs; snapshot creates new version without data loss |
| **TST-06** | Model Compare | Simultaneous execution across 2+ models | Both responses render side-by-side with individual latency, token count, and cost |
| **TST-07** | Chatbot Builder | Configure bot persona, greeting, tools, and test live in sandbox | Live chat responds based on instructions; embed script code generates correctly |
| **TST-08** | Agent Builder | Visual DAG execution with Input -> Model -> Tool -> Output | Node state transitions verified; tool returns calculated response; execution logs populated |
| **TST-09** | Multimodal Studio | Vision OCR analysis and multimodal prompt execution | Validates image input, returns structured analysis and extracted text |
| **TST-10** | App Builder & Sandbox | Natural language specification to multi-file prototype & execution | Generates code, runs in sandbox, enforces 5s timeout, outputs console logs |
| **TST-11** | Dataset Lab | Ingest CSV/JSON, inspect nulls, run 80/20 train/test split | Renders data table, identifies duplicate rows, exports split datasets |
| **TST-12** | Evaluation Lab | Run automated benchmark test cases against prompt/model | Calculates accuracy percentage, latency metrics, and format adherence |
| **TST-13** | API Explorer | Test `/v1/chat/completions` with cURL / Python / TS code generators | Code snippets render with current inputs; API call returns status 200 |
| **TST-14** | Developer Portal | Mint API key, mask raw secret, revoke key, track usage metering | Key created with hash; masked prefix shown; token usage increments correctly |
| **TST-15** | Security & Sandbox | Attempt malicious execution accessing host secrets or infinite loop | Sandbox terminates after timeout; `process.env` secrets are inaccessible |
| **TST-16** | Persistence | Save project, reload browser, verify state retention | Project metadata, prompts, and settings persist across session |

---

## 3. Automated Execution Command

Run the automated test runner:
```bash
npm test
```
The test runner executes the comprehensive test suite and outputs structured pass/fail results, latency benchmarks, and code coverage.
