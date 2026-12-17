export interface ModelDefinition {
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

export const ASTROPIC_MODEL_REGISTRY: ModelDefinition[] = [
  {
    id: 'aurix-origin-ultra',
    name: 'AURIX ORIGIN Ultra',
    family: 'ORIGIN',
    provider: 'AURIX Foundation Engine',
    modality: ['text', 'code', 'reasoning'],
    contextLimit: 256000,
    maxOutputTokens: 8192,
    toolUse: true,
    streaming: true,
    status: 'active',
    latencyProfile: '~620ms TTFT',
    pricingInputPerMillion: 3.00,
    pricingOutputPerMillion: 15.00,
    description: 'Flagship high-context neural reasoning engine for deep architectural synthesis and multi-turn workflows.',
    tags: ['Flagship', 'Reasoning', 'Coding', 'Structured Outputs']
  },
  {
    id: 'aurix-nova-flash',
    name: 'AURIX NOVA Flash',
    family: 'NOVA',
    provider: 'AURIX Distributed Grid',
    modality: ['text', 'code'],
    contextLimit: 128000,
    maxOutputTokens: 4096,
    toolUse: true,
    streaming: true,
    status: 'active',
    latencyProfile: '~140ms TTFT',
    pricingInputPerMillion: 0.15,
    pricingOutputPerMillion: 0.60,
    description: 'Ultra high-throughput, low-latency reasoning distilled for high-frequency web and API services.',
    tags: ['Low-Latency', 'General Chat', 'Cost-Efficient', 'Streaming']
  },
  {
    id: 'aurix-quanta-math',
    name: 'AURIX QUANTA Math',
    family: 'QUANTA',
    provider: 'AURIX Quantum Lab',
    modality: ['text', 'symbolic', 'math'],
    contextLimit: 64000,
    maxOutputTokens: 8192,
    toolUse: true,
    streaming: true,
    status: 'active',
    latencyProfile: '~480ms TTFT',
    pricingInputPerMillion: 1.25,
    pricingOutputPerMillion: 5.00,
    description: 'Symbolic mathematical engine with step-by-step theorem proving and scientific computational verification.',
    tags: ['Mathematics', 'Scientific', 'Reasoning', 'Verification']
  },
  {
    id: 'aurix-spectra-vision',
    name: 'AURIX SPECTRA Vision',
    family: 'SPECTRA',
    provider: 'AURIX Multimodal Core',
    modality: ['vision', 'ocr', 'image-gen', 'text'],
    contextLimit: 128000,
    maxOutputTokens: 4096,
    toolUse: true,
    streaming: true,
    status: 'active',
    latencyProfile: '~390ms TTFT',
    pricingInputPerMillion: 0.50,
    pricingOutputPerMillion: 2.00,
    description: 'End-to-end multimodal perception engine for image understanding, diagram OCR, and visual synthesis.',
    tags: ['Vision', 'OCR', 'Multimodal', 'Image Gen']
  },
  {
    id: 'aurix-vector-embed-01',
    name: 'AURIX VECTOR Embed',
    family: 'VECTOR',
    provider: 'AURIX Embedding Subsystem',
    modality: ['embeddings'],
    contextLimit: 8192,
    maxOutputTokens: 1536,
    toolUse: false,
    streaming: false,
    status: 'active',
    latencyProfile: '~45ms TTFT',
    pricingInputPerMillion: 0.02,
    pricingOutputPerMillion: 0.00,
    description: 'Dense 1536-dimensional semantic representation model optimized for retrieval-augmented generation (RAG).',
    tags: ['Embeddings', 'Search', 'Vector DB', 'Retrieval']
  },
  {
    id: 'aurix-genesis-coder',
    name: 'AURIX GENESIS Coder',
    family: 'GENESIS',
    provider: 'AURIX Systems Foundry',
    modality: ['code', 'text', 'shell'],
    contextLimit: 128000,
    maxOutputTokens: 8192,
    toolUse: true,
    streaming: true,
    status: 'active',
    latencyProfile: '~280ms TTFT',
    pricingInputPerMillion: 0.80,
    pricingOutputPerMillion: 3.20,
    description: 'Autonomous multi-file software engineering model specializing in TypeScript, Python, Go, and SQL.',
    tags: ['Coding', 'Refactoring', 'Shell', 'Full-Stack']
  },
  {
    id: 'aurix-synapse-agent',
    name: 'AURIX SYNAPSE Agent',
    family: 'SYNAPSE',
    provider: 'AURIX Autonomous Mesh',
    modality: ['agent-planning', 'tool-use', 'text'],
    contextLimit: 128000,
    maxOutputTokens: 8192,
    toolUse: true,
    streaming: true,
    status: 'active',
    latencyProfile: '~320ms TTFT',
    pricingInputPerMillion: 1.50,
    pricingOutputPerMillion: 6.00,
    description: 'Specialized agent planner orchestrating multi-step tool calls, state rollback, and DAG execution pipelines.',
    tags: ['Agents', 'Tool Use', 'Planning', 'Autonomous']
  },
  {
    id: 'aurix-entropy-creative',
    name: 'AURIX ENTROPY Creative',
    family: 'ENTROPY',
    provider: 'AURIX Creative Studio',
    modality: ['text', 'storytelling'],
    contextLimit: 64000,
    maxOutputTokens: 8192,
    toolUse: false,
    streaming: true,
    status: 'active',
    latencyProfile: '~350ms TTFT',
    pricingInputPerMillion: 0.50,
    pricingOutputPerMillion: 2.00,
    description: 'Expressive literary and narrative synthesizer designed for nuanced storytelling and conceptual copy.',
    tags: ['Creative', 'Narrative', 'Tone Control', 'Copywriting']
  },
  {
    id: 'aurix-epoch-scholar',
    name: 'AURIX EPOCH Scholar',
    family: 'EPOCH',
    provider: 'AURIX Long-Context Archive',
    modality: ['text', 'research', 'long-context'],
    contextLimit: 512000,
    maxOutputTokens: 16384,
    toolUse: true,
    streaming: true,
    status: 'active',
    latencyProfile: '~890ms TTFT',
    pricingInputPerMillion: 2.50,
    pricingOutputPerMillion: 10.00,
    description: 'Massive 512k context window specialized in legal, academic, and longitudinal historical document analysis.',
    tags: ['Long-Context', 'Scholar', 'Corpus Analysis', 'Research']
  },
  {
    id: 'aurix-apex-distill',
    name: 'AURIX APEX Distill',
    family: 'APEX',
    provider: 'AURIX Edge Engine',
    modality: ['text'],
    contextLimit: 32000,
    maxOutputTokens: 2048,
    toolUse: false,
    streaming: true,
    status: 'active',
    latencyProfile: '~80ms TTFT',
    pricingInputPerMillion: 0.08,
    pricingOutputPerMillion: 0.30,
    description: 'Deterministic micro-model designed for classification, sentiment, tag extraction, and high-frequency edge filters.',
    tags: ['Edge', 'Classification', 'Deterministic', 'Fast']
  },
  {
    id: 'aurix-neurolearn-eval',
    name: 'AURIX NEUROLEARN Eval',
    family: 'NEUROLEARN',
    provider: 'AURIX Red Team & QA Unit',
    modality: ['eval', 'text', 'code'],
    contextLimit: 64000,
    maxOutputTokens: 4096,
    toolUse: true,
    streaming: true,
    status: 'active',
    latencyProfile: '~260ms TTFT',
    pricingInputPerMillion: 0.40,
    pricingOutputPerMillion: 1.60,
    description: 'Automated judge and evaluation model for scoring accuracy, safety compliance, and benchmark regression.',
    tags: ['Evaluation', 'Scoring', 'Red Teaming', 'Safety']
  }
];
