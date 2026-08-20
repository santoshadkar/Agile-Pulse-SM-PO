import type { 
  SSOSession, 
  SMCompetency, 
  POCompetency, 
  AssessmentQuestion, 
  ScenarioItem, 
  JiraConfig, 
  JiraIssue, 
  SprintBurndownPoint, 
  CFDDataPoint,
  AIToolPrompt
} from '../types';

export const UNAUTHENTICATED_SESSION: SSOSession = {
  isAuthenticated: false,
  mfaVerified: false,
  user: {
    id: '',
    name: '',
    email: '',
    role: 'scrum-master',
    avatar: '',
    organization: '',
    title: ''
  },
  provider: 'okta',
  token: '',
  expiresAt: '',
  samlAssertion: {
    issuer: '',
    nameID: '',
    sessionIndex: '',
    authnInstant: '',
    attributes: {}
  }
};

export const PRECONFIGURED_USERS = [
  {
    key: 'sarah.jenkins@enterprise-agile.io:scrum-master',
    email: 'sarah.jenkins@enterprise-agile.io',
    name: 'Sarah Jenkins',
    role: 'scrum-master' as const,
    title: 'Senior Agile Coach & Scrum Master',
    organization: 'FinTech Digital Transformation Hub',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    defaultProvider: 'okta' as const
  },
  {
    key: 'marcus.vance@enterprise-agile.io:product-owner',
    email: 'marcus.vance@enterprise-agile.io',
    name: 'Marcus Vance',
    role: 'product-owner' as const,
    title: 'Principal Product Owner - Payments Stream',
    organization: 'FinTech Digital Transformation Hub',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    defaultProvider: 'atlassian' as const
  }
];

export const MOCK_SM_SESSION: SSOSession = {
  isAuthenticated: true,
  mfaVerified: true,
  mfaMethod: 'totp',
  user: {
    id: 'usr_sm_9921',
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@enterprise-agile.io',
    role: 'scrum-master',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    organization: 'FinTech Digital Transformation Hub',
    title: 'Senior Agile Coach & Scrum Master'
  },
  provider: 'okta',
  token: 'eyJhbGciOiJSUzI1NiIsImtpZCI6Im9rdGEtYXV0aC05OTIxIn0.eyJzdWIiOiJzYXJhaC5qZW5raW5zIiwiaXNzIjoiaHR0cHM6Ly9hdXRoLmVudGVycHJpc2Uub2t0YS5jb20iLCJyb2xlcyI6WyJBY2NvcmRpb25fU00iLCJBZ2lsZV9Db2FjaCJdfQ',
  expiresAt: new Date(Date.now() + 86400000).toISOString(),
  samlAssertion: {
    issuer: 'https://okta.enterprise-agile.io/app/exk9921',
    nameID: 'sarah.jenkins@enterprise-agile.io',
    sessionIndex: '_okta_session_88301293',
    authnInstant: new Date().toISOString(),
    attributes: {
      'User.FirstName': 'Sarah',
      'User.LastName': 'Jenkins',
      'User.Department': 'Agile Center of Excellence',
      'User.Role': 'Scrum Master',
      'SecurityGroup': 'AgilePractitioners-Prod'
    }
  }
};

export const MOCK_PO_SESSION: SSOSession = {
  isAuthenticated: true,
  mfaVerified: true,
  mfaMethod: 'totp',
  user: {
    id: 'usr_po_4412',
    name: 'Marcus Vance',
    email: 'marcus.vance@enterprise-agile.io',
    role: 'product-owner',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    organization: 'FinTech Digital Transformation Hub',
    title: 'Principal Product Owner - Payments Stream'
  },
  provider: 'atlassian',
  token: 'eyJhbGciOiJSUzI1NiIsImtpZCI6ImF0bGFzc2lhbi1pZD00NDEyIn0.eyJzdWIiOiJtYXJjdXMudmFuY2UiLCJpc3MiOiJodHRwczovL2lkLmF0bGFzc2lhbi5jb20iLCJyb2xlcyI6WyJQT19MRUFEX1BBWU1FTlRTIl19',
  expiresAt: new Date(Date.now() + 86400000).toISOString(),
  samlAssertion: {
    issuer: 'https://id.atlassian.com/auth/sso/saml',
    nameID: 'marcus.vance@enterprise-agile.io',
    sessionIndex: '_atlassian_session_110294',
    authnInstant: new Date().toISOString(),
    attributes: {
      'User.FirstName': 'Marcus',
      'User.LastName': 'Vance',
      'User.Department': 'Product Strategy',
      'User.Role': 'Product Owner',
      'SecurityGroup': 'ProductOwners-Prod'
    }
  }
};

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

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  // Scrum Framework
  {
    id: 'q_scrum_1',
    domain: 'scrum',
    domainName: 'Scrum Framework',
    scenario: 'During Sprint Planning, the Product Owner insists on adding 5 extra high-priority user stories into the Sprint Backlog after the Developers have already reached maximum capacity.',
    question: 'According to the Scrum Guide 2020, how should the Scrum Master respond?',
    options: [
      'Allow the Product Owner to override capacity since they are accountable for product success.',
      'Explain that the Developers alone select what is included in the Sprint Backlog based on their capacity and the Sprint Goal.',
      'Cancel the Sprint immediately and restart Sprint Planning with fewer stories.',
      'Instruct the Developers to work overtime to accommodate all stories requested by the Product Owner.'
    ],
    correctIndex: 1,
    explanation: 'The Scrum Guide 2020 states that Developers select items for the Sprint Backlog. Through discussion with the Product Owner, the Developers select items from the Product Backlog to include in the Sprint.'
  },
  {
    id: 'q_scrum_2',
    domain: 'scrum',
    domainName: 'Scrum Framework',
    scenario: 'A Scrum Team member suggests skipping the Sprint Retrospective because "everything went smoothly this sprint and we don\'t have time to waste."',
    question: 'What is the most appropriate action for the Scrum Master to take?',
    options: [
      'Cancel the Retrospective for this sprint to save time for development.',
      'Hold the Retrospective, reinforcing that continuous improvement is an essential Scrum event for empirical process control.',
      'Replace the Retrospective with an informal Slack message thread.',
      'Escalate to the Engineering VP to mandate attendance.'
    ],
    correctIndex: 1,
    explanation: 'The Retrospective is a mandatory Scrum event where the team inspects itself and creates a plan for improvements to be enacted during the next Sprint. Even high-performing teams inspect & adapt.'
  },

  // Agile Mindset & Principles
  {
    id: 'q_agile_1',
    domain: 'agile',
    domainName: 'Agile Principles',
    scenario: 'A traditional project manager demands a static 12-month Gantt chart with fixed scope, fixed deadlines, and fixed budget for an exploratory microservice project.',
    question: 'Which core Agile Manifesto principle directly addresses this scenario?',
    options: [
      'Following a plan over responding to change.',
      'Responding to change over following a plan, while acknowledging that working software is the primary measure of progress.',
      'Comprehensive documentation over working software.',
      'Contract negotiation over customer collaboration.'
    ],
    correctIndex: 1,
    explanation: 'Agile values responding to change over following a plan. In complex environments, detailed early plans are often inaccurate, whereas iterative delivery of working software yields real feedback.'
  },

  // Kanban & Flow Metrics
  {
    id: 'q_kanban_1',
    domain: 'kanban',
    domainName: 'Kanban & Flow',
    scenario: 'A team using Kanban notices their "In Code Review" column regularly accumulates 15+ items while developers start new tasks from the "To Do" column.',
    question: 'What is the primary Kanban practice to solve this bottleneck?',
    options: [
      'Add 5 more code reviewers to the team.',
      'Enforce Work-In-Progress (WIP) limits on the "In Code Review" column and adopt a "Stop Starting, Start Finishing" principle.',
      'Eliminate code reviews altogether to speed up throughput.',
      'Increase Sprint length from 2 weeks to 4 weeks.'
    ],
    correctIndex: 1,
    explanation: 'Limiting Work In Progress (WIP) is a core Kanban practice. It prevents multitasking, reduces lead time, highlights bottlenecks, and encourages team members to collaborate on completing existing items before starting new ones.'
  },
  {
    id: 'q_kanban_2',
    domain: 'kanban',
    domainName: 'Kanban & Flow',
    scenario: 'You are inspecting a Cumulative Flow Diagram (CFD). The band representing "In QA Testing" is widening rapidly over the past 3 weeks.',
    question: 'What does a widening band on a CFD indicate?',
    options: [
      'The process step is operating at peak efficiency.',
      'Work is accumulating in QA faster than it is being completed, signaling a bottleneck.',
      'Cycle time is decreasing across the board.',
      'The team has completed all stories ahead of schedule.'
    ],
    correctIndex: 1,
    explanation: 'On a Cumulative Flow Diagram, an expanding horizontal/vertical distance between state lines indicates growing WIP and accumulation of work in that state, pointing directly to a workflow bottleneck.'
  },

  // Scrumban Hybrid
  {
    id: 'q_scrumban_1',
    domain: 'scrumban',
    domainName: 'Scrumban Hybrid',
    scenario: 'A support-heavy product development team is struggling with fixed 2-week Sprint scope commitments due to continuous urgent incoming production bug fixes.',
    question: 'How does Scrumban optimize this environment compared to traditional Scrum?',
    options: [
      'Scrumban abolishes all team meetings and relies solely on email.',
      'Scrumban combines Scrum events (Retros, Dailies) with Kanban pull-based execution, WIP limits, and trigger-based replenishment instead of rigid Sprint batching.',
      'Scrumban forces the Product Owner to reject all production bugs until the next release.',
      'Scrumban replaces story points with financial dollar estimates.'
    ],
    correctIndex: 1,
    explanation: 'Scrumban allows teams to maintain Scrum cadence events while introducing Kanban pull systems and WIP limits, making it ideal for teams with continuous or unpredictable input streams.'
  },

  // Scaling Agile (SAFe, LeSS, Nexus)
  {
    id: 'q_scaling_1',
    domain: 'scaling',
    domainName: 'Scaling Agile',
    scenario: 'In SAFe (Scaled Agile Framework), during Program Increment (PI) Planning, two Agile Release Train (ART) teams discover a critical cross-team API dependency that blocks their release.',
    question: 'How is this cross-team dependency managed on the Program Board?',
    options: [
      'The teams ignore the dependency and resolve it after code deployment.',
      'The dependency is visually mapped on the Program Board with string/connectors, and a plan is agreed upon during PI Planning breakout sessions.',
      'The System Architect writes a 50-page spec document to mandate API specs.',
      'PI Planning is aborted and teams revert to waterfall delivery.'
    ],
    correctIndex: 1,
    explanation: 'In SAFe PI Planning, dependencies between teams are identified, discussed, and mapped visually on the ART Program Board to ensure alignment, target sprint resolution, and risk mitigation.'
  },
  {
    id: 'q_scaling_2',
    domain: 'scaling',
    domainName: 'Scaling Agile',
    scenario: 'In Large Scale Scrum (LeSS), multiple Scrum Teams work on a single Product Backlog.',
    question: 'Who is accountable for managing the single Product Backlog in LeSS?',
    options: [
      'Each Scrum Team has its own individual Product Owner who operates independently.',
      'One overall Product Owner owns the entire Product Backlog across all LeSS teams.',
      'The Chief Executive Officer.',
      'A committee of Scrum Masters.'
    ],
    correctIndex: 1,
    explanation: 'In LeSS, there is only ONE Product Owner for the entire product who owns the single Product Backlog, ensuring single-point alignment while multiple teams pull items from it.'
  }
];

export const SCENARIO_ITEMS: ScenarioItem[] = [
  {
    id: 'scen_sm_1',
    targetRole: 'scrum-master',
    title: 'The Mid-Sprint Scope Surge',
    framework: 'scrum',
    complexity: 'Intermediate',
    description: 'Day 4 of a 10-day Sprint: A senior VP contacts the Developers directly and requests an urgent feature addition for an enterprise client, bypassing the Product Owner.',
    context: 'The Developers are eager to please leadership and start refactoring code immediately without assessing impact on the Sprint Goal.',
    options: [
      {
        id: 'opt_1',
        text: 'Facilitate a conversation between the VP, Product Owner, and Developers to inspect the impact on the Sprint Goal and evaluate trade-offs or buffer for future sprints.',
        score: 100,
        isOptimal: true
      },
      {
        id: 'opt_2',
        text: 'Strictly ban the VP from ever speaking to the Developers again.',
        score: 40,
        isOptimal: false
      },
      {
        id: 'opt_3',
        text: 'Tell the Developers to quietly build it after hours so nobody notices.',
        score: 10,
        isOptimal: false
      },
      {
        id: 'opt_4',
        text: 'Immediately cancel the Sprint and demand a full reset.',
        score: 30,
        isOptimal: false
      }
    ],
    expertGuidance: 'The Scrum Master protects the team from external disruptions while educating stakeholders on proper channels. The Product Owner manages Product Backlog items, and any mid-sprint scope change must not endanger the Sprint Goal.'
  },
  {
    id: 'scen_po_1',
    targetRole: 'product-owner',
    title: 'Balancing Technical Debt vs New Features',
    framework: 'agile',
    complexity: 'Advanced',
    description: 'The Lead Architect warns that legacy database schemas are causing performance degradation. Refactoring will take 2 full Sprints with zero visible user features.',
    context: 'Business leadership is pushing hard for 3 new revenue-generating features. How do you balance value and sustainability?',
    options: [
      {
        id: 'opt_1',
        text: 'Allocate a fixed percentage (e.g. 20-30%) of team capacity per Sprint for tech debt refactoring, collaborating with engineering to prioritize high-risk debt via WSJF.',
        score: 100,
        isOptimal: true
      },
      {
        id: 'opt_2',
        text: 'Deny all tech debt requests until all requested business features are delivered.',
        score: 25,
        isOptimal: false
      },
      {
        id: 'opt_3',
        text: 'Halt all feature development for 2 full months without consulting business stakeholders.',
        score: 45,
        isOptimal: false
      },
      {
        id: 'opt_4',
        text: 'Outsource the technical debt cleanup to an external offshore vendor without code review.',
        score: 20,
        isOptimal: false
      }
    ],
    expertGuidance: 'Sustainable product velocity requires balancing short-term feature value with long-term architecture health. Allocating ongoing capacity or using WSJF (Risk Reduction / Technical Enablement value) aligns business & tech goals.'
  },
  {
    id: 'scen_sm_2',
    targetRole: 'scrum-master',
    title: 'Silent Daily Standups & Low Engagement',
    framework: 'kanban',
    complexity: 'Beginner',
    description: 'The Daily Standup has turned into a boring 20-minute status report to the Scrum Master where developers simply state "Yesterday I worked on Jira 101, today Jira 102, no blockers."',
    context: 'Team members are not listening to each other, cross-collaboration is low, and hidden blockers emerge late in the sprint.',
    options: [
      {
        id: 'opt_1',
        text: 'Shift standup focus from "reporting to SM" to "walking the board" (right-to-left) focusing on aging items, Sprint Goal progress, and how team members can assist each other.',
        score: 100,
        isOptimal: true
      },
      {
        id: 'opt_2',
        text: 'Require everyone to submit a 500-word written daily status report before 9 AM.',
        score: 20,
        isOptimal: false
      },
      {
        id: 'opt_3',
        text: 'Extend the standup to 45 minutes to give everyone more speaking time.',
        score: 15,
        isOptimal: false
      },
      {
        id: 'opt_4',
        text: 'Start penalizing team members who speak for less than 2 minutes.',
        score: 10,
        isOptimal: false
      }
    ],
    expertGuidance: 'The Daily Scrum is for the Developers to inspect progress toward the Sprint Goal and adapt the Sprint Backlog. Walking the board from right-to-left focuses attention on finishing work and unblocking flow.'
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
    summary: 'Webhook Event Handler for Failed Recurring Subscriptions',
    issueType: 'Task',
    status: 'To Do',
    priority: 'High',
    storyPoints: 3,
    assignee: {
      name: 'Samira Patel',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80'
    },
    epic: 'EPIC-10: Payment Gateway Upgrade',
    created: '2026-08-14'
  },
  {
    id: 'issue_105',
    key: 'PAYMENT-305',
    summary: 'Audit Transaction Log Retention and GDPR Compliance Data Purge',
    issueType: 'Story',
    status: 'To Do',
    priority: 'Medium',
    storyPoints: 5,
    assignee: {
      name: 'Alex Rivera',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    },
    epic: 'EPIC-15: Compliance & Security',
    created: '2026-08-15'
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
  {
    id: 'ai_retro_gen',
    name: 'AI Retrospective Facilitator',
    role: 'scrum-master',
    category: 'Facilitation',
    description: 'Generates creative retro formats, icebreakers, and actionable continuous improvement items based on recent sprint health.',
    templateInput: 'Sprint 24 completed. Velocity was 38 pts (planned 40). We had 2 unexpected production bugs and API gateway delays.'
  },
  {
    id: 'ai_impediment_resolver',
    name: 'AI Impediment & Root Cause Analyzer',
    role: 'scrum-master',
    category: 'Coaching',
    description: 'Applies 5 Whys and Cynefin framework analysis to unblock team dependencies, technical friction, or cross-department bottlenecks.',
    templateInput: 'QA testing environment was down for 3 days due to deployment script failure. Dev team couldn’t verify stories.'
  },
  {
    id: 'ai_story_gherkin',
    name: 'AI User Story & Gherkin Generator',
    role: 'product-owner',
    category: 'Backlog Management',
    description: 'Converts feature ideas into INVEST-compliant user stories with BDD Gherkin acceptance criteria (Given / When / Then).',
    templateInput: 'Allow users to save multiple credit cards during checkout and set a default payment method for recurring subscriptions.'
  },
  {
    id: 'ai_wsjf_calculator',
    name: 'AI WSJF & RICE Prioritizer',
    role: 'product-owner',
    category: 'Prioritization',
    description: 'Calculates Weighted Shortest Job First (WSJF) & RICE score matrix for backlog items based on value, time criticality & effort.',
    templateInput: 'Feature A: Apple Pay Integration. Business Value: 9/10, Time Criticality: 8/10, Risk Reduction: 7/10, Job Size: 5 pts.'
  },
  {
    id: 'ai_sprint_goal',
    name: 'AI Sprint Goal & OKR Aligner',
    role: 'both',
    category: 'Strategy',
    description: 'Creates concise, objective-driven Sprint Goals linked directly to company OKRs and quarterly product roadmap metrics.',
    templateInput: 'Q3 OKR: Increase checkout conversion by 15%. This sprint contains 4 payment gateway refactoring stories and 2 UX polish items.'
  }
];
