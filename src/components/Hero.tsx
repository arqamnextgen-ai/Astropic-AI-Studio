import React from 'react';
import { StudioModuleId } from '../types';
import { ArrowRight, BookOpen, Key, Sparkles, Cpu, Layers } from 'lucide-react';

interface HeroProps {
  onSelectModule: (mod: StudioModuleId) => void;
  onOpenPortal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onSelectModule, onOpenPortal }) => {
  return (
    <section className="hero-section">
      {/* Subtle radial burgundy-to-azure color diffusion behind the headline */}
      <div className="hero-radial-glow" />

      <div className="hero-content">
        {/* Editorial Sub-badge */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
          <span className="tag-prestige">ASTROPIC PLATFORM</span>
          <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>•</span>
          <span className="tag-developer">AURIX ECOSYSTEM</span>
          <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>•</span>
          <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)', fontWeight: 500 }}>
            Unified AI Development Workspace
          </span>
        </div>

        {/* Bodoni Moda Headline */}
        <h1 className="hero-headline">
          From AI Experiments<br />
          <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--crimson-prestige)' }}>
            to Real Applications.
          </span>
        </h1>

        {/* Tenor Sans Body */}
        <p className="hero-subtitle">
          Explore models, design prompts, build AI agents, prototype applications, evaluate outputs,
          and develop intelligent experiences in one integrated workspace.
        </p>

        {/* Clear Dual Action Buttons (36px standardized height) */}
        <div className="hero-dual-actions">
          <button
            onClick={onOpenPortal}
            className="btn-standard btn-primary"
            style={{ padding: '0 22px' }}
          >
            <Key size={14} />
            <span>Get API Access</span>
          </button>

          <button
            onClick={() => onSelectModule('documentation')}
            className="btn-standard btn-secondary"
            style={{ padding: '0 22px' }}
          >
            <BookOpen size={14} />
            <span>Read the Documentation</span>
          </button>

          <button
            onClick={() => onSelectModule('playground')}
            className="btn-standard btn-outline-azure"
            style={{ padding: '0 18px' }}
          >
            <span>Launch Playground</span>
            <ArrowRight size={14} />
          </button>
        </div>

        {/* Key Platform Highlights Strip */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          marginTop: '28px',
          textAlign: 'left'
        }}>
          <div className="astropic-card" style={{ padding: '16px 20px', cursor: 'pointer' }} onClick={() => onSelectModule('models')}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Cpu size={16} color="var(--crimson-prestige)" />
              <strong style={{ fontSize: '13px' }}>11 Model Architectures</strong>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              ORIGIN, NOVA, QUANTA, SPECTRA, GENESIS, SYNAPSE, and verified families.
            </p>
          </div>

          <div className="astropic-card" style={{ padding: '16px 20px', cursor: 'pointer' }} onClick={() => onSelectModule('agents')}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Layers size={16} color="var(--quantum-azure)" />
              <strong style={{ fontSize: '13px' }}>Directed DAG Agents</strong>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Visual workflow nodes with human-in-the-loop signoff and sandboxed tools.
            </p>
          </div>

          <div className="astropic-card" style={{ padding: '16px 20px', cursor: 'pointer' }} onClick={() => onSelectModule('api-explorer')}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Sparkles size={16} color="var(--crimson-prestige)" />
              <strong style={{ fontSize: '13px' }}>Enterprise API Gateway</strong>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Sub-150ms inference, token metering, and cryptographic API key isolation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
