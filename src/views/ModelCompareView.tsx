import React, { useState } from 'react';
import { Model } from '../types';
import { executeCompare } from '../services/api';
import { Play, RotateCcw, GitCompare, Download, CheckCircle, Clock, DollarSign, Layers } from 'lucide-react';

interface ModelCompareProps {
  models: Model[];
}

export const ModelCompareView: React.FC<ModelCompareProps> = ({ models }) => {
  const [selectedModelIds, setSelectedModelIds] = useState<string[]>([
    'astropic-origin-ultra',
    'astropic-nova-flash'
  ]);
  const [prompt, setPrompt] = useState<string>(
    'Synthesize a production deployment strategy for an autonomous multi-agent microservice pipeline.'
  );
  const [temperature, setTemperature] = useState<number>(0.7);
  const [loading, setLoading] = useState<boolean>(false);
  const [results, setResults] = useState<Array<{
    modelId: string;
    success: boolean;
    content: string | null;
    error?: string;
    usage: {
      prompt_tokens: number;
      completion_tokens: number;
      total_tokens: number;
      cost_usd: number;
      latency_ms: number;
    } | null;
  }>>([]);

  const toggleModel = (id: string) => {
    if (selectedModelIds.includes(id)) {
      if (selectedModelIds.length > 1) {
        setSelectedModelIds(selectedModelIds.filter(m => m !== id));
      }
    } else {
      if (selectedModelIds.length < 4) {
        setSelectedModelIds([...selectedModelIds, id]);
      }
    }
  };

  const handleRunCompare = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const resp = await executeCompare({
        models: selectedModelIds,
        prompt: prompt.trim(),
        temperature
      });
      setResults(resp.results || []);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleExportMarkdown = () => {
    if (results.length === 0) return;
    let md = `# ASTROPIC AI STUDIO — Multi-Model Comparison Report\n\n**Prompt:** "${prompt}"\n**Date:** ${new Date().toISOString()}\n\n---\n\n`;
    results.forEach(r => {
      const modelDef = models.find(m => m.id === r.modelId);
      md += `## Model: ${modelDef?.name || r.modelId}\n`;
      if (r.usage) {
        md += `- **Latency:** ${r.usage.latency_ms} ms\n`;
        md += `- **Tokens:** ${r.usage.total_tokens} (${r.usage.prompt_tokens} in / ${r.usage.completion_tokens} out)\n`;
        md += `- **Cost:** $${r.usage.cost_usd.toFixed(5)}\n\n`;
      }
      md += `### Response:\n${r.content || r.error}\n\n---\n\n`;
    });

    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `astropic_comparison_${Date.now()}.md`;
    a.click();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="workspace-topbar">
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: 600 }}>Model Comparison Lab</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Execute prompts simultaneously across multiple foundation architectures to evaluate latency, cost, and qualitative differences.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {results.length > 0 && (
            <button onClick={handleExportMarkdown} className="btn-standard btn-secondary">
              <Download size={14} />
              <span>Export Report</span>
            </button>
          )}
          <button onClick={handleRunCompare} disabled={loading} className="btn-standard btn-primary">
            {loading ? <RotateCcw size={14} className="spin" /> : <Play size={14} />}
            <span>Compare Models ({selectedModelIds.length})</span>
          </button>
        </div>
      </div>

      {/* Model Selection Row */}
      <div className="astropic-card" style={{ padding: '16px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
          <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
            Select Target Models (Choose up to 4 for side-by-side execution)
          </label>
          <span style={{ fontSize: '11px', color: 'var(--quantum-azure)' }}>
            {selectedModelIds.length} / 4 Selected
          </span>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {models.map(m => {
            const isSelected = selectedModelIds.includes(m.id);
            return (
              <button
                key={m.id}
                onClick={() => toggleModel(m.id)}
                className="btn-standard"
                style={{
                  height: '32px',
                  padding: '0 12px',
                  fontSize: '12px',
                  backgroundColor: isSelected ? 'var(--crimson-prestige)' : '#ffffff',
                  color: isSelected ? '#ffffff' : 'var(--text-primary)',
                  border: `1px solid ${isSelected ? 'var(--crimson-prestige)' : 'var(--hairline-silk-strong)'}`
                }}
              >
                {isSelected && <CheckCircle size={12} />}
                <span>{m.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Prompt Input */}
      <div className="astropic-card" style={{ padding: '16px 20px' }}>
        <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
          Shared Comparison Prompt
        </label>
        <textarea
          className="form-textarea"
          style={{ marginTop: '6px' }}
          rows={3}
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
        />
      </div>

      {/* Side-by-Side Response Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${Math.max(1, selectedModelIds.length)}, minmax(280px, 1fr))`,
        gap: '20px',
        alignItems: 'stretch'
      }}>
        {selectedModelIds.map(modelId => {
          const modelDef = models.find(m => m.id === modelId);
          const result = results.find(r => r.modelId === modelId);

          return (
            <div key={modelId} className="astropic-card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{
                paddingBottom: '12px',
                borderBottom: '1px solid var(--hairline-silk)',
                marginBottom: '12px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span className="tag-prestige">{modelDef?.family || 'MODEL'}</span>
                  {result?.usage && (
                    <span className="tag-developer" style={{ fontSize: '10px' }}>
                      {result.usage.latency_ms} ms
                    </span>
                  )}
                </div>
                <h4 style={{ fontSize: '15px', fontWeight: 600 }}>{modelDef?.name || modelId}</h4>
              </div>

              {/* Metrics Bar if result exists */}
              {result?.usage && (
                <div style={{
                  display: 'flex',
                  gap: '8px',
                  background: 'var(--canvas-card-subtle)',
                  padding: '8px 10px',
                  borderRadius: '6px',
                  fontSize: '11px',
                  marginBottom: '12px'
                }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                    <Clock size={11} color="var(--quantum-azure)" /> {result.usage.latency_ms}ms
                  </span>
                  <span>•</span>
                  <span>{result.usage.total_tokens} tokens</span>
                  <span>•</span>
                  <span style={{ color: 'var(--success)', fontWeight: 600 }}>${result.usage.cost_usd.toFixed(5)}</span>
                </div>
              )}

              {/* Content body */}
              <div style={{
                flex: 1,
                fontSize: '13px',
                lineHeight: 1.6,
                whiteSpace: 'pre-wrap',
                minHeight: '260px',
                color: result ? 'var(--text-primary)' : 'var(--text-muted)'
              }}>
                {loading ? (
                  <div style={{ color: 'var(--quantum-azure)', paddingTop: '30px', textAlign: 'center' }}>
                    <RotateCcw size={16} className="spin" style={{ margin: '0 auto 8px auto' }} />
                    <p>Executing model inference...</p>
                  </div>
                ) : result ? (
                  result.content || result.error
                ) : (
                  <div style={{ color: 'var(--text-muted)', paddingTop: '50px', textAlign: 'center' }}>
                    Click "Compare Models" to execute prompt against this architecture.
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
