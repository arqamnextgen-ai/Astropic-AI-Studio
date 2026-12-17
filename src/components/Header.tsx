import React, { useState } from 'react';
import { StudioModuleId } from '../types';
import { Menu, X, Terminal, Sparkles, Key, BookOpen, Layers } from 'lucide-react';

interface HeaderProps {
  currentModule: StudioModuleId;
  onSelectModule: (mod: StudioModuleId) => void;
  onOpenPortal: () => void;
  onLogoClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentModule, onSelectModule, onOpenPortal, onLogoClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ id: StudioModuleId; label: string }> = [
    { id: 'playground', label: 'Playground' },
    { id: 'models', label: 'Models' },
    { id: 'prompt-lab', label: 'Prompt Lab' },
    { id: 'compare', label: 'Compare' },
    { id: 'agents', label: 'Agents' },
    { id: 'api-explorer', label: 'API Explorer' },
    { id: 'documentation', label: 'Docs' },
  ];

  const handleNavClick = (id: StudioModuleId) => {
    onSelectModule(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky-header" id="astropic-header">
      <div className="header-container">
        {/* Logo & Gradient Monogram */}
        <div
          className="logo-area"
          id="header-logo"
          onClick={() => {
            if (onLogoClick) onLogoClick();
            else handleNavClick('playground');
          }}
        >
          <div className="gradient-monogram">A</div>
          <div className="wordmark">
            <span className="wordmark-brand">ASTROPIC</span>
            <span className="wordmark-sub">AI STUDIO</span>
          </div>
        </div>

        {/* Desktop Baseline Aligned Navigation */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          {navItems.map(item => (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className={`nav-link ${currentModule === item.id ? 'active' : ''}`}
              style={{ background: 'none', border: 'none', font: 'inherit' }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Standardized 36px Action Buttons */}
        <div className="header-actions">
          {/* Secondary Developer Action */}
          <button
            id="btn-developer-portal"
            onClick={onOpenPortal}
            className="btn-standard btn-secondary"
            title="Access Developer Portal & API Keys"
          >
            <Key size={14} color="var(--quantum-azure)" />
            <span>Developer Portal</span>
          </button>

          {/* Primary Action */}
          <button
            id="btn-try-studio"
            onClick={() => handleNavClick('playground')}
            className="btn-standard btn-primary"
            title="Launch Astropic AI Studio Workspace"
          >
            <Sparkles size={14} />
            <span>Try Astropic AI Studio</span>
          </button>

          {/* Mobile Hamburger Toggle (< 1024px) */}
          <button
            id="btn-hamburger-toggle"
            className="hamburger-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation drawer"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Accessible Full-Width Slide-Down Drawer (< 1024px) */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {navItems.map(item => (
            <div
              key={item.id}
              className="mobile-drawer-link"
              onClick={() => handleNavClick(item.id)}
            >
              <span>{item.label}</span>
              <span className="tag-developer">OPEN</span>
            </div>
          ))}
          <div
            className="mobile-drawer-link"
            onClick={() => {
              onOpenPortal();
              setMobileMenuOpen(false);
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Key size={16} color="var(--quantum-azure)" /> API Keys & Billing
            </span>
            <span className="tag-prestige">ENTERPRISE</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
          <button
            onClick={() => {
              onOpenPortal();
              setMobileMenuOpen(false);
            }}
            className="btn-standard btn-secondary"
            style={{ flex: 1 }}
          >
            API Access
          </button>
          <button
            onClick={() => handleNavClick('playground')}
            className="btn-standard btn-primary"
            style={{ flex: 1 }}
          >
            Open Studio
          </button>
        </div>
      </div>
    </header>
  );
};
