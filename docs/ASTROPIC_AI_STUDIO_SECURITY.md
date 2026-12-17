# ASTROPIC AI STUDIO — Security Architecture & Threat Model

**Ecosystem:** ASTROPIC
**Security Level:** Enterprise Tier 3  
**Classification:** Security Policy & Safeguards Document  

---

## 1. Security Architecture Principles

ASTROPIC AI STUDIO adheres to the principle of **Defense in Depth**, zero-trust architecture, and strict boundary isolation across all tenant, project, and model execution workflows.

```
+-----------------------------------------------------------------------------------------+
|                                    CLIENT BOUNDARY                                      |
|  - Content Security Policy (CSP)        - Subresource Integrity (SRI)                   |
|  - Redacted Secret Scrubbing            - Session Tokens in HttpOnly / Secure Storage   |
+-----------------------------------------------------------------------------------------+
                                             |
                                TLS 1.3 / mTLS Enforced
                                             v
+-----------------------------------------------------------------------------------------+
|                               API GATEWAY SECURITY PERIMETER                            |
|  - Sliding-Window Rate Limiting         - Cryptographic API Key Verification (SHA-256)   |
|  - IP Quotas & CORS Whitelisting        - Request Size Constraints (10MB payload max)   |
+-----------------------------------------------------------------------------------------+
                                             |
                                             v
+-----------------------------------------------------------------------------------------+
|                             EXECUTION ISOLATION & SANDBOX                               |
|  - Process Boundary & Memory Limits     - Global Object Sanitization (No `process.env`) |
|  - Execution Timeout (Hard 5000ms)      - Safe VM & Isolated V8 Execution Contexts      |
|  - Human Approval Gate for Agents       - Outbound Network Call Whitelisting            |
+-----------------------------------------------------------------------------------------+
```

---

## 2. API Key Management & Secret Sanitization

### 2.1 Cryptographic Storage & Issuance
- Keys are minted with high-entropy random byte generation (32 bytes hex-encoded) prefixed with environment markers:
  - `astropic_live_...` for production
  - `astropic_test_...` for development
- **Plaintext Masking:** The raw API key is returned to the user strictly once in the creation response payload. The client and backend immediately mask the key (e.g., `astropic_live_7a3d...9f1e`).
- **Storage:** Only the SHA-256 digest of the key is stored in the database. When an API request arrives with `Authorization: Bearer <key>`, the gateway computes the SHA-256 hash and executes an indexed lookup.

### 2.2 Scoped Permissions & RBAC
Every key is assigned granular capability scopes:
- `models:read`: Query available model catalog.
- `chat:write`: Execute completions in playground and gateway.
- `agents:write`: Execute agent DAG workflows and tools.
- `code:execute`: Run sandboxed code inside app builder.
- `datasets:manage`: Ingest and split training data.
- `evaluations:run`: Launch batch evaluation suites.
- `admin:*`: Superuser permissions for project settings and billing.

---

## 3. Code Execution Sandboxing

Generated code from the App Builder or Playground runs inside an isolated context:
1. **Host Environment Isolation:** The execution context strips `process.env`, `require('fs')`, `require('child_process')`, and network sockets unless specifically whitelisted.
2. **Resource Constraints:** Max memory capped at 64MB per execution instance.
3. **Execution Timeout:** Hard limit of 5,000ms. Infinite loops or recursive operations are terminated immediately.
4. **Console Redaction:** Sensitive patterns matching tokens, passwords, or private key signatures are automatically redacted before streaming logs to the client.

---

## 4. Agent Tool Permission & Human-in-the-Loop Intercepts

1. **Independent Verification:** The agent engine enforces permissions on tools independent of the model's instructions. A model cannot grant itself elevated permissions.
2. **Approval Gateways:** Workflow nodes marked as `HumanApprovalNode` freeze execution, generating an ephemeral cryptographic approval token. Execution halts until an authorized operator reviews the payload diff and explicitly approves or rejects the step.

---

## 5. Data Privacy & Model Safety

1. **No External Leakage:** User data submitted to ASTROPIC AI STUDIO is processed strictly within configured ecosystem boundaries and is not shared with unvetted third parties.
2. **PII Redaction Heuristics:** Automated pattern matchers flag and scrub credit card numbers, Social Security Numbers, and private credentials in prompt logs.
3. **Audit Trails:** All key generation, deletion, permission elevation, and agent tool executions are permanently recorded with timestamp, IP, and actor metadata.
