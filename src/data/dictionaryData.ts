import type { DictionaryTerm } from '../types';

export const AGILE_DICTIONARY_TERMS: DictionaryTerm[] = [
  // --- SCRUM MASTER (SM) TERMS ---
  {
    id: 'dict_sm_1',
    term: 'Empiricism (Empirical Process Control)',
    role: 'scrum-master',
    category: 'Scrum Fundamentals',
    definition: 'An empirical approach means making decisions based on observed facts, real experimental evidence, and experience rather than predictive gut feel or rigid long-term plans. Empiricism rests on 3 pillars: Transparency, Inspection, and Adaptation.',
    exampleScenario: 'Instead of estimating a 12-month release date on day 1, the Scrum Master tracks sprint cycle times to forecast delivery based on actual empirical data.',
    keyTakeaway: 'Decisions must be driven by working software increments and empirical metrics.'
  },
  {
    id: 'dict_sm_2',
    term: 'Definition of Done (DoD)',
    role: 'scrum-master',
    category: 'Scrum Artifacts',
    definition: 'A formal description of the state of the Increment when it meets the quality measures required for the product. The DoD creates transparency and prevents hidden technical debt.',
    exampleScenario: 'A user story cannot be marked "Done" unless unit tests pass, code reviews pass, regression tests pass, and acceptance criteria are verified.',
    keyTakeaway: 'No item can be presented in Sprint Review without satisfying 100% of the DoD.'
  },
  {
    id: 'dict_sm_3',
    term: 'Cumulative Flow Diagram (CFD)',
    role: 'scrum-master',
    category: 'Flow Metrics',
    definition: 'An area chart depicting the total work items in each workflow state (To Do, In Progress, Review, Done) over time. Widening bands indicate bottlenecks.',
    exampleScenario: 'A widening "In Review" band signals that code review delays are blocking developer throughput.',
    keyTakeaway: 'Use CFD charts during retro to spot WIP limit violations early.'
  },
  {
    id: 'dict_sm_4',
    term: 'Cycle Time vs Lead Time',
    role: 'scrum-master',
    category: 'Flow Metrics',
    definition: 'Lead Time measures the total time elapsed from item creation to completion. Cycle Time measures active work time from start of development to completion.',
    exampleScenario: 'Lead time = 14 days (waiting in backlog), but Cycle time = 3 days (active coding + testing).',
    keyTakeaway: 'Focus on reducing Cycle Time variance to improve team velocity predictability.'
  },
  {
    id: 'dict_sm_5',
    term: 'Psychological Safety',
    role: 'scrum-master',
    category: 'Agile Coaching',
    definition: 'A shared team belief that the team is safe for interpersonal risk-taking, where members feel comfortable admitting mistakes and proposing creative ideas without fear of embarrassment.',
    exampleScenario: 'During retros, developers feel safe admitting an architecture error without receiving blame from leadership.',
    keyTakeaway: 'High psychological safety is the single biggest predictor of squad performance (Google Project Aristotle).'
  },
  {
    id: 'dict_sm_6',
    term: 'SAFe Program Increment (PI) Planning',
    role: 'scrum-master',
    category: 'Scaling Agile',
    definition: 'A 2-day cadence-based event in the Scaled Agile Framework where all teams on an Agile Release Train (ART) align on vision, dependencies, and commit to PI Objectives.',
    exampleScenario: 'Scrum Masters facilitate team breakout sessions to map dependencies on the Program Board.',
    keyTakeaway: 'Resolves cross-team dependencies before Sprints begin.'
  },

  // --- PRODUCT OWNER (PO) TERMS ---
  {
    id: 'dict_po_1',
    term: 'INVEST Criteria',
    role: 'product-owner',
    category: 'Backlog Refinement',
    definition: 'Acronym for writing high-quality user stories: Independent, Negotiable, Valuable, Estimable, Small, and Testable.',
    exampleScenario: 'A story "Build entire billing platform" fails INVEST because it is not Small or Independent. It must be sliced vertically.',
    keyTakeaway: 'User stories must meet INVEST guidelines before Sprint Planning.'
  },
  {
    id: 'dict_po_2',
    term: 'BDD Gherkin Syntax (Given / When / Then)',
    role: 'product-owner',
    category: 'Acceptance Criteria',
    definition: 'A domain-specific language used in Behavior-Driven Development to specify acceptance criteria: Given (Context), When (Event), Then (Expected Outcome).',
    exampleScenario: 'Given user is logged in, When they click cancel subscription, Then display confirmation dialog and issue refund token.',
    keyTakeaway: 'Eliminates requirement ambiguity between PO, developers, and QA testers.'
  },
  {
    id: 'dict_po_3',
    term: 'Weighted Shortest Job First (WSJF)',
    role: 'product-owner',
    category: 'Prioritization',
    definition: 'A prioritization model used to sequence jobs by dividing Cost of Delay (CoD) by Job Size / Duration. High WSJF items deliver highest ROI fastest.',
    exampleScenario: 'Feature A (CoD = 20, Size = 2) has WSJF = 10. Feature B (CoD = 30, Size = 10) has WSJF = 3. Feature A is prioritized first.',
    keyTakeaway: 'Replaces executive opinion battles with data-driven economic scoring.'
  },
  {
    id: 'dict_po_4',
    term: 'User Story Mapping',
    role: 'product-owner',
    category: 'Product Backlog',
    definition: 'A visual technique created by Jeff Patton where user tasks are arranged horizontally along the user journey, and release slices are carved vertically.',
    exampleScenario: 'The team maps out a Checkout flow from cart addition to payment confirmation, carving MVP release 1.0 along top priority cards.',
    keyTakeaway: 'Keeps team focused on holistic customer experience rather than isolated backlog items.'
  },
  {
    id: 'dict_po_5',
    term: 'Cost of Delay (CoD)',
    role: 'product-owner',
    category: 'Value Optimization',
    definition: 'The financial impact of delaying feature delivery, calculated by combining User Value, Time Criticality, and Risk Reduction value.',
    exampleScenario: 'Missing a holiday shopping launch incurs $100K/day in Cost of Delay due to extreme time criticality.',
    keyTakeaway: 'Prioritize items with steep Cost of Delay curves.'
  },

  // --- PRODUCT MANAGER (PM) TERMS ---
  {
    id: 'dict_pm_1',
    term: 'Product Vision & Strategy',
    role: 'product-manager',
    category: 'Product Leadership',
    definition: 'Product Vision defines the long-term aspirational future state (Why we exist). Product Strategy defines the path to get there: Target Customer, Core Problem, Unique Value Proposition.',
    exampleScenario: 'Vision: Zero-friction real-time cross-border settlements. Strategy: Target Tier 1 fintech gateways with 99.999% uptime APIs.',
    keyTakeaway: 'Vision provides North Star alignment; Strategy guides resource allocation.'
  },
  {
    id: 'dict_pm_2',
    term: 'Outcome-Based Roadmaps (Now / Next / Later)',
    role: 'product-manager',
    category: 'Roadmapping',
    definition: 'A modern roadmap structure that replaces fixed output delivery dates with problem-focused horizons tied to measurable OKRs.',
    exampleScenario: 'Now Horizon: Reduce onboarding drop-off from 35% to 15%. Next Horizon: Enterprise audit log exports.',
    keyTakeaway: 'Avoids committing to hard dates for unvalidated features.'
  },
  {
    id: 'dict_pm_3',
    term: 'Objectives and Key Results (OKRs)',
    role: 'product-manager',
    category: 'Strategic Execution',
    definition: 'A goal-setting framework where Objectives state qualitative strategic intent and Key Results quantify 3-5 measurable outcomes.',
    exampleScenario: 'Objective: Accelerate SaaS User Activation. Key Result: Increase 30-day user retention rate from 65% to 80%.',
    keyTakeaway: 'Focuses engineering and product efforts on business outcomes, not feature volume.'
  },
  {
    id: 'dict_pm_4',
    term: 'Product-Led Growth (PLG)',
    role: 'product-manager',
    category: 'Growth & Analytics',
    definition: 'A business strategy where the product itself serves as the primary driver of customer acquisition, onboarding, retention, and expansion.',
    exampleScenario: 'Slack or Zoom offering a frictionless self-serve freemium model that virally expands inside enterprise teams.',
    keyTakeaway: 'Optimizes Time-To-Value (TTV) to maximize self-serve user conversion.'
  },
  {
    id: 'dict_pm_5',
    term: 'CAC to LTV Ratio',
    role: 'product-manager',
    category: 'SaaS Metrics',
    definition: 'Ratio comparing Lifetime Value (LTV) of a customer to Customer Acquisition Cost (CAC). A healthy SaaS business maintains an LTV:CAC ratio >= 3:1.',
    exampleScenario: 'LTV = $12,000, CAC = $3,000 -> Ratio is 4:1 (Healthy unit economics).',
    keyTakeaway: 'Key metric for evaluating product-market fit scalability.'
  }
];
