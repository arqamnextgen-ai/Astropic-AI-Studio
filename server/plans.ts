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
  
  // Hard Usage Limits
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

export const ASTROPIC_STUDIO_PLANS: PlanConfig[] = [
  {
    plan_id: 'free',
    plan_name: 'FREE',
    positioning: 'Explore ASTROPIC AI Studio and start creating.',
    price_monthly: 0,
    price_annual_per_month: 0,
    currency: 'USD',
    billing_period: 'monthly',
    cta_text: 'Start Free',
    cta_action: 'checkout',
    description: 'Basic AI creation workspace for experimentation and learning.',
    highlighted_features: [
      'Basic AI workspace and playground',
      'Eligible access to AURIX NOVA Flash & QUANTA',
      'Limited chat and prompt experimentation',
      'Up to 3 active projects',
      '10 image generations per month',
      'Basic document uploads and coding assistance',
      '5 workflow executions per month',
      'Standard queue priority',
      'Community and self-service help'
    ],
    usage_limits: {
      monthly_tokens: 1_000_000,
      daily_requests_limit: 100,
      concurrency_limit: 1
    },
    project_limits: {
      max_projects: 3,
      project_history_days: 7,
      version_snapshots_enabled: false
    },
    generation_limits: {
      image_generations_monthly: 10,
      audio_generations_monthly: 2,
      video_generation_supported: false,
      video_minutes_monthly: 0
    },
    agent_limits: {
      workflow_executions_monthly: 5,
      custom_tools_enabled: false,
      human_in_the_loop_gates: false
    },
    storage_limits: {
      storage_mb: 250
    },
    model_entitlements: ['aurix-nova-flash', 'aurix-quanta-math', 'aurix-apex-distill'],
    collaboration_entitlements: {
      team_members_max: 1,
      rbac_enabled: false,
      shared_workspaces: false,
      audit_logs_enabled: false
    },
    support_level: 'Community',
    eligibility_rules: 'open',
    availability: 'active'
  },
  {
    plan_id: 'plus',
    plan_name: 'PLUS',
    positioning: 'More creative capacity for everyday projects.',
    price_monthly: 19,
    price_annual_per_month: 15,
    currency: 'USD',
    billing_period: 'monthly',
    cta_text: 'Choose Plus',
    cta_action: 'checkout',
    description: 'Higher capacity and expanded model access for regular creators.',
    highlighted_features: [
      'Higher usage allowances than Free',
      'Expanded model access across 6 architectures',
      'Up to 15 active projects',
      '100 image generations per month',
      'Additional document processing allowance',
      'Expanded coding and debugging assistance',
      '50 workflow executions per month',
      '30-day project history retention',
      'Additional export capabilities'
    ],
    usage_limits: {
      monthly_tokens: 10_000_000,
      daily_requests_limit: 500,
      concurrency_limit: 2
    },
    project_limits: {
      max_projects: 15,
      project_history_days: 30,
      version_snapshots_enabled: true
    },
    generation_limits: {
      image_generations_monthly: 100,
      audio_generations_monthly: 25,
      video_generation_supported: false,
      video_minutes_monthly: 0
    },
    agent_limits: {
      workflow_executions_monthly: 50,
      custom_tools_enabled: true,
      human_in_the_loop_gates: true
    },
    storage_limits: {
      storage_mb: 2000
    },
    model_entitlements: [
      'aurix-nova-flash',
      'aurix-quanta-math',
      'aurix-spectra-vision',
      'aurix-vector-embed-01',
      'aurix-entropy-creative',
      'aurix-apex-distill'
    ],
    collaboration_entitlements: {
      team_members_max: 1,
      rbac_enabled: false,
      shared_workspaces: false,
      audit_logs_enabled: false
    },
    support_level: 'Email Standard',
    eligibility_rules: 'open',
    availability: 'active'
  },
  {
    plan_id: 'pro',
    plan_name: 'PRO',
    badge: 'POPULAR FOR BUILDERS',
    positioning: 'Advanced tools for developers and creators.',
    price_monthly: 49,
    price_annual_per_month: 39,
    currency: 'USD',
    billing_period: 'monthly',
    cta_text: 'Choose Pro',
    cta_action: 'checkout',
    description: 'Comprehensive development suite with full agent and multimodal tooling.',
    highlighted_features: [
      'High configured quotas for intensive development',
      'Full access to AURIX ORIGIN Ultra, GENESIS Coder, & SPECTRA',
      'Advanced coding and debugging workflows',
      'Up to 50 active projects with version snapshots',
      '250 agent workflow executions per month',
      'Multimodal creation (300 images & audio synthesis)',
      'Video generation allowance where configured',
      'Evaluation & testing lab tools',
      'Deployment previews and sandboxed execution'
    ],
    usage_limits: {
      monthly_tokens: 35_000_000,
      daily_requests_limit: 2000,
      concurrency_limit: 4
    },
    project_limits: {
      max_projects: 50,
      project_history_days: 90,
      version_snapshots_enabled: true
    },
    generation_limits: {
      image_generations_monthly: 300,
      audio_generations_monthly: 100,
      video_generation_supported: true,
      video_minutes_monthly: 10
    },
    agent_limits: {
      workflow_executions_monthly: 250,
      custom_tools_enabled: true,
      human_in_the_loop_gates: true
    },
    storage_limits: {
      storage_mb: 10000
    },
    model_entitlements: [
      'aurix-origin-ultra',
      'aurix-nova-flash',
      'aurix-quanta-math',
      'aurix-spectra-vision',
      'aurix-vector-embed-01',
      'aurix-genesis-coder',
      'aurix-entropy-creative',
      'aurix-apex-distill'
    ],
    collaboration_entitlements: {
      team_members_max: 3,
      rbac_enabled: false,
      shared_workspaces: true,
      audit_logs_enabled: false
    },
    support_level: 'Priority Developer',
    eligibility_rules: 'open',
    availability: 'active'
  },
  {
    plan_id: 'ultra',
    plan_name: 'ULTRA',
    positioning: 'More power for intensive AI creation.',
    price_monthly: 99,
    price_annual_per_month: 79,
    currency: 'USD',
    billing_period: 'monthly',
    cta_text: 'Choose Ultra',
    cta_action: 'checkout',
    description: 'High-throughput concurrency and massive context limits for power users.',
    highlighted_features: [
      'Higher configured quotas than Pro',
      'Expanded access to advanced models (SYNAPSE & EPOCH Scholar)',
      'Up to 150 projects and 50GB storage',
      '800 image generations & 200 audio generations',
      '1,000 agent workflow executions per month',
      'High concurrency (8 concurrent jobs)',
      'Extensive evaluation benchmarks',
      'Priority queue processing',
      'Expanded deployment and test sandboxes'
    ],
    usage_limits: {
      monthly_tokens: 80_000_000,
      daily_requests_limit: 5000,
      concurrency_limit: 8
    },
    project_limits: {
      max_projects: 150,
      project_history_days: 180,
      version_snapshots_enabled: true
    },
    generation_limits: {
      image_generations_monthly: 800,
      audio_generations_monthly: 200,
      video_generation_supported: true,
      video_minutes_monthly: 30
    },
    agent_limits: {
      workflow_executions_monthly: 1000,
      custom_tools_enabled: true,
      human_in_the_loop_gates: true
    },
    storage_limits: {
      storage_mb: 50000
    },
    model_entitlements: [
      'aurix-origin-ultra',
      'aurix-nova-flash',
      'aurix-quanta-math',
      'aurix-spectra-vision',
      'aurix-vector-embed-01',
      'aurix-genesis-coder',
      'aurix-synapse-agent',
      'aurix-entropy-creative',
      'aurix-epoch-scholar',
      'aurix-apex-distill',
      'aurix-neurolearn-eval'
    ],
    collaboration_entitlements: {
      team_members_max: 5,
      rbac_enabled: true,
      shared_workspaces: true,
      audit_logs_enabled: true
    },
    support_level: 'Priority Developer',
    eligibility_rules: 'open',
    availability: 'active'
  },
  {
    plan_id: 'ultra_pro',
    plan_name: 'ULTRA PRO',
    badge: 'MAXIMUM CAPACITY',
    positioning: 'Maximum configured capacity for advanced creation.',
    price_monthly: 199,
    price_annual_per_month: 159,
    currency: 'USD',
    billing_period: 'monthly',
    cta_text: 'Choose Ultra Pro',
    cta_action: 'checkout',
    description: 'Unrivaled throughput, earliest previews of AURIX 4 Argon, and priority dispatch.',
    highlighted_features: [
      'Maximum configured capacity across all features',
      'Earliest preview access to AURIX 4 Argon flagship',
      'Unlimited projects and 150GB storage',
      '2,500 image generations & 500 audio creations',
      '3,000 agent workflow executions per month',
      '16 concurrent execution streams',
      'Advanced application-building workflows',
      'Advanced team collaboration and export',
      'Priority 24/7 engineering support'
    ],
    usage_limits: {
      monthly_tokens: 200_000_000,
      daily_requests_limit: 12000,
      concurrency_limit: 16
    },
    project_limits: {
      max_projects: 99999,
      project_history_days: 365,
      version_snapshots_enabled: true
    },
    generation_limits: {
      image_generations_monthly: 2500,
      audio_generations_monthly: 500,
      video_generation_supported: true,
      video_minutes_monthly: 60
    },
    agent_limits: {
      workflow_executions_monthly: 3000,
      custom_tools_enabled: true,
      human_in_the_loop_gates: true
    },
    storage_limits: {
      storage_mb: 150000
    },
    model_entitlements: [
      'aurix-origin-ultra',
      'aurix-nova-flash',
      'aurix-quanta-math',
      'aurix-spectra-vision',
      'aurix-vector-embed-01',
      'aurix-genesis-coder',
      'aurix-synapse-agent',
      'aurix-entropy-creative',
      'aurix-epoch-scholar',
      'aurix-apex-distill',
      'aurix-neurolearn-eval'
    ],
    collaboration_entitlements: {
      team_members_max: 10,
      rbac_enabled: true,
      shared_workspaces: true,
      audit_logs_enabled: true
    },
    support_level: 'Dedicated 24/7 SLA',
    eligibility_rules: 'open',
    availability: 'active'
  },
  {
    plan_id: 'enterprise',
    plan_name: 'ENTERPRISE',
    positioning: 'Governed AI creation for organizations.',
    price_monthly: 499, // Base draft starting point
    price_annual_per_month: 399,
    currency: 'USD',
    billing_period: 'custom',
    cta_text: 'Contact Enterprise Sales',
    cta_action: 'enterprise_enquiry',
    description: 'Complete security governance, SSO/SAML, centralized billing, and custom SLAs.',
    highlighted_features: [
      'Team and organization workspaces with RBAC',
      'Administrative controls and centralized consolidated billing',
      'Configurable usage policies and audit log compliance',
      'Custom tokens and custom quota envelopes',
      'SSO/SAML & Enterprise Authentication integration',
      'Private deployment options where supported',
      'Organization-specific onboarding and security review',
      'Contract-based support and dedicated account team'
    ],
    usage_limits: {
      monthly_tokens: 500_000_000,
      daily_requests_limit: 50000,
      concurrency_limit: 32
    },
    project_limits: {
      max_projects: 99999,
      project_history_days: 730,
      version_snapshots_enabled: true
    },
    generation_limits: {
      image_generations_monthly: 10000,
      audio_generations_monthly: 2000,
      video_generation_supported: true,
      video_minutes_monthly: 240
    },
    agent_limits: {
      workflow_executions_monthly: 10000,
      custom_tools_enabled: true,
      human_in_the_loop_gates: true
    },
    storage_limits: {
      storage_mb: 500000
    },
    model_entitlements: [
      'aurix-origin-ultra',
      'aurix-nova-flash',
      'aurix-quanta-math',
      'aurix-spectra-vision',
      'aurix-vector-embed-01',
      'aurix-genesis-coder',
      'aurix-synapse-agent',
      'aurix-entropy-creative',
      'aurix-epoch-scholar',
      'aurix-apex-distill',
      'aurix-neurolearn-eval'
    ],
    collaboration_entitlements: {
      team_members_max: 100,
      rbac_enabled: true,
      shared_workspaces: true,
      audit_logs_enabled: true
    },
    support_level: 'Dedicated 24/7 SLA',
    eligibility_rules: 'enterprise_contract',
    availability: 'custom'
  },
  {
    plan_id: 'education',
    plan_name: 'EDUCATION',
    positioning: 'AI creation and experimentation for academic institutions.',
    price_monthly: 120, // Base department license draft
    price_annual_per_month: 99,
    currency: 'USD',
    billing_period: 'custom',
    cta_text: 'Explore Education',
    cta_action: 'education_enquiry',
    description: 'Institution-wide AI creation, faculty governance, and student lab management.',
    highlighted_features: [
      'Institution-managed workspaces for colleges and schools',
      'Faculty and department quota management',
      'Coding and development assistance for coursework',
      'Educational AI experimentation and research workflows',
      'Document and research literature synthesis',
      'Centralized academic billing (PO / invoice)',
      'Institutional onboarding and dedicated support'
    ],
    usage_limits: {
      monthly_tokens: 150_000_000,
      daily_requests_limit: 10000,
      concurrency_limit: 16
    },
    project_limits: {
      max_projects: 500,
      project_history_days: 180,
      version_snapshots_enabled: true
    },
    generation_limits: {
      image_generations_monthly: 1000,
      audio_generations_monthly: 200,
      video_generation_supported: true,
      video_minutes_monthly: 30
    },
    agent_limits: {
      workflow_executions_monthly: 1500,
      custom_tools_enabled: true,
      human_in_the_loop_gates: true
    },
    storage_limits: {
      storage_mb: 100000
    },
    model_entitlements: [
      'aurix-origin-ultra',
      'aurix-nova-flash',
      'aurix-quanta-math',
      'aurix-spectra-vision',
      'aurix-vector-embed-01',
      'aurix-genesis-coder',
      'aurix-epoch-scholar'
    ],
    collaboration_entitlements: {
      team_members_max: 50,
      rbac_enabled: true,
      shared_workspaces: true,
      audit_logs_enabled: true
    },
    support_level: 'Priority Developer',
    eligibility_rules: 'institutional_contract',
    availability: 'custom'
  },
  {
    plan_id: 'student',
    plan_name: 'STUDENT',
    badge: 'ACADEMIC PRICING',
    positioning: 'Build, learn, and experiment with AI.',
    price_monthly: 9,
    price_annual_per_month: 7,
    currency: 'USD',
    billing_period: 'monthly',
    cta_text: 'Get Student Access',
    cta_action: 'student_verify',
    description: 'Subsidized workspace for accredited students and individual learners.',
    highlighted_features: [
      'Student-friendly AI workspace and study assistant',
      'Programming, debugging, and coursework development',
      'Exam and concept synthesis with AURIX QUANTA',
      'Up to 20 student projects with cloud storage',
      '50 image generations for presentations',
      'Portfolio project export workflows',
      'Configurable .edu academic verification'
    ],
    usage_limits: {
      monthly_tokens: 8_000_000,
      daily_requests_limit: 400,
      concurrency_limit: 2
    },
    project_limits: {
      max_projects: 20,
      project_history_days: 60,
      version_snapshots_enabled: true
    },
    generation_limits: {
      image_generations_monthly: 50,
      audio_generations_monthly: 10,
      video_generation_supported: false,
      video_minutes_monthly: 0
    },
    agent_limits: {
      workflow_executions_monthly: 40,
      custom_tools_enabled: true,
      human_in_the_loop_gates: false
    },
    storage_limits: {
      storage_mb: 2500
    },
    model_entitlements: [
      'aurix-nova-flash',
      'aurix-quanta-math',
      'aurix-spectra-vision',
      'aurix-genesis-coder',
      'aurix-apex-distill'
    ],
    collaboration_entitlements: {
      team_members_max: 1,
      rbac_enabled: false,
      shared_workspaces: false,
      audit_logs_enabled: false
    },
    support_level: 'Email Standard',
    eligibility_rules: 'student_verified',
    availability: 'active'
  },
  {
    plan_id: 'developer',
    plan_name: 'DEVELOPER',
    positioning: 'Prototype and test AI-powered applications.',
    price_monthly: 29,
    price_annual_per_month: 24,
    currency: 'USD',
    billing_period: 'monthly',
    cta_text: 'Start Building',
    cta_action: 'checkout',
    description: 'Engineered specifically for independent software developers and API prototypers.',
    highlighted_features: [
      'Developer workspace and App Builder prototyping',
      'Unlimited prompt experiments and structured output testing',
      'Model playground access across all 11 AURIX models',
      'Up to 35 projects with git-compatible bundle exports',
      '150 agent workflow DAG executions per month',
      'Sandboxed JavaScript & Python runtime execution',
      'Deployment previews and cloud configuration export',
      'ASTROPIC API integration tools (separate API consumption charges)'
    ],
    usage_limits: {
      monthly_tokens: 25_000_000,
      daily_requests_limit: 1500,
      concurrency_limit: 4
    },
    project_limits: {
      max_projects: 35,
      project_history_days: 90,
      version_snapshots_enabled: true
    },
    generation_limits: {
      image_generations_monthly: 150,
      audio_generations_monthly: 50,
      video_generation_supported: false,
      video_minutes_monthly: 0
    },
    agent_limits: {
      workflow_executions_monthly: 150,
      custom_tools_enabled: true,
      human_in_the_loop_gates: true
    },
    storage_limits: {
      storage_mb: 8000
    },
    model_entitlements: [
      'aurix-origin-ultra',
      'aurix-nova-flash',
      'aurix-quanta-math',
      'aurix-spectra-vision',
      'aurix-vector-embed-01',
      'aurix-genesis-coder',
      'aurix-synapse-agent',
      'aurix-entropy-creative',
      'aurix-epoch-scholar',
      'aurix-apex-distill',
      'aurix-neurolearn-eval'
    ],
    collaboration_entitlements: {
      team_members_max: 2,
      rbac_enabled: false,
      shared_workspaces: true,
      audit_logs_enabled: false
    },
    support_level: 'Priority Developer',
    eligibility_rules: 'open',
    availability: 'active'
  }
];

export interface FeatureComparisonRow {
  category: string;
  feature: string;
  description: string;
  statuses: Record<PlanId, FeatureStatus>;
}

export const STUDIO_FEATURE_COMPARISON: FeatureComparisonRow[] = [
  {
    category: 'Core AI & Models',
    feature: 'AI Chat',
    description: 'Interactive conversational chat with context windowing',
    statuses: {
      free: 'Included',
      plus: 'Included',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Included',
      student: 'Included',
      developer: 'Included'
    }
  },
  {
    category: 'Core AI & Models',
    feature: 'Model Experimentation',
    description: 'Testing models across AURIX foundation families',
    statuses: {
      free: 'Limited',
      plus: 'Included',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Included',
      student: 'Limited',
      developer: 'Included'
    }
  },
  {
    category: 'Core AI & Models',
    feature: 'Prompt Testing',
    description: 'Variable interpolation, test cases, and snapshot rollback',
    statuses: {
      free: 'Limited',
      plus: 'Included',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Included',
      student: 'Included',
      developer: 'Included'
    }
  },
  {
    category: 'Development & Prototyping',
    feature: 'Coding Assistance',
    description: 'Code synthesis, explanation, and error diagnosis',
    statuses: {
      free: 'Limited',
      plus: 'Included',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Included',
      student: 'Included',
      developer: 'Included'
    }
  },
  {
    category: 'Development & Prototyping',
    feature: 'Debugging',
    description: 'Stack trace inspection and automated patch generation',
    statuses: {
      free: 'Limited',
      plus: 'Included',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Included',
      student: 'Included',
      developer: 'Included'
    }
  },
  {
    category: 'Development & Prototyping',
    feature: 'Project Limits',
    description: 'Maximum persistent projects stored in workspace',
    statuses: {
      free: 'Limited',
      plus: 'Included',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Included',
      student: 'Limited',
      developer: 'Included'
    }
  },
  {
    category: 'Multimodal Capabilities',
    feature: 'Image Generation',
    description: 'Text-to-Image vector and raster generation via SPECTRA',
    statuses: {
      free: 'Limited',
      plus: 'Included',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Included',
      student: 'Limited',
      developer: 'Included'
    }
  },
  {
    category: 'Multimodal Capabilities',
    feature: 'Video Generation',
    description: 'Generative video sequences and transitions where configured',
    statuses: {
      free: 'Not Included',
      plus: 'Not Included',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Available as Add-on',
      student: 'Not Included',
      developer: 'Available as Add-on'
    }
  },
  {
    category: 'Multimodal Capabilities',
    feature: 'Audio Generation',
    description: 'Speech synthesis TTS and audio transcription',
    statuses: {
      free: 'Limited',
      plus: 'Included',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Included',
      student: 'Limited',
      developer: 'Included'
    }
  },
  {
    category: 'Multimodal Capabilities',
    feature: 'Transcription',
    description: 'Spoken audio transcription and speaker recognition',
    statuses: {
      free: 'Limited',
      plus: 'Included',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Included',
      student: 'Included',
      developer: 'Included'
    }
  },
  {
    category: 'Data & Documents',
    feature: 'Document Processing',
    description: 'Optical OCR extraction and document reasoning',
    statuses: {
      free: 'Limited',
      plus: 'Included',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Included',
      student: 'Included',
      developer: 'Included'
    }
  },
  {
    category: 'Data & Documents',
    feature: 'Data Analysis',
    description: 'Dataset Lab schema checking, duplicate inspection, and splits',
    statuses: {
      free: 'Limited',
      plus: 'Included',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Included',
      student: 'Included',
      developer: 'Included'
    }
  },
  {
    category: 'Agents & Workflows',
    feature: 'Agent Creation',
    description: 'Directed Acyclic Graph (DAG) visual builder',
    statuses: {
      free: 'Limited',
      plus: 'Included',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Included',
      student: 'Limited',
      developer: 'Included'
    }
  },
  {
    category: 'Agents & Workflows',
    feature: 'Workflow Executions',
    description: 'Automated runtime executions of multi-node agent graphs',
    statuses: {
      free: 'Limited',
      plus: 'Included',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Included',
      student: 'Limited',
      developer: 'Included'
    }
  },
  {
    category: 'Testing & Infrastructure',
    feature: 'Evaluation Tools',
    description: 'Automated benchmark scoring, latency and cost metrics',
    statuses: {
      free: 'Not Included',
      plus: 'Available as Add-on',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Included',
      student: 'Not Included',
      developer: 'Included'
    }
  },
  {
    category: 'Testing & Infrastructure',
    feature: 'Deployment Previews',
    description: 'In-browser interactive sandboxes with live hot-reloads',
    statuses: {
      free: 'Not Included',
      plus: 'Available as Add-on',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Included',
      student: 'Limited',
      developer: 'Included'
    }
  },
  {
    category: 'Collaboration & Governance',
    feature: 'Collaboration',
    description: 'Multi-seat shared project workspaces and role management',
    statuses: {
      free: 'Not Included',
      plus: 'Not Included',
      pro: 'Limited',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Included',
      student: 'Not Included',
      developer: 'Limited'
    }
  },
  {
    category: 'Collaboration & Governance',
    feature: 'Project History',
    description: 'Long-term revision retention and undo checkpoints',
    statuses: {
      free: 'Limited',
      plus: 'Included',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Included',
      student: 'Limited',
      developer: 'Included'
    }
  },
  {
    category: 'Collaboration & Governance',
    feature: 'Storage',
    description: 'Persistent cloud artifact and dataset storage quota',
    statuses: {
      free: 'Limited',
      plus: 'Included',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Included',
      student: 'Limited',
      developer: 'Included'
    }
  },
  {
    category: 'Exports & Integration',
    feature: 'Export Capabilities',
    description: 'Export as zip bundle, Dockerfile, or npm package',
    statuses: {
      free: 'Limited',
      plus: 'Included',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Included',
      student: 'Included',
      developer: 'Included'
    }
  },
  {
    category: 'Exports & Integration',
    feature: 'API Integration Tools',
    description: 'API key management, SDK generator, and cURL explorer',
    statuses: {
      free: 'Limited',
      plus: 'Included',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Included',
      education: 'Included',
      student: 'Limited',
      developer: 'Included'
    }
  },
  {
    category: 'Support & Administration',
    feature: 'Support',
    description: 'Customer success and engineering escalation channels',
    statuses: {
      free: 'Limited',
      plus: 'Included',
      pro: 'Included',
      ultra: 'Included',
      ultra_pro: 'Included',
      enterprise: 'Contact Sales',
      education: 'Included',
      student: 'Limited',
      developer: 'Included'
    }
  },
  {
    category: 'Support & Administration',
    feature: 'Team Administration',
    description: 'SSO, SAML, team audit logs, and member management',
    statuses: {
      free: 'Not Included',
      plus: 'Not Included',
      pro: 'Not Included',
      ultra: 'Limited',
      ultra_pro: 'Limited',
      enterprise: 'Included',
      education: 'Included',
      student: 'Not Included',
      developer: 'Not Included'
    }
  },
  {
    category: 'Support & Administration',
    feature: 'Institutional Features',
    description: 'Campus-wide licensing, department pools, and research POs',
    statuses: {
      free: 'Not Included',
      plus: 'Not Included',
      pro: 'Not Included',
      ultra: 'Not Included',
      ultra_pro: 'Not Included',
      enterprise: 'Contact Sales',
      education: 'Included',
      student: 'Not Included',
      developer: 'Not Included'
    }
  }
];

export function getPlanById(planId: string): PlanConfig | undefined {
  return ASTROPIC_STUDIO_PLANS.find(p => p.plan_id === planId);
}

export function checkModelEntitlement(planId: string, modelId: string): { allowed: boolean; reason?: string } {
  const plan = getPlanById(planId);
  if (!plan) return { allowed: false, reason: `Unknown plan ID: ${planId}` };
  
  const allowed = plan.model_entitlements.includes(modelId);
  if (!allowed) {
    return {
      allowed: false,
      reason: `Model '${modelId}' is not included in the ${plan.plan_name} plan. Upgrade to access advanced AURIX flagship architectures.`
    };
  }
  return { allowed: true };
}

export function checkFeatureEntitlement(planId: string, featureName: string): FeatureStatus {
  const row = STUDIO_FEATURE_COMPARISON.find(r => r.feature.toLowerCase() === featureName.toLowerCase());
  if (!row) return 'Not Included';
  return row.statuses[planId as PlanId] || 'Not Included';
}

