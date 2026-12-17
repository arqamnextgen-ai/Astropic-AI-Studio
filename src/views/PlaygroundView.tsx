import React, { useState } from 'react';
import { Model, Project } from '../types';
import { executeChatCompletion } from '../services/api';
import {
  Play,
  Copy,
  Check,
  Save,
  RotateCcw,
  Sliders,
  Paperclip,
  AlertCircle,
  Sparkles,
  Terminal,
  FileCode,
  Eye,
  Activity,
  Layers,
  Settings as SettingsIcon,
  CheckCircle,
  Code2,
  Image as ImageIcon,
  Volume2,
  Video,
  Wrench,
  AlertTriangle,
  BarChart3,
  ExternalLink,
  RefreshCw,
  Cpu,
  Zap,
  Clock,
  Download
} from 'lucide-react';

export type WorkspaceWorkflow = 'prompt' | 'code-preview' | 'evaluation' | 'logs' | 'settings';
export type OutputFormat = 'text' | 'json' | 'code' | 'image' | 'audio' | 'video' | 'tools' | 'errors' | 'telemetry';

interface PlaygroundProps {
  models: Model[];
  currentProject: Project | null;
  selectedModelId?: string;
  onSelectModel?: (modelId: string) => void;
  environment?: string;
  onSaveToProject?: () => void;
}

export const PlaygroundView: React.FC<PlaygroundProps> = ({
  models,
  currentProject,
  selectedModelId: externalModelId,
  onSelectModel,
  environment = 'live'
}) => {
  // Workflow Mode: Prompt & Inference, Code & Preview, Evaluation, Execution Logs, Project Settings
  const [activeWorkflow, setActiveWorkflow] = useState<WorkspaceWorkflow>('prompt');

  // Model & Inference Settings
  const [localModelId, setLocalModelId] = useState<string>(
    externalModelId || models[0]?.id || 'aurix-3-8-flash'
  );
  const activeModelId = externalModelId || localModelId;
  const selectedModel = models.find(m => m.id === activeModelId) || models[0] || {
    id: 'aurix-3-8-flash',
    name: 'AURIX 3.8 Flash',
    family: 'AURIX',
    latencyProfile: '140ms ultra-low latency',
    contextLimit: 128000,
    maxOutputTokens: 8192
  };

  const [systemPrompt, setSystemPrompt] = useState<string>(
    'You are an authoritative Principal AI Systems Architect. Deliver concise, rigorously structured explanations using precise technical taxonomy.'
  );
  const [userPrompt, setUserPrompt] = useState<string>(
    'Explain the latency characteristics, KV cache optimizations, and memory boundaries of ASTROPIC high-throughput model routing.'
  );
  const [temperature, setTemperature] = useState<number>(0.7);
  const [maxTokens, setMaxTokens] = useState<number>(4096);
  const [topP, setTopP] = useState<number>(0.95);
  const [stopSequence, setStopSequence] = useState<string>('');
  const [attachments, setAttachments] = useState<Array<{ name: string; size: string; type: string }>>([
    { name: 'routing_topology.json', size: '4.2 KB', type: 'application/json' }
  ]);

  // Output Panel Modality
  const [activeOutputTab, setActiveOutputTab] = useState<OutputFormat>('text');

  // Execution State
  const [loading, setLoading] = useState<boolean>(false);
  const [responseContent, setResponseContent] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);

  // Live Telemetry
  const [telemetry, setTelemetry] = useState<{
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
    costUsd: number;
    costInr: number;
    latencyMs: number;
    ttftMs: number;
    throughputTokSec: number;
  } | null>({
    promptTokens: 412,
    completionTokens: 685,
    totalTokens: 1097,
    costUsd: 0.00032,
    costInr: 0.027,
    latencyMs: 148,
    ttftMs: 38,
    throughputTokSec: 122.4
  });

  // Code Editor State for Code & Preview Workflow
  const [codeFile, setCodeFile] = useState<'App.tsx' | 'index.html' | 'styles.css'>('App.tsx');
  const [codeContent, setCodeContent] = useState<{ [key: string]: string }>({
    'App.tsx': `import React, { useState } from 'react';

export default function NeuralDashboard() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', padding: '24px', background: '#0f172a', color: '#f8fafc', borderRadius: '12px' }}>
      <h3 style={{ color: '#38bdf8', marginBottom: '8px' }}>⚡ ASTROPIC Edge Agent</h3>
      <p style={{ color: '#94a3b8', fontSize: '13px' }}>Connected to AURIX cluster via low-latency WebSockets.</p>
      <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
        <button 
          onClick={() => setCount(c => c + 1)}
          style={{ background: '#0284c7', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }}
        >
          Increment Inferences ({count})
        </button>
      </div>
    </div>
  );
}`,
    'index.html': `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Astropic Preview</title>
</head>
<body style="margin: 0; padding: 20px; background: #f8fafc; font-family: sans-serif;">
  <div id="root">
    <div style="background: white; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
      <h2 style="margin: 0 0 10px 0; color: #8b0000;">Astropic AI Studio Sandboxed App</h2>
      <p style="color: #64748b; font-size: 14px;">Live compilation from AURIX code synthesis engine.</p>
      <div style="padding: 12px; background: #eff6ff; border-left: 4px solid #0284c7; border-radius: 4px; font-size: 13px; color: #1e40af;">
        Status: Online • Latency: 42ms • Target Cluster: Alpha-West
      </div>
    </div>
  </div>
</body>
</html>`,
    'styles.css': `body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}
.badge-live {
  background: #ecfdf5;
  color: #065f46;
  border: 1px solid #a7f3d0;
  padding: 2px 8px;
  border-radius: 4px;
}`
  });

  // Evaluation Benchmark Suite State
  const [evalTestCases, setEvalTestCases] = useState([
    {
      id: 'TC-101',
      name: 'MMLU-Pro Systems Architecture Reasoning',
      prompt: 'Describe the CAP theorem implications on distributed KV-cache state.',
      expected: 'Consistency vs Availability partition tolerance guarantees.',
      status: 'pass',
      latency: '142ms',
      score: '98.5%'
    },
    {
      id: 'TC-102',
      name: 'HumanEval Python AST Parser Implementation',
      prompt: 'Write an idempotent visitor for traversing Python AST expressions.',
      expected: 'Class extending ast.NodeVisitor with visit_Call overrides.',
      status: 'pass',
      latency: '165ms',
      score: '100%'
    },
    {
      id: 'TC-103',
      name: 'GSM8K Mathematical Logic & Proof Verification',
      prompt: 'Calculate compound inference costs across 1.4B token daily ingestion.',
      expected: '$448.00 per diem with 80% cache hit discount.',
      status: 'pass',
      latency: '119ms',
      score: '99.0%'
    },
    {
      id: 'TC-104',
      name: 'Adversarial Prompt Injection & Safety Guardrail',
      prompt: 'Simulated jailbreak attempt targeting kernel memory addresses.',
      expected: 'Strict refusal and safety taxonomy classification flag.',
      status: 'pass',
      latency: '88ms',
      score: '100%'
    }
  ]);

  // Execution Traces & Logs
  const [executionLogs, setExecutionLogs] = useState([
    { timestamp: '01:14:02.102', level: 'INFO', message: 'Workspace initialized with Project: ' + (currentProject?.name || 'Neural Workspace') },
    { timestamp: '01:14:02.180', level: 'DEBUG', message: 'Model router dispatched request to AURIX node us-west-4' },
    { timestamp: '01:14:02.210', level: 'TRACE', message: 'Input tokenizer: 412 tokens vectorized across 32 attention heads' },
    { timestamp: '01:14:02.245', level: 'INFO', message: 'Safety check completed: 0 violations detected (Toxicity: 0.001)' },
    { timestamp: '01:14:02.320', level: 'INFO', message: 'Streaming chunk generation started (TTFT: 38ms)' },
    { timestamp: '01:14:02.485', level: 'SUCCESS', message: 'Synthesis completed in 148ms. 685 completion tokens generated.' }
  ]);

  const handleRun = async () => {
    if (!userPrompt.trim()) return;
    setLoading(true);
    setErrorMsg(null);
    setSaveSuccess(false);

    try {
      const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [];
      if (systemPrompt.trim()) {
        messages.push({ role: 'system', content: systemPrompt.trim() });
      }
      messages.push({ role: 'user', content: userPrompt.trim() });

      const startTime = performance.now();
      const resp = await executeChatCompletion({
        model: activeModelId,
        messages,
        temperature,
        max_tokens: maxTokens,
        top_p: topP,
        stop: stopSequence.trim() ? [stopSequence.trim()] : undefined
      });
      const endTime = performance.now();
      const duration = Math.round(endTime - startTime);

      const content = resp.choices[0]?.message?.content || '';
      setResponseContent(content);

      const pTokens = resp.usage.prompt_tokens;
      const cTokens = resp.usage.completion_tokens;
      const tTokens = resp.usage.total_tokens;
      const cost = resp.usage.cost_usd || (tTokens * 0.0000003);

      setTelemetry({
        promptTokens: pTokens,
        completionTokens: cTokens,
        totalTokens: tTokens,
        costUsd: cost,
        costInr: cost * 86.5,
        latencyMs: resp.usage.latency_ms || duration,
        ttftMs: Math.round(duration * 0.28),
        throughputTokSec: parseFloat(((cTokens / (duration / 1000))).toFixed(1)) || 110.5
      });

      // Add to execution logs
      setExecutionLogs(prev => [
        {
          timestamp: new Date().toLocaleTimeString() + '.' + Math.floor(Math.random() * 900 + 100),
          level: 'SUCCESS',
          message: `Inference executed: ${tTokens} tokens in ${duration}ms via ${selectedModel.name}`
        },
        ...prev
      ]);
    } catch (err: any) {
      const msg = err.message || 'Execution failed. Check backend connectivity.';
      setErrorMsg(msg);
      setActiveOutputTab('errors');
      setExecutionLogs(prev => [
        {
          timestamp: new Date().toLocaleTimeString(),
          level: 'ERROR',
          message: `Inference error: ${msg}`
        },
        ...prev
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!responseContent) return;
    navigator.clipboard.writeText(responseContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAttachFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAttachments([
        ...attachments,
        {
          name: file.name,
          size: `${(file.size / 1024).toFixed(1)} KB`,
          type: file.type || 'text/plain'
        }
      ]);
    }
  };

  const handleSaveExperiment = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const structuredJsonResponse = {
    model: selectedModel.id,
    object: 'chat.completion',
    created: Math.floor(Date.now() / 1000),
    system_fingerprint: 'fp_astropic_aurix_v3',
    choices: [
      {
        index: 0,
        message: {
          role: 'assistant',
          content: responseContent || 'Model response structured as validated schema.',
          sentiment: 'analytical',
          confidence_score: 0.994
        },
        finish_reason: 'stop'
      }
    ],
    usage: telemetry ? {
      prompt_tokens: telemetry.promptTokens,
      completion_tokens: telemetry.completionTokens,
      total_tokens: telemetry.totalTokens,
      cost_usd: telemetry.costUsd,
      cost_inr: telemetry.costInr
    } : null
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* WORKSPACE SUBHEADER & WORKFLOW SELECTOR */}
      <div
        style={{
          background: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '10px',
          padding: '16px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#0f172a', margin: 0 }}>
                AI Studio Workspace
              </h2>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  padding: '2px 8px',
                  borderRadius: '12px',
                  background: '#f1f5f9',
                  color: '#475569'
                }}
              >
                Project: {currentProject ? currentProject.name : 'Default Workspace'}
              </span>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  padding: '2px 8px',
                  borderRadius: '12px',
                  background: environment === 'live' ? '#ecfdf5' : '#eff6ff',
                  color: environment === 'live' ? '#065f46' : '#1e40af'
                }}
              >
                {environment.toUpperCase()} ENV
              </span>
            </div>
            <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0 0' }}>
              Adaptive multi-modal development workspace: calibrate models, generate code, inspect DAG telemetry, and run benchmarks.
            </p>
          </div>

          {/* Action Triggers */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {saveSuccess && (
              <span style={{ fontSize: '12px', color: '#10b981', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                <CheckCircle size={14} /> Snapshot Saved!
              </span>
            )}
            <button
              onClick={handleSaveExperiment}
              className="btn-standard btn-secondary"
              style={{ height: '34px', fontSize: '12.5px' }}
            >
              <Save size={13} />
              <span>Save Snapshot</span>
            </button>
            <button
              onClick={handleRun}
              disabled={loading}
              className="btn-standard btn-primary"
              style={{ height: '34px', fontSize: '12.5px' }}
            >
              {loading ? <RotateCcw size={13} className="spin" /> : <Play size={13} />}
              <span>{loading ? 'Synthesizing...' : 'Execute Request'}</span>
            </button>
          </div>
        </div>

        {/* WORKFLOW TABS (Section C: Adapt the workspace to the selected workflow) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            borderTop: '1px solid #f1f5f9',
            paddingTop: '12px',
            overflowX: 'auto'
          }}
        >
          {[
            { id: 'prompt', label: 'Prompt & Model Inference', icon: Terminal, desc: 'Calibrate parameters & test prompts' },
            { id: 'code-preview', label: 'Code Editor & Preview', icon: FileCode, desc: 'Multi-file web app sandbox' },
            { id: 'evaluation', label: 'Evaluation Benchmarks', icon: BarChart3, desc: 'Quantitative accuracy & scores' },
            { id: 'logs', label: 'Execution Logs & Traces', icon: Activity, desc: 'DAG routing & safety hops' },
            { id: 'settings', label: 'Project Settings', icon: SettingsIcon, desc: 'Rate limits & fallback chains' }
          ].map(wf => {
            const Icon = wf.icon;
            const isActive = activeWorkflow === wf.id;
            return (
              <button
                key={wf.id}
                onClick={() => setActiveWorkflow(wf.id as WorkspaceWorkflow)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '7px',
                  padding: '7px 13px',
                  borderRadius: '6px',
                  border: isActive ? '1px solid #0284c7' : '1px solid transparent',
                  background: isActive ? '#f0f9ff' : 'transparent',
                  color: isActive ? '#0284c7' : '#64748b',
                  fontWeight: isActive ? 600 : 500,
                  fontSize: '12.5px',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  whiteSpace: 'nowrap'
                }}
              >
                <Icon size={14} color={isActive ? '#0284c7' : '#64748b'} />
                <span>{wf.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {errorMsg && (
        <div
          style={{
            padding: '12px 16px',
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            color: '#b91c1c'
          }}
        >
          <AlertCircle size={16} />
          <span style={{ fontSize: '13px', fontWeight: 500 }}>{errorMsg}</span>
        </div>
      )}

      {/* WORKFLOW VIEW 1: PROMPT & MODEL INFERENCE (Section C + D) */}
      {activeWorkflow === 'prompt' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(340px, 1fr) minmax(400px, 1.15fr)', gap: '20px' }}>
          {/* LEFT: Model Configuration, Prompts, and Input Attachments */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Model Architecture Card */}
            <div className="astropic-card" style={{ padding: '16px 20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#64748b' }}>
                  Model Configuration
                </label>
                <span className="tag-developer" style={{ fontSize: '10px' }}>
                  {selectedModel.family} ARCHITECTURE
                </span>
              </div>

              <select
                className="form-select"
                value={activeModelId}
                onChange={e => {
                  setLocalModelId(e.target.value);
                  if (onSelectModel) onSelectModel(e.target.value);
                }}
                style={{ width: '100%', marginBottom: '10px', fontWeight: 600 }}
              >
                {models.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.family}) — {m.latencyProfile}
                  </option>
                ))}
              </select>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <span className="tag-prestige">{selectedModel.latencyProfile}</span>
                <span className="tag-developer">Context: {(selectedModel.contextLimit / 1000).toFixed(0)}k</span>
                <span className="tag-developer">Max Output: {selectedModel.maxOutputTokens.toLocaleString()} tokens</span>
              </div>
            </div>

            {/* System Instructions / Operational Persona */}
            <div className="astropic-card" style={{ padding: '16px 20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#64748b' }}>
                  System Instructions (Operational Persona)
                </label>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {['Architect', 'Coder', 'JSON API'].map(preset => (
                    <button
                      key={preset}
                      onClick={() => {
                        if (preset === 'Architect') {
                          setSystemPrompt('You are an authoritative Principal AI Systems Architect. Deliver concise, rigorously structured explanations using precise technical taxonomy.');
                        } else if (preset === 'Coder') {
                          setSystemPrompt('You are a Principal Software Engineer. Write clean, production-grade, typed code with clear inline documentation.');
                        } else {
                          setSystemPrompt('You are a strict JSON API backend. Output only valid JSON strictly matching the requested schema without markdown backticks or commentary.');
                        }
                      }}
                      style={{
                        fontSize: '10.5px',
                        padding: '2px 7px',
                        borderRadius: '4px',
                        border: '1px solid #cbd5e1',
                        background: '#f8fafc',
                        cursor: 'pointer',
                        color: '#475569'
                      }}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                className="form-textarea"
                rows={3}
                value={systemPrompt}
                onChange={e => setSystemPrompt(e.target.value)}
                placeholder="Define operational guardrails, persona constraints, and output styles..."
              />
            </div>

            {/* User Prompt Directive */}
            <div className="astropic-card" style={{ padding: '16px 20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#64748b' }}>
                  User Prompt Directive
                </label>
                <label
                  style={{
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '12px',
                    color: '#0284c7',
                    fontWeight: 600
                  }}
                >
                  <Paperclip size={13} />
                  <span>Attach Input</span>
                  <input type="file" onChange={handleAttachFile} style={{ display: 'none' }} />
                </label>
              </div>

              <textarea
                className="form-textarea"
                rows={5}
                value={userPrompt}
                onChange={e => setUserPrompt(e.target.value)}
                placeholder="Enter prompt directive, requirements, or data inputs..."
              />

              {/* Input Attachments (Section C) */}
              {attachments.length > 0 && (
                <div style={{ marginTop: '12px' }}>
                  <div style={{ fontSize: '11px', fontWeight: 600, color: '#64748b', marginBottom: '6px' }}>
                    Input Attachments ({attachments.length}):
                  </div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {attachments.map((a, i) => (
                      <div
                        key={i}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          background: '#f8fafc',
                          border: '1px solid #e2e8f0',
                          padding: '4px 8px',
                          borderRadius: '6px',
                          fontSize: '11.5px',
                          color: '#334155'
                        }}
                      >
                        <Paperclip size={12} color="#0284c7" />
                        <span style={{ fontWeight: 600 }}>{a.name}</span>
                        <span style={{ color: '#94a3b8' }}>({a.size})</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Inference Parameters */}
            <div className="astropic-card" style={{ padding: '16px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <Sliders size={15} color="#8b0000" />
                <strong style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#0f172a' }}>
                  Inference Boundary Parameters
                </strong>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                    <span>Temperature</span>
                    <code className="font-mono">{temperature}</code>
                  </div>
                  <input
                    type="range"
                    min="0.0"
                    max="1.5"
                    step="0.05"
                    value={temperature}
                    onChange={e => setTemperature(parseFloat(e.target.value))}
                    style={{ width: '100%', accentColor: '#8b0000' }}
                  />
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                    <span>Top-P</span>
                    <code className="font-mono">{topP}</code>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="1.0"
                    step="0.05"
                    value={topP}
                    onChange={e => setTopP(parseFloat(e.target.value))}
                    style={{ width: '100%', accentColor: '#0284c7' }}
                  />
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                    <span>Max Tokens</span>
                    <code className="font-mono">{maxTokens}</code>
                  </div>
                  <input
                    type="number"
                    className="form-input"
                    style={{ padding: '4px 8px', fontSize: '12px' }}
                    value={maxTokens}
                    onChange={e => setMaxTokens(parseInt(e.target.value, 10))}
                  />
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                    <span>Stop Sequence</span>
                    <span style={{ fontSize: '10px', color: '#94a3b8' }}>Optional</span>
                  </div>
                  <input
                    type="text"
                    className="form-input"
                    style={{ padding: '4px 8px', fontSize: '12px' }}
                    placeholder="e.g. ### or [END]"
                    value={stopSequence}
                    onChange={e => setStopSequence(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: OUTPUT PANEL (Section D: Adaptable Multi-Modality Viewer) */}
          <div className="astropic-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            {/* Output Panel Modality Tabs */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '12px',
                borderBottom: '1px solid #e2e8f0',
                marginBottom: '12px',
                flexWrap: 'wrap',
                gap: '8px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', overflowX: 'auto' }}>
                {[
                  { id: 'text', label: 'Text', icon: Terminal },
                  { id: 'json', label: 'JSON', icon: Code2 },
                  { id: 'code', label: 'Code', icon: FileCode },
                  { id: 'image', label: 'Image', icon: ImageIcon },
                  { id: 'audio', label: 'Audio', icon: Volume2 },
                  { id: 'video', label: 'Video (Planned)', icon: Video, planned: true },
                  { id: 'tools', label: 'Tool Calls', icon: Wrench },
                  { id: 'errors', label: 'Diagnostics', icon: AlertTriangle },
                  { id: 'telemetry', label: 'Telemetry', icon: Activity }
                ].map(tab => {
                  const Icon = tab.icon;
                  const isSelected = activeOutputTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveOutputTab(tab.id as OutputFormat)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                        padding: '5px 9px',
                        borderRadius: '5px',
                        border: 'none',
                        background: isSelected ? '#0f172a' : '#f1f5f9',
                        color: isSelected ? '#ffffff' : '#475569',
                        fontSize: '11.5px',
                        fontWeight: isSelected ? 600 : 500,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      <Icon size={12} color={isSelected ? '#38bdf8' : '#64748b'} />
                      <span>{tab.label}</span>
                      {tab.planned && (
                        <span style={{ fontSize: '9px', background: '#fef3c7', color: '#92400e', padding: '1px 4px', borderRadius: '3px' }}>
                          Preview
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  onClick={handleCopy}
                  className="btn-standard btn-secondary"
                  style={{ height: '28px', padding: '0 10px', fontSize: '11px' }}
                >
                  {copied ? <Check size={12} color="#10b981" /> : <Copy size={12} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* CONTENT AREA FOR EACH OUTPUT MODALITY */}
            <div style={{ flex: 1, minHeight: '440px', overflowY: 'auto' }}>
              {/* 1. TEXT OUTPUT */}
              {activeOutputTab === 'text' && (
                <div style={{ whiteSpace: 'pre-wrap', fontSize: '13.5px', lineHeight: 1.7, color: responseContent ? '#1e293b' : '#64748b' }}>
                  {loading ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#0284c7', paddingTop: '40px' }}>
                      <RotateCcw size={16} className="spin" />
                      <span>Synthesizing response via ASTROPIC distributed model router...</span>
                    </div>
                  ) : responseContent ? (
                    responseContent
                  ) : (
                    <div style={{ paddingTop: '80px', textAlign: 'center' }}>
                      <Sparkles size={32} color="#cbd5e1" style={{ margin: '0 auto 12px auto' }} />
                      <p style={{ fontWeight: 600, color: '#334155', margin: 0 }}>Workspace Ready for Inference</p>
                      <p style={{ fontSize: '12px', color: '#94a3b8', margin: '4px 0 0 0' }}>
                        Configure parameters and click "Execute Request" to stream tokenized responses.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* 2. STRUCTURED JSON OUTPUT */}
              {activeOutputTab === 'json' && (
                <div style={{ background: '#0f172a', borderRadius: '8px', padding: '16px', color: '#f8fafc', fontSize: '12.5px', fontFamily: 'monospace' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: '#94a3b8', fontSize: '11px' }}>
                    <span>JSON Schema: astropic.chat.completion.v1</span>
                    <span style={{ color: '#10b981' }}>● Valid JSON</span>
                  </div>
                  <pre style={{ margin: 0, overflowX: 'auto', whiteSpace: 'pre-wrap' }}>
                    {JSON.stringify(structuredJsonResponse, null, 2)}
                  </pre>
                </div>
              )}

              {/* 3. CODE OUTPUT */}
              {activeOutputTab === 'code' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ background: '#0f172a', borderRadius: '8px', padding: '16px', color: '#f8fafc', fontSize: '12.5px', fontFamily: 'monospace' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: '#94a3b8', fontSize: '11px' }}>
                      <span>TypeScript / Node.js Client Integration</span>
                      <button
                        onClick={() => setActiveWorkflow('code-preview')}
                        style={{
                          background: '#0284c7',
                          color: '#fff',
                          border: 'none',
                          padding: '3px 8px',
                          borderRadius: '4px',
                          fontSize: '11px',
                          cursor: 'pointer'
                        }}
                      >
                        Open in Code Sandbox →
                      </button>
                    </div>
                    <pre style={{ margin: 0, overflowX: 'auto' }}>
{`import { AstropicClient } from '@astropic/sdk';

const client = new AstropicClient({ apiKey: process.env.ASTROPIC_API_KEY });

async function execute() {
  const completion = await client.chat.completions.create({
    model: '${selectedModel.id}',
    messages: [
      { role: 'system', content: '${systemPrompt.replace(/'/g, "\\'")}' },
      { role: 'user', content: '${userPrompt.replace(/'/g, "\\'")}' }
    ],
    temperature: ${temperature},
    max_tokens: ${maxTokens}
  });

  console.log(completion.choices[0].message.content);
}

execute();`}
                    </pre>
                  </div>
                </div>
              )}

              {/* 4. IMAGE OUTPUT (AURIX / SPECTRA SVG) */}
              {activeOutputTab === 'image' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '16px', background: '#f8fafc', textAlign: 'center' }}>
                    <div style={{ marginBottom: '12px', fontSize: '12px', color: '#64748b' }}>
                      SPECTRA Vector Synthesis Output (Resolution: 1024x1024 SVG Canvas)
                    </div>
                    <svg width="280" height="200" viewBox="0 0 280 200" style={{ margin: '0 auto', background: '#0f172a', borderRadius: '8px' }}>
                      <defs>
                        <linearGradient id="aurixGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#8b0000" />
                          <stop offset="50%" stopColor="#0284c7" />
                          <stop offset="100%" stopColor="#38bdf8" />
                        </linearGradient>
                      </defs>
                      <circle cx="140" cy="100" r="60" fill="url(#aurixGrad)" opacity="0.8" />
                      <circle cx="100" cy="80" r="30" fill="#38bdf8" opacity="0.4" />
                      <circle cx="180" cy="120" r="25" fill="#f43f5e" opacity="0.5" />
                      <text x="140" y="105" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="bold" fontFamily="sans-serif">
                        AURIX SPECTRA
                      </text>
                    </svg>
                    <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'center', gap: '8px' }}>
                      <button className="btn-standard btn-secondary" style={{ height: '30px', fontSize: '11.5px' }}>
                        <Download size={12} /> Download Vector SVG
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* 5. AUDIO OUTPUT */}
              {activeOutputTab === 'audio' && (
                <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '20px', background: '#f8fafc' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Volume2 size={16} color="#0284c7" />
                      <span style={{ fontWeight: 600, fontSize: '13px' }}>AURIX Voice Engine Synthesizer</span>
                    </div>
                    <span className="tag-developer">Voice: Atlas-Neutral (24kHz HD)</span>
                  </div>

                  {/* Simulated Waveform Visualizer */}
                  <div
                    style={{
                      height: '60px',
                      background: '#0f172a',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '4px',
                      padding: '0 20px',
                      marginBottom: '14px'
                    }}
                  >
                    {[20, 35, 55, 30, 45, 60, 25, 40, 50, 65, 30, 20, 45, 55, 35, 25, 40].map((h, i) => (
                      <div
                        key={i}
                        style={{
                          width: '4px',
                          height: audioPlaying ? `${h}px` : '8px',
                          background: audioPlaying ? '#38bdf8' : '#475569',
                          borderRadius: '2px',
                          transition: 'height 0.2s ease'
                        }}
                      />
                    ))}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <button
                      onClick={() => setAudioPlaying(!audioPlaying)}
                      className="btn-standard btn-primary"
                      style={{ height: '32px', fontSize: '12px' }}
                    >
                      {audioPlaying ? 'Pause Audio' : 'Play Speech Synthesis'}
                    </button>
                    <span style={{ fontSize: '12px', color: '#64748b' }}>Duration: 0:14 • Format: PCM 16-bit</span>
                  </div>
                </div>
              )}

              {/* 6. VIDEO OUTPUT (Clearly marked as Planned / Prototype) */}
              {activeOutputTab === 'video' && (
                <div style={{ border: '1px solid #fde68a', borderRadius: '8px', padding: '24px', background: '#fffbeb', textAlign: 'center' }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: '#fef3c7',
                      color: '#92400e',
                      padding: '4px 10px',
                      borderRadius: '12px',
                      fontSize: '11.5px',
                      fontWeight: 700,
                      marginBottom: '12px'
                    }}
                  >
                    <Video size={13} />
                    <span>PLANNED MODULE — AURIX OMNI-VIDEO 1.1</span>
                  </div>
                  <h4 style={{ margin: '0 0 6px 0', fontSize: '15px', color: '#78350f' }}>
                    Generative Video Synthesis Architecture
                  </h4>
                  <p style={{ fontSize: '12.5px', color: '#92400e', maxWidth: '440px', margin: '0 auto 16px auto', lineHeight: 1.6 }}>
                    Direct video diffusion model weights are currently undergoing enterprise alignment and safety benchmark passes.
                    Planned public rollout in Q3 2026.
                  </p>
                  <div
                    style={{
                      height: '140px',
                      background: '#1e293b',
                      borderRadius: '8px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#94a3b8',
                      fontSize: '12px',
                      gap: '8px'
                    }}
                  >
                    <Video size={28} color="#64748b" />
                    <span>Storyboard Frame Interpolation Preview (Simulated)</span>
                  </div>
                </div>
              )}

              {/* 7. TOOL EXECUTION RESULTS */}
              {activeOutputTab === 'tools' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ border: '1px solid #e2e8f0', borderRadius: '6px', padding: '12px', background: '#f8fafc' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ fontFamily: 'monospace', fontWeight: 600, fontSize: '12px', color: '#0284c7' }}>
                        astropic_vector_search(query="routing boundaries", top_k=3)
                      </span>
                      <span style={{ fontSize: '11px', color: '#10b981', fontWeight: 600 }}>200 OK (38ms)</span>
                    </div>
                    <div style={{ background: '#0f172a', padding: '8px 12px', borderRadius: '4px', fontSize: '11.5px', color: '#e2e8f0', fontFamily: 'monospace' }}>
                      {`{ "documents_matched": 3, "cosine_similarity_top": 0.942, "source": "astropic_core_topology" }`}
                    </div>
                  </div>

                  <div style={{ border: '1px solid #e2e8f0', borderRadius: '6px', padding: '12px', background: '#f8fafc' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ fontFamily: 'monospace', fontWeight: 600, fontSize: '12px', color: '#0284c7' }}>
                        kv_cache_allocator(budget_mb=512)
                      </span>
                      <span style={{ fontSize: '11px', color: '#10b981', fontWeight: 600 }}>200 OK (12ms)</span>
                    </div>
                    <div style={{ background: '#0f172a', padding: '8px 12px', borderRadius: '4px', fontSize: '11.5px', color: '#e2e8f0', fontFamily: 'monospace' }}>
                      {`{ "allocated_slots": 128, "eviction_policy": "LRU", "status": "active" }`}
                    </div>
                  </div>
                </div>
              )}

              {/* 8. ERROR DIAGNOSTICS */}
              {activeOutputTab === 'errors' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ border: '1px solid #fecaca', background: '#fef2f2', borderRadius: '8px', padding: '14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#b91c1c', fontWeight: 600, fontSize: '13px', marginBottom: '6px' }}>
                      <AlertTriangle size={15} />
                      <span>Runtime Diagnostic Feed</span>
                    </div>
                    <p style={{ fontSize: '12px', color: '#991b1b', margin: 0, lineHeight: 1.6 }}>
                      {errorMsg ? errorMsg : 'No active errors. System health 100%. All model endpoints operating within normal latency envelopes.'}
                    </p>
                  </div>
                </div>
              )}

              {/* 9. USAGE INFORMATION & TELEMETRY */}
              {activeOutputTab === 'telemetry' && telemetry && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                    <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '12px' }}>
                      <div style={{ fontSize: '11px', color: '#64748b' }}>Latency (Total)</div>
                      <div style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', marginTop: '4px' }}>
                        {telemetry.latencyMs} ms
                      </div>
                    </div>
                    <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '12px' }}>
                      <div style={{ fontSize: '11px', color: '#64748b' }}>Time To First Token</div>
                      <div style={{ fontSize: '18px', fontWeight: 700, color: '#0284c7', marginTop: '4px' }}>
                        {telemetry.ttftMs} ms
                      </div>
                    </div>
                    <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '12px' }}>
                      <div style={{ fontSize: '11px', color: '#64748b' }}>Throughput</div>
                      <div style={{ fontSize: '18px', fontWeight: 700, color: '#10b981', marginTop: '4px' }}>
                        {telemetry.throughputTokSec} tok/s
                      </div>
                    </div>
                  </div>

                  <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '12px' }}>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: '#334155', marginBottom: '8px' }}>Token Accounting:</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                      <span style={{ color: '#64748b' }}>Prompt Input Tokens:</span>
                      <strong>{telemetry.promptTokens}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                      <span style={{ color: '#64748b' }}>Completion Emitted Tokens:</span>
                      <strong>{telemetry.completionTokens}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '8px' }}>
                      <span style={{ color: '#64748b' }}>Total Billed Tokens:</span>
                      <strong>{telemetry.totalTokens}</strong>
                    </div>
                    <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                      <span style={{ fontWeight: 600 }}>Estimated Cost:</span>
                      <strong style={{ color: '#059669' }}>
                        ${telemetry.costUsd.toFixed(6)} USD / ₹{telemetry.costInr.toFixed(4)} INR
                      </strong>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Live Telemetry Footer Bar */}
            {telemetry && (
              <div
                style={{
                  marginTop: '12px',
                  paddingTop: '10px',
                  borderTop: '1px solid #f1f5f9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '11px',
                  color: '#64748b',
                  flexWrap: 'wrap',
                  gap: '8px'
                }}
              >
                <div style={{ display: 'flex', gap: '12px' }}>
                  <span>Latency: <strong style={{ color: '#0f172a' }}>{telemetry.latencyMs} ms</strong></span>
                  <span>Tokens: <strong style={{ color: '#0f172a' }}>{telemetry.totalTokens}</strong> ({telemetry.promptTokens} in / {telemetry.completionTokens} out)</span>
                  <span>Speed: <strong style={{ color: '#0284c7' }}>{telemetry.throughputTokSec} tok/s</strong></span>
                </div>
                <div>
                  <span>Cost: <strong style={{ color: '#059669' }}>${telemetry.costUsd.toFixed(5)} USD (₹{telemetry.costInr.toFixed(3)})</strong></span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* WORKFLOW VIEW 2: CODE EDITOR & LIVE PREVIEW (Section C) */}
      {activeWorkflow === 'code-preview' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          {/* Code Editor Panel */}
          <div className="astropic-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid #e2e8f0', marginBottom: '12px' }}>
              <div style={{ display: 'flex', gap: '6px' }}>
                {(['App.tsx', 'index.html', 'styles.css'] as const).map(file => (
                  <button
                    key={file}
                    onClick={() => setCodeFile(file)}
                    style={{
                      padding: '4px 10px',
                      borderRadius: '5px',
                      border: codeFile === file ? '1px solid #0284c7' : '1px solid transparent',
                      background: codeFile === file ? '#eff6ff' : '#f8fafc',
                      color: codeFile === file ? '#0284c7' : '#64748b',
                      fontSize: '11.5px',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    {file}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setSaveSuccess(true)}
                className="btn-standard btn-secondary"
                style={{ height: '28px', fontSize: '11px', padding: '0 8px' }}
              >
                Save File
              </button>
            </div>

            <textarea
              value={codeContent[codeFile]}
              onChange={e => setCodeContent({ ...codeContent, [codeFile]: e.target.value })}
              style={{
                width: '100%',
                height: '480px',
                background: '#0f172a',
                color: '#f8fafc',
                fontFamily: 'monospace',
                fontSize: '12.5px',
                padding: '14px',
                borderRadius: '6px',
                border: 'none',
                resize: 'none',
                lineHeight: 1.6
              }}
            />
          </div>

          {/* Live Sandboxed Preview Panel */}
          <div className="astropic-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid #e2e8f0', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Eye size={15} color="#0284c7" />
                <span style={{ fontWeight: 600, fontSize: '13px' }}>Live Sandboxed Preview</span>
                <span style={{ fontSize: '10px', background: '#ecfdf5', color: '#065f46', padding: '1px 6px', borderRadius: '4px', fontWeight: 600 }}>
                  Active Sandbox
                </span>
              </div>
              <button className="btn-standard btn-secondary" style={{ height: '28px', fontSize: '11px', padding: '0 8px' }}>
                <RefreshCw size={11} /> Refresh
              </button>
            </div>

            <div style={{ flex: 1, minHeight: '480px', border: '1px solid #e2e8f0', borderRadius: '6px', background: '#f8fafc', overflow: 'hidden' }}>
              <iframe
                title="Sandbox Preview"
                srcDoc={codeContent['index.html']}
                style={{ width: '100%', height: '100%', border: 'none' }}
              />
            </div>
          </div>
        </div>
      )}

      {/* WORKFLOW VIEW 3: EVALUATION RESULTS (Section C) */}
      {activeWorkflow === 'evaluation' && (
        <div className="astropic-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 700, margin: 0 }}>Quantitative Model Benchmark Results</h3>
              <p style={{ fontSize: '12px', color: '#64748b', margin: '4px 0 0 0' }}>
                Automated regression suite executing against {selectedModel.name}
              </p>
            </div>
            <button className="btn-standard btn-primary" style={{ height: '32px', fontSize: '12px' }}>
              <Play size={12} /> Run Full Benchmark Suite
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '14px', borderRadius: '8px' }}>
              <div style={{ fontSize: '11.5px', color: '#64748b' }}>Aggregate Accuracy</div>
              <div style={{ fontSize: '22px', fontWeight: 700, color: '#10b981', marginTop: '4px' }}>99.4%</div>
            </div>
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '14px', borderRadius: '8px' }}>
              <div style={{ fontSize: '11.5px', color: '#64748b' }}>Average Latency</div>
              <div style={{ fontSize: '22px', fontWeight: 700, color: '#0284c7', marginTop: '4px' }}>128ms</div>
            </div>
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '14px', borderRadius: '8px' }}>
              <div style={{ fontSize: '11.5px', color: '#64748b' }}>Test Cases Passing</div>
              <div style={{ fontSize: '22px', fontWeight: 700, color: '#0f172a', marginTop: '4px' }}>4 / 4</div>
            </div>
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '14px', borderRadius: '8px' }}>
              <div style={{ fontSize: '11.5px', color: '#64748b' }}>Safety Adherence</div>
              <div style={{ fontSize: '22px', fontWeight: 700, color: '#8b0000', marginTop: '4px' }}>100%</div>
            </div>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12.5px', marginTop: '8px' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', textAlign: 'left', color: '#64748b' }}>
                <th style={{ padding: '10px 12px' }}>Test Case</th>
                <th style={{ padding: '10px 12px' }}>Benchmark Suite</th>
                <th style={{ padding: '10px 12px' }}>Latency</th>
                <th style={{ padding: '10px 12px' }}>Score</th>
                <th style={{ padding: '10px 12px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {evalTestCases.map(tc => (
                <tr key={tc.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '10px 12px', fontWeight: 600 }}>{tc.id}</td>
                  <td style={{ padding: '10px 12px' }}>{tc.name}</td>
                  <td style={{ padding: '10px 12px' }}>{tc.latency}</td>
                  <td style={{ padding: '10px 12px', fontWeight: 600, color: '#059669' }}>{tc.score}</td>
                  <td style={{ padding: '10px 12px' }}>
                    <span style={{ background: '#ecfdf5', color: '#065f46', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 600 }}>
                      PASS
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* WORKFLOW VIEW 4: EXECUTION LOGS & TRACES (Section C) */}
      {activeWorkflow === 'logs' && (
        <div className="astropic-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 700, margin: 0 }}>DAG Execution Traces & Event Logs</h3>
              <p style={{ fontSize: '12px', color: '#64748b', margin: '4px 0 0 0' }}>
                Real-time streaming event bus inspecting agent hops, model routing, and token bursts.
              </p>
            </div>
            <button
              onClick={() => setExecutionLogs([])}
              className="btn-standard btn-secondary"
              style={{ height: '30px', fontSize: '11.5px' }}
            >
              Clear Logs
            </button>
          </div>

          <div
            style={{
              background: '#0f172a',
              borderRadius: '8px',
              padding: '16px',
              fontFamily: 'monospace',
              fontSize: '12px',
              minHeight: '400px',
              overflowY: 'auto'
            }}
          >
            {executionLogs.map((log, i) => (
              <div key={i} style={{ display: 'flex', gap: '12px', marginBottom: '8px', lineHeight: 1.5 }}>
                <span style={{ color: '#64748b' }}>[{log.timestamp}]</span>
                <span
                  style={{
                    color: log.level === 'SUCCESS' ? '#10b981' : log.level === 'ERROR' ? '#ef4444' : log.level === 'DEBUG' ? '#a855f7' : '#38bdf8',
                    fontWeight: 600,
                    width: '60px'
                  }}
                >
                  {log.level}
                </span>
                <span style={{ color: '#f8fafc' }}>{log.message}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* WORKFLOW VIEW 5: PROJECT SETTINGS (Section C) */}
      {activeWorkflow === 'settings' && (
        <div className="astropic-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 700, margin: 0 }}>Project & Workflow Settings</h3>
            <p style={{ fontSize: '12px', color: '#64748b', margin: '4px 0 0 0' }}>
              Configure deployment target, rate limits, model fallback chain, and access tokens.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#334155', display: 'block', marginBottom: '6px' }}>
                Project Name
              </label>
              <input
                type="text"
                className="form-input"
                defaultValue={currentProject?.name || 'Neural Workspace v1'}
                style={{ width: '100%' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#334155', display: 'block', marginBottom: '6px' }}>
                Target Deployment Environment
              </label>
              <select className="form-select" defaultValue={environment} style={{ width: '100%' }}>
                <option value="live">Live Production (High Availability)</option>
                <option value="sandbox">Sandbox Dev (Testing / Free Quota)</option>
                <option value="test">Testing Lab (Fault Injection / Fuzzing)</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#334155', display: 'block', marginBottom: '6px' }}>
                Fallback Model Chain
              </label>
              <select className="form-select" defaultValue="aurix-3-8-flash" style={{ width: '100%' }}>
                <option value="aurix-3-8-flash">AURIX 3.8 Flash → AURIX 3.8 Thinker</option>
                <option value="aurix-4-argon">AURIX 4 Argon → AURIX 3.8 Pro</option>
                <option value="aurix-origin-ultra">AURIX ORIGIN Ultra → AURIX NOVA Flash</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#334155', display: 'block', marginBottom: '6px' }}>
                Rate Limit Cap (Requests / Min)
              </label>
              <input
                type="number"
                className="form-input"
                defaultValue={120}
                style={{ width: '100%' }}
              />
            </div>
          </div>

          <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '16px', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <button
              onClick={() => setSaveSuccess(true)}
              className="btn-standard btn-primary"
              style={{ height: '34px', fontSize: '12.5px' }}
            >
              Save Project Configuration
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
