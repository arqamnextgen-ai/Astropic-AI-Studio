import React, { useState, useEffect } from 'react';
import { PromptTemplateItem, Model } from '../types';
import { fetchPrompts, savePrompt, createPromptSnapshot, executeChatCompletion } from '../services/api';
import { Plus, History, Play, RotateCcw, Copy, Check, Save, Code, Variable } from 'lucide-react';

interface PromptLabProps {
  models: Model[];
}

export const PromptLabView: React.FC<PromptLabProps> = ({ models }) => {
  const [prompts, setPrompts] = useState<PromptTemplateItem[]>([]);
  const [selectedPrompt, setSelectedPrompt] = useState<PromptTemplateItem | null>(null);
  const [name, setName] = useState('');
  const [systemPrompt, setSystemPrompt] = useState('');
  const [userPrompt, setUserPrompt] = useState('');
  const [variableValues, setVariableValues] = useState<Record<string, string>>({
    topic: 'Distributed Raft Consensus',
    environment: 'Financial High-Frequency Trading'
  });
  const [selectedModelId, setSelectedModelId] = useState<string>(models[0]?.id || 'astropic-origin-ultra');

  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    loadPrompts();
  }, []);

  const loadPrompts = async () => {
    try {
      const data = await fetchPrompts();
      setPrompts(data);
      if (data.length > 0 && !selectedPrompt) {
        selectPrompt(data[0]);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const selectPrompt = (p: PromptTemplateItem) => {
    setSelectedPrompt(p);
    setName(p.name);
    setSystemPrompt(p.systemPrompt);
    setUserPrompt(p.userPrompt);
    // Initialize variable inputs
    const initialVars: Record<string, string> = {};
    p.variables.forEach(v => {
      initialVars[v] = variableValues[v] || `[Sample ${v}]`;
    });
    setVariableValues(initialVars);
  };

  // Extract variables dynamically as user types
  const extractedVariables = Array.from(new Set(
    (userPrompt.match(/\{\{([a-zA-Z0-9_]+)\}\}/g) || []).map(v => v.replace(/\{\{|\}\}/g, ''))
  ));

  const handleVariableChange = (varName: string, val: string) => {
    setVariableValues(prev => ({ ...prev, [varName]: val }));
  };

  const interpolatePrompt = () => {
    let result = userPrompt;
    extractedVariables.forEach(v => {
      const val = variableValues[v] || `{{${v}}}`;
      result = result.replace(new RegExp(`\\{\\{${v}\\}\\}`, 'g'), val);
    });
    return result;
  };

  const handleRunPrompt = async () => {
    const interpolated = interpolatePrompt();
    setLoading(true);
    try {
      const messages: Array<{ role: 'system' | 'user'; content: string }> = [];
      if (systemPrompt.trim()) {
        messages.push({ role: 'system', content: systemPrompt.trim() });
      }
      messages.push({ role: 'user', content: interpolated });

      const resp = await executeChatCompletion({
        model: selectedModelId,
        messages,
        temperature: 0.7
      });
      setOutput(resp.choices[0]?.message?.content || '');
    } catch (err: any) {
      setOutput(`[Execution Error]: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSnapshot = async () => {
    if (!selectedPrompt) {
      // Create new
      const created = await savePrompt({ name: name || 'Custom Prompt Template', systemPrompt, userPrompt });
      setNotification('New prompt template created!');
      loadPrompts();
    } else {
      // Snapshot
      const updated = await createPromptSnapshot(selectedPrompt.id, { systemPrompt, userPrompt });
      setSelectedPrompt(updated);
      setNotification(`Prompt snapshot v${updated.version} recorded!`);
      loadPrompts();
    }
    setTimeout(() => setNotification(null), 3000);
  };

  const handleCreateNew = () => {
    setSelectedPrompt(null);
    setName('New Prompt Experiment');
    setSystemPrompt('You are an expert advisor.');
    setUserPrompt('Synthesize a detailed overview of {{topic}} for {{audience}} in {{format}} format.');
    setVariableValues({ topic: 'Quantum Cryptography', audience: 'Staff Engineers', format: 'Technical Whitepaper' });
    setOutput('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="workspace-topbar">
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: 600 }}>Prompt Lab</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Design, parameterize, and version control prompt templates with dynamic variable interpolation.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {notification && (
            <span style={{ fontSize: '12px', color: 'var(--success)', fontWeight: 600 }}>{notification}</span>
          )}
          <button onClick={handleCreateNew} className="btn-standard btn-secondary">
            <Plus size={14} />
            <span>New Template</span>
          </button>
          <button onClick={handleSaveSnapshot} className="btn-standard btn-primary">
            <Save size={14} />
            <span>{selectedPrompt ? `Snapshot v${selectedPrompt.version + 1}` : 'Save Template'}</span>
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr 1fr', gap: '20px' }}>
        {/* Left Column: Template List & Version History */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="astropic-card" style={{ padding: '16px' }}>
            <h4 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>
              Saved Prompt Templates
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {prompts.map(p => (
                <div
                  key={p.id}
                  onClick={() => selectPrompt(p)}
                  style={{
                    padding: '8px 10px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '12.5px',
                    backgroundColor: selectedPrompt?.id === p.id ? 'var(--crimson-subtle)' : '#ffffff',
                    color: selectedPrompt?.id === p.id ? 'var(--crimson-prestige)' : 'var(--text-primary)',
                    border: `1px solid ${selectedPrompt?.id === p.id ? 'var(--crimson-border)' : 'var(--hairline-silk)'}`
                  }}
                >
                  <div style={{ fontWeight: 600 }}>{p.name}</div>
                  <div style={{ fontSize: '10.5px', color: 'var(--text-muted)', marginTop: '2px' }}>
                    v{p.version} • {p.variables.length} variables
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedPrompt && selectedPrompt.history && (
            <div className="astropic-card" style={{ padding: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                <History size={14} color="var(--quantum-azure)" />
                <h4 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Version Timeline
                </h4>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {selectedPrompt.history.map((hist, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '8px',
                      background: 'var(--canvas-card-subtle)',
                      borderRadius: '4px',
                      fontSize: '11px',
                      borderLeft: '2px solid var(--quantum-azure)'
                    }}
                  >
                    <strong>Version {hist.version}</strong>
                    <div style={{ color: 'var(--text-muted)' }}>{new Date(hist.timestamp).toLocaleTimeString()}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Center Column: Prompt Editors & Variable Inputs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="astropic-card" style={{ padding: '16px 20px' }}>
            <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              Template Name
            </label>
            <input
              type="text"
              className="form-input"
              style={{ marginTop: '4px' }}
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <div className="astropic-card" style={{ padding: '16px 20px' }}>
            <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              System Prompt
            </label>
            <textarea
              className="form-textarea"
              style={{ marginTop: '4px' }}
              rows={3}
              value={systemPrompt}
              onChange={e => setSystemPrompt(e.target.value)}
            />
          </div>

          <div className="astropic-card" style={{ padding: '16px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
              <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                User Prompt Template
              </label>
              <span style={{ fontSize: '11px', color: 'var(--quantum-azure)' }}>Use &#123;&#123;variable&#125;&#125; syntax</span>
            </div>
            <textarea
              className="form-textarea"
              rows={5}
              value={userPrompt}
              onChange={e => setUserPrompt(e.target.value)}
            />
          </div>

          {/* Dynamic Variable Form */}
          {extractedVariables.length > 0 && (
            <div className="astropic-card" style={{ padding: '16px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                <Variable size={14} color="var(--crimson-prestige)" />
                <h4 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase' }}>Active Variable Bindings</h4>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {extractedVariables.map(v => (
                  <div key={v}>
                    <label style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--quantum-azure)' }}>
                      &#123;&#123;{v}&#125;&#125;
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      style={{ marginTop: '2px', padding: '6px 10px', fontSize: '12px' }}
                      value={variableValues[v] || ''}
                      onChange={e => handleVariableChange(v, e.target.value)}
                      placeholder={`Enter value for ${v}`}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <select
              className="form-select"
              value={selectedModelId}
              onChange={e => setSelectedModelId(e.target.value)}
              style={{ flex: 1 }}
            >
              {models.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>

            <button onClick={handleRunPrompt} disabled={loading} className="btn-standard btn-primary">
              {loading ? <RotateCcw size={14} className="spin" /> : <Play size={14} />}
              <span>Test Prompt</span>
            </button>
          </div>
        </div>

        {/* Right Column: Interpolation Preview & Output */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="astropic-card" style={{ padding: '16px 20px' }}>
            <h4 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
              Interpolated Prompt Preview
            </h4>
            <div style={{
              fontSize: '12.5px',
              backgroundColor: 'var(--canvas-card-subtle)',
              padding: '12px',
              borderRadius: '6px',
              border: '1px solid var(--hairline-silk)',
              fontStyle: 'italic',
              color: 'var(--text-secondary)'
            }}>
              "{interpolatePrompt()}"
            </div>
          </div>

          <div className="astropic-card" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <h4 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Test Output
              </h4>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(output);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="btn-standard btn-secondary"
                style={{ height: '26px', padding: '0 8px', fontSize: '11px' }}
              >
                {copied ? <Check size={12} color="var(--success)" /> : <Copy size={12} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div style={{
              flex: 1,
              whiteSpace: 'pre-wrap',
              fontSize: '13px',
              lineHeight: 1.6,
              overflowY: 'auto',
              minHeight: '260px',
              color: output ? 'var(--text-primary)' : 'var(--text-muted)'
            }}>
              {loading ? 'Synthesizing response for interpolated prompt...' : output || 'Run prompt to inspect output.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
