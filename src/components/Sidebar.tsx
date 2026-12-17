import React from 'react';
import { StudioModuleId, Project } from '../types';
import {
  Sparkles,
  Cpu,
  FileCode,
  GitCompare,
  MessageSquare,
  Bot,
  Eye,
  Layout,
  Terminal,
  Database,
  CheckCircle,
  Code2,
  Cloud,
  BookOpen,
  Settings,
  Plus,
  Key,
  FolderOpen
} from 'lucide-react';

interface SidebarProps {
  currentModule: StudioModuleId;
  onSelectModule: (mod: StudioModuleId) => void;
  projects: Project[];
  currentProject: Project | null;
  onSelectProject: (proj: Project) => void;
  onNewProject: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentModule,
  onSelectModule,
  projects,
  currentProject,
  onSelectProject,
  onNewProject
}) => {
  const primaryNavItems: Array<{ id: StudioModuleId; label: string; icon: React.ReactNode; badge?: string }> = [
    { id: 'playground', label: 'AI Playground', icon: <Sparkles size={16} /> },
    { id: 'models', label: 'Model Explorer', icon: <Cpu size={16} />, badge: '11' },
    { id: 'prompt-lab', label: 'Prompt Lab', icon: <FileCode size={16} /> },
    { id: 'compare', label: 'Model Comparison', icon: <GitCompare size={16} /> },
    { id: 'chatbot', label: 'Chatbot Builder', icon: <MessageSquare size={16} /> },
    { id: 'agents', label: 'Agent Builder', icon: <Bot size={16} />, badge: 'DAG' },
    { id: 'multimodal', label: 'Multimodal Studio', icon: <Eye size={16} /> },
    { id: 'app-builder', label: 'App Builder', icon: <Layout size={16} /> },
    { id: 'code-editor', label: 'Code Execution', icon: <Terminal size={16} /> },
    { id: 'datasets', label: 'Dataset Lab', icon: <Database size={16} /> },
    { id: 'evaluations', label: 'Evaluation Lab', icon: <CheckCircle size={16} /> },
  ];

  const developerNavItems: Array<{ id: StudioModuleId; label: string; icon: React.ReactNode; tag?: string }> = [
    { id: 'api-explorer', label: 'API Explorer', icon: <Code2 size={16} /> },
    { id: 'developer-portal', label: 'API Keys & Quotas', icon: <Key size={16} />, tag: 'SECURE' },
    { id: 'deployments', label: 'Deployments', icon: <Cloud size={16} /> },
    { id: 'documentation', label: 'Documentation', icon: <BookOpen size={16} /> },
    { id: 'settings', label: 'Project Settings', icon: <Settings size={16} /> },
  ];

  return (
    <aside className="studio-sidebar">
      {/* Active Project Header & Quick Switcher */}
      <div style={{ padding: '16px 16px 12px 16px', borderBottom: '1px solid var(--hairline-silk)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 700 }}>
            Active Project
          </span>
          <button
            onClick={onNewProject}
            className="btn-standard btn-secondary"
            style={{ height: '24px', padding: '0 8px', fontSize: '11px', borderRadius: '4px' }}
            title="Create New Project"
          >
            <Plus size={12} />
            <span>New</span>
          </button>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 8px',
          background: '#ffffff',
          borderRadius: '6px',
          border: '1px solid var(--hairline-silk-strong)',
          fontSize: '12.5px',
          fontWeight: 600,
          color: 'var(--text-primary)'
        }}>
          <FolderOpen size={14} color="var(--crimson-prestige)" />
          <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {currentProject ? currentProject.name : 'Select Project'}
          </span>
        </div>
      </div>

      {/* Primary Studio Capabilities */}
      <div className="sidebar-section-title">AI Workflows</div>
      {primaryNavItems.map(item => (
        <div
          key={item.id}
          className={`sidebar-nav-item ${currentModule === item.id ? 'active' : ''}`}
          onClick={() => onSelectModule(item.id)}
        >
          <div className="sidebar-nav-label">
            {item.icon}
            <span>{item.label}</span>
          </div>
          {item.badge && <span className="tag-developer" style={{ fontSize: '10px', padding: '1px 5px' }}>{item.badge}</span>}
        </div>
      ))}

      {/* Developer Infrastructure & Deployments */}
      <div className="sidebar-section-title" style={{ marginTop: '12px' }}>Platform & Gateway</div>
      {developerNavItems.map(item => (
        <div
          key={item.id}
          className={`sidebar-nav-item ${currentModule === item.id ? 'active' : ''}`}
          onClick={() => onSelectModule(item.id)}
        >
          <div className="sidebar-nav-label">
            {item.icon}
            <span>{item.label}</span>
          </div>
          {item.tag && <span className="tag-prestige" style={{ fontSize: '9px', padding: '1px 4px' }}>{item.tag}</span>}
        </div>
      ))}

      {/* Recent Projects Section */}
      <div className="sidebar-section-title" style={{ marginTop: '12px' }}>Recent Projects</div>
      <div style={{ padding: '0 12px 16px 12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {projects.map(p => (
          <div
            key={p.id}
            onClick={() => onSelectProject(p)}
            style={{
              padding: '6px 8px',
              borderRadius: '4px',
              fontSize: '12px',
              cursor: 'pointer',
              color: currentProject?.id === p.id ? 'var(--crimson-prestige)' : 'var(--text-secondary)',
              backgroundColor: currentProject?.id === p.id ? 'rgba(139, 0, 0, 0.05)' : 'transparent',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}
          >
            • {p.name}
          </div>
        ))}
      </div>
    </aside>
  );
};
