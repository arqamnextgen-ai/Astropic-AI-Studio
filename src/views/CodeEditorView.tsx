import React, { useState } from 'react';
import { executeCode } from '../services/api';
import { Play, RotateCcw, Terminal, CheckCircle2, AlertTriangle, FileCode, Plus, Folder } from 'lucide-react';

export const CodeEditorView: React.FC = () => {
  const [language, setLanguage] = useState<'javascript' | 'python' | 'json'>('javascript');
  const [code, setCode] = useState<string>(`// ASTROPIC AI STUDIO — Sandboxed Code Runtime
function calculateDistributedQuotas(totalTokens, nodeCount) {
  console.log("Analyzing distributed topology across", nodeCount, "nodes...");
  const perNode = Math.floor(totalTokens / nodeCount);
  const remainder = totalTokens % nodeCount;
  
  const nodes = [];
  for (let i = 1; i <= nodeCount; i++) {
    const quota = perNode + (i === 1 ? remainder : 0);
    nodes.push({ nodeId: "astropic_node_" + i, allocatedQuota: quota });
    console.log("-> Configured node", i, "with quota:", quota);
  }
  return { status: "SUCCESS", nodesAllocated: nodes.length, total: totalTokens };
}

calculateDistributedQuotas(50000000, 4);`);

  const [executing, setExecuting] = useState(false);
  const [stdout, setStdout] = useState<string[]>([]);
  const [stderr, setStderr] = useState<string[]>([]);
  const [executionTime, setExecutionTime] = useState<number | null>(null);

  const handleRunCode = async () => {
    setExecuting(true);
    setStdout([]);
    setStderr([]);
    setExecutionTime(null);

    try {
      const resp = await executeCode({
        code,
        language,
        timeoutMs: 5000
      });
      setStdout(resp.stdout || []);
      setStderr(resp.stderr || []);
      setExecutionTime(resp.executionTimeMs);
    } catch (err: any) {
      setStderr([err.message || 'Execution error']);
    } finally {
      setExecuting(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="workspace-topbar">
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: 600 }}>Code Editor & Execution Sandbox</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Execute JavaScript, TypeScript, and Python snippets inside an isolated sandbox with memory boundaries and hard 5,000ms timeouts.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <select
            className="form-select"
            style={{ width: 'auto', height: '36px', fontSize: '12.5px' }}
            value={language}
            onChange={e => setLanguage(e.target.value as any)}
          >
            <option value="javascript">JavaScript (V8 Isolated VM)</option>
            <option value="python">Python 3.10 Runtime</option>
            <option value="json">JSON Validator</option>
          </select>

          <button onClick={handleRunCode} disabled={executing} className="btn-standard btn-primary">
            {executing ? <RotateCcw size={14} className="spin" /> : <Play size={14} />}
            <span>Run Code</span>
          </button>
        </div>
      </div>

      {/* Editor & Console Split */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1.2fr) minmax(340px, 0.8fr)', gap: '20px' }}>
        {/* Editor Box */}
        <div className="astropic-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '10px',
            fontSize: '12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FileCode size={14} color="var(--quantum-azure)" />
              <strong>sandbox_main.{language === 'python' ? 'py' : language === 'json' ? 'json' : 'js'}</strong>
            </div>
            <span className="tag-developer">HARD TIMEOUT: 5000MS</span>
          </div>

          <textarea
            className="code-editor-box"
            style={{ flex: 1, minHeight: '440px', outline: 'none', resize: 'vertical' }}
            value={code}
            onChange={e => setCode(e.target.value)}
          />
        </div>

        {/* Runtime Console Logs */}
        <div className="astropic-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '10px',
            paddingBottom: '8px',
            borderBottom: '1px solid var(--hairline-silk)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Terminal size={14} color="var(--crimson-prestige)" />
              <strong style={{ fontSize: '13px' }}>Sandbox Execution Output</strong>
            </div>
            {executionTime !== null && (
              <span className="tag-developer">{executionTime} ms</span>
            )}
          </div>

          <div className="code-editor-box" style={{ flex: 1, minHeight: '400px', overflowY: 'auto' }}>
            {executing ? (
              <div style={{ color: 'var(--quantum-azure)' }}>Executing within sandbox context...</div>
            ) : stdout.length === 0 && stderr.length === 0 ? (
              <div style={{ color: '#64748b' }}>Console output will stream here upon execution.</div>
            ) : (
              <>
                {stdout.map((line, idx) => (
                  <div key={`out_${idx}`} style={{ color: '#e2e8f0' }}>{line}</div>
                ))}
                {stderr.map((line, idx) => (
                  <div key={`err_${idx}`} style={{ color: '#ef4444' }}>{line}</div>
                ))}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
