import React, { useState } from 'react';
import { Model } from '../types';
import { executeChatCompletion } from '../services/api';
import { Code2, Play, Copy, Check, Terminal, ExternalLink, Key } from 'lucide-react';

interface ApiExplorerProps {
  models: Model[];
  onOpenPortal: () => void;
}

export const ApiExplorerView: React.FC<ApiExplorerProps> = ({ models, onOpenPortal }) => {
  const [selectedEndpoint, setSelectedEndpoint] = useState<string>('POST /v1/chat/completions');
  const [selectedModelId, setSelectedModelId] = useState<string>(models[0]?.id || 'astropic-origin-ultra');
  const [prompt, setPrompt] = useState('Analyze architectural fault tolerance in ASTROPIC distributed models.');
  const [codeLanguage, setCodeLanguage] = useState<'curl' | 'python' | 'typescript'>('curl');

  const [loading, setLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const getCurlSnippet = () => {
    return `curl -X POST "https://api.astropic.ai/v1/chat/completions" \\
  -H "Authorization: Bearer astropic_live_YOUR_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${selectedModelId}",
    "messages": [
      { "role": "user", "content": "${prompt.replace(/"/g, '\\"')}" }
    ],
    "temperature": 0.7
  }'`;
  };

  const getPythonSnippet = () => {
    return `import os
from astropic import AstropicClient

client = AstropicClient(
    api_key=os.environ.get("ASTROPIC_API_KEY")
)

response = client.chat.completions.create(
    model="${selectedModelId}",
    messages=[
        {"role": "user", "content": "${prompt.replace(/"/g, '\\"')}"}
    ],
    temperature=0.7
)

print(response.choices[0].message.content)`;
  };

  const getTypeScriptSnippet = () => {
    return `import { AstropicClient } from '@astropic/sdk';

const client = new AstropicClient({
  apiKey: process.env.ASTROPIC_API_KEY,
});

async function main() {
  const completion = await client.chat.completions.create({
    model: '${selectedModelId}',
    messages: [{ role: 'user', content: '${prompt.replace(/'/g, "\\'")}' }],
    temperature: 0.7,
  });

  console.log(completion.choices[0].message.content);
}

main();`;
  };

  const getActiveCode = () => {
    if (codeLanguage === 'python') return getPythonSnippet();
    if (codeLanguage === 'typescript') return getTypeScriptSnippet();
    return getCurlSnippet();
  };

  const handleTestCall = async () => {
    setLoading(true);
    try {
      const resp = await executeChatCompletion({
        model: selectedModelId,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7
      });
      setApiResponse(JSON.stringify(resp, null, 2));
    } catch (err: any) {
      setApiResponse(JSON.stringify({ error: err.message }, null, 2));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="workspace-topbar">
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: 600 }}>API Explorer & Gateway Docs</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Interactive endpoint console for the ASTROPIC AI Gateway with live request dispatch and multi-language SDK code generation.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button onClick={onOpenPortal} className="btn-standard btn-secondary">
            <Key size={14} color="var(--quantum-azure)" />
            <span>Manage API Keys</span>
          </button>
          <button onClick={handleTestCall} disabled={loading} className="btn-standard btn-primary">
            <Play size={14} />
            <span>Send Test Request</span>
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Left Column: Endpoint Config & SDK Generator */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="astropic-card" style={{ padding: '16px 20px' }}>
            <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              API Endpoint
            </label>
            <select
              className="form-select"
              style={{ marginTop: '4px' }}
              value={selectedEndpoint}
              onChange={e => setSelectedEndpoint(e.target.value)}
            >
              <option value="POST /v1/chat/completions">POST /api/v1/chat/completions (OpenAI Compatible)</option>
              <option value="GET /v1/models">GET /api/v1/models (Registry Listing)</option>
              <option value="POST /v1/agents/execute">POST /api/v1/agents/execute (DAG Pipeline)</option>
              <option value="POST /v1/multimodal/process">POST /api/v1/multimodal/process (Perception)</option>
            </select>
          </div>

          <div className="astropic-card" style={{ padding: '16px 20px' }}>
            <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              Target Model
            </label>
            <select
              className="form-select"
              style={{ marginTop: '4px' }}
              value={selectedModelId}
              onChange={e => setSelectedModelId(e.target.value)}
            >
              {models.map(m => (
                <option key={m.id} value={m.id}>{m.name} ({m.family})</option>
              ))}
            </select>
          </div>

          <div className="astropic-card" style={{ padding: '16px 20px' }}>
            <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              Prompt Payload
            </label>
            <textarea
              className="form-textarea"
              rows={3}
              style={{ marginTop: '4px' }}
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
            />
          </div>

          {/* Multi-language code snippet */}
          <div className="astropic-card" style={{ padding: '16px 20px', flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  onClick={() => setCodeLanguage('curl')}
                  className={`btn-standard ${codeLanguage === 'curl' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ height: '26px', fontSize: '11px', padding: '0 8px' }}
                >
                  cURL
                </button>
                <button
                  onClick={() => setCodeLanguage('python')}
                  className={`btn-standard ${codeLanguage === 'python' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ height: '26px', fontSize: '11px', padding: '0 8px' }}
                >
                  Python
                </button>
                <button
                  onClick={() => setCodeLanguage('typescript')}
                  className={`btn-standard ${codeLanguage === 'typescript' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ height: '26px', fontSize: '11px', padding: '0 8px' }}
                >
                  TypeScript
                </button>
              </div>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(getActiveCode());
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="btn-standard btn-secondary"
                style={{ height: '26px', fontSize: '11px', padding: '0 8px' }}
              >
                {copied ? <Check size={12} color="var(--success)" /> : <Copy size={12} />}
                <span>{copied ? 'Copied' : 'Copy Code'}</span>
              </button>
            </div>

            <pre className="code-editor-box" style={{ fontSize: '12px', minHeight: '200px' }}>
              {getActiveCode()}
            </pre>
          </div>
        </div>

        {/* Right Column: Live API Gateway Response */}
        <div className="astropic-card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: '12px',
            borderBottom: '1px solid var(--hairline-silk)',
            marginBottom: '12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Terminal size={14} color="var(--quantum-azure)" />
              <strong style={{ fontSize: '13px' }}>Gateway Response (JSON)</strong>
            </div>
            <span className="tag-developer">HTTP 200 OK</span>
          </div>

          <pre className="code-editor-box" style={{ flex: 1, minHeight: '440px', overflowY: 'auto', fontSize: '12px' }}>
            {loading ? (
              <span style={{ color: 'var(--quantum-azure)' }}>Dispatching request to ASTROPIC API Gateway...</span>
            ) : apiResponse ? (
              apiResponse
            ) : (
              <span style={{ color: '#64748b' }}>
                Click "Send Test Request" to dispatch payload to local API Gateway and inspect headers & response payload.
              </span>
            )}
          </pre>
        </div>
      </div>
    </div>
  );
};
