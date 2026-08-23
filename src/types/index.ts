export type UserRole = 'scrum-master' | 'product-owner' | 'product-manager';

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

export interface PMCompetency {
  productVision: number; // 0-100
  marketDiscovery: number;
  okrAlignment: number;
  roadmapStrategy: number;
  productAnalytics: number;
  gtmExecution: number;
}

export type KnowledgeLevel = 'Basics' | 'Intermediate' | 'Advanced';

export interface KnowledgeTopic {
  id: string;
  role: UserRole;
  level: KnowledgeLevel;
  title: string;
  subtitle: string;
  summary: string;
  keyTakeaways: string[];
  bestPractices: string[];
  frameworkRef?: string;
}

export type FrameworkDomain = 'scrum' | 'agile' | 'kanban' | 'scrumban' | 'scaling' | 'product-strategy';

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
  targetRole: UserRole | 'all';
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
  issueType: 'Story' | 'Bug' | 'Task' | 'Epic' | 'Initiative';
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
  role: UserRole | 'all';
  description: string;
  category: string;
  templateInput: string;
}
