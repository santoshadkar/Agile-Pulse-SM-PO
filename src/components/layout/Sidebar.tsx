import React from 'react';
import { useApp } from '../../context/AppContext';
import type { NavigationTab } from '../../context/AppContext';
import { 
  KeyRound, 
  Award, 
  Target, 
  Sparkles, 
  BarChart2, 
  ShieldCheck, 
  Compass,
  HelpCircle
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, activeRole, assessmentResults, scenarioAttempts } = useApp();

  const navItems: { id: NavigationTab; label: string; icon: React.FC<{ className?: string }>; badge?: string | number }[] = [
    {
      id: 'dashboard',
      label: activeRole === 'scrum-master' ? 'Scrum Master OS' : 'Product Owner HQ',
      icon: activeRole === 'scrum-master' ? ShieldCheck : Compass
    },
    {
      id: 'assessments',
      label: 'Self-Assessments',
      icon: Award,
      badge: assessmentResults.length > 0 ? `${assessmentResults.length} Completed` : '5 Domains'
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
    },
    {
      id: 'sso',
      label: 'SSO & Security Hub',
      icon: KeyRound,
      badge: 'Enterprise'
    }
  ];

  return (
    <aside className="w-full md:w-64 glass-panel border-r border-slate-800/80 p-4 flex flex-col justify-between shrink-0">
      <div className="space-y-6">
        {/* Active Product Banner */}
        <div className={`p-3.5 rounded-xl border transition-all ${
          activeRole === 'scrum-master'
            ? 'bg-gradient-to-br from-cyan-950/60 via-slate-900 to-blue-950/40 border-cyan-500/30'
            : 'bg-gradient-to-br from-purple-950/60 via-slate-900 to-pink-950/40 border-purple-500/30'
        }`}>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <span>ACTIVE WORKSTATION</span>
          </div>
          <div className="mt-1 flex items-center justify-between">
            <h2 className="text-sm font-bold text-white">
              {activeRole === 'scrum-master' ? 'Scrum Master Suite' : 'Product Owner Suite'}
            </h2>
            <span className={`w-2 h-2 rounded-full animate-pulse ${
              activeRole === 'scrum-master' ? 'bg-cyan-400' : 'bg-purple-400'
            }`}></span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400 line-clamp-2">
            {activeRole === 'scrum-master'
              ? 'Facilitation, Impediment Removal & Flow Optimization'
              : 'Product Backlog, Value Maximization & Strategy'}
          </p>
        </div>

        {/* Primary Navigation */}
        <nav className="space-y-1">
          <div className="px-3 pb-2 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
            Main Navigation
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
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 shadow-sm'
                      : 'bg-purple-500/15 text-purple-300 border border-purple-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${
                    isActive 
                      ? activeRole === 'scrum-master' ? 'text-cyan-400' : 'text-purple-400' 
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

      {/* Quick Help Card */}
      <div className="mt-8 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
          <HelpCircle className="w-4 h-4 text-cyan-400" />
          <span>Vibe Coding Assistant</span>
        </div>
        <p className="mt-1 text-[11px] text-slate-400">
          Instant AI generation & real-time metrics for daily agile events.
        </p>
      </div>
    </aside>
  );
};
