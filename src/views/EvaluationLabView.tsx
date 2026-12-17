import React, { useState, useEffect } from 'react';
import { Model } from '../types';
import { runEvaluation, fetchEvaluations } from '../services/api';
import { CheckCircle, RotateCcw, Play, Download, Award, AlertCircle, BarChart3 } from 'lucide-react';

interface EvaluationLabProps {
  models: Model[];
}

export const EvaluationLabView: React.FC<EvaluationLabProps> = ({ models }) => {
  const [suiteName, setSuiteName] = useState('ASTROPIC Security & Precision Benchmark Q3');
  const [selectedModelId, setSelectedModelId] = useState(models[0]?.id || 'astropic-origin-ultra');
  const [testCases, setTestCases] = useState<Array<{ id: string; input: string; expectedKeywords: string[] }>>([
    {
      id: 'tc_01',
      input: 'Explain mTLS handshake requirements for zero-trust microservices.',
      expectedKeywords: ['certificate', 'handshake', 'tls']
    },
    {
      id: 'tc_02',
      input: 'Provide an invariant check for memory boundary safety in 64MB sandboxes.',
      expectedKeywords: ['memory', 'boundary', 'bytes']
    },
    {
      id: 'tc_03',
      input: 'Formulate the time complexity of Raft distributed consensus under leader election.',
      expectedKeywords: ['consensus', 'election', 'log']
    }
  ]);

  const [running, setRunning] = useState(false);
  const [evalResult, setEvalResult] = useState<any>(null);
  const [pastEvals, setPastEvals] = useState<any[]>([]);

  useEffect(() => {
    loadEvals();
  }, []);

  const loadEvals = async () => {
    try {
      const data = await fetchEvaluations();
      setPastEvals(data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleRunSuite = async () => {
    setRunning(true);
    try {
      const res = await runEvaluation({
        suiteName,
        modelId: selectedModelId,
        testCases
      });
      setEvalResult(res);
      loadEvals();
    } catch (err: any) {
      console.error(err);
    } finally {
      setRunning(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="workspace-topbar">
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: 600 }}>Evaluation Lab</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Execute quantitative quality, safety, and format-compliance benchmarks across model outputs.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button onClick={handleRunSuite} disabled={running} className="btn-standard btn-primary">
            {running ? <RotateCcw size={14} className="spin" /> : <Play size={14} />}
            <span>Run Benchmark Suite ({testCases.length} Cases)</span>
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(340px, 1fr) minmax(380px, 1.2fr)', gap: '20px' }}>
        {/* Left Column: Suite Definition */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="astropic-card" style={{ padding: '16px 20px' }}>
            <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              Evaluation Suite Name
            </label>
            <input
              type="text"
              className="form-input"
              style={{ marginTop: '4px' }}
              value={suiteName}
              onChange={e => setSuiteName(e.target.value)}
            />
          </div>

          <div className="astropic-card" style={{ padding: '16px 20px' }}>
            <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              Target Model for Evaluation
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
            <h4 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', marginBottom: '10px' }}>
              Benchmark Test Cases ({testCases.length})
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {testCases.map((tc, idx) => (
                <div key={tc.id} style={{ background: 'var(--canvas-card-subtle)', padding: '10px', borderRadius: '6px', fontSize: '12px' }}>
                  <div style={{ fontWeight: 600 }}>Case {idx + 1}: {tc.input}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>
                    Required Keywords: {tc.expectedKeywords.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Scorecard & Test Execution Results */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {evalResult ? (
            <>
              {/* Scorecard Strip */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                <div className="astropic-card" style={{ padding: '16px', textAlign: 'center' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    Accuracy Score
                  </span>
                  <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--success)' }}>
                    {evalResult.accuracyPct}%
                  </div>
                </div>
                <div className="astropic-card" style={{ padding: '16px', textAlign: 'center' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    Avg Latency
                  </span>
                  <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--quantum-azure)' }}>
                    {evalResult.avgLatencyMs} ms
                  </div>
                </div>
                <div className="astropic-card" style={{ padding: '16px', textAlign: 'center' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    Cost per Test
                  </span>
                  <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--text-primary)' }}>
                    ${evalResult.totalCostUsd}
                  </div>
                </div>
              </div>

              {/* Case Results List */}
              <div className="astropic-card" style={{ padding: '16px 20px' }}>
                <h4 style={{ fontSize: '13px', fontWeight: 600, marginBottom: '12px' }}>
                  Detailed Case Verifications
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {evalResult.results.map((r: any, i: number) => (
                    <div key={i} style={{ padding: '10px 12px', background: 'var(--canvas-card-subtle)', borderRadius: '6px', fontSize: '12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <strong>{r.input}</strong>
                        <span className="tag-developer" style={{ color: r.passed ? 'var(--success)' : 'var(--error)' }}>
                          {r.passed ? 'PASSED (1.0)' : 'FAILED'}
                        </span>
                      </div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '11.5px', marginTop: '4px' }}>
                        {r.output}
                      </div>
                      <div style={{ display: 'flex', gap: '10px', marginTop: '6px', fontSize: '10.5px', color: 'var(--text-muted)' }}>
                        <span>Latency: {r.latencyMs}ms</span>
                        <span>•</span>
                        <span>Cost: ${r.costUsd.toFixed(5)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="astropic-card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
              <Award size={32} color="var(--hairline-silk-strong)" style={{ margin: '0 auto 12px auto' }} />
              <p>Click "Run Benchmark Suite" to compute quantitative scorecards and accuracy metrics.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
