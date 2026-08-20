export type UserRole = 'scrum-master' | 'product-owner';

export type SSOProvider = 'okta' | 'azure' | 'atlassian' | 'google' | 'custom-saml';

export interface RegisteredUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  title: string;
  organization: string;
  avatar: string;
  defaultProvider: SSOProvider;
  mfaCode: string;
  mfaMethod: 'totp' | 'sms' | 'authenticator-push';
}

export interface SSOSession {
  isAuthenticated: boolean;
  mfaVerified: boolean;
  mfaMethod?: 'totp' | 'sms' | 'authenticator-push';
  user: {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatar: string;
    organization: string;
    title: string;
  };
  provider: SSOProvider;
  token: string;
  expiresAt: string;
  samlAssertion: {
    issuer: string;
    nameID: string;
    sessionIndex: string;
    authnInstant: string;
    attributes: Record<string, string>;
  };
}

export interface SMCompetency {
  facilitation: number; // 0-100
  coaching: number;
  impedimentRemoval: number;
  flowMetrics: number;
  teamHealth: number;
  scalingAgile: number;
}

export interface POCompetency {
  backlogRefinement: number; // 0-100
  valueOptimization: number;
  storyCrafting: number;
  prioritizationWSJF: number;
  roadmapStrategy: number;
  stakeholderMgmt: number;
}

export type FrameworkDomain = 'scrum' | 'agile' | 'kanban' | 'scrumban' | 'scaling';

export interface AssessmentQuestion {
  id: string;
  domain: FrameworkDomain;
  domainName: string;
  scenario: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AssessmentResult {
  date: string;
  domainScores: Record<FrameworkDomain, number>;
  overallScore: number;
  passedDomains: string[];
  growthAreas: string[];
}

export interface ScenarioItem {
  id: string;
  targetRole: UserRole | 'both';
  title: string;
  framework: FrameworkDomain;
  complexity: 'Beginner' | 'Intermediate' | 'Advanced' | 'Master';
  description: string;
  context: string;
  options: {
    id: string;
    text: string;
    score: number;
    isOptimal: boolean;
  }[];
  expertGuidance: string;
}

export interface ScenarioAttempt {
  scenarioId: string;
  selectedOptionId: string;
  userRationale?: string;
  score: number;
  aiCoachingText: string;
  timestamp: string;
}

export type JiraServerType = 'cloud' | 'data-center';

export interface JiraConfig {
  serverType: JiraServerType;
  hostUrl: string;
  projectKey: string;
  jqlQuery: string;
  emailOrUsername: string;
  apiTokenOrPassword: string;
  connected: boolean;
  lastSyncedAt?: string;
}

export interface JiraIssue {
  id: string;
  key: string;
  summary: string;
  issueType: 'Story' | 'Bug' | 'Task' | 'Epic';
  status: 'To Do' | 'In Progress' | 'In Review' | 'Done';
  priority: 'Highest' | 'High' | 'Medium' | 'Low';
  storyPoints: number;
  assignee: {
    name: string;
    avatar: string;
  };
  epic: string;
  created: string;
  cycleTimeDays?: number;
}

export interface SprintBurndownPoint {
  day: string;
  idealRemaining: number;
  actualRemaining: number;
}

export interface CFDDataPoint {
  date: string;
  todo: number;
  inProgress: number;
  inReview: number;
  done: number;
}

export interface AIToolPrompt {
  id: string;
  name: string;
  role: UserRole | 'both';
  description: string;
  category: string;
  templateInput: string;
}
