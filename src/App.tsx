import React, { useState, useEffect } from 'react';
import { StudioModuleId, Model, Project } from './types';
import { UserProfile } from './types/auth';
import { fetchModels, fetchProjects, createProject } from './services/api';
import { StudioLandingPage } from './components/StudioLandingPage';
import { AuthModal } from './components/AuthModal';
import { GoogleStudioSidebar } from './components/AstropicStudioSidebar';
import { GoogleStudioHomeView } from './views/GoogleStudioHomeView';
import { UserMenuPopup } from './components/UserMenuPopup';

// Functional Studio views
import { PlaygroundView } from './views/PlaygroundView';
import { ModelExplorerView } from './views/ModelExplorerView';
import { PromptLabView } from './views/PromptLabView';
import { ModelCompareView } from './views/ModelCompareView';
import { ChatbotBuilderView } from './views/ChatbotBuilderView';
import { AgentBuilderView } from './views/AgentBuilderView';
import { MultimodalStudioView } from './views/MultimodalStudioView';
import { AppBuilderView } from './views/AppBuilderView';
import { CodeEditorView } from './views/CodeEditorView';
import { DatasetLabView } from './views/DatasetLabView';
import { EvaluationLabView } from './views/EvaluationLabView';
import { ApiExplorerView } from './views/ApiExplorerView';
import { DeveloperPortalView } from './views/DeveloperPortalView';
import { DeploymentsView } from './views/DeploymentsView';
import { DocumentationView } from './views/DocumentationView';
import { SettingsView } from './views/SettingsView';
import { PricingView } from './views/PricingView';

import { Settings as SettingsIcon, Bell } from 'lucide-react';
import { AstropicStudioHeader, EnvironmentType } from './components/AstropicStudioHeader';

export const App: React.FC = () => {
  // Authentication State: Without user, Studio cannot be accessed!
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const stored = localStorage.getItem('astropic_studio_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup'>('signin');

  // Studio Workspace Navigation & State
  const [currentModule, setCurrentModule] = useState<StudioModuleId | 'home'>('home');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const [models, setModels] = useState<Model[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [selectedModelId, setSelectedModelId] = useState<string>('aurix-3-8-flash');
  const [environment, setEnvironment] = useState<EnvironmentType>('live');
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'unsaved'>('saved');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [modelsData, projectsData] = await Promise.all([
        fetchModels(),
        fetchProjects()
      ]);
      setModels(modelsData);
      setProjects(projectsData);
      if (projectsData.length > 0) {
        setCurrentProject(projectsData[0]);
      }
      if (modelsData.length > 0) {
        setSelectedModelId(modelsData[0].id);
      }
    } catch (e) {
      console.error('Initial data load error:', e);
    }
  };

  const handleCreateNewProject = async () => {
    setSaveStatus('saving');
    try {
      const newProjNumber = projects.length + 1;
      const created = await createProject({
        name: `Neural Workspace v${newProjNumber}`,
        description: 'Autonomous multi-modal model pipeline'
      });
      setProjects([created, ...projects]);
      setCurrentProject(created);
    } catch {
      const fallback: Project = {
        id: `proj-${Date.now()}`,
        name: `Neural Workspace v${projects.length + 1}`,
        description: 'Astropic AI Studio Workspace',
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        config: {}
      };
      setProjects([fallback, ...projects]);
      setCurrentProject(fallback);
    } finally {
      setTimeout(() => setSaveStatus('saved'), 800);
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem('astropic_studio_user');
    setUser(null);
    setUserMenuOpen(false);
    setCurrentModule('home');
  };

  const handleLaunchPromptFromHome = (promptText: string) => {
    // Jump straight to App Builder or Playground with this prompt
    setCurrentModule('app-builder');
  };

  const [showLandingPricing, setShowLandingPricing] = useState(false);

  // If user is not authenticated: render Landing Page or Pricing Page + Auth Modal
  if (!user) {
    if (showLandingPricing) {
      return (
        <div style={{ background: '#fbfbf9', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <AstropicStudioHeader
            user={null}
            models={models}
            selectedModelId={selectedModelId}
            onSelectModel={(id) => setSelectedModelId(id)}
            isLandingPage={true}
            currentProject={{
              id: 'starter',
              name: 'Starter Sandbox (Guest)',
              description: '',
              status: 'active',
              createdAt: '',
              updatedAt: '',
              config: {}
            }}
            projects={[
              {
                id: 'starter',
                name: 'Starter Sandbox (Guest)',
                description: '',
                status: 'active',
                createdAt: '',
                updatedAt: '',
                config: {}
              }
            ]}
            saveStatus="saved"
            environment="sandbox"
            onOpenPricing={() => setShowLandingPricing(true)}
            onOpenDocs={() => setShowLandingPricing(false)}
            onOpenSettings={() => {
              setAuthModalMode('signin');
              setAuthModalOpen(true);
            }}
            onOpenAuth={(mode) => {
              setAuthModalMode(mode);
              setAuthModalOpen(true);
            }}
          />

          <main style={{ flex: 1, overflowY: 'auto' }}>
            <PricingView isLandingPage={true} />
          </main>

          <AuthModal
            isOpen={authModalOpen}
            initialMode={authModalMode}
            onClose={() => setAuthModalOpen(false)}
            onSuccess={(loggedInUser) => setUser(loggedInUser)}
          />
        </div>
      );
    }

    return (
      <>
        <StudioLandingPage
          models={models}
          onOpenAuth={(mode) => {
            setAuthModalMode(mode);
            setAuthModalOpen(true);
          }}
          onOpenPricing={() => setShowLandingPricing(true)}
        />
        <AuthModal
          isOpen={authModalOpen}
          initialMode={authModalMode}
          onClose={() => setAuthModalOpen(false)}
          onSuccess={(loggedInUser) => setUser(loggedInUser)}
        />
      </>
    );
  }

  // Once authenticated: User gets access to the full Studio workspace matching the Google AI Studio screenshots
  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden', background: '#fdfdfc' }}>
      {/* Left Sidebar */}
      <GoogleStudioSidebar
        currentModule={currentModule}
        onSelectModule={(mod: any) => setCurrentModule(mod)}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        onOpenSettings={() => setCurrentModule('settings')}
        onOpenKeys={() => setCurrentModule('developer-portal')}
        projects={projects}
        currentProject={currentProject}
        onSelectProject={(p) => setCurrentProject(p)}
        onNewProject={handleCreateNewProject}
      />

      {/* Main Studio Viewport */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
        {/* Comprehensive Top Bar across all Studio views */}
        <AstropicStudioHeader
          user={user}
          projects={projects}
          currentProject={currentProject}
          onSelectProject={(p) => setCurrentProject(p)}
          onNewProject={handleCreateNewProject}
          saveStatus={saveStatus}
          models={models}
          selectedModelId={selectedModelId}
          onSelectModel={(id) => setSelectedModelId(id)}
          environment={environment}
          onChangeEnvironment={(env) => setEnvironment(env)}
          usage={{ usedTokens: 3820450, maxTokens: 35000000 }}
          onOpenDocs={() => setCurrentModule('documentation')}
          onOpenPricing={() => setCurrentModule('pricing')}
          onOpenSettings={() => setCurrentModule('settings')}
          onSignOut={handleSignOut}
          isLandingPage={false}
        />

        {/* Viewport Content Area */}
        <main style={{ flex: 1, overflowY: 'auto', background: '#f8fafc' }}>
          {currentModule === 'home' && (
            <GoogleStudioHomeView
              models={models}
              onLaunchPrompt={handleLaunchPromptFromHome}
              onNavigateToModule={mod => setCurrentModule(mod)}
            />
          )}

          {currentModule === 'playground' && (
            <div style={{ padding: '24px 32px' }}>
              <PlaygroundView
                models={models}
                currentProject={currentProject}
                selectedModelId={selectedModelId}
                onSelectModel={(id) => setSelectedModelId(id)}
                environment={environment}
              />
            </div>
          )}

          {currentModule === 'models' && (
            <div style={{ padding: '24px 32px' }}>
              <ModelExplorerView
                models={models}
                onSelectModelForPlayground={() => setCurrentModule('playground')}
                onNavigate={mod => setCurrentModule(mod)}
              />
            </div>
          )}

          {currentModule === 'prompt-lab' && (
            <div style={{ padding: '24px 32px' }}>
              <PromptLabView models={models} />
            </div>
          )}

          {currentModule === 'compare' && (
            <div style={{ padding: '24px 32px' }}>
              <ModelCompareView models={models} />
            </div>
          )}

          {currentModule === 'chatbot' && (
            <div style={{ padding: '24px 32px' }}>
              <ChatbotBuilderView models={models} />
            </div>
          )}

          {currentModule === 'agents' && (
            <div style={{ padding: '24px 32px' }}>
              <AgentBuilderView models={models} />
            </div>
          )}

          {currentModule === 'multimodal' && (
            <div style={{ padding: '24px 32px' }}>
              <MultimodalStudioView />
            </div>
          )}

          {currentModule === 'app-builder' && (
            <div style={{ padding: '24px 32px' }}>
              <AppBuilderView />
            </div>
          )}

          {currentModule === 'code-editor' && (
            <div style={{ padding: '24px 32px' }}>
              <CodeEditorView />
            </div>
          )}

          {currentModule === 'datasets' && (
            <div style={{ padding: '24px 32px' }}>
              <DatasetLabView />
            </div>
          )}

          {currentModule === 'evaluations' && (
            <div style={{ padding: '24px 32px' }}>
              <EvaluationLabView models={models} />
            </div>
          )}

          {currentModule === 'api-explorer' && (
            <div style={{ padding: '24px 32px' }}>
              <ApiExplorerView
                models={models}
                onOpenPortal={() => setCurrentModule('developer-portal')}
              />
            </div>
          )}

          {currentModule === 'developer-portal' && (
            <div style={{ padding: '24px 32px' }}>
              <DeveloperPortalView />
            </div>
          )}

          {currentModule === 'deployments' && (
            <div style={{ padding: '24px 32px' }}>
              <DeploymentsView />
            </div>
          )}

          {currentModule === 'documentation' && (
            <div style={{ padding: '24px 32px' }}>
              <DocumentationView />
            </div>
          )}

          {currentModule === 'settings' && (
            <div style={{ padding: '24px 32px' }}>
              <SettingsView currentProject={currentProject} models={models} />
            </div>
          )}

          {currentModule === 'pricing' && (
            <div style={{ padding: '24px 32px' }}>
              <PricingView />
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
export default App;
