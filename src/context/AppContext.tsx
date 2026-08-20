import React, { createContext, useContext, useState, useEffect } from 'react';
import type { 
  SSOSession, 
  UserRole, 
  SSOProvider,
  SMCompetency, 
  POCompetency, 
  AssessmentResult, 
  ScenarioAttempt, 
  JiraConfig, 
  JiraIssue 
} from '../types';
import { 
  UNAUTHENTICATED_SESSION,
  INITIAL_SM_COMPETENCY, 
  INITIAL_PO_COMPETENCY, 
  MOCK_JIRA_CONFIG, 
  MOCK_JIRA_ISSUES 
} from '../data/mockData';

export type NavigationTab = 'dashboard' | 'sso' | 'assessments' | 'scenarios' | 'ai-studio' | 'jira';

interface AppContextType {
  session: SSOSession;
  activeRole: UserRole;
  activeTab: NavigationTab;
  smCompetency: SMCompetency;
  poCompetency: POCompetency;
  assessmentResults: AssessmentResult[];
  scenarioAttempts: ScenarioAttempt[];
  jiraConfig: JiraConfig;
  jiraIssues: JiraIssue[];
  
  // Actions
  setActiveTab: (tab: NavigationTab) => void;
  loginWithSSO: (details: {
    name: string;
    email: string;
    role: UserRole;
    organization: string;
    provider: SSOProvider;
    mfaMethod: 'totp' | 'sms' | 'authenticator-push';
  }) => void;
  verifyMFA: (code: string) => boolean;
  logout: () => void;
  submitAssessmentResult: (result: AssessmentResult) => void;
  submitScenarioAttempt: (attempt: ScenarioAttempt) => void;
  updateJiraConfig: (config: Partial<JiraConfig>) => void;
  addJiraIssue: (issue: JiraIssue) => void;
  updateCompetencies: (role: UserRole, updates: Partial<SMCompetency> | Partial<POCompetency>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<SSOSession>(() => {
    const saved = localStorage.getItem('agile_pulse_session');
    return saved ? JSON.parse(saved) : UNAUTHENTICATED_SESSION;
  });

  const [activeTab, setActiveTab] = useState<NavigationTab>('dashboard');

  const [smCompetency, setSmCompetency] = useState<SMCompetency>(() => {
    const saved = localStorage.getItem('agile_pulse_sm_comp');
    return saved ? JSON.parse(saved) : INITIAL_SM_COMPETENCY;
  });

  const [poCompetency, setPoCompetency] = useState<POCompetency>(() => {
    const saved = localStorage.getItem('agile_pulse_po_comp');
    return saved ? JSON.parse(saved) : INITIAL_PO_COMPETENCY;
  });

  const [assessmentResults, setAssessmentResults] = useState<AssessmentResult[]>(() => {
    const saved = localStorage.getItem('agile_pulse_assessments');
    return saved ? JSON.parse(saved) : [];
  });

  const [scenarioAttempts, setScenarioAttempts] = useState<ScenarioAttempt[]>(() => {
    const saved = localStorage.getItem('agile_pulse_scenarios');
    return saved ? JSON.parse(saved) : [];
  });

  const [jiraConfig, setJiraConfig] = useState<JiraConfig>(() => {
    const saved = localStorage.getItem('agile_pulse_jira_config');
    return saved ? JSON.parse(saved) : MOCK_JIRA_CONFIG;
  });

  const [jiraIssues, setJiraIssues] = useState<JiraIssue[]>(() => {
    const saved = localStorage.getItem('agile_pulse_jira_issues');
    return saved ? JSON.parse(saved) : MOCK_JIRA_ISSUES;
  });

  useEffect(() => {
    localStorage.setItem('agile_pulse_session', JSON.stringify(session));
  }, [session]);

  useEffect(() => {
    localStorage.setItem('agile_pulse_sm_comp', JSON.stringify(smCompetency));
  }, [smCompetency]);

  useEffect(() => {
    localStorage.setItem('agile_pulse_po_comp', JSON.stringify(poCompetency));
  }, [poCompetency]);

  useEffect(() => {
    localStorage.setItem('agile_pulse_assessments', JSON.stringify(assessmentResults));
  }, [assessmentResults]);

  useEffect(() => {
    localStorage.setItem('agile_pulse_scenarios', JSON.stringify(scenarioAttempts));
  }, [scenarioAttempts]);

  useEffect(() => {
    localStorage.setItem('agile_pulse_jira_config', JSON.stringify(jiraConfig));
  }, [jiraConfig]);

  useEffect(() => {
    localStorage.setItem('agile_pulse_jira_issues', JSON.stringify(jiraIssues));
  }, [jiraIssues]);

  const activeRole = session.user.role || 'scrum-master';

  const loginWithSSO = (details: {
    name: string;
    email: string;
    role: UserRole;
    organization: string;
    provider: SSOProvider;
    mfaMethod: 'totp' | 'sms' | 'authenticator-push';
  }) => {
    const avatar = details.role === 'scrum-master'
      ? 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
      : 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80';

    const newSession: SSOSession = {
      isAuthenticated: false,
      mfaVerified: false,
      mfaMethod: details.mfaMethod,
      user: {
        id: `usr_${details.role}_${Math.floor(Math.random()*9000+1000)}`,
        name: details.name,
        email: details.email,
        role: details.role,
        avatar,
        organization: details.organization || 'Enterprise Agile Hub',
        title: details.role === 'scrum-master' ? 'Scrum Master & Agile Coach' : 'Product Owner'
      },
      provider: details.provider,
      token: `eyJhbGciOiJSUzI1NiIsImtpZCI6Ii${details.provider}-auth-${Math.floor(Math.random()*9000+1000)}` + 
             `.eyJzdWIiOiI${details.email}"` + 
             `.${Math.random().toString(36).substring(2)}`,
      expiresAt: new Date(Date.now() + 86400000).toISOString(),
      samlAssertion: {
        issuer: `https://${details.provider}.enterprise-agile.io/saml2/sso`,
        nameID: details.email,
        sessionIndex: `_saml_sess_${Date.now()}`,
        authnInstant: new Date().toISOString(),
        attributes: {
          'User.FirstName': details.name.split(' ')[0] || 'User',
          'User.LastName': details.name.split(' ')[1] || 'Agile',
          'User.Role': details.role,
          'User.Organization': details.organization,
          'Jira.Access': 'FullAdmin'
        }
      }
    };
    setSession(newSession);
  };

  const verifyMFA = (_code: string) => {
    setSession(prev => ({
      ...prev,
      isAuthenticated: true,
      mfaVerified: true
    }));
    setActiveTab('dashboard');
    return true;
  };

  const logout = () => {
    setSession(UNAUTHENTICATED_SESSION);
    localStorage.removeItem('agile_pulse_session');
  };

  const submitAssessmentResult = (result: AssessmentResult) => {
    setAssessmentResults(prev => [result, ...prev]);

    if (activeRole === 'scrum-master') {
      setSmCompetency(prev => ({
        facilitation: Math.min(100, prev.facilitation + 2),
        coaching: Math.min(100, prev.coaching + 3),
        impedimentRemoval: Math.min(100, prev.impedimentRemoval + 2),
        flowMetrics: Math.min(100, Math.round((prev.flowMetrics + (result.domainScores.kanban || 75)) / 2)),
        teamHealth: Math.min(100, prev.teamHealth + 2),
        scalingAgile: Math.min(100, Math.round((prev.scalingAgile + (result.domainScores.scaling || 70)) / 2))
      }));
    } else {
      setPoCompetency(prev => ({
        backlogRefinement: Math.min(100, Math.round((prev.backlogRefinement + (result.domainScores.scrum || 80)) / 2)),
        valueOptimization: Math.min(100, prev.valueOptimization + 3),
        storyCrafting: Math.min(100, prev.storyCrafting + 2),
        prioritizationWSJF: Math.min(100, prev.prioritizationWSJF + 2),
        roadmapStrategy: Math.min(100, prev.roadmapStrategy + 2),
        stakeholderMgmt: Math.min(100, Math.round((prev.stakeholderMgmt + (result.domainScores.agile || 75)) / 2))
      }));
    }
  };

  const submitScenarioAttempt = (attempt: ScenarioAttempt) => {
    setScenarioAttempts(prev => [attempt, ...prev]);
  };

  const updateJiraConfig = (updates: Partial<JiraConfig>) => {
    setJiraConfig(prev => ({ ...prev, ...updates }));
  };

  const addJiraIssue = (issue: JiraIssue) => {
    setJiraIssues(prev => [issue, ...prev]);
  };

  const updateCompetencies = (role: UserRole, updates: Partial<SMCompetency> | Partial<POCompetency>) => {
    if (role === 'scrum-master') {
      setSmCompetency(prev => ({ ...prev, ...(updates as Partial<SMCompetency>) }));
    } else {
      setPoCompetency(prev => ({ ...prev, ...(updates as Partial<POCompetency>) }));
    }
  };

  return (
    <AppContext.Provider
      value={{
        session,
        activeRole,
        activeTab,
        smCompetency,
        poCompetency,
        assessmentResults,
        scenarioAttempts,
        jiraConfig,
        jiraIssues,
        setActiveTab,
        loginWithSSO,
        verifyMFA,
        logout,
        submitAssessmentResult,
        submitScenarioAttempt,
        updateJiraConfig,
        addJiraIssue,
        updateCompetencies
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
