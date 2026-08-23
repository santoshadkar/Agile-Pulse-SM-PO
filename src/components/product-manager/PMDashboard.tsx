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
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import { 
  Target, 
  Sparkles, 
  TrendingUp, 
  Sliders, 
  BookOpen, 
  DollarSign, 
  Users, 
  BarChart2, 
  Zap,
  Rocket,
  ChevronDown
} from 'lucide-react';

export const PMDashboard: React.FC = () => {
  const { pmCompetency, updateCompetencies, setActiveTab } = useApp();
  const [showSkillSlider, setShowSkillSlider] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState<KnowledgeLevel>('Basics');
  const [expandedTopicId, setExpandedTopicId] = useState<string | null>('pm_basics_1');

  const pmTopics = KNOWLEDGE_TOPICS.filter(t => t.role === 'product-manager');
  const filteredTopics = pmTopics.filter(t => t.level === selectedLevel);

  const radarData = [
    { subject: 'Vision & Strategy', score: pmCompetency.productVision, fullMark: 100 },
    { subject: 'Market Discovery', score: pmCompetency.marketDiscovery, fullMark: 100 },
    { subject: 'OKR Alignment', score: pmCompetency.okrAlignment, fullMark: 100 },
    { subject: 'Roadmapping', score: pmCompetency.roadmapStrategy, fullMark: 100 },
    { subject: 'Product Analytics', score: pmCompetency.productAnalytics, fullMark: 100 },
    { subject: 'GTM Execution', score: pmCompetency.gtmExecution, fullMark: 100 }
  ];

  const overallScore = Math.round(
    Object.values(pmCompetency).reduce((a, b) => a + b, 0) / 6
  );

  const okrProgressData = [
    { metric: 'KR1: Retention Rate', target: 85, current: 82 },
    { metric: 'KR2: Onboarding TTV', target: 90, current: 88 },
    { metric: 'KR3: MRR Growth', target: 100, current: 94 },
    { metric: 'KR4: CSAT Index', target: 95, current: 92 }
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-indigo-500/30 bg-gradient-to-r from-indigo-950/40 via-slate-900 to-slate-950">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/40 shadow-lg shadow-indigo-500/20">
              <Target className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-white">Product Manager (PM) Workstation</h2>
                <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                  Single Source of Truth
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Product Vision, Outcome Roadmaps, OKR Alignment & Product-Led Growth (PLG) Strategy
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowSkillSlider(!showSkillSlider)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all"
            >
              <Sliders className="w-4 h-4 text-indigo-400" />
              <span>Skill Radar</span>
            </button>
            <button
              onClick={() => setActiveTab('ai-studio')}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white text-xs font-bold shadow-lg shadow-indigo-500/25 transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>AI PM Studio</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Competency Radar & OKR Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Competency Radar */}
        <div className="lg:col-span-1 glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Target className="w-4 h-4 text-indigo-400" />
                Product Leadership Mastery Radar
              </h3>
              <p className="text-[11px] text-slate-400">Competency score: <span className="font-bold text-indigo-300">{overallScore}/100</span></p>
            </div>
            <span className="px-2 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 text-xs font-bold">
              Principal PM
            </span>
          </div>

          {/* Radar Chart */}
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" stroke="#94a3b8" tick={{ fill: '#cbd5e1', fontSize: 10 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" />
                <Radar name="PM Skills" dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Skill Sliders Drawer */}
          {showSkillSlider && (
            <div className="p-4 bg-slate-900/90 rounded-xl border border-indigo-500/30 space-y-3 animate-fadeIn">
              <h4 className="text-xs font-bold text-indigo-400">Adjust Skill Ratings</h4>
              {Object.keys(pmCompetency).map((key) => {
                const k = key as keyof typeof pmCompetency;
                return (
                  <div key={k} className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-300 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="text-indigo-400 font-bold">{pmCompetency[k]}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={pmCompetency[k]}
                      onChange={(e) => updateCompetencies('product-manager', { [k]: parseInt(e.target.value) })}
                      className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-400"
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Product Performance Stats & OKR Progress */}
        <div className="lg:col-span-2 space-y-6">
          {/* Key Stat Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="glass-card p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[11px] text-slate-400 font-semibold flex items-center justify-between">
                <span>Monthly Recurring Revenue</span>
                <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="text-xl font-bold text-white">$420K MRR</div>
              <div className="text-[10px] text-emerald-400">+22% YoY Growth</div>
            </div>

            <div className="glass-card p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[11px] text-slate-400 font-semibold flex items-center justify-between">
                <span>User Retention Rate</span>
                <TrendingUp className="w-3.5 h-3.5 text-indigo-400" />
              </div>
              <div className="text-xl font-bold text-white">82% D30</div>
              <div className="text-[10px] text-indigo-400">Top quartile SaaS</div>
            </div>

            <div className="glass-card p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[11px] text-slate-400 font-semibold flex items-center justify-between">
                <span>LTV / CAC Ratio</span>
                <Zap className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <div className="text-xl font-bold text-white">4.2 x</div>
              <div className="text-[10px] text-amber-400">Healthy PLG unit economics</div>
            </div>

            <div className="glass-card p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[11px] text-slate-400 font-semibold flex items-center justify-between">
                <span>Net Promoter Score</span>
                <Users className="w-3.5 h-3.5 text-purple-400" />
              </div>
              <div className="text-xl font-bold text-white">+64 NPS</div>
              <div className="text-[10px] text-purple-400">CSAT 4.9/5.0</div>
            </div>
          </div>

          {/* OKRs Key Results Bar Chart */}
          <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <BarChart2 className="w-4 h-4 text-indigo-400" />
                  Quarterly OKR Key Results Progress
                </h3>
                <p className="text-[11px] text-slate-400">Current actual status vs quarterly target outcomes</p>
              </div>
              <span className="text-xs text-indigo-400 font-bold">Q3 Execution</span>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={okrProgressData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis type="number" domain={[0, 100]} stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <YAxis type="category" dataKey="metric" stroke="#64748b" tick={{ fill: '#cbd5e1', fontSize: 10 }} width={130} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }} />
                  <Bar dataKey="target" fill="#312e81" radius={[0, 4, 4, 0]} name="Target Key Result" />
                  <Bar dataKey="current" fill="#6366f1" radius={[0, 4, 4, 0]} name="Current Actual" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* KNOWLEDGE BASE: BASICS TO ADVANCED TOPICS */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-400" />
              <h3 className="text-lg font-bold text-white">Product Manager Single Source of Truth</h3>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Comprehensive guide covering Basics, Intermediate, and Advanced Product Leadership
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
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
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
                    ? 'bg-slate-900/90 border-indigo-500/50 shadow-xl shadow-indigo-500/10'
                    : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Topic Header Bar */}
                <button
                  onClick={() => setExpandedTopicId(isExpanded ? null : topic.id)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shrink-0">
                      <Rocket className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 text-[10px] rounded font-bold uppercase bg-indigo-500/20 text-indigo-300">
                          {topic.level}
                        </span>
                        <h4 className="text-sm font-bold text-white">{topic.title}</h4>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">{topic.subtitle}</p>
                    </div>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isExpanded ? 'rotate-180 text-indigo-400' : ''}`} />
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
                        <span className="font-bold text-indigo-400 uppercase tracking-wider text-[11px] block">
                          Key Strategic Takeaways:
                        </span>
                        <ul className="space-y-1.5 list-disc list-inside text-slate-300">
                          {topic.keyTakeaways.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Best Practices */}
                      <div className="p-4 bg-indigo-950/20 rounded-xl border border-indigo-500/30 space-y-2">
                        <span className="font-bold text-amber-400 uppercase tracking-wider text-[11px] block">
                          PM Best Practices:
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
