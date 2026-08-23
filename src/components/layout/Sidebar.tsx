import React from 'react';
import { useApp } from '../../context/AppContext';
import type { NavigationTab } from '../../context/AppContext';
import { 
  Award, 
  Target, 
  Sparkles, 
  BarChart2, 
  ShieldCheck, 
  Compass,
  BookOpen
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, activeRole, assessmentResults, scenarioAttempts } = useApp();

  const roleTitle = activeRole === 'scrum-master' 
    ? 'Scrum Master OS' 
    : activeRole === 'product-owner' 
    ? 'Product Owner HQ' 
    : 'Product Manager Hub';

  const roleIcon = activeRole === 'scrum-master' 
    ? ShieldCheck 
    : activeRole === 'product-owner' 
    ? Compass 
    : Target;

  const navItems: { id: NavigationTab; label: string; icon: React.FC<{ className?: string }>; badge?: string | number }[] = [
    {
      id: 'dashboard',
      label: roleTitle,
      icon: roleIcon
    },
    {
      id: 'assessments',
      label: 'Self-Assessments',
      icon: Award,
      badge: assessmentResults.length > 0 ? `${assessmentResults.length} Completed` : 'Knowledge'
    },
    {
      id: 'scenarios',
      label: 'AI Scenario Arena',
      icon: Target,
      badge: scenarioAttempts.length > 0 ? `${scenarioAttempts.length} Passed` : 'Simulator'
    },
    {
      id: 'ai-studio',
      label: 'AI Tools Studio',
      icon: Sparkles,
      badge: 'AI Powered'
    },
    {
      id: 'jira',
      label: 'Jira Metrics Hub',
      icon: BarChart2,
      badge: 'Live Sync'
    }
  ];

  return (
    <aside className="w-full md:w-64 glass-panel border-r border-slate-800/80 p-4 flex flex-col justify-between shrink-0">
      <div className="space-y-6">
        {/* Active Role Card */}
        <div className={`p-4 rounded-2xl border transition-all ${
          activeRole === 'scrum-master'
            ? 'bg-gradient-to-br from-cyan-950/60 via-slate-900 to-blue-950/40 border-cyan-500/30'
            : activeRole === 'product-owner'
            ? 'bg-gradient-to-br from-purple-950/60 via-slate-900 to-pink-950/40 border-purple-500/30'
            : 'bg-gradient-to-br from-indigo-950/60 via-slate-900 to-purple-950/40 border-indigo-500/30'
        }`}>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
            <span>ACTIVE SOURCE OF TRUTH</span>
          </div>
          <div className="mt-1 flex items-center justify-between">
            <h2 className="text-sm font-bold text-white">
              {roleTitle}
            </h2>
            <span className={`w-2.5 h-2.5 rounded-full animate-pulse ${
              activeRole === 'scrum-master' ? 'bg-cyan-400' : activeRole === 'product-owner' ? 'bg-purple-400' : 'bg-indigo-400'
            }`}></span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400 line-clamp-2">
            {activeRole === 'scrum-master'
              ? 'Facilitation, Impediment 5-Whys & Flow Metrics'
              : activeRole === 'product-owner'
              ? 'Backlog Refinement, INVEST Stories & WSJF Matrix'
              : 'Product Vision, Outcome Roadmaps & OKR Growth'}
          </p>
        </div>

        {/* Primary Navigation */}
        <nav className="space-y-1">
          <div className="px-3 pb-2 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
            Portal Navigation
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? activeRole === 'scrum-master'
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 shadow-sm font-semibold'
                      : activeRole === 'product-owner'
                      ? 'bg-purple-500/15 text-purple-300 border border-purple-500/40 shadow-sm font-semibold'
                      : 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/40 shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${
                    isActive 
                      ? activeRole === 'scrum-master' ? 'text-cyan-400' : activeRole === 'product-owner' ? 'text-purple-400' : 'text-indigo-400' 
                      : 'text-slate-500'
                  }`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`px-2 py-0.5 text-[10px] rounded-full font-medium ${
                    isActive 
                      ? 'bg-white/10 text-white' 
                      : 'bg-slate-800 text-slate-400'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Single Source of Truth Info Card */}
      <div className="mt-8 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
          <BookOpen className="w-4 h-4 text-cyan-400" />
          <span>Agile Single Source of Truth</span>
        </div>
        <p className="mt-1 text-[11px] text-slate-400">
          Basics to Advanced frameworks for SM, PO, and PM.
        </p>
      </div>
    </aside>
  );
};
