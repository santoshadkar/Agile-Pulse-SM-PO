import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AI_TOOL_PROMPTS } from '../../data/mockData';
import type { AIToolPrompt } from '../../types';
import { 
  Sparkles, 
  Bot, 
  Copy, 
  Check, 
  FileText, 
  Zap,
  Share2
} from 'lucide-react';

export const AIToolsStudio: React.FC = () => {
  const { activeRole, addJiraIssue } = useApp();
  
  const filteredTools = AI_TOOL_PROMPTS.filter(
    t => t.role === 'both' || t.role === activeRole
  );

  const [activeTool, setActiveTool] = useState<AIToolPrompt>(filteredTools[0] || AI_TOOL_PROMPTS[0]);
  const [inputText, setInputText] = useState<string>(activeTool.templateInput);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedOutput, setGeneratedOutput] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [pushedToJira, setPushedToJira] = useState<boolean>(false);

  const handleSelectTool = (tool: AIToolPrompt) => {
    setActiveTool(tool);
    setInputText(tool.templateInput);
    setGeneratedOutput(null);
    setPushedToJira(false);
  };

  const handleGenerateAI = () => {
    if (!inputText.trim()) return;

    setIsGenerating(true);
    setGeneratedOutput(null);
    setPushedToJira(false);

    setTimeout(() => {
      let result = '';

      if (activeTool.id === 'ai_retro_gen') {
        result = `### ⛵ AI Retrospective Plan: Sailboat Format (Sprint 24)

#### 1. Wind in Our Sails (What Pushed Us Forward):
- Team velocity hit 38 story points despite QA delays.
- Refactored payment API completed 2 days ahead of schedule.

#### 2. Anchors (What Dragged Us Down):
- Unannounced QA testing server outage on Day 3 & 4.
- BDD Acceptance Criteria ambiguity on Stripe checkout callbacks.

#### 3. Rocks & Risks (Impediments Ahead):
- Upcoming GDPR data purge script requires security compliance sign-off.

#### 4. Action Items (Owner & Target):
- [ ] **Sarah (SM)**: Set up automated Slack alert for QA server downtime (Target: Day 1 of Sprint 25).
- [ ] **Marcus (PO)**: Add mandatory Gherkin Given/When/Then format to all Sprint 25 stories.`;
      } else if (activeTool.id === 'ai_story_gherkin') {
        result = `### 📝 INVEST User Story & Gherkin Acceptance Criteria

**Story Title**: PAYMENT-310: Multi-Card Payment Selection & Default Card Setting
**User Story**:
As a *Subscribed Customer*,
I want to *save multiple credit cards and select a default card during checkout*,
So that *I can seamlessly make purchases without re-entering payment details.*

---

#### 🛠️ Gherkin Acceptance Criteria (BDD Syntax):

\`\`\`gherkin
Scenario: Customer sets a default credit card during checkout
  Given the customer has 2 valid credit cards saved in their wallet
  And the customer is on the Checkout Payment step
  When the customer clicks "Set Visa ending in 4242 as Default"
  Then the system updates the customer default payment method ID
  And displays a green toast "Visa ending in 4242 set as default card"
  And pre-selects Visa 4242 for all future recurring billing cycles.

Scenario: Attempting to save an expired credit card
  Given the customer enters card expiration "01/22"
  When the customer submits the payment form
  Then the system rejects the transaction with error "Card Expiry Date invalid"
  And highlights the MM/YY input border in red.
\`\`\`

#### 📊 INVEST Audit Score: 98/100 (Independent, Negotiable, Valuable, Estimable, Small, Testable)`;
      } else if (activeTool.id === 'ai_impediment_resolver') {
        result = `### 🔍 AI Root Cause Analysis (5 Whys Framework)

**Issue**: QA testing environment down for 3 days due to deployment script failure.

#### 5 Whys Breakdown:
1. *Why was QA down?* Deployment script failed on database migrations.
2. *Why did migration fail?* Hardcoded staging database credentials expired.
3. *Why were credentials hardcoded?* Fast-track hotfix applied 2 months ago without Vault integration.
4. *Why wasn't Vault integrated?* Security secret rotation policy wasn't enforced in CI/CD pipeline.
5. *Root Cause*: Lack of automated CI/CD environment validation & secret rotation hooks.

#### 🛡️ Preventive Action Plan:
- Implement HashiCorp Vault secrets injection into QA deployment pipeline.
- Add pre-flight environment check in GitHub Actions before deploying to QA.`;
      } else if (activeTool.id === 'ai_wsjf_calculator') {
        result = `### ⚖️ SAFe 6.0 WSJF & RICE Score Matrix Analysis

| Backlog Feature | Business Value (1-10) | Time Criticality (1-10) | Risk Reduction (1-10) | Cost of Delay (CoD) | Job Size / Effort | **WSJF Score** |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Apple Pay Integration** | 9 | 8 | 7 | 24 | 5 pts | **4.80 (Priority 1)** |
| **GDPR Data Purge** | 6 | 9 | 9 | 24 | 8 pts | **3.00 (Priority 2)** |
| **Re-order UI Redesign** | 7 | 4 | 3 | 14 | 5 pts | **2.80 (Priority 3)** |

**PO Recommendation**: Schedule *Apple Pay Integration* for immediate Sprint 25 capacity allocation due to highest Cost of Delay per effort ratio.`;
      } else {
        result = `### 🎯 AI Sprint Goal & OKR Alignment Report

**Sprint 25 Goal**: "Validate and launch Stripe 3D-Secure 2.0 gateway to reduce checkout fraud by 12% while maintaining sub-3-second transaction cycle times."

#### OKR Key Result Alignment:
- **Company Strategic Objective**: Drive Q3 Payment Revenue Growth & Security Compliance.
- **Key Result 2.1**: Achieve 99.9% 3DS2 payment authorization success rate.`;
      }

      setGeneratedOutput(result);
      setIsGenerating(false);
    }, 1000);
  };

  const copyOutput = () => {
    if (!generatedOutput) return;
    navigator.clipboard.writeText(generatedOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const pushToJira = () => {
    if (!generatedOutput) return;
    addJiraIssue({
      id: `issue_ai_${Date.now()}`,
      key: `PAYMENT-${Math.floor(Math.random()*400+400)}`,
      summary: activeTool.name + ' - AI Generated Story',
      issueType: 'Story',
      status: 'To Do',
      priority: 'High',
      storyPoints: 5,
      assignee: {
        name: 'Sarah Jenkins',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80'
      },
      epic: 'EPIC-10: Payment Gateway Upgrade',
      created: new Date().toISOString().split('T')[0]
    });
    setPushedToJira(true);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-indigo-500/30 bg-gradient-to-r from-indigo-950/40 via-slate-900 to-slate-950">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/40">
            <Sparkles className="w-7 h-7 animate-pulse text-amber-300" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">AI Tools Studio & Prompt Workbench</h2>
            <p className="text-xs text-slate-400 mt-1">
              One-click AI tools for Scrum Masters & Product Owners (Retro, Gherkin, 5 Whys, WSJF, OKRs)
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid: Tool Selector & AI Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tool Selector Sidebar */}
        <div className="lg:col-span-1 glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-indigo-400" />
            Select AI Tool ({filteredTools.length})
          </h3>

          <div className="space-y-2.5">
            {filteredTools.map((tool) => {
              const isSelected = activeTool.id === tool.id;
              return (
                <button
                  key={tool.id}
                  onClick={() => handleSelectTool(tool)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                    isSelected
                      ? 'bg-indigo-500/20 border-indigo-500 text-white shadow-lg shadow-indigo-500/10'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-bold text-white truncate max-w-[170px]">{tool.name}</span>
                    <span className="px-2 py-0.5 text-[9px] rounded bg-indigo-500/20 text-indigo-300 font-semibold">
                      {tool.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-2">{tool.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* AI Prompt Input & Output Studio */}
        <div className="lg:col-span-2 space-y-6">
          {/* Input Box */}
          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-400" />
                Prompt & Context Input for {activeTool.name}
              </h3>
              <span className="text-[10px] text-slate-400">Customizable</span>
            </div>

            <textarea
              rows={4}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="w-full p-4 bg-slate-900 text-xs text-white rounded-xl border border-slate-800 focus:border-indigo-500 focus:outline-none leading-relaxed font-mono"
            />

            <button
              disabled={isGenerating || !inputText.trim()}
              onClick={handleGenerateAI}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 transition-all"
            >
              {isGenerating ? (
                <>
                  <Bot className="w-4 h-4 animate-spin text-amber-300" />
                  <span>Synthesizing AI Response...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Run AI Generation Engine</span>
                </>
              )}
            </button>
          </div>

          {/* Generated Output Display */}
          {generatedOutput && (
            <div className="glass-card p-6 rounded-2xl border border-indigo-500/40 space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Bot className="w-4 h-4 text-indigo-400" />
                  <span className="text-xs font-bold text-white">Generated Artifact Output</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={copyOutput}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Markdown'}</span>
                  </button>

                  <button
                    onClick={pushToJira}
                    disabled={pushedToJira}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:bg-blue-900 text-white text-xs font-semibold shadow-md transition-all"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{pushedToJira ? 'Pushed to Jira!' : 'Push to Jira'}</span>
                  </button>
                </div>
              </div>

              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-200 font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto">
                {generatedOutput}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
