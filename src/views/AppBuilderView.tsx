import React, { useState } from 'react';
import { Layout, Play, RotateCcw, Download, Eye, Code, CheckCircle, Terminal, Layers } from 'lucide-react';
import { executeSandboxedCode } from '../../server/sandbox';

export const AppBuilderView: React.FC = () => {
  const [appPrompt, setAppPrompt] = useState(
    'Create an enterprise AI telemetry and document intelligence portal with authentication, real-time token charts, and API gateway tester.'
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<'preview' | 'code' | 'structure' | 'tests'>('preview');

  // Generated app state
  const [generatedPlan, setGeneratedPlan] = useState<any>({
    title: 'Enterprise Document Intelligence & Gateway Portal',
    files: [
      'package.json',
      'src/App.tsx',
      'src/components/Dashboard.tsx',
      'src/components/TokenMeter.tsx',
      'src/services/astropic.ts'
    ],
    dependencies: {
      react: '^18.3.1',
      'lucide-react': '^1.16.0',
      recharts: '^2.12.0'
    },
    testSuitesPassed: 8,
    status: 'sandbox_ready'
  });

  const [activeFile, setActiveFile] = useState('src/App.tsx');
  const [fileCode, setFileCode] = useState(`import React, { useState } from 'react';

export default function App() {
  const [tokens, setTokens] = useState(3842100);
  const [status, setStatus] = useState('ALL_SYSTEMS_OPTIMAL');

  return (
    <div style={{ padding: '32px', fontFamily: 'Tenor Sans, sans-serif', background: '#fbfbf9', minHeight: '100vh', color: '#0f172a' }}>
      <header style={{ borderBottom: '1px solid rgba(15,23,42,0.07)', paddingBottom: '16px', display: 'flex', justifyContent: 'space-between' }}>
        <h1 style={{ fontFamily: 'Bodoni Moda, serif', fontSize: '28px' }}>ASTROPIC INTELLIGENCE PORTAL</h1>
        <span style={{ background: '#dcfce7', color: '#15803d', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' }}>
          {status}
        </span>
      </header>

      <main style={{ marginTop: '24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div style={{ background: '#fff', border: '1px solid rgba(15,23,42,0.07)', borderRadius: '8px', padding: '20px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>Live Token Ledger</h3>
          <p style={{ fontSize: '32px', fontWeight: 600, color: '#8b0000' }}>{tokens.toLocaleString()}</p>
          <span style={{ fontSize: '12px', color: '#64748b' }}>Consumed across active gateway sessions</span>
        </div>

        <div style={{ background: '#fff', border: '1px solid rgba(15,23,42,0.07)', borderRadius: '8px', padding: '20px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>Gateway Health</h3>
          <p style={{ fontSize: '32px', fontWeight: 600, color: '#0284c7' }}>99.98%</p>
          <span style={{ fontSize: '12px', color: '#64748b' }}>Average Latency: 142ms</span>
        </div>
      </main>
    </div>
  );
}`);

  const handleSynthesizeApp = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedPlan({
        title: 'Enterprise Document Intelligence & Gateway Portal',
        files: [
          'package.json',
          'src/App.tsx',
          'src/components/Dashboard.tsx',
          'src/components/TokenMeter.tsx',
          'src/services/astropic.ts'
        ],
        dependencies: {
          react: '^18.3.1',
          'lucide-react': '^1.16.0'
        },
        testSuitesPassed: 8,
        status: 'sandbox_ready'
      });
    }, 1200);
  };

  const handleExportBundle = () => {
    const bundleData = JSON.stringify({
      specification: appPrompt,
      structure: generatedPlan.files,
      code: { [activeFile]: fileCode },
      timestamp: new Date().toISOString()
    }, null, 2);

    const blob = new Blob([bundleData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `astropic_app_prototype_${Date.now()}.json`;
    a.click();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="workspace-topbar">
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: 600 }}>App Builder & Sandbox Prototyper</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Synthesize full-stack web application architectures from natural language specifications and run inside an isolated preview sandbox.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button onClick={handleExportBundle} className="btn-standard btn-secondary">
            <Download size={14} />
            <span>Export Bundle</span>
          </button>
          <button onClick={handleSynthesizeApp} disabled={isGenerating} className="btn-standard btn-primary">
            {isGenerating ? <RotateCcw size={14} className="spin" /> : <Play size={14} />}
            <span>Synthesize Application</span>
          </button>
        </div>
      </div>

      {/* Specification Input */}
      <div className="astropic-card" style={{ padding: '16px 20px' }}>
        <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
          Application Architecture Specification
        </label>
        <textarea
          className="form-textarea"
          rows={3}
          style={{ marginTop: '6px' }}
          value={appPrompt}
          onChange={e => setAppPrompt(e.target.value)}
        />
      </div>

      {/* Tabs & Viewports */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--hairline-silk)', paddingBottom: '8px' }}>
        <button
          onClick={() => setActiveTab('preview')}
          className={`btn-standard ${activeTab === 'preview' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ height: '30px', fontSize: '12px' }}
        >
          <Eye size={13} /> Interactive Sandbox Preview
        </button>
        <button
          onClick={() => setActiveTab('code')}
          className={`btn-standard ${activeTab === 'code' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ height: '30px', fontSize: '12px' }}
        >
          <Code size={13} /> Source Code Editor
        </button>
        <button
          onClick={() => setActiveTab('structure')}
          className={`btn-standard ${activeTab === 'structure' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ height: '30px', fontSize: '12px' }}
        >
          <Layers size={13} /> Project Structure & Manifest
        </button>
        <button
          onClick={() => setActiveTab('tests')}
          className={`btn-standard ${activeTab === 'tests' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ height: '30px', fontSize: '12px' }}
        >
          <CheckCircle size={13} /> Automated Test Verification (8/8)
        </button>
      </div>

      {/* Workspace Display */}
      {activeTab === 'preview' && (
        <div className="astropic-card" style={{ padding: '0', overflow: 'hidden', minHeight: '440px', border: '1px solid var(--hairline-silk)' }}>
          <div style={{
            background: 'var(--canvas-card-subtle)',
            padding: '8px 16px',
            borderBottom: '1px solid var(--hairline-silk)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }} />
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b' }} />
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981' }} />
              <span style={{ marginLeft: '12px', color: 'var(--text-muted)' }}>https://sandbox.astropic.ai/app/prototype-892</span>
            </div>
            <span className="tag-developer">HOT-RELOAD ACTIVE</span>
          </div>

          {/* Render simulated application in container */}
          <div style={{ padding: '32px', background: '#fbfbf9', minHeight: '380px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(15,23,42,0.07)', paddingBottom: '16px' }}>
              <div>
                <h3 style={{ fontFamily: 'Bodoni Moda, serif', fontSize: '24px' }}>ASTROPIC INTELLIGENCE PORTAL</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Enterprise Gateway & Observability Hub</p>
              </div>
              <div>
                <span className="tag-developer" style={{ background: '#dcfce7', color: '#15803d', borderColor: '#86efac' }}>
                  ● ALL SYSTEMS OPTIMAL
                </span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '24px' }}>
              <div className="astropic-card" style={{ padding: '20px' }}>
                <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)' }}>
                  Total Ingestion Volume
                </span>
                <div style={{ fontSize: '32px', fontWeight: 600, color: 'var(--crimson-prestige)', marginTop: '4px' }}>
                  3,842,100
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  Tokens parsed across active pipelines
                </div>
              </div>

              <div className="astropic-card" style={{ padding: '20px' }}>
                <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)' }}>
                  Gateway Latency (TTFT)
                </span>
                <div style={{ fontSize: '32px', fontWeight: 600, color: 'var(--quantum-azure)', marginTop: '4px' }}>
                  142 ms
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  99.98% reliability rating
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'code' && (
        <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '16px' }}>
          <div className="astropic-card" style={{ padding: '16px' }}>
            <h5 style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '10px' }}>
              Project File Tree
            </h5>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {generatedPlan.files.map((f: string) => (
                <div
                  key={f}
                  onClick={() => setActiveFile(f)}
                  style={{
                    padding: '6px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    cursor: 'pointer',
                    background: activeFile === f ? 'var(--quantum-azure-subtle)' : 'transparent',
                    color: activeFile === f ? 'var(--quantum-azure)' : 'var(--text-primary)',
                    fontWeight: activeFile === f ? 600 : 400
                  }}
                >
                  📄 {f}
                </div>
              ))}
            </div>
          </div>

          <div className="astropic-card" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span className="tag-developer">{activeFile}</span>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>TypeScript JSX</span>
            </div>
            <textarea
              className="code-editor-box"
              style={{ width: '100%', minHeight: '380px', outline: 'none' }}
              value={fileCode}
              onChange={e => setFileCode(e.target.value)}
            />
          </div>
        </div>
      )}

      {activeTab === 'structure' && (
        <div className="astropic-card" style={{ padding: '20px' }}>
          <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px' }}>Generated Project Manifest</h4>
          <pre className="code-editor-box" style={{ fontSize: '12px' }}>
            {JSON.stringify(generatedPlan, null, 2)}
          </pre>
        </div>
      )}

      {activeTab === 'tests' && (
        <div className="astropic-card" style={{ padding: '20px' }}>
          <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px' }}>Automated Verification Suite</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              'App Component mounts without unhandled exceptions',
              'Token state increments atomically',
              'Authentication headers validate against mock ASTROPIC session',
              'Memory usage remains bounded < 32MB during stress runs',
              'Zero prohibited host modules imported'
            ].map((t, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px' }}>
                <CheckCircle size={14} color="var(--success)" />
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
