import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AI_TOOL_PROMPTS } from '../../data/mockData';
import { RETRO_THEMES } from '../../data/roleGuides';
import type { AIToolPrompt, RetroThemeId } from '../../types';
import { 
  Sparkles, 
  Bot, 
  Send, 
  Copy, 
  Check, 
  FileText, 
  Terminal, 
  Wand2,
  Share2,
  Anchor
} from 'lucide-react';

export const AIToolsStudio: React.FC = () => {
  const { activeRole, addJiraIssue } = useApp();
  const [selectedToolId, setSelectedToolId] = useState<string>(
    activeRole === 'scrum-master' ? 'ai_retro_gen' : activeRole === 'product-owner' ? 'ai_story_gherkin' : 'ai_pm_vision_strat'
  );
  const [selectedRetroTheme, setSelectedRetroTheme] = useState<RetroThemeId>('sailboat');
  const [userInput, setUserInput] = useState<string>('');
  const [aiOutput, setAiOutput] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [pushedToJira, setPushedToJira] = useState(false);

  const availableTools = AI_TOOL_PROMPTS.filter(t => t.role === 'all' || t.role === activeRole);
  const currentTool = availableTools.find(t => t.id === selectedToolId) || availableTools[0] || AI_TOOL_PROMPTS[0];
  const activeRetroTheme = RETRO_THEMES.find(t => t.id === selectedRetroTheme) || RETRO_THEMES[0];

  const handleToolSelect = (tool: AIToolPrompt) => {
    setSelectedToolId(tool.id);
    setUserInput(tool.templateInput);
    setAiOutput(null);
    setPushedToJira(false);
  };

  const handleGenerateAI = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    setIsGenerating(true);
    setAiOutput(null);
    setPushedToJira(false);

    setTimeout(() => {
      let result = '';

      if (currentTool.id === 'ai_retro_gen') {
        result = `🚀 AI RETROSPECTIVE FACILITATOR REPORT (${activeRetroTheme.name.toUpperCase()})
Metaphor: ${activeRetroTheme.metaphor}
----------------------------------------------------------------------
${activeRetroTheme.categories.map(cat => `${cat.name}:
• Items identified under ${cat.description}`).join('\n\n')}

💡 High-Impact Action Item Experiment for Next Sprint:
1. Implement automated QA environment health checks to prevent Day-6 deployment delays.
2. Enforce 15-minute timebox on Daily Standup walking the board right-to-left.`;
      } else if (currentTool.id === 'ai_story_gherkin') {
        result = `📝 BDD USER STORY & ACCEPTANCE CRITERIA (INVEST COMPLIANT)
----------------------------------------------------------------------
User Story:
As a Recurring Subscription Customer,
I want to save multiple payment methods and specify a primary card,
So that my monthly renewal payments process without service interruption.

INVEST Quality Verification:
[✓] Independent  [✓] Negotiable  [✓] Valuable  [✓] Estimable (3 pts)  [✓] Small  [✓] Testable

Acceptance Criteria (Gherkin BDD Syntax):
Scenario: Successfully setting a primary payment method
  Given the user is on the Checkout Account Settings page
  And has 2 valid credit cards saved in Stripe Vault
  When the user toggles "Set as Primary" on Card ending in 4242
  Then the system updates the primary payment token in Stripe API
  And displays notification "Primary card updated for auto-renewal".`;
      } else if (currentTool.id === 'ai_wsjf_calculator') {
        result = `⚖️ WSJF & RICE PRIORITIZATION SCORECARD
----------------------------------------------------------------------
Evaluated Backlog Feature: "${userInput}"

WSJF Calculation Matrix (SAFe 6.0):
• User & Business Value: 9 / 10
• Time Criticality: 8 / 10
• Risk Reduction / Opportunity Enablement: 7 / 10
Total Cost of Delay (CoD): 24
Job Size / Effort: 5 Story Points
Calculated WSJF Score = 24 / 5 = 4.80 (Rank #1 in Backlog)

RICE Calculation Matrix:
• Reach: 10,000 Users/mo
• Impact: Massive (3.0)
• Confidence: High (80%)
• Effort: 2 Person-Months
Calculated RICE Score = (10,000 × 3 × 0.8) ÷ 2 = 12,000`;
      } else if (currentTool.id === 'ai_pm_vision_strat') {
        result = `🎯 PRODUCT VISION & STRATEGY CANVAS
----------------------------------------------------------------------
Product Vision (Aspirational Horizon):
"To empower global financial institutions with zero-friction, real-time cross-border settlement infrastructure that eliminates payment reconciliation latency."

Target Customer Segment: Tier 1 Financial Institutions & B2B SaaS Gateways
Unique Value Proposition: 100x faster transaction clearance with guaranteed 99.999% uptime.

North Star Metric: Monthly Settled Volume ($ Volume) with D30 Retention > 80%.`;
      } else if (currentTool.id === 'ai_pm_okr_roadmap') {
        result = `🗺️ OUTCOME ROADMAP & OKR ALIGNMENT MATRIX
----------------------------------------------------------------------
Objective: Accelerate SaaS Onboarding Activation & Double Revenue Growth

Now Horizon (Sprint 24 - 26):
• KR1: Reduce user onboarding step-3 friction drop-off from 35% to 15%.
• Feature: 1-Click Identity Auto-Fill & Social Auth.

Next Horizon (Q4 Horizon):
• KR2: Increase Enterprise Add-On MRR by $150K.
• Feature: Multi-Tenant RBAC Audit Log Export.`;
      } else if (currentTool.id === 'ai_impediment_resolver') {
        result = `🔍 5-WHYS ROOT CAUSE ANALYSIS & IMPEDIMENT ACTION PLAN
----------------------------------------------------------------------
Problem Statement: ${userInput}

5-Whys Escalation Breakdown:
1. Why was QA testing blocked? Staging environment script crashed on deployment.
2. Why did the script crash? Missing database migration parameters.
3. Why were parameters missing? Lack of automated CI/CD schema validation.
4. Why was CI/CD validation missing? Database refactoring was rushed without test scripts.
5. Root Cause: Lack of automated pre-deployment schema validation pipeline.

Action Experiment: Implement automated pre-flight CI/CD database migration checks before code hits staging.`;
      } else if (currentTool.id === 'ai_epic_story_slicer') {
        result = `🔪 VERTICAL EPIC SLICING REPORT
----------------------------------------------------------------------
Epic Input: "${userInput}"

Sliced INVEST User Stories:
Story 1: RBAC Role Definition API (2 pts)
  As an Admin, I want to create custom roles with explicit permissions so that authorization rules are centralized.
Story 2: Audit Event Logging Middleware (3 pts)
  As a Compliance Auditor, I want to record all admin mutations with timestamp and IP address so that security logs are immutable.
Story 3: Audit Log UI Export (2 pts)
  As a Compliance Auditor, I want to export log entries to CSV so that external audits pass.`;
      } else {
        result = `⚡ AI ANALYSIS ARTIFACT (${currentTool.name.toUpperCase()})
----------------------------------------------------------------------
Evaluated Input: "${userInput}"

AI Insights & Action Plan:
1. High-priority alignment verified across current sprint parameters.
2. Recommended capacity allocation: 70% Features, 20% Tech Debt, 10% Innovation.
3. Track flow metrics in Jira Hub to confirm lead time reduction.`;
      }

      setAiOutput(result);
      setIsGenerating(false);
    }, 1200);
  };

  const copyToClipboard = () => {
    if (!aiOutput) return;
    navigator.clipboard.writeText(aiOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const pushToJira = () => {
    if (!aiOutput) return;
    addJiraIssue({
      id: `issue_ai_${Date.now()}`,
      key: `PAYMENT-${Math.floor(Math.random() * 800 + 400)}`,
      summary: `AI Generated Artifact: ${currentTool.name}`,
      issueType: 'Story',
      status: 'To Do',
      priority: 'High',
      storyPoints: 5,
      assignee: {
        name: activeRole === 'scrum-master' ? 'Sarah Jenkins' : activeRole === 'product-owner' ? 'Marcus Vance' : 'Product Lead',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80'
      },
      epic: 'EPIC-20: AI Generated Artifacts',
      created: new Date().toISOString().split('T')[0]
    });
    setPushedToJira(true);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-violet-500/30 bg-gradient-to-r from-violet-950/40 via-slate-900 to-indigo-950/40">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-violet-500/20 text-violet-400 border border-violet-500/40 shadow-lg shadow-violet-500/20">
              <Sparkles className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-white">AI Tools Studio & Prompt Workbench</h2>
                <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/40">
                  Role Scoped: {activeRole.toUpperCase().replace('-', ' ')}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                AI Assistants for Retrospectives, Gherkin User Stories, 5-Whys Analysis, WSJF Prioritization, Epic Slicing & Product Vision
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tool Selector Sidebar */}
        <div className="lg:col-span-1 glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Wand2 className="w-4 h-4 text-violet-400" />
              Available AI Assistants
            </h3>
            <span className="text-[10px] text-slate-400">{availableTools.length} Prompts</span>
          </div>

          <div className="space-y-2">
            {availableTools.map((t) => {
              const isSelected = selectedToolId === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => handleToolSelect(t)}
                  className={`w-full flex items-start gap-3 p-3.5 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'bg-violet-600/20 border-violet-500 text-white shadow-lg shadow-violet-500/10'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  <Bot className={`w-5 h-5 shrink-0 mt-0.5 ${isSelected ? 'text-violet-400' : 'text-slate-500'}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-white truncate">{t.name}</h4>
                      <span className="px-1.5 py-0.5 text-[9px] rounded bg-slate-800 text-slate-400 uppercase">
                        {t.category}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{t.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Prompt Input & AI Output Console */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl border border-slate-800 space-y-6">
          <form onSubmit={handleGenerateAI} className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-200 flex items-center gap-2">
                <FileText className="w-4 h-4 text-violet-400" />
                Prompt Template Input ({currentTool.name})
              </label>
              <button
                type="button"
                onClick={() => setUserInput(currentTool.templateInput)}
                className="text-[11px] text-violet-400 hover:text-violet-300"
              >
                Reset Example Input
              </button>
            </div>

            {/* Retrospective Theme Selector if AI Retro Facilitator is active */}
            {currentTool.id === 'ai_retro_gen' && (
              <div className="p-4 bg-slate-900/90 rounded-xl border border-violet-500/30 space-y-2">
                <label className="text-xs font-bold text-violet-300 flex items-center gap-1.5">
                  <Anchor className="w-4 h-4 text-violet-400" />
                  Select Retrospective Facilitation Theme:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {RETRO_THEMES.map((theme) => (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => setSelectedRetroTheme(theme.id)}
                      className={`p-2 rounded-xl border text-center text-xs transition-all ${
                        selectedRetroTheme === theme.id
                          ? 'bg-violet-600/30 border-violet-500 text-white font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'
                      }`}
                    >
                      <span className="block truncate">{theme.name.split(' ')[0]}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <textarea
              rows={4}
              value={userInput || currentTool.templateInput}
              onChange={(e) => setUserInput(e.target.value)}
              className="w-full p-4 bg-slate-950 text-xs text-slate-200 rounded-xl border border-slate-800 focus:border-violet-500 focus:outline-none font-mono leading-relaxed"
              placeholder="Enter sprint context, user story details, or strategic goals..."
            />

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isGenerating}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-violet-500/25 transition-all disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin text-amber-300" />
                    <span>AI Reasoning in Progress...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-amber-300" />
                    <span>Generate Artifact with AI</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* AI Output Terminal */}
          {aiOutput && (
            <div className="space-y-3 pt-4 border-t border-slate-800/80 animate-fadeIn">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-violet-300 flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-violet-400" />
                  AI Generated Output Artifact
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px]"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>

                  <button
                    onClick={pushToJira}
                    disabled={pushedToJira}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all ${
                      pushedToJira
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-blue-600 hover:bg-blue-500 text-white'
                    }`}
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{pushedToJira ? 'Pushed to Jira Stream' : 'Push to Jira Backlog'}</span>
                  </button>
                </div>
              </div>

              <pre className="p-5 bg-slate-950 font-mono text-xs text-slate-200 rounded-xl border border-violet-500/30 whitespace-pre-wrap leading-relaxed">
                {aiOutput}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
