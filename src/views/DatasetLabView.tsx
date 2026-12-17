import React, { useState, useEffect } from 'react';
import { analyzeDataset, fetchDatasets } from '../services/api';
import { Database, Upload, Download, CheckCircle, AlertTriangle, Layers, Split, RefreshCw } from 'lucide-react';

export const DatasetLabView: React.FC = () => {
  const [datasets, setDatasets] = useState<any[]>([]);
  const [datasetName, setDatasetName] = useState('Enterprise Customer Support Inquiries');
  const [csvContent, setCsvContent] = useState(`id,user_query,category,priority,status
101,"How do I configure mTLS on Astropic API Gateway?",security,critical,resolved
102,"Does NOVA Flash support 128k context windows?",models,medium,open
103,"What is the token pricing for ORIGIN Ultra?",billing,high,resolved
104,"Unable to parse OCR bounding box in SPECTRA Vision",multimodal,high,in_progress
105,"How do I add a HumanApproval node to my agent DAG?",agents,medium,open
106,"How do I configure mTLS on Astropic API Gateway?",security,critical,resolved`);

  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  useEffect(() => {
    loadDatasets();
  }, []);

  const loadDatasets = async () => {
    try {
      const data = await fetchDatasets();
      setDatasets(data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const res = await analyzeDataset(datasetName, csvContent, 'csv');
      setAnalysisResult(res);
      loadDatasets();
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="workspace-topbar">
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: 600 }}>Dataset Lab</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Ingest structured evaluation datasets, validate schemas, detect anomalies and duplicate rows, and generate train/test splits.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button onClick={handleAnalyze} disabled={loading} className="btn-standard btn-primary">
            {loading ? <RefreshCw size={14} className="spin" /> : <Layers size={14} />}
            <span>Ingest & Analyze Dataset</span>
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(320px, 1fr) minmax(380px, 1.2fr)', gap: '20px' }}>
        {/* Left Column: Input and Ingestion */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="astropic-card" style={{ padding: '16px 20px' }}>
            <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              Dataset Name
            </label>
            <input
              type="text"
              className="form-input"
              style={{ marginTop: '4px' }}
              value={datasetName}
              onChange={e => setDatasetName(e.target.value)}
            />
          </div>

          <div className="astropic-card" style={{ padding: '16px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                CSV / JSON Content
              </label>
              <span className="tag-developer">Format: CSV</span>
            </div>
            <textarea
              className="form-textarea"
              rows={10}
              style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}
              value={csvContent}
              onChange={e => setCsvContent(e.target.value)}
            />
          </div>

          {/* Persisted Datasets */}
          <div className="astropic-card" style={{ padding: '16px 20px' }}>
            <h4 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>
              Registered Project Datasets ({datasets.length})
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {datasets.map(d => (
                <div key={d.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', padding: '6px 8px', background: 'var(--canvas-card-subtle)', borderRadius: '4px' }}>
                  <span>📄 {d.name}</span>
                  <span className="tag-developer">{d.recordCount} rows</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Schema Analysis & Split Preview */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {analysisResult ? (
            <>
              {/* Summary Metrics */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
                <div className="astropic-card" style={{ padding: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Total Records</div>
                  <div style={{ fontSize: '20px', fontWeight: 600 }}>{analysisResult.rowCount}</div>
                </div>
                <div className="astropic-card" style={{ padding: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Columns</div>
                  <div style={{ fontSize: '20px', fontWeight: 600 }}>{analysisResult.columns.length}</div>
                </div>
                <div className="astropic-card" style={{ padding: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Missing Fields</div>
                  <div style={{ fontSize: '20px', fontWeight: 600, color: analysisResult.missingCount > 0 ? 'var(--warning)' : 'var(--success)' }}>
                    {analysisResult.missingCount}
                  </div>
                </div>
                <div className="astropic-card" style={{ padding: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Duplicates</div>
                  <div style={{ fontSize: '20px', fontWeight: 600, color: analysisResult.duplicateCount > 0 ? 'var(--crimson-prestige)' : 'var(--success)' }}>
                    {analysisResult.duplicateCount}
                  </div>
                </div>
              </div>

              {/* Train / Test Split Breakdown */}
              <div className="astropic-card" style={{ padding: '16px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Split size={14} color="var(--quantum-azure)" />
                    <h4 style={{ fontSize: '13px', fontWeight: 600 }}>Train / Test Split (80 / 20)</h4>
                  </div>
                  <span className="tag-developer">DETERMINISTIC PARTITION</span>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <div style={{ flex: 4, background: 'var(--canvas-card-subtle)', padding: '10px', borderRadius: '6px', border: '1px solid var(--hairline-silk)' }}>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Train Partition (80%)</div>
                    <strong style={{ fontSize: '16px' }}>{analysisResult.trainSplitCount} Rows</strong>
                  </div>
                  <div style={{ flex: 1, background: 'var(--canvas-card-subtle)', padding: '10px', borderRadius: '6px', border: '1px solid var(--hairline-silk)' }}>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Test Partition (20%)</div>
                    <strong style={{ fontSize: '16px' }}>{analysisResult.testSplitCount} Rows</strong>
                  </div>
                </div>
              </div>

              {/* Data Table Preview */}
              <div className="astropic-card" style={{ padding: '16px 20px', overflowX: 'auto' }}>
                <h4 style={{ fontSize: '13px', fontWeight: 600, marginBottom: '10px' }}>Record Ingestion Preview</h4>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                  <thead>
                    <tr style={{ background: 'var(--canvas-card-subtle)', borderBottom: '1px solid var(--hairline-silk-strong)' }}>
                      {analysisResult.columns.map((col: string) => (
                        <th key={col} style={{ padding: '8px', textAlign: 'left', fontWeight: 600 }}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {analysisResult.previewRows.map((row: any, i: number) => (
                      <tr key={i} style={{ borderBottom: '1px solid var(--hairline-silk)' }}>
                        {analysisResult.columns.map((col: string) => (
                          <td key={col} style={{ padding: '8px' }}>{String(row[col] ?? '')}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="astropic-card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
              <Database size={32} color="var(--hairline-silk-strong)" style={{ margin: '0 auto 12px auto' }} />
              <p>Click "Ingest & Analyze Dataset" to generate schema diagnostics and train/test splits.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
