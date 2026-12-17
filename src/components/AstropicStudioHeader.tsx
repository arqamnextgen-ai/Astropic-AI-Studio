import React, { useState, useRef, useEffect } from 'react';
import { Model, Project, StudioModuleId } from '../types';
import { UserProfile } from '../types/auth';
import {
  Sparkles,
  ChevronDown,
  CheckCircle,
  Layers,
  BookOpen,
  Settings,
  CreditCard,
  Plus,
  Folder,
  Shield,
  Activity,
  User,
  LogOut,
  Key,
  ExternalLink,
  Laptop
} from 'lucide-react';

export type EnvironmentType = 'live' | 'sandbox' | 'test';

interface AstropicStudioHeaderProps {
  user: UserProfile | null;
  projects?: Project[];
  currentProject?: Project | null;
  onSelectProject?: (project: Project) => void;
  onNewProject?: () => void;
  saveStatus?: 'saved' | 'saving' | 'unsaved';
  models: Model[];
  selectedModelId?: string;
  onSelectModel?: (modelId: string) => void;
  environment?: EnvironmentType;
  onChangeEnvironment?: (env: EnvironmentType) => void;
  usage?: {
    usedTokens: number;
    maxTokens: number;
  };
  onOpenDocs: () => void;
  onOpenPricing: () => void;
  onOpenSettings: () => void;
  onSignOut?: () => void;
  onOpenAuth?: (mode: 'signin' | 'signup') => void;
  isLandingPage?: boolean;
}

export const AstropicStudioHeader: React.FC<AstropicStudioHeaderProps> = ({
  user,
  projects = [],
  currentProject,
  onSelectProject,
  onNewProject,
  saveStatus = 'saved',
  models = [],
  selectedModelId,
  onSelectModel,
  environment = 'live',
  onChangeEnvironment,
  usage = { usedTokens: 3820450, maxTokens: 35000000 },
  onOpenDocs,
  onOpenPricing,
  onOpenSettings,
  onSignOut,
  onOpenAuth,
  isLandingPage = false
}) => {
  const [projectDropdownOpen, setProjectDropdownOpen] = useState(false);
  const [modelDropdownOpen, setModelDropdownOpen] = useState(false);
  const [envDropdownOpen, setEnvDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const projectRef = useRef<HTMLDivElement>(null);
  const modelRef = useRef<HTMLDivElement>(null);
  const envRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (projectRef.current && !projectRef.current.contains(e.target as Node)) {
        setProjectDropdownOpen(false);
      }
      if (modelRef.current && !modelRef.current.contains(e.target as Node)) {
        setModelDropdownOpen(false);
      }
      if (envRef.current && !envRef.current.contains(e.target as Node)) {
        setEnvDropdownOpen(false);
      }
      if (userRef.current && !userRef.current.contains(e.target as Node)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const activeModel = models.find(m => m.id === selectedModelId) || models[0] || {
    id: 'aurix-3-8-flash',
    name: 'AURIX 3.8 Flash',
    family: 'AURIX'
  };

  const usagePercent = Math.min(100, Math.round((usage.usedTokens / usage.maxTokens) * 100));

  const formatTokens = (val: number) => {
    if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M`;
    if (val >= 1000) return `${(val / 1000).toFixed(0)}k`;
    return val.toString();
  };

  return (
    <header
      style={{
        height: '56px',
        background: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
        position: 'sticky',
        top: 0,
        zIndex: 150,
        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.02)',
        userSelect: 'none'
      }}
    >
      {/* LEFT: Branding + Project Selector + Save Status */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        {/* Branding */}
        <div
          onClick={() => {
            if (isLandingPage) {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '9px',
            cursor: 'pointer'
          }}
        >
          <div
            className="gradient-monogram"
            style={{
              width: '28px',
              height: '28px',
              fontSize: '13px',
              borderRadius: '6px',
              fontWeight: 700
            }}
          >
            A
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontWeight: 700, fontSize: '13.5px', letterSpacing: '-0.01em', color: '#0f172a' }}>
                ASTROPIC
              </span>
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  background: 'linear-gradient(135deg, #8b0000 0%, #0284c7 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textTransform: 'uppercase'
                }}
              >
                AI STUDIO
              </span>
            </div>
          </div>
        </div>

        {!isLandingPage && (
          <>
            <div style={{ width: '1px', height: '22px', background: '#e2e8f0' }} />

            {/* Current Project Selector Dropdown */}
            <div ref={projectRef} style={{ position: 'relative' }}>
              <button
                onClick={() => setProjectDropdownOpen(!projectDropdownOpen)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '7px',
                  background: '#f8fafc',
                  border: '1px solid #cbd5e1',
                  borderRadius: '6px',
                  padding: '5px 10px',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  color: '#1e293b',
                  cursor: 'pointer',
                  maxWidth: '210px',
                  transition: 'all 0.15s ease'
                }}
                title="Switch or create project"
              >
                <Folder size={14} color="#0284c7" />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {currentProject ? currentProject.name : 'Starter Sandbox'}
                </span>
                <ChevronDown size={13} color="#64748b" />
              </button>

              {projectDropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 6px)',
                    left: 0,
                    width: '260px',
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
                    padding: '6px',
                    zIndex: 200
                  }}
                >
                  <div
                    style={{
                      padding: '6px 10px',
                      fontSize: '11px',
                      fontWeight: 700,
                      color: '#94a3b8',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}
                  >
                    Active Projects ({projects.length})
                  </div>

                  <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                    {projects.map(p => {
                      const isCurrent = currentProject?.id === p.id;
                      return (
                        <div
                          key={p.id}
                          onClick={() => {
                            if (onSelectProject) onSelectProject(p);
                            setProjectDropdownOpen(false);
                          }}
                          style={{
                            padding: '8px 10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            background: isCurrent ? '#f0f9ff' : 'transparent',
                            fontSize: '12.5px',
                            color: isCurrent ? '#0284c7' : '#334155',
                            fontWeight: isCurrent ? 600 : 400
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden' }}>
                            <Folder size={13} color={isCurrent ? '#0284c7' : '#94a3b8'} />
                            <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                              {p.name}
                            </span>
                          </div>
                          {isCurrent && <CheckCircle size={13} color="#0284c7" />}
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ borderTop: '1px solid #f1f5f9', marginTop: '6px', paddingTop: '6px' }}>
                    <button
                      onClick={() => {
                        setProjectDropdownOpen(false);
                        if (onNewProject) onNewProject();
                      }}
                      style={{
                        width: '100%',
                        padding: '7px 10px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        background: '#f8fafc',
                        border: '1px dashed #cbd5e1',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        color: '#8b0000',
                        fontWeight: 600
                      }}
                    >
                      <Plus size={13} />
                      <span>Create New Project</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Project Save Status */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '11.5px',
                color: '#64748b',
                background: '#f8fafc',
                border: '1px solid #f1f5f9',
                padding: '4px 8px',
                borderRadius: '12px'
              }}
              title="All workspace edits are synchronized to Astropic Cloud"
            >
              <span
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  backgroundColor: saveStatus === 'saved' ? '#10b981' : saveStatus === 'saving' ? '#f59e0b' : '#94a3b8',
                  boxShadow: saveStatus === 'saved' ? '0 0 0 2px rgba(16, 185, 129, 0.2)' : 'none'
                }}
              />
              <span style={{ fontWeight: 500 }}>
                {saveStatus === 'saved' ? 'Saved to Cloud' : saveStatus === 'saving' ? 'Saving...' : 'Unsaved edits'}
              </span>
            </div>
          </>
        )}
      </div>

      {/* CENTER: Model Selector + Environment Selector (ONLY IN WORKSPACE, NOT ON LANDING PAGE) */}
      {!isLandingPage && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Model Selector Dropdown */}
          <div ref={modelRef} style={{ position: 'relative' }}>
            <button
              onClick={() => setModelDropdownOpen(!modelDropdownOpen)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                background: '#fcfcfc',
                border: '1px solid #cbd5e1',
                borderRadius: '6px',
                padding: '5px 11px',
                fontSize: '12px',
                fontWeight: 600,
                color: '#0f172a',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              <Sparkles size={13} color="#8b0000" />
              <span>{activeModel.name}</span>
              <ChevronDown size={12} color="#64748b" />
            </button>

            {modelDropdownOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 6px)',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '320px',
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
                  padding: '6px',
                  zIndex: 200
                }}
              >
                <div
                  style={{
                    padding: '6px 10px',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#94a3b8',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    display: 'flex',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>AURIX Foundation Architectures</span>
                  <span>{models.length} Models</span>
                </div>

                <div style={{ maxHeight: '280px', overflowY: 'auto' }}>
                  {models.map(m => {
                    const isSelected = activeModel.id === m.id;
                    return (
                      <div
                        key={m.id}
                        onClick={() => {
                          if (onSelectModel) onSelectModel(m.id);
                          setModelDropdownOpen(false);
                        }}
                        style={{
                          padding: '8px 10px',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          background: isSelected ? '#f8fafc' : 'transparent',
                          borderLeft: isSelected ? '3px solid #8b0000' : '3px solid transparent',
                          marginBottom: '2px'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div style={{ fontWeight: 600, fontSize: '12.5px', color: '#1e293b' }}>{m.name}</div>
                          <span
                            style={{
                              fontSize: '10px',
                              padding: '1px 6px',
                              borderRadius: '4px',
                              background: '#f1f5f9',
                              color: '#475569',
                              fontWeight: 600
                            }}
                          >
                            {m.family}
                          </span>
                        </div>
                        <div
                          style={{
                            fontSize: '11px',
                            color: '#64748b',
                            marginTop: '2px',
                            display: 'flex',
                            gap: '8px'
                          }}
                        >
                          <span>Ctx: {m.contextLimit ? (m.contextLimit / 1000).toFixed(0) + 'k' : '128k'}</span>
                          <span>•</span>
                          <span>{m.latencyProfile || 'Ultra-low latency'}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Environment Selector */}
          <div ref={envRef} style={{ position: 'relative' }}>
            <button
              onClick={() => setEnvDropdownOpen(!envDropdownOpen)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background:
                  environment === 'live' ? '#ecfdf5' : environment === 'sandbox' ? '#eff6ff' : '#fef3c7',
                border:
                  environment === 'live'
                    ? '1px solid #a7f3d0'
                    : environment === 'sandbox'
                    ? '1px solid #bfdbfe'
                    : '1px solid #fde68a',
                borderRadius: '6px',
                padding: '4px 9px',
                fontSize: '11.5px',
                fontWeight: 600,
                color:
                  environment === 'live' ? '#065f46' : environment === 'sandbox' ? '#1e40af' : '#92400e',
                cursor: 'pointer'
              }}
              title="Execution Environment"
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor:
                    environment === 'live' ? '#10b981' : environment === 'sandbox' ? '#0284c7' : '#f59e0b'
                }}
              />
              <span>
                {environment === 'live'
                  ? 'Live Production'
                  : environment === 'sandbox'
                  ? 'Sandbox Dev'
                  : 'Testing Lab'}
              </span>
              <ChevronDown size={11} />
            </button>

            {envDropdownOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 6px)',
                  right: 0,
                  width: '180px',
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                  padding: '4px',
                  zIndex: 200
                }}
              >
                {[
                  { id: 'live', label: 'Live Production', desc: 'Full quota, live endpoints', color: '#10b981' },
                  { id: 'sandbox', label: 'Sandbox Dev', desc: 'Test mode, free tier tokens', color: '#0284c7' },
                  { id: 'test', label: 'Testing Lab', desc: 'Mock latency & fuzzing', color: '#f59e0b' }
                ].map(item => (
                  <div
                    key={item.id}
                    onClick={() => {
                      if (onChangeEnvironment) onChangeEnvironment(item.id as EnvironmentType);
                      setEnvDropdownOpen(false);
                    }}
                    style={{
                      padding: '6px 8px',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      background: environment === item.id ? '#f8fafc' : 'transparent',
                      fontSize: '12px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
                      <span
                        style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          backgroundColor: item.color
                        }}
                      />
                      <span>{item.label}</span>
                    </div>
                    <div style={{ fontSize: '10.5px', color: '#64748b', marginLeft: '12px' }}>{item.desc}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* RIGHT: Usage Indicator + Pricing + Docs + User Menu */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Usage Indicator: ONLY SHOWN IN WORKSPACE */}
        {!isLandingPage && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              padding: '4px 10px',
              fontSize: '11.5px',
              color: '#334155'
            }}
            title={`Usage: ${usage.usedTokens.toLocaleString()} / ${usage.maxTokens.toLocaleString()} tokens used (${usagePercent}%)`}
          >
            <Activity size={13} color="#0284c7" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}>
                <span>{formatTokens(usage.usedTokens)}</span>
                <span style={{ color: '#94a3b8' }}>/</span>
                <span style={{ color: '#64748b' }}>{formatTokens(usage.maxTokens)} Tokens</span>
              </div>
              {/* Tiny progress bar */}
              <div
                style={{
                  width: '100%',
                  height: '3px',
                  background: '#e2e8f0',
                  borderRadius: '2px',
                  overflow: 'hidden'
                }}
              >
                <div
                  style={{
                    width: `${usagePercent}%`,
                    height: '100%',
                    background: usagePercent > 80 ? '#ef4444' : usagePercent > 50 ? '#f59e0b' : '#10b981',
                    transition: 'width 0.3s ease'
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* PRICING & PLANS (ONLY ON LANDING PAGE, WITHOUT RED BACKGROUND) */}
        {isLandingPage && (
          <button
            onClick={onOpenPricing}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              background: '#ffffff',
              border: '1px solid #cbd5e1',
              borderRadius: '6px',
              padding: '6px 13px',
              fontSize: '12.5px',
              fontWeight: 600,
              color: '#0f172a',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
              boxShadow: '0 1px 2px rgba(0,0,0,0.02)'
            }}
            title="Review all 9 subscription tiers and Indian Regional Pricing"
          >
            <CreditCard size={14} color="#0284c7" />
            <span>Pricing & Plans</span>
            <span
              style={{
                fontSize: '10px',
                padding: '1px 6px',
                background: '#f1f5f9',
                color: '#0369a1',
                borderRadius: '4px',
                fontWeight: 700
              }}
            >
              🇮🇳 ₹ INR
            </span>
          </button>
        )}

        {/* Documentation Access: ONLY SHOWN IN WORKSPACE */}
        {!isLandingPage && (
          <button
            onClick={onOpenDocs}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              padding: '5px 10px',
              fontSize: '12px',
              fontWeight: 500,
              color: '#475569',
              cursor: 'pointer'
            }}
            title="View ASTROPIC AI STUDIO API and SDK Docs"
          >
            <BookOpen size={13} color="#64748b" />
            <span>Docs</span>
          </button>
        )}

        {/* User Account Menu */}
        {user ? (
          <div ref={userRef} style={{ position: 'relative' }}>
            <div
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                padding: '2px',
                borderRadius: '20px'
              }}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #8b0000 0%, #0284c7 100%)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '13px',
                  fontWeight: 700,
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                }}
              >
                {user.name.charAt(0).toUpperCase()}
              </div>
              <ChevronDown size={12} color="#64748b" />
            </div>

            {userDropdownOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  right: 0,
                  width: '240px',
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
                  padding: '8px',
                  zIndex: 200
                }}
              >
                {/* User info card */}
                <div style={{ padding: '8px 10px', borderBottom: '1px solid #f1f5f9', marginBottom: '6px' }}>
                  <div style={{ fontWeight: 600, fontSize: '13px', color: '#0f172a' }}>{user.name}</div>
                  <div style={{ fontSize: '11.5px', color: '#64748b', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {user.email}
                  </div>
                  <div style={{ marginTop: '6px', display: 'flex', gap: '6px' }}>
                    <span
                      style={{
                        fontSize: '10px',
                        fontWeight: 700,
                        padding: '1px 6px',
                        background: '#e0f2fe',
                        color: '#0369a1',
                        borderRadius: '4px',
                        textTransform: 'uppercase'
                      }}
                    >
                      {user.role || 'PRO TIER'}
                    </span>
                    <span
                      style={{
                        fontSize: '10px',
                        fontWeight: 600,
                        padding: '1px 6px',
                        background: '#f1f5f9',
                        color: '#475569',
                        borderRadius: '4px'
                      }}
                    >
                      Tier: {user.tier?.toUpperCase() || 'PRO'}
                    </span>
                  </div>
                </div>

                <div
                  onClick={() => {
                    onOpenSettings();
                    setUserDropdownOpen(false);
                  }}
                  style={{
                    padding: '8px 10px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '12.5px',
                    color: '#334155',
                    cursor: 'pointer',
                    borderRadius: '5px'
                  }}
                >
                  <Settings size={14} color="#64748b" />
                  <span>Workspace Settings</span>
                </div>

                <div
                  onClick={() => {
                    onOpenPricing();
                    setUserDropdownOpen(false);
                  }}
                  style={{
                    padding: '8px 10px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '12.5px',
                    color: '#334155',
                    cursor: 'pointer',
                    borderRadius: '5px'
                  }}
                >
                  <CreditCard size={14} color="#64748b" />
                  <span>Manage Subscription</span>
                </div>

                <div style={{ borderTop: '1px solid #f1f5f9', marginTop: '6px', paddingTop: '6px' }}>
                  <div
                    onClick={() => {
                      if (onSignOut) onSignOut();
                      setUserDropdownOpen(false);
                    }}
                    style={{
                      padding: '8px 10px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '12.5px',
                      color: '#ef4444',
                      cursor: 'pointer',
                      borderRadius: '5px'
                    }}
                  >
                    <LogOut size={14} />
                    <span>Sign Out</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={() => onOpenAuth && onOpenAuth('signin')}
              className="btn-standard btn-secondary"
              style={{ height: '32px', fontSize: '12px', padding: '0 14px' }}
            >
              Sign In
            </button>
            <button
              onClick={() => onOpenAuth && onOpenAuth('signup')}
              className="btn-standard btn-primary"
              style={{ height: '32px', fontSize: '12px', padding: '0 14px' }}
            >
              <Sparkles size={12} />
              <span>Get Started</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
