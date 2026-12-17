export type StudioModuleId =
  | 'playground'
  | 'models'
  | 'prompt-lab'
  | 'compare'
  | 'chatbot'
  | 'agents'
  | 'multimodal'
  | 'app-builder'
  | 'code-editor'
  | 'datasets'
  | 'evaluations'
  | 'api-explorer'
  | 'developer-portal'
  | 'deployments'
  | 'documentation'
  | 'pricing'
  | 'settings';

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

export type FeatureStatus = 'Included' | 'Limited' | 'Available as Add-on' | 'Not Included' | 'Contact Sales';

export interface PlanConfig {
  plan_id: PlanId;
  plan_name: string;
  positioning: string;
  badge?: string;
  price_monthly: number;
  price_annual_per_month: number;
  currency: 'USD';
  billing_period: 'monthly' | 'annual' | 'custom';
  cta_text: string;
  cta_action: 'checkout' | 'enterprise_enquiry' | 'education_enquiry' | 'student_verify';
  description: string;
  highlighted_features: string[];
  usage_limits: {
    monthly_tokens: number;
    daily_requests_limit: number;
    concurrency_limit: number;
  };
  project_limits: {
    max_projects: number;
    project_history_days: number;
    version_snapshots_enabled: boolean;
  };
  generation_limits: {
    image_generations_monthly: number;
    audio_generations_monthly: number;
    video_generation_supported: boolean;
    video_minutes_monthly: number;
  };
  agent_limits: {
    workflow_executions_monthly: number;
    custom_tools_enabled: boolean;
    human_in_the_loop_gates: boolean;
  };
  storage_limits: {
    storage_mb: number;
  };
  model_entitlements: string[];
  collaboration_entitlements: {
    team_members_max: number;
    rbac_enabled: boolean;
    shared_workspaces: boolean;
    audit_logs_enabled: boolean;
  };
  support_level: 'Community' | 'Email Standard' | 'Priority Developer' | 'Dedicated 24/7 SLA';
  eligibility_rules: 'open' | 'student_verified' | 'institutional_contract' | 'enterprise_contract';
  availability: 'active' | 'beta' | 'custom';
}

export interface FeatureComparisonRow {
  category: string;
  feature: string;
  description: string;
  statuses: Record<PlanId, FeatureStatus>;
}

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
  tier?: string;
  quotaTokensTotal?: number;
  quotaTokensUsed?: number;
  billingCycleAnchor?: string;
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

export interface Model {
  id: string;
  name: string;
  family: string;
  provider: string;
  modality: string[];
  contextLimit: number;
  maxOutputTokens: number;
  toolUse: boolean;
  streaming: boolean;
  status: 'active' | 'beta' | 'deprecated';
  latencyProfile: string;
  pricingInputPerMillion: number;
  pricingOutputPerMillion: number;
  description: string;
  tags: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  status: 'active' | 'archived';
  config: Record<string, any>;
}

export interface ApiKeyItem {
  id: string;
  name: string;
  keyMasked: string;
  scopes: string[];
  createdAt: string;
  lastUsedAt: string | null;
  status: 'active' | 'revoked';
  rateLimitPerMinute: number;
}

export interface PromptTemplateItem {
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

export interface UsageAnalytics {
  totalRequests: number;
  totalTokens: number;
  totalCostUsd: number;
  avgLatencyMs: number;
  recentRecords: Array<{
    timestamp: string;
    modelId: string;
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
    costUsd: number;
    latencyMs: number;
    endpoint: string;
  }>;
}

export interface SubscriptionInfo {
  tier: 'developer' | 'pro' | 'enterprise';
  status: 'active' | 'trialing';
  quotaTokensTotal: number;
  quotaTokensUsed: number;
  billingCycleAnchor: string;
}
