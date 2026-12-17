import React, { useState } from 'react';
import { Model } from '../types';
import {
  Sparkles,
  Plus,
  Mic,
  ArrowRight,
  Layers,
  CheckCircle,
  FileText,
  Calendar,
  Mail,
  Folder,
  Music,
  Database,
  Image as ImageIcon,
  Cpu
} from 'lucide-react';

interface GoogleStudioHomeViewProps {
  models: Model[];
  onLaunchPrompt: (promptText: string) => void;
  onNavigateToModule: (mod: any) => void;
}

export const GoogleStudioHomeView: React.FC<GoogleStudioHomeViewProps> = ({
  models,
  onLaunchPrompt,
  onNavigateToModule
}) => {
  const [promptInput, setPromptInput] = useState('');
  const [selectedMode, setSelectedMode] = useState('Default mode');

  const suggestionChips = [
    { label: 'Add Bioscience Skills', icon: '🔬', action: 'Design a bioinformatics gene sequence analysis pipeline' },
    { label: 'Build an Android app', icon: '🤖', action: 'Create an Android Jetpack Compose app with AURIX chat backend' },
    { label: 'Cloud Storage', icon: '📁', action: 'Configure cloud file storage and vector retrieval pipeline' },
    { label: 'Data Sheets', icon: '📊', action: 'Build an autonomous analytics dashboard for financial data' },
    { label: 'Email Workflow', icon: '✉️', action: 'Automate customer support email classification and routing' },
    { label: 'Convert text to speech', icon: '✨', action: 'Synthesize audio narration from long-form technical articles' },
    { label: 'Generate music', icon: '🎵', action: 'Generate ambient background soundtrack with algorithmic audio' },
    { label: 'Add database and auth', icon: '💧', action: 'Implement user authentication, JWT sessions, and PostgreSQL schema' },
    { label: 'Create & edit images', icon: '📈', action: 'Generate high-resolution architecture diagrams via AURIX SPECTRA' },
    { label: 'Calendar Automation', icon: '📅', action: 'Build a smart calendar meeting scheduling assistant' },
    { label: 'Document Assistant', icon: '📄', action: 'Extract key clauses and summarize legal document contracts' }
  ];

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!promptInput.trim()) return;
    onLaunchPrompt(promptInput.trim());
  };

  const handleChipClick = (chipAction: string) => {
    setPromptInput(chipAction);
    onLaunchPrompt(chipAction);
  };

  return (
    <div style={{
      maxWidth: '920px',
      margin: '0 auto',
      padding: '40px 20px 80px 20px',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      {/* Top Banner Pill matching Image 4: (4) Introducing AURIX 4 Argon */}
      <div
        onClick={() => onNavigateToModule('models')}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 14px',
          borderRadius: '9999px',
          border: '1px solid #e2e8f0',
          background: '#ffffff',
          boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
          cursor: 'pointer',
          marginBottom: '28px',
          transition: 'all 0.15s ease'
        }}
      >
        <span style={{
          width: '20px',
          height: '20px',
          borderRadius: '50%',
          background: '#0284c7',
          color: '#ffffff',
          fontSize: '11px',
          fontWeight: 700,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          4
        </span>
        <span style={{ fontSize: '13px', color: '#1e293b', fontWeight: 500 }}>
          Introducing <strong>AURIX 4 Argon</strong>
        </span>
      </div>

      {/* Main Title matching Image 4: "Build your ideas with AURIX" */}
      <h1 style={{
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        fontSize: 'clamp(32px, 4vw, 44px)',
        fontWeight: 400,
        color: '#1e293b',
        letterSpacing: '-0.02em',
        marginBottom: '32px'
      }}>
        Build your ideas with AURIX
      </h1>

      {/* Glowing Iridescent Prompt Box matching Image 4 */}
      <div style={{
        width: '100%',
        maxWidth: '780px',
        background: '#ffffff',
        borderRadius: '24px',
        border: '2px solid transparent',
        backgroundImage: 'linear-gradient(#ffffff, #ffffff), linear-gradient(135deg, #8b0000 0%, #0284c7 50%, #f59e0b 100%)',
        backgroundOrigin: 'border-box',
        backgroundClip: 'content-box, border-box',
        padding: '18px 22px',
        boxShadow: '0 10px 30px -4px rgba(15, 23, 42, 0.08)',
        marginBottom: '24px',
        textAlign: 'left'
      }}>
        <textarea
          rows={3}
          value={promptInput}
          onChange={e => setPromptInput(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit();
            }
          }}
          placeholder="Describe an app and let AURIX do the rest"
          style={{
            width: '100%',
            border: 'none',
            outline: 'none',
            fontSize: '15px',
            color: '#0f172a',
            fontFamily: 'inherit',
            resize: 'none',
            lineHeight: 1.6
          }}
        />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '12px' }}>
          {/* Plus icon on left */}
          <button
            type="button"
            title="Attach documents, images or context"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: '#f1f5f9',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#64748b',
              cursor: 'pointer'
            }}
          >
            <Plus size={16} />
          </button>

          {/* Right controls matching Image 4 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <select
              value={selectedMode}
              onChange={e => setSelectedMode(e.target.value)}
              style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '4px 10px',
                fontSize: '12px',
                color: '#475569',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="Default mode">Default mode</option>
              <option value="Agentic mode">Agentic mode (DAG)</option>
              <option value="Prototyper">Full App Prototyper</option>
              <option value="Playground">Playground</option>
            </select>

            <button
              type="button"
              style={{
                background: '#f1f5f9',
                border: 'none',
                borderRadius: '50%',
                width: '30px',
                height: '30px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#64748b',
                cursor: 'pointer'
              }}
            >
              <Mic size={14} />
            </button>

            <button
              onClick={() => handleSubmit()}
              className="btn-standard btn-primary"
              style={{
                height: '32px',
                padding: '0 14px',
                borderRadius: '16px',
                fontSize: '12.5px',
                background: 'linear-gradient(135deg, #8b0000 0%, #0284c7 100%)',
                border: 'none'
              }}
            >
              <Sparkles size={13} />
              <span>I'm feeling lucky</span>
            </button>
          </div>
        </div>
      </div>

      {/* Suggestion Chips matching Images 2, 4, 5 */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '8px',
        maxWidth: '820px'
      }}>
        {suggestionChips.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => handleChipClick(chip.action)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '9999px',
              border: '1px solid #e2e8f0',
              background: '#ffffff',
              fontSize: '12.5px',
              color: '#334155',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
              boxShadow: '0 1px 2px rgba(0,0,0,0.02)'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = '#0284c7';
              e.currentTarget.style.background = '#f0f9ff';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = '#e2e8f0';
              e.currentTarget.style.background = '#ffffff';
            }}
          >
            <span>{chip.icon}</span>
            <span>{chip.label}</span>
          </button>
        ))}
      </div>

      {/* Models quick stats banner */}
      <div style={{
        marginTop: '48px',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '16px',
        width: '100%',
        maxWidth: '780px',
        textAlign: 'left'
      }}>
        <div
          className="astropic-card"
          onClick={() => onNavigateToModule('playground')}
          style={{ padding: '16px', cursor: 'pointer' }}
        >
          <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 600 }}>Active Architecture</div>
          <div style={{ fontSize: '15px', fontWeight: 600, color: '#0f172a', marginTop: '2px' }}>AURIX ORIGIN Ultra</div>
          <div style={{ fontSize: '11.5px', color: '#0284c7', marginTop: '4px' }}>256k Context • Flagship Reasoning</div>
        </div>

        <div
          className="astropic-card"
          onClick={() => onNavigateToModule('models')}
          style={{ padding: '16px', cursor: 'pointer' }}
        >
          <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 600 }}>Speed Model</div>
          <div style={{ fontSize: '15px', fontWeight: 600, color: '#0f172a', marginTop: '2px' }}>AURIX NOVA Flash</div>
          <div style={{ fontSize: '11.5px', color: '#16a34a', marginTop: '4px' }}>~140ms Latency • Low Cost</div>
        </div>

        <div
          className="astropic-card"
          onClick={() => onNavigateToModule('developer-portal')}
          style={{ padding: '16px', cursor: 'pointer' }}
        >
          <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 600 }}>Developer Gateway</div>
          <div style={{ fontSize: '15px', fontWeight: 600, color: '#0f172a', marginTop: '2px' }}>API Keys & Quotas</div>
          <div style={{ fontSize: '11.5px', color: '#8b0000', marginTop: '4px' }}>SHA-256 Secured Keys</div>
        </div>
      </div>
    </div>
  );
};
