import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { SSOLoginGate } from './components/sso/SSOLoginGate';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { SMDashboard } from './components/scrum-master/SMDashboard';
import { PODashboard } from './components/product-owner/PODashboard';
import { SSOPortal } from './components/sso/SSOPortal';
import { SelfAssessment } from './components/assessment/SelfAssessment';
import { ScenarioArena } from './components/scenario-arena/ScenarioArena';
import { AIToolsStudio } from './components/ai-studio/AIToolsStudio';
import { JiraHub } from './components/jira/JiraHub';

const MainPortalView: React.FC = () => {
  const { activeTab, activeRole } = useApp();

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return activeRole === 'scrum-master' ? <SMDashboard /> : <PODashboard />;
      case 'sso':
        return <SSOPortal />;
      case 'assessments':
        return <SelfAssessment />;
      case 'scenarios':
        return <ScenarioArena />;
      case 'ai-studio':
        return <AIToolsStudio />;
      case 'jira':
        return <JiraHub />;
      default:
        return activeRole === 'scrum-master' ? <SMDashboard /> : <PODashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#080c14] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <Navbar />
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        <Sidebar />
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          {renderTabContent()}
        </main>
      </div>
    </div>
  );
};

const AppContent: React.FC = () => {
  const { session } = useApp();

  // The SSO & MFA gate is the FIRST page shown until authenticated
  if (!session.isAuthenticated || !session.mfaVerified) {
    return <SSOLoginGate />;
  }

  return <MainPortalView />;
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
