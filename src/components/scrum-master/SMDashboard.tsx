import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import { 
  ShieldCheck, 
  Sparkles, 
  Activity, 
  CheckSquare, 
  AlertTriangle, 
  Users, 
  Zap, 
  Sliders, 
  ArrowUpRight,
  TrendingUp
} from 'lucide-react';
import { MOCK_BURNDOWN_DATA } from '../../data/mockData';

export const SMDashboard: React.FC = () => {
  const { smCompetency, updateCompetencies, setActiveTab, session } = useApp();
  const [showSkillSlider, setShowSkillSlider] = useState(false);
  const [quickChecklist, setQuickChecklist] = useState([
    { id: '1', text: 'Walk Jira Board right-to-left before Daily Standup', done: true },
    { id: '2', text: 'Follow up on PAYMENT-302 QA testing environment delay', done: false },
    { id: '3', text: 'Prepare AI Retro format (Sailboat format selected for Friday)', done: true },
    { id: '4', text: 'Sync with Product Owner on Sprint 25 Backlog readiness', done: false }
  ]);

  const radarData = [
    { subject: 'Facilitation', score: smCompetency.facilitation, fullMark: 100 },
    { subject: 'Coaching', score: smCompetency.coaching, fullMark: 100 },
    { subject: 'Impediments', score: smCompetency.impedimentRemoval, fullMark: 100 },
    { subject: 'Flow Metrics', score: smCompetency.flowMetrics, fullMark: 100 },
    { subject: 'Team Health', score: smCompetency.teamHealth, fullMark: 100 },
    { subject: 'Scaling Agile', score: smCompetency.scalingAgile, fullMark: 100 }
  ];

  const overallScore = Math.round(
    Object.values(smCompetency).reduce((a, b) => a + b, 0) / 6
  );

  const toggleChecklist = (id: string) => {
    setQuickChecklist(prev =>
      prev.map(item => item.id === id ? { ...item, done: !item.done } : item)
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-950/40 via-slate-900 to-blue-950/40">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={session.user.avatar}
              alt={session.user.name}
              className="w-14 h-14 rounded-2xl ring-2 ring-cyan-400 object-cover shadow-lg shadow-cyan-500/20"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-white">Scrum Master OS Workstation</h2>
                <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                  Sprint 24 Active
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Personal Progress Tracking, Agile Coaching Radar & AI Facilitation Workbench
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowSkillSlider(!showSkillSlider)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all"
            >
              <Sliders className="w-4 h-4 text-cyan-400" />
              <span>Self-Eval Radar</span>
            </button>
            <button
              onClick={() => setActiveTab('ai-studio')}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold shadow-lg shadow-cyan-500/25 transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>AI SM Workbench</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Competency Radar & Sprint Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Competency Radar */}
        <div className="lg:col-span-1 glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                Scrum Master Mastery Radar
              </h3>
              <p className="text-[11px] text-slate-400">Personal competency score: <span className="font-bold text-cyan-300">{overallScore}/100</span></p>
            </div>
            <span className="px-2 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 text-xs font-bold">
              Level 4 Coach
            </span>
          </div>

          {/* Radar Chart */}
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" stroke="#94a3b8" tick={{ fill: '#cbd5e1', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" />
                <Radar name="Scrum Master Skills" dataKey="score" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Skill Sliders Drawer */}
          {showSkillSlider && (
            <div className="p-4 bg-slate-900/90 rounded-xl border border-cyan-500/30 space-y-3 animate-fadeIn">
              <h4 className="text-xs font-bold text-cyan-400">Adjust Skill Ratings</h4>
              {Object.keys(smCompetency).map((key) => {
                const k = key as keyof typeof smCompetency;
                return (
                  <div key={k} className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-300 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="text-cyan-400 font-bold">{smCompetency[k]}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={smCompetency[k]}
                      onChange={(e) => updateCompetencies('scrum-master', { [k]: parseInt(e.target.value) })}
                      className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Sprint Performance & Metrics */}
        <div className="lg:col-span-2 space-y-6">
          {/* Key Stat Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="glass-card p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[11px] text-slate-400 font-semibold flex items-center justify-between">
                <span>Velocity Predictability</span>
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="text-xl font-bold text-white">92.4%</div>
              <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                <span>+3.1% vs last sprint</span>
              </div>
            </div>

            <div className="glass-card p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[11px] text-slate-400 font-semibold flex items-center justify-between">
                <span>Avg Cycle Time</span>
                <Zap className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <div className="text-xl font-bold text-white">3.2 Days</div>
              <div className="text-[10px] text-cyan-400">Top 10% benchmark</div>
            </div>

            <div className="glass-card p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[11px] text-slate-400 font-semibold flex items-center justify-between">
                <span>Impediments Cleared</span>
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <div className="text-xl font-bold text-white">14 / 15</div>
              <div className="text-[10px] text-amber-400">1 active blocker</div>
            </div>

            <div className="glass-card p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[11px] text-slate-400 font-semibold flex items-center justify-between">
                <span>Team Safety Index</span>
                <Users className="w-3.5 h-3.5 text-purple-400" />
              </div>
              <div className="text-xl font-bold text-white">8.9 / 10</div>
              <div className="text-[10px] text-purple-400">Spotify Squad Model</div>
            </div>
          </div>

          {/* Sprint Burndown Line Chart */}
          <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-400" />
                  Sprint 24 Burndown Chart (Story Points)
                </h3>
                <p className="text-[11px] text-slate-400">Ideal burndown vs Actual story point resolution</p>
              </div>
              <button
                onClick={() => setActiveTab('jira')}
                className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-semibold"
              >
                <span>View in Jira Hub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={MOCK_BURNDOWN_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="day" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <YAxis stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                  />
                  <Line type="monotone" dataKey="idealRemaining" stroke="#64748b" strokeDasharray="5 5" name="Ideal Burndown" strokeWidth={2} />
                  <Line type="monotone" dataKey="actualRemaining" stroke="#06b6d4" strokeWidth={3} dot={{ r: 4, fill: '#06b6d4' }} name="Actual Remaining" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: AI Tools Showcase & Daily SM Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Daily SM Checklist */}
        <div className="lg:col-span-1 glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-cyan-400" />
              Daily Scrum Master Execution Log
            </h3>
            <span className="text-[10px] text-slate-400">
              {quickChecklist.filter(i => i.done).length}/{quickChecklist.length} Done
            </span>
          </div>

          <div className="space-y-2">
            {quickChecklist.map((item) => (
              <label
                key={item.id}
                onClick={() => toggleChecklist(item.id)}
                className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                  item.done
                    ? 'bg-slate-900/40 border-slate-800 text-slate-400 line-through'
                    : 'bg-slate-900/80 border-slate-800 text-slate-200 hover:border-cyan-500/30'
                }`}
              >
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => {}}
                  className="mt-0.5 rounded border-slate-700 text-cyan-500 focus:ring-cyan-500/20"
                />
                <span className="text-xs">{item.text}</span>
              </label>
            ))}
          </div>
        </div>

        {/* AI Tools Studio Shortcuts for SM */}
        <div className="lg:col-span-2 glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                AI Powered Facilitation & Coaching Suite
              </h3>
              <p className="text-[11px] text-slate-400">One-click AI tools designed specifically for Scrum Masters</p>
            </div>
            <button
              onClick={() => setActiveTab('ai-studio')}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold"
            >
              Open Full AI Studio →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              onClick={() => setActiveTab('ai-studio')}
              className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 cursor-pointer transition-all group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white group-hover:text-cyan-300">AI Retrospective Generator</span>
                <span className="px-2 py-0.5 text-[10px] rounded bg-cyan-500/10 text-cyan-400 font-semibold">Facilitation</span>
              </div>
              <p className="mt-2 text-[11px] text-slate-400">
                Generates Sailboat, Starfish, and 4Ls retro formats tailored to sprint velocity & team sentiment.
              </p>
            </div>

            <div
              onClick={() => setActiveTab('ai-studio')}
              className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 cursor-pointer transition-all group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white group-hover:text-cyan-300">AI Impediment & Root Cause Analyzer</span>
                <span className="px-2 py-0.5 text-[10px] rounded bg-cyan-500/10 text-cyan-400 font-semibold">5 Whys</span>
              </div>
              <p className="mt-2 text-[11px] text-slate-400">
                Analyzes technical debt bottlenecks, QA delays, and cross-team dependencies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
