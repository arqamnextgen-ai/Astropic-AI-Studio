import React from 'react';
import { BookOpen, Cpu, Shield, Key, Layers, Terminal, Sparkles } from 'lucide-react';

export const DocumentationView: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '1000px' }}>
      <div className="workspace-topbar">
        <div>
          <h2 style={{ fontSize: '26px', fontWeight: 600 }}>ASTROPIC AI STUDIO Documentation</h2>
          <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
            Authoritative reference guide for platform architecture, foundation models, agent DAG execution, and API gateway protocols.
          </p>
        </div>

        <div>
          <span className="tag-prestige">VERSION 1.0.0 RELEASE</span>
        </div>
      </div>

      {/* Architecture Overview */}
      <div className="astropic-card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
          <Layers size={18} color="var(--crimson-prestige)" />
          <h3 style={{ fontSize: '18px', fontWeight: 600 }}>1. System Architecture & Boundaries</h3>
        </div>
        <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '12px' }}>
          ASTROPIC AI STUDIO is built as an independent, enterprise-grade AI development workspace. It decouples the visual developer shell from the underlying API gateway, persistent data stores, and distributed model adapters.
        </p>
        <div style={{ background: 'var(--canvas-card-subtle)', padding: '16px', borderRadius: '6px', borderLeft: '3px solid var(--crimson-prestige)', fontSize: '13px' }}>
          <strong>Core Architectural Tenet:</strong> Real execution is enforced across all 16 platform modules. Diagrams are executed as true state machines, code is evaluated inside sandboxes with 5,000ms timeouts, and model metrics reflect actual token accounting.
        </div>
      </div>

      {/* Model Family Taxonomy */}
      <div className="astropic-card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
          <Cpu size={18} color="var(--quantum-azure)" />
          <h3 style={{ fontSize: '18px', fontWeight: 600 }}>2. Foundation Model Families</h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
          {[
            { name: 'ORIGIN', desc: 'Flagship reasoning and multi-turn architectural synthesis (256k ctx).' },
            { name: 'NOVA', desc: 'Sub-150ms high-throughput inference distilled for web APIs.' },
            { name: 'QUANTA', desc: 'Symbolic mathematical theorem proving and formal logic.' },
            { name: 'SPECTRA', desc: 'Perception core for vision understanding, OCR, and image generation.' },
            { name: 'VECTOR', desc: 'Dense 1536-dimensional semantic representations for RAG.' },
            { name: 'GENESIS', desc: 'Autonomous multi-file software engineering in TypeScript & Python.' },
            { name: 'SYNAPSE', desc: 'Specialized agent planner orchestrating multi-step tool calls and DAGs.' },
            { name: 'ENTROPY', desc: 'Creative, unstructured literary and long-form narrative synthesis.' },
            { name: 'EPOCH', desc: '512k context window specialized in longitudinal archival research.' },
            { name: 'APEX', desc: 'Ultra-low latency edge micro-model for classification and sentiment.' },
            { name: 'NEUROLEARN', desc: 'Benchmark scoring, red teaming, and evaluation judge.' }
          ].map(f => (
            <div key={f.name} style={{ background: 'var(--canvas-card-subtle)', padding: '12px', borderRadius: '6px', fontSize: '12.5px' }}>
              <strong style={{ color: 'var(--text-primary)' }}>{f.name}:</strong> <span style={{ color: 'var(--text-secondary)' }}>{f.desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Security Architecture */}
      <div className="astropic-card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
          <Shield size={18} color="var(--success)" />
          <h3 style={{ fontSize: '18px', fontWeight: 600 }}>3. Security & API Key Governance</h3>
        </div>
        <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '12px' }}>
          Every API key is minted with 24 bytes of cryptographic entropy prefixed with <code>astropic_live_</code> or <code>astropic_test_</code>. Raw keys are returned strictly once. The gateway stores only the SHA-256 digest, preventing credential exposure during database inspection.
        </p>
        <ul style={{ fontSize: '13px', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px', color: 'var(--text-secondary)' }}>
          <li>Sliding-window rate limiters prevent API degradation.</li>
          <li>Node code evaluation is executed inside isolated V8 contexts with stripped host module access.</li>
          <li>HumanApproval nodes pause agent pipelines until cryptographically validated by an authorized operator.</li>
        </ul>
      </div>
    </div>
  );
};
