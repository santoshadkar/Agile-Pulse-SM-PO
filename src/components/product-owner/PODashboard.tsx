import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import { 
  Compass, 
  Sparkles, 
  TrendingUp, 
  Sliders, 
  Layers, 
  DollarSign, 
  Target, 
  CheckCircle, 
  ArrowUpRight,
  PieChart
} from 'lucide-react';
import { MOCK_CFD_DATA } from '../../data/mockData';

export const PODashboard: React.FC = () => {
  const { poCompetency, updateCompetencies, setActiveTab, session } = useApp();
  const [showSkillSlider, setShowSkillSlider] = useState(false);

  const radarData = [
    { subject: 'Backlog Refinement', score: poCompetency.backlogRefinement, fullMark: 100 },
    { subject: 'Value Optimization', score: poCompetency.valueOptimization, fullMark: 100 },
    { subject: 'Story Crafting', score: poCompetency.storyCrafting, fullMark: 100 },
    { subject: 'WSJF / RICE', score: poCompetency.prioritizationWSJF, fullMark: 100 },
    { subject: 'Roadmap Strategy', score: poCompetency.roadmapStrategy, fullMark: 100 },
    { subject: 'Stakeholders', score: poCompetency.stakeholderMgmt, fullMark: 100 }
  ];

  const overallScore = Math.round(
    Object.values(poCompetency).reduce((a, b) => a + b, 0) / 6
  );

  const priorityBacklogItems = [
    { id: '1', title: 'Stripe 3D-Secure 2.0 Integration', wsjf: 24.5, value: 'High', status: 'In Sprint', epic: 'Payment Upgrade' },
    { id: '2', title: 'Apple Pay & Google Pay One-Tap', wsjf: 19.8, value: 'Very High', status: 'Ready', epic: 'Checkout UX' },
    { id: '3', title: 'Automated Invoice Generation API', wsjf: 15.2, value: 'Medium', status: 'Refining', epic: 'B2B Billing' },
    { id: '4', title: 'Multi-Currency Settlement (EUR/GBP)', wsjf: 12.0, value: 'High', status: 'Backlog', epic: 'Global Expansion' }
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-purple-500/30 bg-gradient-to-r from-purple-950/40 via-slate-900 to-pink-950/40">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={session.user.avatar}
              alt={session.user.name}
              className="w-14 h-14 rounded-2xl ring-2 ring-purple-400 object-cover shadow-lg shadow-purple-500/20"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-white">Product Owner HQ Workstation</h2>
                <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40">
                  Value Delivery Hub
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Backlog Management, WSJF Prioritization Matrix, Gherkin Story Studio & Product Analytics
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowSkillSlider(!showSkillSlider)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all"
            >
              <Sliders className="w-4 h-4 text-purple-400" />
              <span>Self-Eval Radar</span>
            </button>
            <button
              onClick={() => setActiveTab('ai-studio')}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white text-xs font-bold shadow-lg shadow-purple-500/25 transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>AI PO Workbench</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: PO Competency Radar & Flow Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Competency Radar */}
        <div className="lg:col-span-1 glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Compass className="w-4 h-4 text-purple-400" />
                Product Owner Mastery Radar
              </h3>
              <p className="text-[11px] text-slate-400">Personal competency score: <span className="font-bold text-purple-300">{overallScore}/100</span></p>
            </div>
            <span className="px-2 py-1 rounded-lg bg-purple-500/10 text-purple-400 text-xs font-bold">
              Senior PO
            </span>
          </div>

          {/* Radar Chart */}
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" stroke="#94a3b8" tick={{ fill: '#cbd5e1', fontSize: 10 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" />
                <Radar name="PO Skills" dataKey="score" stroke="#a855f7" fill="#a855f7" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Skill Sliders Drawer */}
          {showSkillSlider && (
            <div className="p-4 bg-slate-900/90 rounded-xl border border-purple-500/30 space-y-3 animate-fadeIn">
              <h4 className="text-xs font-bold text-purple-400">Adjust Skill Ratings</h4>
              {Object.keys(poCompetency).map((key) => {
                const k = key as keyof typeof poCompetency;
                return (
                  <div key={k} className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-300 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="text-purple-400 font-bold">{poCompetency[k]}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={poCompetency[k]}
                      onChange={(e) => updateCompetencies('product-owner', { [k]: parseInt(e.target.value) })}
                      className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Product Performance & Metrics */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stat Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="glass-card p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[11px] text-slate-400 font-semibold flex items-center justify-between">
                <span>Backlog Readiness</span>
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="text-xl font-bold text-white">94% Ready</div>
              <div className="text-[10px] text-emerald-400">2 Sprints pre-refined</div>
            </div>

            <div className="glass-card p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[11px] text-slate-400 font-semibold flex items-center justify-between">
                <span>Value Points Delivered</span>
                <Target className="w-3.5 h-3.5 text-purple-400" />
              </div>
              <div className="text-xl font-bold text-white">240 / 280</div>
              <div className="text-[10px] text-purple-400">85% target reached</div>
            </div>

            <div className="glass-card p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[11px] text-slate-400 font-semibold flex items-center justify-between">
                <span>Projected Feature ROI</span>
                <DollarSign className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <div className="text-xl font-bold text-white">$1.4M ARR</div>
              <div className="text-[10px] text-amber-400">+18% YoY Growth</div>
            </div>

            <div className="glass-card p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[11px] text-slate-400 font-semibold flex items-center justify-between">
                <span>CSAT Score</span>
                <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <div className="text-xl font-bold text-white">4.8 / 5.0</div>
              <div className="text-[10px] text-cyan-400">User feedback index</div>
            </div>
          </div>

          {/* Cumulative Flow Diagram (CFD) Chart */}
          <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-purple-400" />
                  Cumulative Flow Diagram (CFD) & Feature Bottlenecks
                </h3>
                <p className="text-[11px] text-slate-400">Track feature flow across To Do, In Progress, In Review, and Done</p>
              </div>
              <button
                onClick={() => setActiveTab('jira')}
                className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1 font-semibold"
              >
                <span>View Full CFD</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_CFD_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="date" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <YAxis stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="done" stackId="1" stroke="#10b981" fill="#10b981" name="Done" />
                  <Area type="monotone" dataKey="inReview" stackId="1" stroke="#38bdf8" fill="#38bdf8" name="In Review" />
                  <Area type="monotone" dataKey="inProgress" stackId="1" stroke="#a855f7" fill="#a855f7" name="In Progress" />
                  <Area type="monotone" dataKey="todo" stackId="1" stroke="#475569" fill="#475569" name="To Do" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Priority Backlog Workspace & PO AI Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Priority Backlog Workspace */}
        <div className="lg:col-span-1 glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <PieChart className="w-4 h-4 text-purple-400" />
              WSJF Priority Matrix Backlog
            </h3>
            <span className="text-[10px] text-slate-400">Top 4 Features</span>
          </div>

          <div className="space-y-2.5">
            {priorityBacklogItems.map((item) => (
              <div key={item.id} className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-white truncate max-w-[160px]">{item.title}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-purple-500/20 text-purple-300">
                    WSJF {item.wsjf}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400">
                  <span>Epic: {item.epic}</span>
                  <span className="text-slate-300">{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PO AI Tools */}
        <div className="lg:col-span-2 glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
                AI Powered Product Management Suite
              </h3>
              <p className="text-[11px] text-slate-400">One-click AI tools designed specifically for Product Owners</p>
            </div>
            <button
              onClick={() => setActiveTab('ai-studio')}
              className="text-xs text-purple-400 hover:text-purple-300 font-semibold"
            >
              Open Full AI Studio →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              onClick={() => setActiveTab('ai-studio')}
              className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-purple-500/50 cursor-pointer transition-all group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white group-hover:text-purple-300">AI User Story & Gherkin Generator</span>
                <span className="px-2 py-0.5 text-[10px] rounded bg-purple-500/10 text-purple-400 font-semibold">BDD / INVEST</span>
              </div>
              <p className="mt-2 text-[11px] text-slate-400">
                Converts feature specs into INVEST-compliant stories with Gherkin acceptance criteria (Given/When/Then).
              </p>
            </div>

            <div
              onClick={() => setActiveTab('ai-studio')}
              className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-purple-500/50 cursor-pointer transition-all group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white group-hover:text-purple-300">AI WSJF & RICE Prioritizer</span>
                <span className="px-2 py-0.5 text-[10px] rounded bg-purple-500/10 text-purple-400 font-semibold">SAFe 6.0</span>
              </div>
              <p className="mt-2 text-[11px] text-slate-400">
                Calculates WSJF & RICE score matrix considering Business Value, Time Criticality & Job Size.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
