import React from 'react';
import { StudioModuleId } from '../types';
import {
  ChevronsLeft,
  ChevronsRight,
  Terminal,
  Clock,
  Plus,
  LayoutGrid,
  Image as GalleryIcon,
  Bot,
  Eye,
  Gauge,
  BookOpen,
  Bell,
  Settings,
  Search,
  Key,
  Database,
  CheckCircle,
  GitCompare,
  FileCode,
  CreditCard
} from 'lucide-react';

interface GoogleStudioSidebarProps {
  currentModule: StudioModuleId | 'home' | 'history';
  onSelectModule: (mod: any) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onOpenSettings: () => void;
  onOpenKeys: () => void;
}

export const GoogleStudioSidebar: React.FC<GoogleStudioSidebarProps> = ({
  currentModule,
  onSelectModule,
  isCollapsed,
  onToggleCollapse,
  onOpenSettings,
  onOpenKeys
}) => {
  return (
    <aside style={{
      width: isCollapsed ? '64px' : '230px',
      flexShrink: 0,
      background: '#ffffff',
      borderRight: '1px solid #e2e8f0',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      transition: 'width 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
      overflowX: 'hidden'
    }}>
      {/* Top Brand & Collapse header matching Image 4 */}
      <div style={{
        height: '56px',
        padding: isCollapsed ? '0 16px' : '0 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: isCollapsed ? 'center' : 'space-between',
        borderBottom: '1px solid #f1f5f9'
      }}>
        {!isCollapsed && (
          <div
            onClick={() => onSelectModule('home')}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
          >
            <div className="gradient-monogram" style={{ width: '24px', height: '24px', fontSize: '11px', borderRadius: '4px' }}>A</div>
            <span style={{ fontWeight: 600, fontSize: '14.5px', color: '#1e293b', letterSpacing: '-0.01em' }}>
              Astropic AI Studio
            </span>
          </div>
        )}

        <button
          onClick={onToggleCollapse}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#64748b',
            padding: '4px',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          {isCollapsed ? <ChevronsRight size={16} /> : <ChevronsLeft size={16} />}
        </button>
      </div>

      {/* Navigation Sections */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '12px 8px' }}>
        {/* EXPLORE section */}
        {!isCollapsed && (
          <div style={{ fontSize: '11px', fontWeight: 600, color: '#94a3b8', padding: '8px 12px 4px 12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Explore
          </div>
        )}
        <div
          onClick={() => onSelectModule('playground')}
          className={`sidebar-nav-item ${currentModule === 'playground' ? 'active' : ''}`}
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0' }}
          title="Playground"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <Terminal size={16} color={currentModule === 'playground' ? '#8b0000' : '#475569'} />
            {!isCollapsed && <span>Playground</span>}
          </div>
        </div>

        <div
          onClick={() => onSelectModule('prompt-lab')}
          className={`sidebar-nav-item ${currentModule === 'prompt-lab' ? 'active' : ''}`}
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0' }}
          title="Prompt Lab & History"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <Clock size={16} color={currentModule === 'prompt-lab' ? '#8b0000' : '#475569'} />
            {!isCollapsed && <span>History & Prompts</span>}
          </div>
        </div>

        {/* BUILD section */}
        {!isCollapsed && (
          <div style={{ fontSize: '11px', fontWeight: 600, color: '#94a3b8', padding: '16px 12px 4px 12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Build
          </div>
        )}
        <div
          onClick={() => onSelectModule('app-builder')}
          className={`sidebar-nav-item ${currentModule === 'app-builder' ? 'active' : ''}`}
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0' }}
          title="New app"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <Plus size={16} color={currentModule === 'app-builder' ? '#8b0000' : '#475569'} />
            {!isCollapsed && <span>New app</span>}
          </div>
        </div>

        <div
          onClick={() => onSelectModule('models')}
          className={`sidebar-nav-item ${currentModule === 'models' ? 'active' : ''}`}
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0' }}
          title="My apps & Model Explorer"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <LayoutGrid size={16} color={currentModule === 'models' ? '#8b0000' : '#475569'} />
            {!isCollapsed && <span>My apps</span>}
          </div>
        </div>

        <div
          onClick={() => onSelectModule('compare')}
          className={`sidebar-nav-item ${currentModule === 'compare' ? 'active' : ''}`}
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0' }}
          title="Gallery & Comparison"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <GalleryIcon size={16} color={currentModule === 'compare' ? '#8b0000' : '#475569'} />
            {!isCollapsed && <span>Gallery</span>}
          </div>
        </div>

        <div
          onClick={() => onSelectModule('agents')}
          className={`sidebar-nav-item ${currentModule === 'agents' ? 'active' : ''}`}
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0' }}
          title="Agent Builder"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <Bot size={16} color={currentModule === 'agents' ? '#8b0000' : '#475569'} />
            {!isCollapsed && <span>Agent Builder</span>}
          </div>
        </div>

        <div
          onClick={() => onSelectModule('multimodal')}
          className={`sidebar-nav-item ${currentModule === 'multimodal' ? 'active' : ''}`}
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0' }}
          title="Multimodal Studio"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <Eye size={16} color={currentModule === 'multimodal' ? '#8b0000' : '#475569'} />
            {!isCollapsed && <span>Multimodal Studio</span>}
          </div>
        </div>

        {/* MANAGE section */}
        {!isCollapsed && (
          <div style={{ fontSize: '11px', fontWeight: 600, color: '#94a3b8', padding: '16px 12px 4px 12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Manage
          </div>
        )}
        <div
          onClick={() => onSelectModule('developer-portal')}
          className={`sidebar-nav-item ${currentModule === 'developer-portal' ? 'active' : ''}`}
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0' }}
          title="Dashboard & API Keys"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <Gauge size={16} color={currentModule === 'developer-portal' ? '#8b0000' : '#475569'} />
            {!isCollapsed && <span>Dashboard & Keys</span>}
          </div>
        </div>

        <div
          onClick={() => onSelectModule('documentation')}
          className={`sidebar-nav-item ${currentModule === 'documentation' ? 'active' : ''}`}
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0' }}
          title="Documentation"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <BookOpen size={16} color={currentModule === 'documentation' ? '#8b0000' : '#475569'} />
            {!isCollapsed && <span>Documentation</span>}
          </div>
        </div>

        <div
          onClick={() => onSelectModule('pricing')}
          className={`sidebar-nav-item ${currentModule === 'pricing' ? 'active' : ''}`}
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0' }}
          title="Pricing & Subscriptions"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <CreditCard size={16} color={currentModule === 'pricing' ? '#8b0000' : '#475569'} />
            {!isCollapsed && <span>Pricing & Plans</span>}
          </div>
        </div>
      </div>

      {/* Bottom Card matching Image 4: Unlock AURIX 4 Argon */}
      {!isCollapsed && (
        <div style={{ padding: '8px 12px' }}>
          <div
            onClick={() => onSelectModule('pricing')}
            style={{
              padding: '12px',
              borderRadius: '12px',
              border: '1px solid rgba(2, 132, 199, 0.25)',
              background: 'linear-gradient(135deg, rgba(2, 132, 199, 0.05) 0%, rgba(139, 0, 0, 0.05) 100%)',
              cursor: 'pointer'
            }}
          >
            <div style={{ fontWeight: 600, fontSize: '12px', color: '#0f172a' }}>
              Unlock AURIX 4 Argon
            </div>
            <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px', lineHeight: 1.4 }}>
              Access to higher quota, Pro models, and more.
            </div>
          </div>
        </div>
      )}

      {/* Bottom Icon Bar matching Image 4: Bell, Settings, Search, Key */}
      <div style={{
        height: '48px',
        borderTop: '1px solid #f1f5f9',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        padding: '0 8px',
        color: '#64748b'
      }}>
        <button
          onClick={() => alert('Notifications: All 11 AURIX models operational.')}
          title="Notifications"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
        >
          <Bell size={16} />
        </button>

        <button
          onClick={onOpenSettings}
          title="User Settings"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
        >
          <Settings size={16} />
        </button>

        <button
          onClick={() => onSelectModule('models')}
          title="Search Models"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
        >
          <Search size={16} />
        </button>

        <button
          onClick={onOpenKeys}
          title="API Keys"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
        >
          <Key size={16} />
        </button>
      </div>
    </aside>
  );
};
