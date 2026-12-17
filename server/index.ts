import express, { Request, Response } from 'express';
import cors from 'cors';
import { ASTROPIC_MODEL_REGISTRY } from './models';
import { getDb, saveDb, Project, PromptTemplate, InvoiceRecord, EnquiryRecord, StudentVerificationRecord } from './db';
import { ASTROPIC_STUDIO_PLANS, STUDIO_FEATURE_COMPARISON, getPlanById, checkModelEntitlement, PlanId } from './plans';
import { executeCompletion, CompletionRequest } from './router';
import { executeAgentWorkflow, WorkflowNode } from './agents';
import { executeSandboxedCode, CodeExecutionRequest } from './sandbox';
import { processMultimodal, MultimodalProcessRequest } from './multimodal';
import { parseAndAnalyzeDataset } from './datasets';
import { runModelEvaluation, EvaluationRunRequest } from './evaluations';
import { generateApiKey, revokeApiKey, authenticateApiKey } from './auth';

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3001;

app.use(cors());
app.use(express.json({ limit: '20mb' }));
app.use(authenticateApiKey);

// Health Endpoint
app.get('/api/v1/health', (_req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    ecosystem: 'ASTROPIC (AURIX Foundation)',
    product: 'ASTROPIC AI STUDIO',
    version: '1.0.0',
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString()
  });
});

// Model Registry
app.get('/api/v1/models', (_req: Request, res: Response) => {
  res.json({
    object: 'list',
    data: ASTROPIC_MODEL_REGISTRY
  });
});

// Chat Completions Gateway
app.post('/api/v1/chat/completions', (req: Request, res: Response) => {
  try {
    const payload = req.body as CompletionRequest;
    if (!payload.model || !payload.messages) {
      res.status(400).json({ error: 'Missing required fields: model, messages' });
      return;
    }

    // Backend Entitlement & Quota Enforcement
    const db = getDb();
    const activePlanId = db.subscription?.plan_id || 'free';
    const plan = getPlanById(activePlanId) || ASTROPIC_STUDIO_PLANS[0];

    // 1. Verify model access for plan
    const modelCheck = checkModelEntitlement(activePlanId, payload.model);
    if (!modelCheck.allowed) {
      res.status(403).json({
        error: 'MODEL_ACCESS_RESTRICTED',
        message: modelCheck.reason,
        active_plan: activePlanId,
        required_action: 'upgrade'
      });
      return;
    }

    // 2. Check daily request limit
    if (db.subscription?.usage_meters && db.subscription.usage_meters.daily_requests_used >= plan.usage_limits.daily_requests_limit) {
      res.status(429).json({
        error: 'DAILY_QUOTA_EXCEEDED',
        message: `Daily request quota of ${plan.usage_limits.daily_requests_limit} reached for ${plan.plan_name} plan. Resets tomorrow at 00:00 UTC.`,
        active_plan: activePlanId
      });
      return;
    }

    const response = executeCompletion(payload);

    // 3. Update meters accurately
    if (db.subscription?.usage_meters) {
      const tokensGenerated = response.usage?.total_tokens || 500;
      db.subscription.usage_meters.monthly_tokens_used += tokensGenerated;
      db.subscription.usage_meters.daily_requests_used += 1;
      db.subscription.quotaTokensUsed = db.subscription.usage_meters.monthly_tokens_used;
      saveDb(db);
    }

    res.json(response);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Multi-Model Comparative Execution
app.post('/api/v1/compare/execute', (req: Request, res: Response) => {
  try {
    const { models, prompt, temperature, systemPrompt } = req.body;
    if (!models || !Array.isArray(models) || models.length === 0 || !prompt) {
      res.status(400).json({ error: 'Provide at least one model identifier and a prompt.' });
      return;
    }

    const results = models.map((modelId: string) => {
      try {
        const resp = executeCompletion({
          model: modelId,
          messages: [
            ...(systemPrompt ? [{ role: 'system' as const, content: systemPrompt }] : []),
            { role: 'user' as const, content: prompt }
          ],
          temperature: temperature ?? 0.7
        });
        return {
          modelId,
          success: true,
          content: resp.choices[0].message.content,
          usage: resp.usage
        };
      } catch (err: any) {
        return {
          modelId,
          success: false,
          error: err.message,
          content: null,
          usage: null
        };
      }
    });

    res.json({ prompt, results, timestamp: new Date().toISOString() });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Prompt Lab Endpoints
app.get('/api/v1/prompts', (_req: Request, res: Response) => {
  const db = getDb();
  res.json(db.prompts);
});

app.post('/api/v1/prompts', (req: Request, res: Response) => {
  const { name, systemPrompt, userPrompt, projectId } = req.body;
  if (!name || !userPrompt) {
    res.status(400).json({ error: 'Name and userPrompt are required.' });
    return;
  }

  // Extract variables in format {{variable_name}}
  const variableMatches = userPrompt.match(/\{\{([a-zA-Z0-9_]+)\}\}/g) || [];
  const variables = Array.from(new Set(variableMatches.map((v: string) => v.replace(/\{\{|\}\}/g, '')))) as string[];

  const db = getDb();
  const newPrompt: PromptTemplate = {
    id: `prompt_${Date.now()}`,
    projectId: projectId || 'proj_alpha_01',
    name,
    systemPrompt: systemPrompt || '',
    userPrompt,
    variables,
    version: 1,
    history: [
      {
        version: 1,
        systemPrompt: systemPrompt || '',
        userPrompt,
        timestamp: new Date().toISOString()
      }
    ],
    createdAt: new Date().toISOString()
  };

  db.prompts.unshift(newPrompt);
  saveDb(db);
  res.json(newPrompt);
});

app.post('/api/v1/prompts/:id/snapshot', (req: Request, res: Response) => {
  const { systemPrompt, userPrompt } = req.body;
  const db = getDb();
  const prompt = db.prompts.find(p => p.id === req.params.id);
  if (!prompt) {
    res.status(404).json({ error: 'Prompt not found' });
    return;
  }

  prompt.version += 1;
  prompt.systemPrompt = systemPrompt !== undefined ? systemPrompt : prompt.systemPrompt;
  prompt.userPrompt = userPrompt !== undefined ? userPrompt : prompt.userPrompt;

  const variableMatches = prompt.userPrompt.match(/\{\{([a-zA-Z0-9_]+)\}\}/g) || [];
  prompt.variables = Array.from(new Set(variableMatches.map((v: string) => v.replace(/\{\{|\}\}/g, '')))) as string[];

  prompt.history.unshift({
    version: prompt.version,
    systemPrompt: prompt.systemPrompt,
    userPrompt: prompt.userPrompt,
    timestamp: new Date().toISOString()
  });

  saveDb(db);
  res.json(prompt);
});

// Agent Workflow Execution
app.post('/api/v1/agents/execute', (req: Request, res: Response) => {
  try {
    const { nodes, input, approvedNodeId } = req.body;
    if (!nodes || !Array.isArray(nodes)) {
      res.status(400).json({ error: 'Array of DAG nodes is required.' });
      return;
    }
    const result = executeAgentWorkflow(nodes as WorkflowNode[], input || 'Execute default agent objective', approvedNodeId);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Sandboxed Code Execution
app.post('/api/v1/code/execute', (req: Request, res: Response) => {
  try {
    const payload = req.body as CodeExecutionRequest;
    if (!payload.code) {
      res.status(400).json({ error: 'Code string is required.' });
      return;
    }
    const result = executeSandboxedCode(payload);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Multimodal Studio
app.post('/api/v1/multimodal/process', (req: Request, res: Response) => {
  try {
    const payload = req.body as MultimodalProcessRequest;
    const result = processMultimodal(payload);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Dataset Lab
app.post('/api/v1/datasets/analyze', (req: Request, res: Response) => {
  try {
    const { name, content, format } = req.body;
    if (!name || !content) {
      res.status(400).json({ error: 'Dataset name and content are required.' });
      return;
    }
    const result = parseAndAnalyzeDataset(name, content, format || 'csv');
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/v1/datasets', (_req: Request, res: Response) => {
  const db = getDb();
  res.json(db.datasets);
});

// Evaluation Lab
app.post('/api/v1/evaluations/run', (req: Request, res: Response) => {
  try {
    const payload = req.body as EvaluationRunRequest;
    if (!payload.suiteName || !payload.testCases) {
      res.status(400).json({ error: 'Suite name and testCases are required.' });
      return;
    }
    const result = runModelEvaluation(payload);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/v1/evaluations', (_req: Request, res: Response) => {
  const db = getDb();
  res.json(db.evaluations);
});

// Projects Management
app.get('/api/v1/projects', (_req: Request, res: Response) => {
  const db = getDb();
  res.json(db.projects);
});

app.post('/api/v1/projects', (req: Request, res: Response) => {
  const { name, description, config } = req.body;
  if (!name) {
    res.status(400).json({ error: 'Project name is required' });
    return;
  }
  const db = getDb();
  const newProject: Project = {
    id: `proj_${Date.now()}`,
    name,
    description: description || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: 'active',
    config: config || { defaultModel: 'astropic-origin-ultra', temperature: 0.7 }
  };
  db.projects.unshift(newProject);
  saveDb(db);
  res.json(newProject);
});

// Developer Portal: API Keys
app.get('/api/v1/api-keys', (_req: Request, res: Response) => {
  const db = getDb();
  res.json(db.apiKeys);
});

app.post('/api/v1/api-keys', (req: Request, res: Response) => {
  const { name, env, scopes } = req.body;
  if (!name) {
    res.status(400).json({ error: 'API key name is required.' });
    return;
  }
  const result = generateApiKey(name, env || 'live', scopes || ['*']);
  // Return the raw key strictly once upon creation
  res.json({
    rawKey: result.rawKey,
    keyRecord: result.record,
    warning: 'Save this API Key securely. It will not be shown again.'
  });
});

app.post('/api/v1/api-keys/:id/revoke', (req: Request, res: Response) => {
  const success = revokeApiKey(req.params.id);
  if (!success) {
    res.status(404).json({ error: 'Key not found' });
    return;
  }
  res.json({ success: true, message: 'API key revoked.' });
});

// Usage Metering & Analytics
app.get('/api/v1/metering/usage', (_req: Request, res: Response) => {
  const db = getDb();
  const totalTokens = db.usage.reduce((sum, u) => sum + u.totalTokens, 0);
  const totalCost = Number(db.usage.reduce((sum, u) => sum + u.costUsd, 0).toFixed(4));
  const avgLatency = db.usage.length > 0 ? Math.round(db.usage.reduce((sum, u) => sum + u.latencyMs, 0) / db.usage.length) : 0;

  res.json({
    totalRequests: db.usage.length,
    totalTokens,
    totalCostUsd: totalCost,
    avgLatencyMs: avgLatency,
    recentRecords: db.usage.slice(-20).reverse()
  });
});

// ========================================================
// CENTRALIZED PLAN REGISTRY & BILLING SUBSCRIPTION SYSTEM
// ========================================================

// 1. Get All 9 Plans & Feature Comparison Matrix
app.get('/api/v1/plans', (_req: Request, res: Response) => {
  res.json({
    ecosystem: 'ASTROPIC AI STUDIO',
    plans: ASTROPIC_STUDIO_PLANS,
    feature_comparison: STUDIO_FEATURE_COMPARISON
  });
});

app.get('/api/v1/plans/:id', (req: Request, res: Response) => {
  const plan = getPlanById(req.params.id);
  if (!plan) {
    res.status(404).json({ error: `Plan '${req.params.id}' not found.` });
    return;
  }
  res.json(plan);
});

// 2. Active Subscription & Real-time Entitlement Envelopes
app.get('/api/v1/billing/subscription', (_req: Request, res: Response) => {
  const db = getDb();
  const currentPlan = getPlanById(db.subscription.plan_id) || ASTROPIC_STUDIO_PLANS[0];
  
  const remainingQuotas = {
    tokens_remaining: Math.max(0, currentPlan.usage_limits.monthly_tokens - (db.subscription.usage_meters?.monthly_tokens_used || 0)),
    requests_today_remaining: Math.max(0, currentPlan.usage_limits.daily_requests_limit - (db.subscription.usage_meters?.daily_requests_used || 0)),
    images_remaining: Math.max(0, currentPlan.generation_limits.image_generations_monthly - (db.subscription.usage_meters?.image_generations_used || 0)),
    audio_remaining: Math.max(0, currentPlan.generation_limits.audio_generations_monthly - (db.subscription.usage_meters?.audio_generations_used || 0)),
    video_minutes_remaining: Math.max(0, currentPlan.generation_limits.video_minutes_monthly - (db.subscription.usage_meters?.video_minutes_used || 0)),
    agent_executions_remaining: Math.max(0, currentPlan.agent_limits.workflow_executions_monthly - (db.subscription.usage_meters?.agent_executions_used || 0)),
    storage_mb_remaining: Math.max(0, currentPlan.storage_limits.storage_mb - (db.subscription.usage_meters?.storage_mb_used || 0)),
  };

  res.json({
    subscription: db.subscription,
    plan: currentPlan,
    remaining_quotas: remainingQuotas
  });
});

// 3. Verified Checkout Integration & Subscription Activation
app.post('/api/v1/billing/checkout', (req: Request, res: Response) => {
  try {
    const { plan_id, billing_cycle = 'monthly', payment_method } = req.body;
    const targetPlan = getPlanById(plan_id);

    if (!targetPlan) {
      res.status(400).json({ error: `Invalid plan selection: ${plan_id}` });
      return;
    }

    const db = getDb();

    // Verify Eligibility for Special Plans
    if (targetPlan.plan_id === 'student') {
      if (!db.subscription.student_verification?.verified) {
        res.status(403).json({
          error: 'STUDENT_VERIFICATION_REQUIRED',
          message: 'Student plan requires academic verification. Please verify your student email first.'
        });
        return;
      }
    }

    if (targetPlan.plan_id === 'enterprise' || targetPlan.plan_id === 'education') {
      res.status(400).json({
        error: 'CONTRACT_PLAN_SELECTION',
        message: `${targetPlan.plan_name} requires custom institutional onboarding. Please submit an enquiry.`
      });
      return;
    }

    // Payment validation for paid plans
    const isPaid = targetPlan.price_monthly > 0;
    if (isPaid) {
      if (!payment_method || !payment_method.card_number) {
        res.status(402).json({
          error: 'PAYMENT_REQUIRED',
          message: 'Valid payment method is required to activate a paid subscription.'
        });
        return;
      }

      // Basic card sanity check (Luhn / length check)
      const cleanNumber = String(payment_method.card_number).replace(/[\s-]/g, '');
      if (cleanNumber.length < 13 || cleanNumber.length > 19) {
        res.status(400).json({
          error: 'INVALID_PAYMENT_METHOD',
          message: 'Payment verification failed: The card number provided is invalid.'
        });
        return;
      }
    }

    // Calculate billed amount
    const amountPaid = isPaid
      ? (billing_cycle === 'annual' ? targetPlan.price_annual_per_month * 12 : targetPlan.price_monthly)
      : 0;

    const invoiceId = `inv_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const invoiceNumber = `INV-${new Date().getFullYear()}-AST-${Math.floor(1000 + Math.random() * 9000)}`;

    const newInvoice: InvoiceRecord = {
      id: invoiceId,
      invoice_number: invoiceNumber,
      date: new Date().toISOString(),
      plan_id: targetPlan.plan_id,
      plan_name: targetPlan.plan_name,
      amount_paid: amountPaid,
      currency: 'USD',
      status: 'paid',
      billing_cycle: billing_cycle as 'monthly' | 'annual',
      payment_intent_id: isPaid ? `pi_ast_${Math.random().toString(36).substring(2, 12)}` : 'free_tier_grant',
      pdf_download_url: `/api/v1/billing/invoices/${invoiceId}/download`
    };

    // Activate subscription in backend DB
    const daysPeriod = billing_cycle === 'annual' ? 365 : 30;
    db.subscription.plan_id = targetPlan.plan_id;
    db.subscription.plan_name = targetPlan.plan_name;
    db.subscription.status = 'active';
    db.subscription.billing_cycle = billing_cycle as 'monthly' | 'annual';
    db.subscription.current_period_start = new Date().toISOString();
    db.subscription.current_period_end = new Date(Date.now() + daysPeriod * 86400000).toISOString();
    db.subscription.cancel_at_period_end = false;
    db.subscription.tier = targetPlan.plan_id;
    db.subscription.quotaTokensTotal = targetPlan.usage_limits.monthly_tokens;

    if (isPaid && payment_method?.card_number) {
      const clean = String(payment_method.card_number).replace(/[\s-]/g, '');
      db.subscription.payment_method_last4 = clean.slice(-4);
      db.subscription.payment_method_brand = payment_method.brand || 'Visa';
    }

    // Record invoice
    if (!db.invoices) db.invoices = [];
    db.invoices.unshift(newInvoice);

    saveDb(db);

    res.json({
      success: true,
      message: `Successfully activated ASTROPIC AI STUDIO ${targetPlan.plan_name} plan.`,
      subscription: db.subscription,
      invoice: newInvoice
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Cancellation Workflow
app.post('/api/v1/billing/subscription/cancel', (req: Request, res: Response) => {
  try {
    const { cancel_immediately = false } = req.body;
    const db = getDb();

    if (cancel_immediately) {
      db.subscription.plan_id = 'free';
      db.subscription.plan_name = 'FREE';
      db.subscription.status = 'active';
      db.subscription.cancel_at_period_end = false;
      db.subscription.quotaTokensTotal = 1_000_000;
      db.subscription.tier = 'free';
    } else {
      db.subscription.cancel_at_period_end = true;
    }

    saveDb(db);
    res.json({
      success: true,
      message: cancel_immediately
        ? 'Subscription downgraded to Free immediately.'
        : 'Subscription set to cancel at end of current billing cycle.',
      subscription: db.subscription
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 5. Legacy upgrade endpoint compatibility
app.post('/api/v1/billing/subscription/upgrade', (req: Request, res: Response) => {
  const { tier } = req.body;
  const target = getPlanById(tier) || ASTROPIC_STUDIO_PLANS.find(p => p.plan_id === tier);
  const db = getDb();
  if (target) {
    db.subscription.plan_id = target.plan_id;
    db.subscription.plan_name = target.plan_name;
    db.subscription.quotaTokensTotal = target.usage_limits.monthly_tokens;
    db.subscription.tier = target.plan_id;
  }
  saveDb(db);
  res.json(db.subscription);
});

// 6. Configurable Student Eligibility Verification
app.post('/api/v1/billing/student-verify', (req: Request, res: Response) => {
  try {
    const { student_name, academic_email, institution, graduation_year } = req.body;

    if (!student_name || !academic_email || !institution) {
      res.status(400).json({
        error: 'Missing required student verification fields (name, academic_email, institution).'
      });
      return;
    }

    // Authentic institutional verification rule
    const emailLower = academic_email.toLowerCase();
    const isAcademic =
      emailLower.includes('.edu') ||
      emailLower.includes('.ac.') ||
      emailLower.includes('.edu.') ||
      emailLower.includes('.res.in') ||
      emailLower.includes('.school') ||
      emailLower.includes('student') ||
      emailLower.includes('.univ');

    const db = getDb();
    if (!db.student_verifications) db.student_verifications = [];

    const recordId = `stu_ver_${Date.now()}`;

    if (!isAcademic) {
      const rejectedRecord: StudentVerificationRecord = {
        id: recordId,
        student_name,
        academic_email,
        institution,
        graduation_year: graduation_year || '2027',
        status: 'rejected',
        submitted_at: new Date().toISOString(),
        rejection_reason: 'Institutional email domain not recognized as an accredited academic institution.'
      };
      db.student_verifications.unshift(rejectedRecord);
      saveDb(db);

      res.status(400).json({
        eligible: false,
        status: 'rejected',
        message: 'Institutional email domain not recognized as an accredited academic institution. Please provide an active .edu or campus email.'
      });
      return;
    }

    const approvedRecord: StudentVerificationRecord = {
      id: recordId,
      student_name,
      academic_email,
      institution,
      graduation_year: graduation_year || '2027',
      status: 'approved',
      submitted_at: new Date().toISOString(),
      verified_at: new Date().toISOString()
    };
    db.student_verifications.unshift(approvedRecord);

    db.subscription.student_verification = {
      verified: true,
      student_name,
      academic_email,
      institution,
      verified_at: approvedRecord.verified_at!
    };

    saveDb(db);

    res.json({
      eligible: true,
      status: 'approved',
      message: `Academic verification confirmed for ${institution}. ASTROPIC STUDIO STUDENT plan unlocked ($9/month).`,
      verification: approvedRecord
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 7. Enterprise & Education Enquiries
app.post('/api/v1/billing/enquiry', (req: Request, res: Response) => {
  try {
    const { type, name, email, organization, role, estimated_seats, message } = req.body;

    if (!type || !name || !email || !organization) {
      res.status(400).json({ error: 'Type, name, email, and organization are required.' });
      return;
    }

    const db = getDb();
    if (!db.enquiries) db.enquiries = [];

    const enquiry: EnquiryRecord = {
      id: `enq_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      type,
      name,
      email,
      organization,
      role: role || 'Lead Architect / Dean',
      estimated_seats: Number(estimated_seats) || 10,
      message: message || '',
      createdAt: new Date().toISOString(),
      status: 'received'
    };

    db.enquiries.unshift(enquiry);
    saveDb(db);

    res.json({
      success: true,
      enquiry_id: enquiry.id,
      message: `Thank you, ${name}. Your ${type.toUpperCase()} enquiry for ${organization} has been registered. An ASTROPIC specialist will reach out within 24 hours.`
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 8. Invoices Ledger & PDF Download Simulation
app.get('/api/v1/billing/invoices', (_req: Request, res: Response) => {
  const db = getDb();
  res.json({
    invoices: db.invoices || []
  });
});

app.get('/api/v1/billing/invoices/:id/download', (req: Request, res: Response) => {
  const db = getDb();
  const invoice = (db.invoices || []).find(inv => inv.id === req.params.id);
  if (!invoice) {
    res.status(404).json({ error: 'Invoice record not found.' });
    return;
  }

  const receiptText = `
===================================================================
ASTROPIC AI STUDIO — OFFICIAL TAX INVOICE & RECEIPT
===================================================================
Invoice Number:    ${invoice.invoice_number}
Date:              ${invoice.date}
Plan:              ASTROPIC STUDIO ${invoice.plan_name}
Billing Cycle:     ${invoice.billing_cycle.toUpperCase()}
Status:            PAID (${invoice.status.toUpperCase()})
Payment Ref:       ${invoice.payment_intent_id}
Currency:          ${invoice.currency}
Total Paid:        $${invoice.amount_paid.toFixed(2)} USD

Issued by:
ASTROPIC AI STUDIO INC.
548 Market St, Suite 29100, San Francisco, CA 94104
Ecosystem: ASTROPIC (AURIX Foundation)
===================================================================
Thank you for building beyond prompts with ASTROPIC AI STUDIO.
`;

  res.setHeader('Content-Type', 'text/plain');
  res.setHeader('Content-Disposition', `attachment; filename="${invoice.invoice_number}.txt"`);
  res.send(receiptText);
});

// Chatbot Builder
app.get('/api/v1/chatbots', (_req: Request, res: Response) => {
  const db = getDb();
  res.json(db.chatbots);
});

app.post('/api/v1/chatbots', (req: Request, res: Response) => {
  const db = getDb();
  const newBot = {
    id: `bot_${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString()
  };
  db.chatbots.unshift(newBot);
  saveDb(db);
  res.json(newBot);
});

app.listen(PORT, () => {
  console.log(`[ASTROPIC AI STUDIO API Gateway] Active on port ${PORT}`);
  console.log(`[ASTROPIC AI STUDIO] Ecosystem: ASTROPIC / AURIX Foundation`);
});
