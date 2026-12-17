import React, { useState } from 'react';
import { Project, Model } from '../types';
import { Settings, Save, Shield, Download, Check } from 'lucide-react';

interface SettingsProps {
  currentProject: Project | null;
  models: Model[];
  onUpdateProject?: (proj: Project) => void;
}

export const SettingsView: React.FC<SettingsProps> = ({ currentProject, models }) => {
  const [name, setName] = useState(currentProject?.name || 'Ecosystem Intelligence Core');
  const [description, setDescription] = useState(
    currentProject?.description || 'Central multi-agent pipeline for document understanding and automated research summarization.'
  );
  const [defaultModel, setDefaultModel] = useState(currentProject?.config?.defaultModel || 'astropic-origin-ultra');
  const [defaultTemp, setDefaultTemp] = useState(currentProject?.config?.temperature ?? 0.7);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleExportConfig = () => {
    const configData = JSON.stringify({
      project: { name, description, defaultModel, defaultTemp },
      ecosystem: 'ASTROPIC (AURIX Foundation)',
      exportedAt: new Date().toISOString()
    }, null, 2);

    const blob = new Blob([configData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `astropic_project_config_${Date.now()}.json`;
    a.click();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '800px' }}>
      <div className="workspace-topbar">
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: 600 }}>Project Settings</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Configure active workspace metadata, baseline foundation model parameters, and governance policies.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button onClick={handleExportConfig} className="btn-standard btn-secondary">
            <Download size={14} />
            <span>Export Configuration</span>
          </button>
          <button onClick={handleSave} className="btn-standard btn-primary">
            {saved ? <Check size={14} /> : <Save size={14} />}
            <span>{saved ? 'Saved!' : 'Save Settings'}</span>
          </button>
        </div>
      </div>

      <div className="astropic-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
            Project Name
          </label>
          <input
            type="text"
            className="form-input"
            style={{ marginTop: '4px' }}
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        <div>
          <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
            Project Description
          </label>
          <textarea
            className="form-textarea"
            rows={3}
            style={{ marginTop: '4px' }}
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        </div>

        <div>
          <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
            Default Model Architecture
          </label>
          <select
            className="form-select"
            style={{ marginTop: '4px' }}
            value={defaultModel}
            onChange={e => setDefaultModel(e.target.value)}
          >
            {models.map(m => (
              <option key={m.id} value={m.id}>{m.name} ({m.family})</option>
            ))}
          </select>
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
            <span style={{ fontWeight: 600 }}>Default Inference Temperature</span>
            <code>{defaultTemp}</code>
          </div>
          <input
            type="range"
            min="0.0"
            max="1.5"
            step="0.05"
            value={defaultTemp}
            onChange={e => setDefaultTemp(parseFloat(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--crimson-prestige)' }}
          />
        </div>
      </div>

      <div className="astropic-card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
          <Shield size={16} color="var(--success)" />
          <h4 style={{ fontSize: '14px', fontWeight: 600 }}>Enterprise Secret Redaction Policy</h4>
        </div>
        <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          Automated heuristic filters scrub high-entropy credentials, private keys, and user tokens from console logs and telemetry payloads before transmission.
        </p>
      </div>
    </div>
  );
};
