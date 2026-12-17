import React from 'react';
import { Model } from '../types';
import { AstropicStudioHeader } from './AstropicStudioHeader';
import { Sparkles, Cpu, Layers, Terminal, Shield, Zap, ArrowRight, Lock, Key, Bot, Eye, Layout, CheckCircle } from 'lucide-react';

interface StudioLandingPageProps {
  models: Model[];
  onOpenAuth: (mode: 'signin' | 'signup') => void;
  onOpenPricing?: () => void;
}

export const StudioLandingPage: React.FC<StudioLandingPageProps> = ({ models, onOpenAuth, onOpenPricing }) => {
  return (
    <div style={{ background: '#fbfbf9', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Unified Top Header Bar matching Studio workspace */}
      <AstropicStudioHeader
        user={null}
        models={models}
        selectedModelId={models[0]?.id || 'aurix-3-8-flash'}
        isLandingPage={true}
        currentProject={{
          id: 'sandbox-demo',
          name: 'Starter Sandbox (Demo)',
          description: 'Interactive sandbox session',
          status: 'active',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          config: {}
        }}
        projects={[
          {
            id: 'sandbox-demo',
            name: 'Starter Sandbox (Demo)',
            description: 'Interactive sandbox session',
            status: 'active',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            config: {}
          }
        ]}
        saveStatus="saved"
        environment="sandbox"
        usage={{ usedTokens: 0, maxTokens: 10000000 }}
        onOpenPricing={onOpenPricing || (() => {})}
        onOpenDocs={() => onOpenPricing ? onOpenPricing() : onOpenAuth('signin')}
        onOpenSettings={() => onOpenAuth('signin')}
        onOpenAuth={onOpenAuth}
      />

      {/* Hero Section dedicated exclusively to ASTROPIC AI STUDIO */}
      <section className="hero-section" style={{ padding: '80px 24px 60px 24px' }}>
        <div className="hero-radial-glow" />

        <div className="hero-content">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
            <span className="tag-prestige">DEDICATED DEVELOPER PLATFORM</span>
            <span style={{ color: 'var(--text-muted)' }}>•</span>
            <span className="tag-developer">POWERED BY AURIX MODELS</span>
            <span style={{ color: 'var(--text-muted)' }}>•</span>
            <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>Authentication Required</span>
          </div>

          <h1 className="hero-headline">
            The Complete AI Studio<br />
            <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--crimson-prestige)' }}>
              for Autonomous Application Builders.
            </span>
          </h1>

          <p className="hero-subtitle">
            ASTROPIC AI STUDIO is an independent development environment inspired by Google AI Studio.
            Experiment with 11 AURIX foundation architectures, orchestrate visual agent DAGs,
            prototype multi-file web applications, and issue cryptographically secured API keys.
          </p>

          {/* Dual Action Buttons */}
          <div className="hero-dual-actions">
            <button
              onClick={() => onOpenAuth('signup')}
              className="btn-standard btn-primary"
              style={{ height: '42px', padding: '0 24px', fontSize: '14px' }}
            >
              <Lock size={15} />
              <span>Sign In to Access Studio</span>
            </button>

            <button
              onClick={() => onOpenAuth('signup')}
              className="btn-standard btn-secondary"
              style={{ height: '42px', padding: '0 24px', fontSize: '14px' }}
            >
              <span>Create Free Account</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', fontSize: '12px', color: 'var(--text-muted)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle size={14} color="var(--success)" /> 10,000,000 Free Monthly Tokens
            </span>
            <span>•</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle size={14} color="var(--success)" /> Zero Credit Card Required
            </span>
            <span>•</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle size={14} color="var(--success)" /> Instant Key Issuance
            </span>
          </div>
        </div>
      </section>

      {/* Visual Mock of Studio Workspace to Show What They Unlock */}
      <section style={{ maxWidth: '1180px', margin: '0 auto 64px auto', padding: '0 24px', width: '100%' }}>
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          border: '1px solid rgba(15, 23, 42, 0.1)',
          boxShadow: '0 20px 40px -15px rgba(15, 23, 42, 0.08)',
          overflow: 'hidden',
          position: 'relative'
        }}>
          {/* Mock Window Top Bar */}
          <div style={{
            background: 'var(--canvas-card-subtle)',
            padding: '12px 20px',
            borderBottom: '1px solid var(--hairline-silk)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#ef4444' }} />
              <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#f59e0b' }} />
              <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#10b981' }} />
              <span style={{ marginLeft: '12px', fontSize: '12px', color: 'var(--text-muted)' }}>
                https://studio.astropic.ai/workspace/aurix-origin
              </span>
            </div>
            <span className="tag-developer">STUDIO PREVIEW</span>
          </div>

          {/* Mock Google AI Studio Interface Layout */}
          <div style={{ padding: '48px 32px', textAlign: 'center', background: '#ffffff' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '9999px',
              border: '1px solid #e2e8f0',
              fontSize: '12.5px',
              marginBottom: '20px',
              background: '#f8fafc'
            }}>
              <span style={{
                background: '#0284c7',
                color: '#fff',
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                fontSize: '10px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700
              }}>4</span>
              <span>Introducing <strong>AURIX 4 Argon</strong></span>
            </div>

            <h2 style={{ fontSize: '36px', fontWeight: 500, marginBottom: '24px', letterSpacing: '-0.02em' }}>
              Build your ideas with AURIX
            </h2>

            {/* Glowing Iridescent Input Box */}
            <div style={{
              maxWidth: '720px',
              margin: '0 auto 20px auto',
              background: '#ffffff',
              borderRadius: '24px',
              border: '2px solid transparent',
              backgroundImage: 'linear-gradient(#ffffff, #ffffff), linear-gradient(135deg, #8b0000 0%, #0284c7 50%, #f59e0b 100%)',
              backgroundOrigin: 'border-box',
              backgroundClip: 'content-box, border-box',
              padding: '16px 20px',
              boxShadow: '0 8px 30px rgba(0,0,0,0.06)',
              textAlign: 'left'
            }}>
              <div style={{ color: '#94a3b8', fontSize: '14.5px', marginBottom: '28px' }}>
                Describe an app and let AURIX do the rest...
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: '#f1f5f9',
                  color: '#64748b',
                  fontSize: '18px',
                  cursor: 'pointer'
                }}>+</span>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '12px', color: '#64748b', background: '#f8fafc', padding: '4px 10px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                    Default mode ▾
                  </span>
                  <span className="btn-standard btn-primary" style={{ height: '30px', fontSize: '11px', padding: '0 10px', borderRadius: '16px' }}>
                    ✨ I'm feeling lucky
                  </span>
                </div>
              </div>
            </div>

            {/* Suggestion Chips */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', maxWidth: '800px', margin: '0 auto' }}>
              {[
                '🔬 Add Bioscience Skills',
                '🤖 Build an Android app',
                '✨ Convert text to speech',
                '🎵 Generate music',
                '💧 Add database and auth',
                '📈 Create & edit images'
              ].map(chip => (
                <span
                  key={chip}
                  onClick={() => onOpenAuth('signin')}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '9999px',
                    border: '1px solid #e2e8f0',
                    fontSize: '12.5px',
                    cursor: 'pointer',
                    background: '#f8fafc',
                    color: '#334155'
                  }}
                >
                  {chip}
                </span>
              ))}
            </div>

            {/* Login Overlay Lock Banner */}
            <div style={{
              marginTop: '40px',
              padding: '24px',
              background: 'linear-gradient(135deg, rgba(139, 0, 0, 0.05) 0%, rgba(2, 132, 199, 0.05) 100%)',
              borderRadius: '12px',
              border: '1px solid rgba(139, 0, 0, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px',
              textAlign: 'left'
            }}>
              <div>
                <strong style={{ fontSize: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Lock size={16} color="var(--crimson-prestige)" /> Studio Authentication Required
                </strong>
                <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  Sign in or create an account to unlock the full AI Studio workspace, run AURIX models, and execute tools.
                </p>
              </div>

              <button
                onClick={() => onOpenAuth('signin')}
                className="btn-standard btn-primary"
                style={{ height: '38px', padding: '0 20px' }}
              >
                Sign In to Unlock Studio
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Showcase Grid: Everything Inside ASTROPIC AI STUDIO */}
      <section style={{ maxWidth: '1180px', margin: '0 auto 80px auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '28px', fontWeight: 600 }}>Engineered for Real AI Development</h2>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '8px' }}>
            A unified suite of 16 integrated workflows designed for engineers, researchers, and startups.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          <div className="astropic-card" style={{ padding: '24px' }}>
            <Cpu size={24} color="var(--crimson-prestige)" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '6px' }}>11 AURIX Model Families</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              From AURIX ORIGIN Ultra with 256k reasoning to AURIX NOVA Flash with sub-140ms latency, QUANTA math, and SPECTRA vision.
            </p>
          </div>

          <div className="astropic-card" style={{ padding: '24px' }}>
            <Bot size={24} color="var(--quantum-azure)" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '6px' }}>Directed DAG Agent Builder</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Build multi-node agent workflows with input schema validation, tool permission gating, and human-in-the-loop approval checkpoints.
            </p>
          </div>

          <div className="astropic-card" style={{ padding: '24px' }}>
            <Terminal size={24} color="var(--crimson-prestige)" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '6px' }}>Sandboxed Code Execution</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Run JavaScript, TypeScript, and Python code inside a secure isolated sandbox with hard 5,000ms timeouts and zero secret leaks.
            </p>
          </div>

          <div className="astropic-card" style={{ padding: '24px' }}>
            <Eye size={24} color="var(--quantum-azure)" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '6px' }}>Multimodal Perception</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Extract optical character bounding boxes, synthesize high-resolution imagery, and preview speech synthesis voices.
            </p>
          </div>

          <div className="astropic-card" style={{ padding: '24px' }}>
            <Key size={24} color="var(--crimson-prestige)" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '6px' }}>API Keys & Usage Metering</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Mint cryptographically hashed API keys (SHA-256), configure rate limits, track token consumption, and manage billing tiers.
            </p>
          </div>

          <div className="astropic-card" style={{ padding: '24px' }}>
            <Layout size={24} color="var(--quantum-azure)" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '6px' }}>App Builder Prototyper</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Describe an application in plain text and let the AI Studio generate complete project file trees, dependencies, and live previews.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        marginTop: 'auto',
        borderTop: '1px solid var(--hairline-silk)',
        padding: '32px 24px',
        textAlign: 'center',
        fontSize: '12.5px',
        color: 'var(--text-muted)'
      }}>
        ASTROPIC AI STUDIO • AURIX Ecosystem Foundation • Enterprise AI Development Workspace
      </footer>
    </div>
  );
};
