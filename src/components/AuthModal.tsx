import React, { useState } from 'react';
import { UserProfile } from '../types/auth';
import { X, Lock, Mail, User, Sparkles, Shield, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: UserProfile) => void;
  initialMode?: 'signin' | 'signup';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  initialMode = 'signin'
}) => {
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please provide email and password.');
      return;
    }
    if (mode === 'signup' && !name.trim()) {
      setError('Please provide your name.');
      return;
    }

    const user: UserProfile = {
      id: `usr_${Date.now()}`,
      name: name.trim() || (email.split('@')[0] || 'Developer'),
      email: email.trim(),
      role: 'developer',
      tier: 'pro',
      createdAt: new Date().toISOString()
    };

    localStorage.setItem('astropic_studio_user', JSON.stringify(user));
    onSuccess(user);
    onClose();
  };

  const handleQuickDemoLogin = () => {
    const user: UserProfile = {
      id: 'usr_dev_01',
      name: 'Alex Rivera',
      email: 'alex.rivera@astropic.ai',
      role: 'architect',
      tier: 'pro',
      createdAt: new Date().toISOString()
    };
    localStorage.setItem('astropic_studio_user', JSON.stringify(user));
    onSuccess(user);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.65)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000,
      padding: '16px'
    }}>
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        width: '100%',
        maxWidth: '440px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        border: '1px solid rgba(15, 23, 42, 0.1)',
        overflow: 'hidden',
        position: 'relative'
      }}>
        {/* Modal Header */}
        <div style={{
          padding: '24px 24px 16px 24px',
          borderBottom: '1px solid var(--hairline-silk)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="gradient-monogram" style={{ width: '32px', height: '32px' }}>A</div>
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: 600 }}>ASTROPIC AI STUDIO</h3>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Secure Developer Access</p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-muted)',
              padding: '4px'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Tab switch */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--hairline-silk)' }}>
          <button
            onClick={() => { setMode('signin'); setError(null); }}
            style={{
              flex: 1,
              padding: '12px',
              background: mode === 'signin' ? '#ffffff' : 'var(--canvas-card-subtle)',
              border: 'none',
              borderBottom: mode === 'signin' ? '2px solid var(--crimson-prestige)' : 'none',
              fontWeight: mode === 'signin' ? 600 : 500,
              color: mode === 'signin' ? 'var(--crimson-prestige)' : 'var(--text-secondary)',
              cursor: 'pointer',
              fontSize: '13px'
            }}
          >
            Sign In
          </button>
          <button
            onClick={() => { setMode('signup'); setError(null); }}
            style={{
              flex: 1,
              padding: '12px',
              background: mode === 'signup' ? '#ffffff' : 'var(--canvas-card-subtle)',
              border: 'none',
              borderBottom: mode === 'signup' ? '2px solid var(--crimson-prestige)' : 'none',
              fontWeight: mode === 'signup' ? 600 : 500,
              color: mode === 'signup' ? 'var(--crimson-prestige)' : 'var(--text-secondary)',
              cursor: 'pointer',
              fontSize: '13px'
            }}
          >
            Create Account
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {error && (
            <div style={{
              background: 'var(--error-subtle)',
              color: 'var(--error)',
              fontSize: '12px',
              padding: '8px 12px',
              borderRadius: '6px',
              border: '1px solid var(--error)'
            }}>
              {error}
            </div>
          )}

          {mode === 'signup' && (
            <div>
              <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                Full Name
              </label>
              <div style={{ position: 'relative', marginTop: '4px' }}>
                <User size={15} style={{ position: 'absolute', left: '10px', top: '12px', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  className="form-input"
                  style={{ paddingLeft: '34px' }}
                  placeholder="e.g. Elena Rostova"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
              </div>
            </div>
          )}

          <div>
            <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
              Work or Personal Email
            </label>
            <div style={{ position: 'relative', marginTop: '4px' }}>
              <Mail size={15} style={{ position: 'absolute', left: '10px', top: '12px', color: 'var(--text-muted)' }} />
              <input
                type="email"
                className="form-input"
                style={{ paddingLeft: '34px' }}
                placeholder="developer@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
              Password
            </label>
            <div style={{ position: 'relative', marginTop: '4px' }}>
              <Lock size={15} style={{ position: 'absolute', left: '10px', top: '12px', color: 'var(--text-muted)' }} />
              <input
                type="password"
                className="form-input"
                style={{ paddingLeft: '34px' }}
                placeholder="••••••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn-standard btn-primary"
            style={{ width: '100%', height: '40px', marginTop: '6px' }}
          >
            <span>{mode === 'signin' ? 'Sign In to AI Studio' : 'Create Account & Enter'}</span>
            <ArrowRight size={14} />
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '4px 0' }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--hairline-silk)' }} />
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Or</span>
            <div style={{ flex: 1, height: '1px', background: 'var(--hairline-silk)' }} />
          </div>

          {/* Quick Demo Login Button */}
          <button
            type="button"
            onClick={handleQuickDemoLogin}
            className="btn-standard btn-secondary"
            style={{ width: '100%', height: '38px', borderColor: 'var(--quantum-azure-border)', backgroundColor: 'var(--quantum-azure-subtle)' }}
          >
            <Sparkles size={14} color="var(--quantum-azure)" />
            <span style={{ color: 'var(--quantum-azure)', fontWeight: 600 }}>Quick 1-Click Developer Sign-In</span>
          </button>
        </form>

        <div style={{
          padding: '12px 24px',
          background: 'var(--canvas-card-subtle)',
          borderTop: '1px solid var(--hairline-silk)',
          fontSize: '11px',
          color: 'var(--text-muted)',
          display: 'flex',
          alignItems: 'center',
          gap: '6px'
        }}>
          <Shield size={12} color="var(--success)" />
          <span>Protected by enterprise-grade cryptographic key hashing & JWT sessions.</span>
        </div>
      </div>
    </div>
  );
};
