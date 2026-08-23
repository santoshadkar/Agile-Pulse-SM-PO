import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { KNOWLEDGE_TOPICS } from '../../data/mockData';
import type { KnowledgeLevel } from '../../types';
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
  BookOpen,
  ChevronDown
} from 'lucide-react';
import { MOCK_CFD_DATA } from '../../data/mockData';

export const PODashboard: React.FC = () => {
  const { poCompetency, updateCompetencies, setActiveTab } = useApp();
  const [showSkillSlider, setShowSkillSlider] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState<KnowledgeLevel>('Basics');
  const [expandedTopicId, setExpandedTopicId] = useState<string | null>('po_basics_1');

  const poTopics = KNOWLEDGE_TOPICS.filter(t => t.role === 'product-owner');
  const filteredTopics = poTopics.filter(t => t.level === selectedLevel);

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

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-purple-500/30 bg-gradient-to-r from-purple-950/40 via-slate-900 to-pink-950/40">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/40 shadow-lg shadow-purple-500/20">
              <Compass className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-white">Product Owner (PO) Workstation</h2>
                <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40">
                  Single Source of Truth
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Product Backlog Refinement, INVEST Stories, BDD Gherkin & WSJF Prioritization Matrix
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowSkillSlider(!showSkillSlider)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all"
            >
              <Sliders className="w-4 h-4 text-purple-400" />
              <span>Skill Radar</span>
            </button>
            <button
              onClick={() => setActiveTab('ai-studio')}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white text-xs font-bold shadow-lg shadow-purple-500/25 transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>AI PO Studio</span>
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
              <p className="text-[11px] text-slate-400">Competency score: <span className="font-bold text-purple-300">{overallScore}/100</span></p>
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

      {/* KNOWLEDGE BASE: BASICS TO ADVANCED PRODUCT OWNER TOPICS */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-purple-400" />
              <h3 className="text-lg font-bold text-white">Product Owner Single Source of Truth</h3>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Comprehensive guide covering Basics, Intermediate, and Advanced Backlog & Product Ownership
            </p>
          </div>

          {/* Knowledge Level Selector Tabs */}
          <div className="flex gap-2 p-1 bg-slate-900 rounded-xl border border-slate-800">
            {(['Basics', 'Intermediate', 'Advanced'] as KnowledgeLevel[]).map((level) => (
              <button
                key={level}
                onClick={() => setSelectedLevel(level)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedLevel === level
                    ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-500/20'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Topics Accordion List */}
        <div className="space-y-4">
          {filteredTopics.map((topic) => {
            const isExpanded = expandedTopicId === topic.id;
            return (
              <div
                key={topic.id}
                className={`rounded-2xl border transition-all ${
                  isExpanded
                    ? 'bg-slate-900/90 border-purple-500/50 shadow-xl shadow-purple-500/10'
                    : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Topic Header Bar */}
                <button
                  onClick={() => setExpandedTopicId(isExpanded ? null : topic.id)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 shrink-0">
                      <Compass className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 text-[10px] rounded font-bold uppercase bg-purple-500/20 text-purple-300">
                          {topic.level}
                        </span>
                        <h4 className="text-sm font-bold text-white">{topic.title}</h4>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">{topic.subtitle}</p>
                    </div>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isExpanded ? 'rotate-180 text-purple-400' : ''}`} />
                </button>

                {/* Expanded Content Body */}
                {isExpanded && (
                  <div className="px-5 pb-5 space-y-4 border-t border-slate-800/80 pt-4 text-xs text-slate-300 animate-fadeIn">
                    <p className="leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-slate-200">
                      {topic.summary}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Key Takeaways */}
                      <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2">
                        <span className="font-bold text-purple-400 uppercase tracking-wider text-[11px] block">
                          Key Product Ownership Takeaways:
                        </span>
                        <ul className="space-y-1.5 list-disc list-inside text-slate-300">
                          {topic.keyTakeaways.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Best Practices */}
                      <div className="p-4 bg-purple-950/20 rounded-xl border border-purple-500/30 space-y-2">
                        <span className="font-bold text-amber-400 uppercase tracking-wider text-[11px] block">
                          PO Best Practices:
                        </span>
                        <ul className="space-y-1.5 list-disc list-inside text-slate-300">
                          {topic.bestPractices.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
