import type { 
  SMCompetency, 
  POCompetency, 
  PMCompetency,
  JiraConfig, 
  JiraIssue, 
  SprintBurndownPoint, 
  CFDDataPoint,
  AIToolPrompt
} from '../types';

export const INITIAL_SM_COMPETENCY: SMCompetency = {
  facilitation: 88,
  coaching: 82,
  impedimentRemoval: 94,
  flowMetrics: 76,
  teamHealth: 90,
  scalingAgile: 72
};

export const INITIAL_PO_COMPETENCY: POCompetency = {
  backlogRefinement: 92,
  valueOptimization: 85,
  storyCrafting: 89,
  prioritizationWSJF: 80,
  roadmapStrategy: 86,
  stakeholderMgmt: 78
};

export const INITIAL_PM_COMPETENCY: PMCompetency = {
  productVision: 90,
  marketDiscovery: 84,
  okrAlignment: 88,
  roadmapStrategy: 92,
  productAnalytics: 86,
  gtmExecution: 82
};

export const KNOWLEDGE_TOPICS = [
  // --- SCRUM MASTER (SM) TOPICS ---
  {
    id: 'sm_basics_1',
    role: 'scrum-master' as const,
    level: 'Basics' as const,
    title: 'Scrum 2020 Framework Core Fundamentals',
    subtitle: '3 Roles, 5 Events, 3 Artifacts & Empiricism',
    summary: 'Scrum is a lightweight framework that helps people, teams and organizations generate value through adaptive solutions for complex problems.',
    keyTakeaways: [
      'Empirical Process Control relies on 3 Pillars: Transparency, Inspection, and Adaptation.',
      'Scrum Accountabilities: 1 Product Owner, Developers, and 1 Scrum Master (No Project Manager role!).',
      'The 5 Mandatory Scrum Events: Sprint, Sprint Planning, Daily Scrum, Sprint Review, and Sprint Retrospective.'
    ],
    bestPractices: [
      'Protect event timeboxes: Daily Scrum max 15 mins, Sprint Planning max 8 hrs for a 1-month sprint.',
      'Ensure the Definition of Done (DoD) is shared and adhered to across all increments.'
    ],
    frameworkRef: 'Scrum Guide 2020'
  },
  {
    id: 'sm_inter_1',
    role: 'scrum-master' as const,
    level: 'Intermediate' as const,
    title: 'Facilitation & Continuous Team Health',
    subtitle: 'Sailboat Retros, 5 Whys & Spotify Safety Index',
    summary: 'High-performing Scrum Teams require psychological safety and engaging facilitation techniques to turn retrospective feedback into actionable continuous improvements.',
    keyTakeaways: [
      'Use creative retro formats (Sailboat, Starfish, 4Ls, Timeline) to avoid team retro fatigue.',
      'Apply 5 Whys Root Cause Analysis when recurring technical or organizational bottlenecks emerge.',
      'Measure squad health using the Spotify Squad Health Model across 10 dimensions.'
    ],
    bestPractices: [
      'Limit retrospective action items to top 1-2 high-impact experiments per sprint.',
      'Shift Daily Scrum focus from "status updates to SM" to "walking the board right-to-left".'
    ],
    frameworkRef: 'Agile Coaching Institute & Spotify Model'
  },
  {
    id: 'sm_adv_1',
    role: 'scrum-master' as const,
    level: 'Advanced' as const,
    title: 'Kanban Flow Metrics & Scaled Agile (SAFe/LeSS)',
    subtitle: 'WIP Limits, Lead/Cycle Time, CFD & PI Planning',
    summary: 'Advanced Scrum Masters master flow optimization via Kanban metrics and coordinate cross-team dependencies across Scaled Agile Release Trains (ARTs).',
    keyTakeaways: [
      'Enforce Work-In-Progress (WIP) limits to minimize multitasking and shorten Lead/Cycle Time.',
      'Analyze Cumulative Flow Diagrams (CFD) to spot widening inventory bands indicating bottlenecks.',
      'Facilitate SAFe Program Increment (PI) Planning breakout sessions and map cross-team dependencies.'
    ],
    bestPractices: [
      'Monitor Cycle Time scatterplots to establish reliable SLA percentiles (e.g. 85th percentile = 4 days).',
      'In LeSS/Nexus, align single Product Backlog pull systems with cross-team refinement syncs.'
    ],
    frameworkRef: 'Kanban Guide & SAFe 6.0'
  },

  // --- PRODUCT OWNER (PO) TOPICS ---
  {
    id: 'po_basics_1',
    role: 'product-owner' as const,
    level: 'Basics' as const,
    title: 'Product Backlog Management & Value Maximization',
    subtitle: 'Product Goals, Refinement & INVEST Criteria',
    summary: 'The Product Owner is accountable for maximizing the value of the product resulting from the work of the Scrum Team.',
    keyTakeaways: [
      'The Product Backlog is an ordered list of everything that is known to be needed in the product.',
      'User stories must meet INVEST criteria: Independent, Negotiable, Valuable, Estimable, Small, Testable.',
      'Every Sprint Backlog item must link directly to the overarching Sprint Goal and Product Goal.'
    ],
    bestPractices: [
      'Keep the top of the Product Backlog granular and detailed, while items lower down remain high-level epics.',
      'Maintain 2 sprints worth of "Ready" stories ahead of Sprint Planning.'
    ],
    frameworkRef: 'Scrum Guide 2020 & Agile Alliance'
  },
  {
    id: 'po_inter_1',
    role: 'product-owner' as const,
    level: 'Intermediate' as const,
    title: 'BDD Gherkin Acceptance Criteria & Story Mapping',
    subtitle: 'Given/When/Then BDD Syntax & User Journey Mapping',
    summary: 'Bridge the gap between customer expectations and engineering implementation by crafting precise Behavior-Driven Development (BDD) acceptance criteria.',
    keyTakeaways: [
      'Write acceptance criteria using Gherkin syntax: Given (Context), When (Action), Then (Outcome).',
      'Use Story Mapping to visualize the user journey horizontally and slice MVP releases vertically.',
      'Collaborate with Developers during backlog refinement to clarify edge cases early.'
    ],
    bestPractices: [
      'Include non-functional requirements (security, latency, scalability) in acceptance criteria.',
      'Validate feature slice boundaries with real user analytics before committing full engineering effort.'
    ],
    frameworkRef: 'BDD Guide & User Story Mapping'
  },
  {
    id: 'po_adv_1',
    role: 'product-owner' as const,
    level: 'Advanced' as const,
    title: 'Prioritization Matrices (WSJF / RICE / Kano)',
    subtitle: 'Weighted Shortest Job First, Cost of Delay & Feature ROI',
    summary: 'Master quantitative backlog prioritization frameworks to evaluate business value, time criticality, and risk reduction against engineering effort.',
    keyTakeaways: [
      'Calculate WSJF (SAFe): Cost of Delay (Business Value + Time Criticality + Risk Reduction) divided by Job Size.',
      'Use RICE Scoring: (Reach × Impact × Confidence) ÷ Effort for consumer feature backlogs.',
      'Balance technical debt refactoring with new revenue features via capacity allocation.'
    ],
    bestPractices: [
      'Re-evaluate WSJF scores before every PI Planning or major release boundary.',
      'Forecast value points delivered vs target ROI per release cycle.'
    ],
    frameworkRef: 'SAFe 6.0 WSJF & Product Management Handbook'
  },

  // --- PRODUCT MANAGER (PM) TOPICS ---
  {
    id: 'pm_basics_1',
    role: 'product-manager' as const,
    level: 'Basics' as const,
    title: 'Product Vision, Strategy & Customer Discovery',
    subtitle: 'Product Discovery, Value Proposition & Market Fits',
    summary: 'The Product Manager defines product vision, market strategy, customer positioning, and aligns long-term business goals with product capabilities.',
    keyTakeaways: [
      'Product Vision articulates the long-term aspirational future of the product (Why it exists).',
      'Product Strategy bridges vision to execution: Target Customer, Core Problem, Unique Value Proposition.',
      'Continuous Customer Discovery: Validate problem-solution fit before writing software code.'
    ],
    bestPractices: [
      'Conduct weekly customer interview loops to gather qualitative user insights.',
      'Define clear North Star Metrics to align cross-functional product teams.'
    ],
    frameworkRef: 'Inspired (Marty Cagan) & Strategyzer'
  },
  {
    id: 'pm_inter_1',
    role: 'product-manager' as const,
    level: 'Intermediate' as const,
    title: 'OKR Alignment & Outcome-Based Roadmapping',
    subtitle: 'Objectives & Key Results, Now/Next/Later Roadmaps',
    summary: 'Shift from output-based roadmaps (feature delivery dates) to outcome-based roadmaps tied to strategic company OKRs.',
    keyTakeaways: [
      'Objectives define qualitative intent; Key Results quantify measurable business outcomes.',
      'Structure roadmaps into Now (High Certainty), Next (In Discovery), Later (Strategic Horizon).',
      'Use Opportunity Solution Trees (Teresa Torres) to map business outcomes to customer opportunities.'
    ],
    bestPractices: [
      'Review quarterly OKRs every 4 weeks to adjust strategy based on market shifts.',
      'Avoid hard date commitments on items in the "Later" roadmap horizon.'
    ],
    frameworkRef: 'Measure What Matters (John Doerr) & Continuous Discovery Habits'
  },
  {
    id: 'pm_adv_1',
    role: 'product-manager' as const,
    level: 'Advanced' as const,
    title: 'Product-Led Growth (PLG) & Product Analytics',
    subtitle: 'Retention Funnels, CAC/LTV, CSAT/NPS & GTM Execution',
    summary: 'Scale product adoption using product-driven acquisition, activation, retention, revenue, and referral (AARRR Pirate Metrics).',
    keyTakeaways: [
      'PLG leverages the product itself as the primary driver of customer acquisition & retention.',
      'Track SaaS Metrics: Customer Acquisition Cost (CAC), Lifetime Value (LTV), Monthly Recurring Revenue (MRR), Churn Rate.',
      'Execute Go-To-Market (GTM) strategies coordinating product, marketing, sales, and customer success.'
    ],
    bestPractices: [
      'Maintain an LTV to CAC ratio greater than 3:1 for sustainable product growth.',
      'Optimize the Time-to-Value (TTV) onboarding funnel to maximize user activation.'
    ],
    frameworkRef: 'Product-Led Growth (OpenView) & Reforge Product Strategy'
  }
];

export const MOCK_JIRA_CONFIG: JiraConfig = {
  serverType: 'cloud',
  hostUrl: 'https://enterprise-agile.atlassian.net',
  projectKey: 'PAYMENT',
  jqlQuery: 'project = "PAYMENT" AND sprint in openSprints() ORDER BY rank ASC',
  emailOrUsername: 'sarah.jenkins@enterprise-agile.io',
  apiTokenOrPassword: 'ATATT3xFfGF0...992X1',
  connected: true,
  lastSyncedAt: new Date().toISOString()
};

export const MOCK_JIRA_ISSUES: JiraIssue[] = [
  {
    id: 'issue_101',
    key: 'PAYMENT-301',
    summary: 'Implement Stripe Checkout API Integration for Subscription Billing',
    issueType: 'Story',
    status: 'In Progress',
    priority: 'Highest',
    storyPoints: 8,
    assignee: {
      name: 'Alex Rivera',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    },
    epic: 'EPIC-10: Payment Gateway Upgrade',
    created: '2026-08-10',
    cycleTimeDays: 4.2
  },
  {
    id: 'issue_102',
    key: 'PAYMENT-302',
    summary: 'Fix 3D-Secure 2.0 Authentication Callback Timeout in Mobile Web',
    issueType: 'Bug',
    status: 'In Review',
    priority: 'High',
    storyPoints: 5,
    assignee: {
      name: 'David Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
    },
    epic: 'EPIC-10: Payment Gateway Upgrade',
    created: '2026-08-12',
    cycleTimeDays: 2.1
  },
  {
    id: 'issue_103',
    key: 'PAYMENT-303',
    summary: 'Design User Flow for One-Click Re-order and Saved Cards UI',
    issueType: 'Story',
    status: 'Done',
    priority: 'Medium',
    storyPoints: 5,
    assignee: {
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80'
    },
    epic: 'EPIC-12: Checkout UX Modernization',
    created: '2026-08-08',
    cycleTimeDays: 3.5
  },
  {
    id: 'issue_104',
    key: 'PAYMENT-304',
    summary: 'Database Schema Refactoring for Multi-Tenant RBAC Audit Logs',
    issueType: 'Task',
    status: 'To Do',
    priority: 'High',
    storyPoints: 8,
    assignee: {
      name: 'Marcus Vance',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80'
    },
    epic: 'EPIC-14: Security Compliance',
    created: '2026-08-15',
    cycleTimeDays: 0
  }
];

export const MOCK_BURNDOWN_DATA: SprintBurndownPoint[] = [
  { day: 'Day 1', idealRemaining: 40, actualRemaining: 40 },
  { day: 'Day 2', idealRemaining: 36, actualRemaining: 38 },
  { day: 'Day 3', idealRemaining: 32, actualRemaining: 35 },
  { day: 'Day 4', idealRemaining: 28, actualRemaining: 30 },
  { day: 'Day 5', idealRemaining: 24, actualRemaining: 22 },
  { day: 'Day 6', idealRemaining: 20, actualRemaining: 20 },
  { day: 'Day 7', idealRemaining: 16, actualRemaining: 16 },
  { day: 'Day 8', idealRemaining: 12, actualRemaining: 11 },
  { day: 'Day 9', idealRemaining: 8, actualRemaining: 6 },
  { day: 'Day 10', idealRemaining: 0, actualRemaining: 0 }
];

export const MOCK_CFD_DATA: CFDDataPoint[] = [
  { date: 'Aug 1', todo: 25, inProgress: 8, inReview: 4, done: 0 },
  { date: 'Aug 4', todo: 20, inProgress: 10, inReview: 5, done: 5 },
  { date: 'Aug 7', todo: 15, inProgress: 11, inReview: 6, done: 12 },
  { date: 'Aug 10', todo: 10, inProgress: 9, inReview: 5, done: 20 },
  { date: 'Aug 13', todo: 6, inProgress: 8, inReview: 4, done: 28 },
  { date: 'Aug 16', todo: 3, inProgress: 5, inReview: 3, done: 35 },
  { date: 'Aug 20', todo: 1, inProgress: 3, inReview: 2, done: 40 }
];

export const AI_TOOL_PROMPTS: AIToolPrompt[] = [
  // --- SCRUM MASTER AI ASSISTANTS ---
  {
    id: 'ai_retro_gen',
    name: 'AI Retrospective Facilitator (5 Themes)',
    role: 'scrum-master',
    category: 'Facilitation',
    description: 'Generates creative retro reports across 5 themes (Sailboat, Starfish, 4Ls, Mountain, Racecar) with actionable experiments.',
    templateInput: 'Sprint 24 completed. Velocity was 38 pts (planned 40). We experienced 2 staging QA environment downtime days.'
  },
  {
    id: 'ai_impediment_resolver',
    name: 'AI Impediment & 5-Whys Root Cause Analyzer',
    role: 'scrum-master',
    category: 'Coaching & Flow',
    description: 'Applies 5 Whys and Cynefin framework analysis to eliminate systemic team blockers, QA bottlenecks, and deployment script failures.',
    templateInput: 'QA testing environment was down for 3 days due to deployment script failure. Dev team couldn’t verify stories.'
  },
  {
    id: 'ai_standup_analyzer',
    name: 'AI Daily Standup Board Walkthrough Assistant',
    role: 'scrum-master',
    category: 'Daily Scrum',
    description: 'Analyzes aging Jira board items right-to-left to spot WIP limit violations and prevent mid-sprint delays.',
    templateInput: '3 stories in "In Review" have not moved for 4 days. Developers pulled 2 new "To Do" items today.'
  },
  {
    id: 'ai_team_safety_advisor',
    name: 'AI Squad Health & Psychological Safety Index',
    role: 'scrum-master',
    category: 'Team Health',
    description: 'Evaluates squad morale, retro engagement, and psychological safety index scores using Spotify Squad framework.',
    templateInput: 'Team members are quiet in retros and hesitant to voice technical concerns during planning.'
  },

  // --- PRODUCT OWNER AI ASSISTANTS ---
  {
    id: 'ai_story_gherkin',
    name: 'AI User Story & Gherkin BDD Generator',
    role: 'product-owner',
    category: 'Backlog Refinement',
    description: 'Converts high-level feature ideas into INVEST-compliant user stories with precise Given/When/Then BDD acceptance criteria.',
    templateInput: 'Allow users to save multiple credit cards during checkout and set a default primary card for auto-renewal.'
  },
  {
    id: 'ai_wsjf_calculator',
    name: 'AI WSJF & RICE Score Prioritizer',
    role: 'product-owner',
    category: 'Prioritization',
    description: 'Calculates Weighted Shortest Job First (WSJF) & RICE score matrix for backlog items based on Cost of Delay vs Effort.',
    templateInput: 'Feature A: Apple Pay Integration. Business Value: 9/10, Time Criticality: 8/10, Risk Reduction: 7/10, Job Size: 5 pts.'
  },
  {
    id: 'ai_epic_story_slicer',
    name: 'AI Epic Vertical Story Slicer',
    role: 'product-owner',
    category: 'Story Slicing',
    description: 'Slices large monolithic Epics vertically into small 2-3 point testable user stories.',
    templateInput: 'Epic: Enterprise Multi-Tenant Access Control & Audit Logging System.'
  },
  {
    id: 'ai_customer_feedback_summarizer',
    name: 'AI Customer Feedback & Review Summarizer',
    role: 'product-owner',
    category: 'Customer Discovery',
    description: 'Aggregates CSAT user reviews, support tickets, and app store feedback into prioritized backlog feature requests.',
    templateInput: '150 user support tickets complaining about slow checkout page loading on iOS mobile web browsers.'
  },

  // --- PRODUCT MANAGER AI ASSISTANTS ---
  {
    id: 'ai_pm_vision_strat',
    name: 'AI Product Vision & Strategy Canvas Generator',
    role: 'product-manager',
    category: 'Product Strategy',
    description: 'Synthesizes market research, customer problem statements, and target metrics into an inspiring Product Vision & Strategy canvas.',
    templateInput: 'Building an enterprise B2B real-time payment reconciliation microservice for cross-border financial institutions.'
  },
  {
    id: 'ai_pm_okr_roadmap',
    name: 'AI OKR & Outcome Roadmap Matrix Aligner',
    role: 'product-manager',
    category: 'Strategy & Execution',
    description: 'Maps quarterly company OKRs into outcome-based "Now / Next / Later" roadmap horizons with key result targets.',
    templateInput: 'Q3 Business Objective: Increase active user retention by 20% and reduce onboarding step-3 drop-off from 35% to 15%.'
  },
  {
    id: 'ai_competitor_intel',
    name: 'AI Competitor Intelligence & Market Analyst',
    role: 'product-manager',
    category: 'Market Intelligence',
    description: 'Analyzes competitor feature launches, pricing models, and positioning to recommend strategic differentiation.',
    templateInput: 'Chief competitor launched a free automated reconciliation feature with basic reporting.'
  },
  {
    id: 'ai_plg_funnel_optimizer',
    name: 'AI Product-Led Growth (PLG) Funnel Optimizer',
    role: 'product-manager',
    category: 'Growth & Analytics',
    description: 'Analyzes drop-off points in user activation funnels and recommends time-to-value (TTV) onboarding improvements.',
    templateInput: 'SaaS Onboarding Funnel: Signup (100%), Email Verify (92%), Identity Setup (65%), First API Call (40%).'
  }
];
