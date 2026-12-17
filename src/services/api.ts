import { Model, Project, ApiKeyItem, PromptTemplateItem, UsageAnalytics, SubscriptionInfo } from '../types';

const API_BASE = '/api/v1';

export async function fetchHealth() {
  const res = await fetch(`${API_BASE}/health`);
  return res.json();
}

export async function fetchModels(): Promise<Model[]> {
  const res = await fetch(`${API_BASE}/models`);
  const data = await res.json();
  return data.data || [];
}

export async function executeChatCompletion(payload: {
  model: string;
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>;
  temperature?: number;
  max_tokens?: number;
  top_p?: number;
  stop?: string[];
}) {
  const res = await fetch(`${API_BASE}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to execute completion');
  }
  return res.json();
}

export async function executeCompare(payload: {
  models: string[];
  prompt: string;
  temperature?: number;
  systemPrompt?: string;
}) {
  const res = await fetch(`${API_BASE}/compare/execute`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to execute comparison');
  }
  return res.json();
}

export async function fetchPrompts(): Promise<PromptTemplateItem[]> {
  const res = await fetch(`${API_BASE}/prompts`);
  return res.json();
}

export async function savePrompt(payload: { name: string; systemPrompt: string; userPrompt: string }) {
  const res = await fetch(`${API_BASE}/prompts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function createPromptSnapshot(id: string, payload: { systemPrompt: string; userPrompt: string }) {
  const res = await fetch(`${API_BASE}/prompts/${id}/snapshot`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function executeAgentWorkflow(nodes: any[], input: string, approvedNodeId?: string) {
  const res = await fetch(`${API_BASE}/agents/execute`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nodes, input, approvedNodeId })
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Workflow execution error');
  }
  return res.json();
}

export async function executeCode(payload: { code: string; language: 'javascript' | 'typescript' | 'python' | 'json'; timeoutMs?: number }) {
  const res = await fetch(`${API_BASE}/code/execute`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function processMultimodal(payload: {
  modality: 'vision_ocr' | 'image_gen' | 'audio_transcribe' | 'speech_synth';
  prompt?: string;
  imageFileName?: string;
}) {
  const res = await fetch(`${API_BASE}/multimodal/process`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function analyzeDataset(name: string, content: string, format: 'csv' | 'json') {
  const res = await fetch(`${API_BASE}/datasets/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, content, format })
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to analyze dataset');
  }
  return res.json();
}

export async function fetchDatasets() {
  const res = await fetch(`${API_BASE}/datasets`);
  return res.json();
}

export async function runEvaluation(payload: { suiteName: string; modelId: string; testCases: any[] }) {
  const res = await fetch(`${API_BASE}/evaluations/run`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function fetchEvaluations() {
  const res = await fetch(`${API_BASE}/evaluations`);
  return res.json();
}

export async function fetchProjects(): Promise<Project[]> {
  const res = await fetch(`${API_BASE}/projects`);
  return res.json();
}

export async function createProject(payload: { name: string; description: string; config?: any }): Promise<Project> {
  const res = await fetch(`${API_BASE}/projects`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function fetchApiKeys(): Promise<ApiKeyItem[]> {
  const res = await fetch(`${API_BASE}/api-keys`);
  return res.json();
}

export async function createApiKey(payload: { name: string; env: 'live' | 'test'; scopes: string[] }) {
  const res = await fetch(`${API_BASE}/api-keys`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function revokeApiKey(id: string) {
  const res = await fetch(`${API_BASE}/api-keys/${id}/revoke`, { method: 'POST' });
  return res.json();
}

export async function fetchUsage(): Promise<UsageAnalytics> {
  const res = await fetch(`${API_BASE}/metering/usage`);
  return res.json();
}

export async function fetchSubscription(): Promise<SubscriptionInfo> {
  const res = await fetch(`${API_BASE}/billing/subscription`);
  return res.json();
}

export async function fetchPlans(): Promise<{ plans: any[]; feature_comparison: any[] }> {
  const res = await fetch(`${API_BASE}/plans`);
  return res.json();
}

export async function fetchActiveSubscription(): Promise<{ subscription: any; plan: any; remaining_quotas: any }> {
  const res = await fetch(`${API_BASE}/billing/subscription`);
  return res.json();
}

export async function checkoutPlan(payload: {
  plan_id: string;
  billing_cycle: 'monthly' | 'annual';
  payment_method?: { card_number: string; exp?: string; cvc?: string; name?: string; brand?: string };
}) {
  const res = await fetch(`${API_BASE}/billing/checkout`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || data.error || 'Checkout failed');
  }
  return data;
}

export async function cancelSubscription(cancel_immediately = false) {
  const res = await fetch(`${API_BASE}/billing/subscription/cancel`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cancel_immediately })
  });
  return res.json();
}

export async function submitStudentVerification(payload: {
  student_name: string;
  academic_email: string;
  institution: string;
  graduation_year: string;
}) {
  const res = await fetch(`${API_BASE}/billing/student-verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || data.error || 'Student verification failed');
  }
  return data;
}

export async function submitEnquiry(payload: {
  type: 'enterprise' | 'education';
  name: string;
  email: string;
  organization: string;
  role: string;
  estimated_seats: number;
  message: string;
}) {
  const res = await fetch(`${API_BASE}/billing/enquiry`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || data.error || 'Enquiry submission failed');
  }
  return data;
}

export async function fetchInvoices(): Promise<{ invoices: any[] }> {
  const res = await fetch(`${API_BASE}/billing/invoices`);
  return res.json();
}

export async function upgradeSubscription(tier: 'developer' | 'pro' | 'enterprise'): Promise<SubscriptionInfo> {
  const res = await fetch(`${API_BASE}/billing/subscription/upgrade`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tier })
  });
  return res.json();
}

export async function fetchChatbots() {
  const res = await fetch(`${API_BASE}/chatbots`);
  return res.json();
}

export async function createChatbot(bot: any) {
  const res = await fetch(`${API_BASE}/chatbots`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bot)
  });
  return res.json();
}
