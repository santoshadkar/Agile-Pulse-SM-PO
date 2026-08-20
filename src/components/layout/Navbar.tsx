import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldCheck, 
  Compass, 
  KeyRound, 
  CheckCircle2, 
  Sparkles, 
  Layers,
  RefreshCw,
  LogOut,
  Shield
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { session, activeRole, activeTab, setActiveTab, jiraConfig, logout } = useApp();

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 px-4 lg:px-8 py-3">
      <div className="flex items-center justify-between gap-4">
        {/* Brand & Logo */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 shadow-lg shadow-cyan-500/20">
            <Layers className="w-5 h-5 text-white" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white tracking-wide">AgilePulse<span className="text-cyan-400">.AI</span></h1>
              <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                Enterprise v2.5
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              {activeRole === 'scrum-master' ? 'Scrum Master Workstation' : 'Product Owner HQ Workstation'}
            </p>
          </div>
        </div>

        {/* Active Authenticated Role Badge */}
        <div className="hidden md:flex items-center gap-2 bg-slate-900/90 px-3.5 py-1.5 rounded-xl border border-slate-800">
          {activeRole === 'scrum-master' ? (
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
          ) : (
            <Compass className="w-4 h-4 text-purple-400" />
          )}
          <div className="text-xs">
            <span className="text-slate-400">Authenticated Role: </span>
            <span className={`font-bold capitalize ${activeRole === 'scrum-master' ? 'text-cyan-400' : 'text-purple-400'}`}>
              {activeRole.replace('-', ' ')}
            </span>
          </div>
        </div>

        {/* Right Status Actions & Profile */}
        <div className="flex items-center gap-3">
          {/* SSO MFA Active Badge */}
          <button
            onClick={() => setActiveTab('sso')}
            className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs border transition-colors ${
              activeTab === 'sso'
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                : 'bg-slate-800/50 text-slate-300 border-slate-700 hover:bg-slate-800'
            }`}
            title="Inspect SSO SAML & OAuth Token Claims"
          >
            <KeyRound className="w-3.5 h-3.5 text-emerald-400" />
            <span className="uppercase tracking-wider font-semibold text-[10px] text-emerald-400 flex items-center gap-1">
              <Shield className="w-3 h-3 text-emerald-400" /> MFA OK ({session.provider})
            </span>
          </button>

          {/* Jira Live Status Badge */}
          <button
            onClick={() => setActiveTab('jira')}
            className={`hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs border transition-colors ${
              jiraConfig.connected
                ? 'bg-blue-500/10 text-blue-300 border-blue-500/30'
                : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
            }`}
            title="Jira Sync Hub"
          >
            {jiraConfig.connected ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
            ) : (
              <RefreshCw className="w-3.5 h-3.5 text-amber-400 animate-spin" />
            )}
            <span>Jira {jiraConfig.serverType === 'cloud' ? 'Cloud' : 'Data Center'}</span>
          </button>

          {/* AI Quick Launcher */}
          <button
            onClick={() => setActiveTab('ai-studio')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-500/20 transition-all hover:scale-105"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-amber-300" />
            <span className="hidden sm:inline">AI Studio</span>
          </button>

          {/* User Profile Card */}
          <div className="flex items-center gap-2.5 pl-2 border-l border-slate-800">
            <img
              src={session.user.avatar}
              alt={session.user.name}
              className="w-8 h-8 rounded-full ring-2 ring-cyan-500/40 object-cover"
            />
            <div className="hidden lg:block text-left">
              <div className="text-xs font-semibold text-white leading-tight">{session.user.name}</div>
              <div className="text-[10px] text-slate-400 capitalize">{session.user.role.replace('-', ' ')}</div>
            </div>

            {/* Logout / Switch User */}
            <button
              onClick={logout}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
              title="Logout & Switch SSO User"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
