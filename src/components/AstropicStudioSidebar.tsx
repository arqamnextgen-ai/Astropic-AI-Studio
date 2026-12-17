import React, { useState } from 'react';
import { StudioModuleId, Project } from '../types';
import {
  ChevronsLeft,
  ChevronsRight,
  Terminal,
  Clock,
  Plus,
  LayoutGrid,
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
  CreditCard,
  FolderPlus,
  Folder,
  Rocket,
  ChevronDown,
  ChevronRight as ChevronRightIcon,
  Sparkles,
  Layers
} from 'lucide-react';

interface GoogleStudioSidebarProps {
  currentModule: StudioModuleId | 'home' | 'history';
  onSelectModule: (mod: any) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onOpenSettings: () => void;
  onOpenKeys: () => void;
  projects?: Project[];
  currentProject?: Project | null;
  onSelectProject?: (proj: Project) => void;
  onNewProject?: () => void;
}

export const GoogleStudioSidebar: React.FC<GoogleStudioSidebarProps> = ({
  currentModule,
  onSelectModule,
  isCollapsed,
  onToggleCollapse,
  onOpenSettings,
  onOpenKeys,
  projects = [],
  currentProject,
  onSelectProject,
  onNewProject
}) => {
  const [recentProjectsExpanded, setRecentProjectsExpanded] = useState(false);

  return (
    <aside style={{
      width: isCollapsed ? '64px' : '240px',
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
      {/* Top Brand & Collapse header */}
      <div style={{
        height: '56px',
        padding: '0 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: isCollapsed ? 'center' : 'space-between',
        borderBottom: '1px solid #f1f5f9',
        flexShrink: 0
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
      <div style={{ flex: 1, overflowY: 'auto', padding: '10px 8px' }}>
        
        {/* PROJECTS SECTION */}
        {!isCollapsed && (
          <div style={{ fontSize: '11px', fontWeight: 600, color: '#94a3b8', padding: '6px 12px 4px 12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Projects
          </div>
        )}

        {/* 1. New Project */}
        <div
          onClick={() => {
            if (onNewProject) onNewProject();
            else {
              const name = prompt('Enter new project name:');
              if (name) alert(`Created project: ${name}`);
            }
          }}
          className="sidebar-nav-item"
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0', cursor: 'pointer' }}
          title="New Project"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <FolderPlus size={16} color="#8b0000" />
            {!isCollapsed && <span style={{ fontWeight: 600, color: '#0f172a' }}>New Project</span>}
          </div>
        </div>

        {/* 2. Recent Projects */}
        <div
          onClick={() => setRecentProjectsExpanded(!recentProjectsExpanded)}
          className="sidebar-nav-item"
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0', cursor: 'pointer' }}
          title="Recent Projects"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px', justifyContent: 'space-between', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Folder size={16} color="#475569" />
              {!isCollapsed && <span>Recent Projects</span>}
            </div>
            {!isCollapsed && (
              recentProjectsExpanded ? <ChevronDown size={14} color="#94a3b8" /> : <ChevronRightIcon size={14} color="#94a3b8" />
            )}
          </div>
        </div>

        {/* Expanded Projects Sub-list */}
        {!isCollapsed && recentProjectsExpanded && (
          <div style={{ paddingLeft: '28px', marginBottom: '8px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {projects.length > 0 ? (
              projects.map(proj => (
                <div
                  key={proj.id}
                  onClick={() => onSelectProject && onSelectProject(proj)}
                  style={{
                    padding: '6px 10px',
                    fontSize: '12px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    color: currentProject?.id === proj.id ? '#8b0000' : '#475569',
                    fontWeight: currentProject?.id === proj.id ? 600 : 400,
                    background: currentProject?.id === proj.id ? 'rgba(139, 0, 0, 0.06)' : 'transparent',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}
                  title={proj.name}
                >
                  • {proj.name}
                </div>
              ))
            ) : (
              <div style={{ fontSize: '11px', color: '#94a3b8', padding: '4px 8px' }}>
                No saved projects
              </div>
            )}
          </div>
        )}

        {/* WORKSPACE & CREATION SECTION */}
        {!isCollapsed && (
          <div style={{ fontSize: '11px', fontWeight: 600, color: '#94a3b8', padding: '14px 12px 4px 12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Workspace & Models
          </div>
        )}

        {/* 3. Playground */}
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

        {/* 4. Prompt Lab */}
        <div
          onClick={() => onSelectModule('prompt-lab')}
          className={`sidebar-nav-item ${currentModule === 'prompt-lab' ? 'active' : ''}`}
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0' }}
          title="Prompt Lab"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <Clock size={16} color={currentModule === 'prompt-lab' ? '#8b0000' : '#475569'} />
            {!isCollapsed && <span>Prompt Lab</span>}
          </div>
        </div>

        {/* 5. Model Comparison */}
        <div
          onClick={() => onSelectModule('compare')}
          className={`sidebar-nav-item ${currentModule === 'compare' ? 'active' : ''}`}
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0' }}
          title="Model Comparison"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <GitCompare size={16} color={currentModule === 'compare' ? '#8b0000' : '#475569'} />
            {!isCollapsed && <span>Model Comparison</span>}
          </div>
        </div>

        {/* 6. Chatbot Builder */}
        <div
          onClick={() => onSelectModule('chatbot')}
          className={`sidebar-nav-item ${currentModule === 'chatbot' ? 'active' : ''}`}
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0' }}
          title="Chatbot Builder"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <Bot size={16} color={currentModule === 'chatbot' ? '#8b0000' : '#475569'} />
            {!isCollapsed && <span>Chatbot Builder</span>}
          </div>
        </div>

        {/* 7. Agent Builder */}
        <div
          onClick={() => onSelectModule('agents')}
          className={`sidebar-nav-item ${currentModule === 'agents' ? 'active' : ''}`}
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0' }}
          title="Agent Builder"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <Layers size={16} color={currentModule === 'agents' ? '#8b0000' : '#475569'} />
            {!isCollapsed && <span>Agent Builder</span>}
          </div>
        </div>

        {/* 8. Multimodal Studio */}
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

        {/* BUILD & APPS SECTION */}
        {!isCollapsed && (
          <div style={{ fontSize: '11px', fontWeight: 600, color: '#94a3b8', padding: '14px 12px 4px 12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Development & Prototyping
          </div>
        )}

        {/* 9. App Builder */}
        <div
          onClick={() => onSelectModule('app-builder')}
          className={`sidebar-nav-item ${currentModule === 'app-builder' ? 'active' : ''}`}
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0' }}
          title="App Builder"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <Sparkles size={16} color={currentModule === 'app-builder' ? '#8b0000' : '#475569'} />
            {!isCollapsed && <span>App Builder</span>}
          </div>
        </div>

        {/* 10. Dataset Lab */}
        <div
          onClick={() => onSelectModule('datasets')}
          className={`sidebar-nav-item ${currentModule === 'datasets' ? 'active' : ''}`}
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0' }}
          title="Dataset Lab"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <Database size={16} color={currentModule === 'datasets' ? '#8b0000' : '#475569'} />
            {!isCollapsed && <span>Dataset Lab</span>}
          </div>
        </div>

        {/* 11. Evaluation Lab */}
        <div
          onClick={() => onSelectModule('evaluations')}
          className={`sidebar-nav-item ${currentModule === 'evaluations' ? 'active' : ''}`}
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0' }}
          title="Evaluation Lab"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <CheckCircle size={16} color={currentModule === 'evaluations' ? '#8b0000' : '#475569'} />
            {!isCollapsed && <span>Evaluation Lab</span>}
          </div>
        </div>

        {/* 12. API Explorer */}
        <div
          onClick={() => onSelectModule('api-explorer')}
          className={`sidebar-nav-item ${currentModule === 'api-explorer' ? 'active' : ''}`}
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0' }}
          title="API Explorer"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <FileCode size={16} color={currentModule === 'api-explorer' ? '#8b0000' : '#475569'} />
            {!isCollapsed && <span>API Explorer</span>}
          </div>
        </div>

        {/* 13. Deployments */}
        <div
          onClick={() => onSelectModule('deployments')}
          className={`sidebar-nav-item ${currentModule === 'deployments' ? 'active' : ''}`}
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0' }}
          title="Deployments"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <Rocket size={16} color={currentModule === 'deployments' ? '#8b0000' : '#475569'} />
            {!isCollapsed && <span>Deployments</span>}
          </div>
        </div>

        {/* MANAGEMENT & SYSTEM SECTION (Preserving all existing items) */}
        {!isCollapsed && (
          <div style={{ fontSize: '11px', fontWeight: 600, color: '#94a3b8', padding: '14px 12px 4px 12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Management
          </div>
        )}

        {/* Existing: Dashboard & Keys */}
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

        {/* Existing: Pricing & Plans */}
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

        {/* 14. Documentation */}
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

        {/* 15. Settings */}
        <div
          onClick={() => onSelectModule('settings')}
          className={`sidebar-nav-item ${currentModule === 'settings' ? 'active' : ''}`}
          style={{ borderRadius: '8px', padding: '8px 12px', margin: '2px 0' }}
          title="Workspace Settings"
        >
          <div className="sidebar-nav-label" style={{ gap: '10px' }}>
            <Settings size={16} color={currentModule === 'settings' ? '#8b0000' : '#475569'} />
            {!isCollapsed && <span>Settings</span>}
          </div>
        </div>
      </div>

      {/* Bottom Card: Unlock AURIX 4 Argon (Preserved) */}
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

      {/* Bottom Icon Bar: Bell, Settings, Search, Key (Preserved) */}
      <div style={{
        height: '48px',
        borderTop: '1px solid #f1f5f9',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        padding: '0 8px',
        color: '#64748b',
        flexShrink: 0
      }}>
        <button
          onClick={() => alert('Notifications: All 11 AURIX models operational. Active ecosystem connected.')}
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
