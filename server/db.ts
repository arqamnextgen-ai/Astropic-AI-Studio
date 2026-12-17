import fs from 'fs';
import path from 'path';

const DB_DIR = path.resolve(process.cwd(), '.data');
const DB_FILE = path.join(DB_DIR, 'astropic_studio_db.json');

export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  status: 'active' | 'archived';
  config: Record<string, any>;
}

export interface PromptTemplate {
  id: string;
  projectId: string;
  name: string;
  systemPrompt: string;
  userPrompt: string;
  variables: string[];
  version: number;
  history: Array<{ version: number; systemPrompt: string; userPrompt: string; timestamp: string }>;
  createdAt: string;
}

export interface ApiKeyRecord {
  id: string;
  name: string;
  keyMasked: string;
  keyHash: string;
  scopes: string[];
  createdAt: string;
  lastUsedAt: string | null;
  status: 'active' | 'revoked';
  rateLimitPerMinute: number;
}

export interface UsageRecord {
  timestamp: string;
  modelId: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  costUsd: number;
  latencyMs: number;
  endpoint: string;
  apiKeyId?: string;
}

export type PlanId =
  | 'free'
  | 'plus'
  | 'pro'
  | 'ultra'
  | 'ultra_pro'
  | 'enterprise'
  | 'education'
  | 'student'
  | 'developer';

export interface SubscriptionState {
  plan_id: PlanId;
  plan_name: string;
  status: 'active' | 'trialing' | 'canceled' | 'past_due';
  billing_cycle: 'monthly' | 'annual' | 'custom';
  current_period_start: string;
  current_period_end: string;
  cancel_at_period_end: boolean;
  payment_method_last4?: string;
  payment_method_brand?: string;
  student_verification?: {
    verified: boolean;
    student_name: string;
    academic_email: string;
    institution: string;
    verified_at: string;
  };
  usage_meters: {
    monthly_tokens_used: number;
    daily_requests_used: number;
    image_generations_used: number;
    audio_generations_used: number;
    video_minutes_used: number;
    agent_executions_used: number;
    storage_mb_used: number;
    evaluations_run: number;
    last_reset: string;
  };
  // Compatibility fields
  tier: string;
  quotaTokensTotal: number;
  quotaTokensUsed: number;
  billingCycleAnchor: string;
}

export interface InvoiceRecord {
  id: string;
  invoice_number: string;
  date: string;
  plan_id: PlanId;
  plan_name: string;
  amount_paid: number;
  currency: 'USD';
  status: 'paid' | 'draft' | 'refunded';
  billing_cycle: 'monthly' | 'annual';
  payment_intent_id: string;
  pdf_download_url: string;
}

export interface EnquiryRecord {
  id: string;
  type: 'enterprise' | 'education';
  name: string;
  email: string;
  organization: string;
  role: string;
  estimated_seats: number;
  message: string;
  createdAt: string;
  status: 'received' | 'in_review' | 'contacted';
}

export interface StudentVerificationRecord {
  id: string;
  student_name: string;
  academic_email: string;
  institution: string;
  graduation_year: string;
  status: 'approved' | 'rejected' | 'pending';
  submitted_at: string;
  verified_at?: string;
  rejection_reason?: string;
}

export interface DbSchema {
  projects: Project[];
  prompts: PromptTemplate[];
  apiKeys: ApiKeyRecord[];
  usage: UsageRecord[];
  chatbots: any[];
  agentWorkflows: any[];
  datasets: any[];
  evaluations: any[];
  subscription: SubscriptionState;
  invoices: InvoiceRecord[];
  enquiries: EnquiryRecord[];
  student_verifications: StudentVerificationRecord[];
}

const defaultDb: DbSchema = {
  projects: [
    {
      id: 'proj_alpha_01',
      name: 'Ecosystem Intelligence Core',
      description: 'Central multi-agent pipeline for document understanding and automated research summarization.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'active',
      config: {
        defaultModel: 'astropic-origin-ultra',
        temperature: 0.7,
        maxTokens: 4096,
      }
    },
    {
      id: 'proj_beta_02',
      name: 'High-Throughput API Gateway',
      description: 'Real-time classification and response generation running on NOVA Flash.',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      updatedAt: new Date(Date.now() - 3600000).toISOString(),
      status: 'active',
      config: {
        defaultModel: 'astropic-nova-flash',
        temperature: 0.2,
        maxTokens: 2048,
      }
    }
  ],
  prompts: [
    {
      id: 'prompt_01',
      projectId: 'proj_alpha_01',
      name: 'Architectural System Explainer',
      systemPrompt: 'You are an authoritative Principal AI Systems Architect. Deliver concise, rigorously structured explanations using precise technical taxonomy and clean markdown.',
      userPrompt: 'Analyze the architectural considerations and failure modes for implementing {{topic}} in a mission-critical {{environment}} ecosystem.',
      variables: ['topic', 'environment'],
      version: 1,
      history: [
        {
          version: 1,
          systemPrompt: 'You are an authoritative Principal AI Systems Architect. Deliver concise, rigorously structured explanations using precise technical taxonomy and clean markdown.',
          userPrompt: 'Analyze the architectural considerations and failure modes for implementing {{topic}} in a mission-critical {{environment}} ecosystem.',
          timestamp: new Date().toISOString()
        }
      ],
      createdAt: new Date().toISOString()
    }
  ],
  apiKeys: [
    {
      id: 'key_master_default',
      name: 'Default Workspace Live Key',
      keyMasked: 'astropic_live_8f3a...c94b',
      keyHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      scopes: ['models:read', 'chat:write', 'agents:write', 'code:execute', 'datasets:manage', 'evaluations:run', 'admin:*'],
      createdAt: new Date().toISOString(),
      lastUsedAt: new Date().toISOString(),
      status: 'active',
      rateLimitPerMinute: 600
    }
  ],
  usage: [
    {
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      modelId: 'astropic-origin-ultra',
      promptTokens: 420,
      completionTokens: 890,
      totalTokens: 1310,
      costUsd: 0.0146,
      latencyMs: 580,
      endpoint: '/v1/chat/completions'
    },
    {
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      modelId: 'astropic-nova-flash',
      promptTokens: 180,
      completionTokens: 340,
      totalTokens: 520,
      costUsd: 0.0002,
      latencyMs: 142,
      endpoint: '/v1/chat/completions'
    }
  ],
  chatbots: [
    {
      id: 'bot_concierge_01',
      name: 'Astropic Executive Concierge',
      modelId: 'astropic-origin-ultra',
      welcomeMessage: 'Welcome to Astropic AI Studio. How may I assist your engineering workflows today?',
      instructions: 'You are the Astropic Executive Concierge. Guide developers through model selection, prompt design, and agent topology.',
      tools: ['calculator', 'knowledge_search'],
      knowledgeSources: ['Astropic-Architecture.pdf', 'Model-Matrix.json'],
      status: 'published',
      createdAt: new Date().toISOString()
    }
  ],
  agentWorkflows: [
    {
      id: 'wf_researcher_01',
      name: 'Autonomous Research & Code Synthesis Agent',
      description: 'Gathers context, synthesizes code, runs automated tests, and verifies safety criteria.',
      nodes: [
        { id: 'node_1', type: 'Input', title: 'Task Definition', config: { prompt: 'Design an LRU cache with expiration in TypeScript' } },
        { id: 'node_2', type: 'Retrieval', title: 'Fetch Patterns', config: { source: 'Knowledge Base: Algorithms' } },
        { id: 'node_3', type: 'Model', title: 'Synthesize Implementation', config: { modelId: 'astropic-genesis-coder', temperature: 0.3 } },
        { id: 'node_4', type: 'Tool', title: 'Run Sandbox Verification', config: { tool: 'code_runner' } },
        { id: 'node_5', type: 'Verification', title: 'Safety & Memory Gate', config: { maxMemoryMb: 64 } },
        { id: 'node_6', type: 'Output', title: 'Final Artifact Delivery', config: { format: 'markdown_code' } }
      ],
      createdAt: new Date().toISOString()
    }
  ],
  datasets: [
    {
      id: 'ds_support_eval',
      name: 'Enterprise Developer Inquiries v1',
      recordCount: 120,
      sizeBytes: 48200,
      columns: ['query_id', 'user_prompt', 'target_model', 'expected_intent', 'verified_flag'],
      missingValuesDetected: 0,
      duplicatesDetected: 0,
      createdAt: new Date().toISOString()
    }
  ],
  evaluations: [
    {
      id: 'eval_suite_01',
      name: 'Origin Reasoning Benchmark Q3',
      modelId: 'astropic-origin-ultra',
      datasetId: 'ds_support_eval',
      totalCases: 25,
      passedCases: 24,
      accuracyPct: 96.0,
      avgLatencyMs: 512,
      totalCostUsd: 0.184,
      status: 'completed',
      runDate: new Date().toISOString()
    }
  ],
  subscription: {
    plan_id: 'pro',
    plan_name: 'PRO',
    status: 'active',
    billing_cycle: 'monthly',
    current_period_start: new Date(Date.now() - 10 * 86400000).toISOString(),
    current_period_end: new Date(Date.now() + 20 * 86400000).toISOString(),
    cancel_at_period_end: false,
    payment_method_last4: '4242',
    payment_method_brand: 'Visa',
    usage_meters: {
      monthly_tokens_used: 3842100,
      daily_requests_used: 42,
      image_generations_used: 18,
      audio_generations_used: 4,
      video_minutes_used: 2,
      agent_executions_used: 12,
      storage_mb_used: 1420,
      evaluations_run: 3,
      last_reset: new Date(Date.now() - 10 * 86400000).toISOString()
    },
    tier: 'pro',
    quotaTokensTotal: 35000000,
    quotaTokensUsed: 3842100,
    billingCycleAnchor: new Date().toISOString()
  },
  invoices: [
    {
      id: 'inv_sub_init_01',
      invoice_number: 'INV-2026-AST-0104',
      date: new Date(Date.now() - 10 * 86400000).toISOString(),
      plan_id: 'pro',
      plan_name: 'PRO',
      amount_paid: 49.00,
      currency: 'USD',
      status: 'paid',
      billing_cycle: 'monthly',
      payment_intent_id: 'pi_ast_pro_991823a7',
      pdf_download_url: '/api/v1/billing/invoices/inv_sub_init_01/download'
    }
  ],
  enquiries: [],
  student_verifications: []
};

function ensureDbFile(): DbSchema {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultDb, null, 2), 'utf-8');
    return defaultDb;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    let mutated = false;

    // Migrate subscription schema if needed
    if (!parsed.subscription || !parsed.subscription.plan_id) {
      parsed.subscription = defaultDb.subscription;
      mutated = true;
    }
    if (!parsed.invoices) {
      parsed.invoices = defaultDb.invoices;
      mutated = true;
    }
    if (!parsed.enquiries) {
      parsed.enquiries = [];
      mutated = true;
    }
    if (!parsed.student_verifications) {
      parsed.student_verifications = [];
      mutated = true;
    }

    if (mutated) {
      fs.writeFileSync(DB_FILE, JSON.stringify(parsed, null, 2), 'utf-8');
    }
    return parsed;
  } catch {
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultDb, null, 2), 'utf-8');
    return defaultDb;
  }
}

export function getDb(): DbSchema {
  return ensureDbFile();
}

export function saveDb(data: DbSchema): void {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}
