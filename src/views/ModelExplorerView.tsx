import React, { useState } from 'react';
import { Model, StudioModuleId } from '../types';
import { Search, Filter, Cpu, CheckCircle2, Zap, Shield, ArrowRight } from 'lucide-react';

interface ModelExplorerProps {
  models: Model[];
  onSelectModelForPlayground: (modelId: string) => void;
  onNavigate: (mod: StudioModuleId) => void;
}

export const ModelExplorerView: React.FC<ModelExplorerProps> = ({
  models,
  onSelectModelForPlayground,
  onNavigate
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFamily, setSelectedFamily] = useState<string>('ALL');
  const [selectedModality, setSelectedModality] = useState<string>('ALL');

  const families = ['ALL', 'ORIGIN', 'NOVA', 'QUANTA', 'SPECTRA', 'VECTOR', 'GENESIS', 'SYNAPSE', 'ENTROPY', 'EPOCH', 'APEX', 'NEUROLEARN'];

  const filteredModels = models.filter(m => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesFamily = selectedFamily === 'ALL' || m.family === selectedFamily;
    const matchesModality = selectedModality === 'ALL' || m.modality.includes(selectedModality.toLowerCase());

    return matchesSearch && matchesFamily && matchesModality;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Topbar */}
      <div className="workspace-topbar">
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: 600 }}>Model Explorer & Registry</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Verified foundation model architectures backed by the ASTROPIC distributed registry.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="tag-prestige">{models.length} VERIFIED ARCHITECTURES</span>
          <span className="tag-developer">AURIX FEDERATION ACTIVE</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="astropic-card" style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
            <Search size={15} style={{ position: 'absolute', left: '12px', top: '11px', color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="form-input"
              style={{ paddingLeft: '36px' }}
              placeholder="Search by model family, capability, tag, or identifier..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Filter size={15} color="var(--text-muted)" />
            <select
              className="form-select"
              style={{ width: 'auto' }}
              value={selectedModality}
              onChange={e => setSelectedModality(e.target.value)}
            >
              <option value="ALL">All Modalities</option>
              <option value="text">Text & Chat</option>
              <option value="code">Code & Shell</option>
              <option value="reasoning">Deep Reasoning</option>
              <option value="vision">Vision & OCR</option>
              <option value="symbolic">Symbolic / Math</option>
              <option value="embeddings">Vector Embeddings</option>
              <option value="agent-planning">Agent Planning</option>
            </select>
          </div>
        </div>

        {/* Family Pills */}
        <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '4px' }}>
          {families.map(fam => (
            <button
              key={fam}
              onClick={() => setSelectedFamily(fam)}
              className="btn-standard"
              style={{
                height: '28px',
                padding: '0 12px',
                fontSize: '11px',
                borderRadius: '4px',
                backgroundColor: selectedFamily === fam ? 'var(--crimson-prestige)' : '#ffffff',
                color: selectedFamily === fam ? '#ffffff' : 'var(--text-secondary)',
                border: `1px solid ${selectedFamily === fam ? 'var(--crimson-prestige)' : 'var(--hairline-silk-strong)'}`
              }}
            >
              {fam}
            </button>
          ))}
        </div>
      </div>

      {/* Models Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '20px' }}>
        {filteredModels.map(model => (
          <div key={model.id} className="astropic-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              {/* Header row */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                    <span className="tag-prestige">{model.family}</span>
                    <span className="tag-developer">{model.status.toUpperCase()}</span>
                  </div>
                  <h3 style={{ fontSize: '17px', fontWeight: 600 }}>{model.name}</h3>
                  <code style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{model.id}</code>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Latency</span>
                  <strong style={{ fontSize: '12px', color: 'var(--quantum-azure)' }}>{model.latencyProfile}</strong>
                </div>
              </div>

              {/* Description */}
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '12px 0', lineHeight: 1.55 }}>
                {model.description}
              </p>

              {/* Specs Specs specs */}
              <div style={{
                background: 'var(--canvas-card-subtle)',
                borderRadius: '6px',
                padding: '10px 12px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '8px',
                fontSize: '12px',
                marginBottom: '12px'
              }}>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '10.5px' }}>Context Limit</span>
                  <strong>{model.contextLimit.toLocaleString()} tokens</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '10.5px' }}>Max Output</span>
                  <strong>{model.maxOutputTokens.toLocaleString()} tokens</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '10.5px' }}>Tool Calling</span>
                  <strong>{model.toolUse ? 'Supported' : 'Disabled'}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '10.5px' }}>Pricing (In / Out)</span>
                  <strong>${model.pricingInputPerMillion} / ${model.pricingOutputPerMillion}</strong>
                </div>
              </div>

              {/* Tags */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' }}>
                {model.tags.map(t => (
                  <span key={t} className="tag-developer" style={{ fontSize: '10.5px' }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '10px', paddingTop: '12px', borderTop: '1px solid var(--hairline-silk)' }}>
              <button
                onClick={() => {
                  onSelectModelForPlayground(model.id);
                  onNavigate('playground');
                }}
                className="btn-standard btn-primary"
                style={{ flex: 1 }}
              >
                <Zap size={13} />
                <span>Open in Playground</span>
              </button>

              <button
                onClick={() => {
                  onSelectModelForPlayground(model.id);
                  onNavigate('api-explorer');
                }}
                className="btn-standard btn-secondary"
                title="View cURL and SDK invocation samples"
              >
                <span>API Spec</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
