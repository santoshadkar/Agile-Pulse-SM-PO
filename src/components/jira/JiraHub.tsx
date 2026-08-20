import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import type { JiraServerType } from '../../types';
import { 
  BarChart2, 
  RefreshCw, 
  CheckCircle2, 
  Settings, 
  Search, 
  Activity, 
  Zap, 
  Database,
  Cloud,
  Server
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import { MOCK_BURNDOWN_DATA } from '../../data/mockData';

export const JiraHub: React.FC = () => {
  const { jiraConfig, updateJiraConfig, jiraIssues } = useApp();
  
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [serverType, setServerType] = useState<JiraServerType>(jiraConfig.serverType);
  const [hostUrl, setHostUrl] = useState(jiraConfig.hostUrl);
  const [projectKey, setProjectKey] = useState(jiraConfig.projectKey);
  const [jqlQuery, setJqlQuery] = useState(jiraConfig.jqlQuery);
  const [apiToken, setApiToken] = useState(jiraConfig.apiTokenOrPassword);
  
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncSuccessMsg, setSyncSuccessMsg] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const velocityData = [
    { sprint: 'Sprint 20', planned: 35, completed: 34 },
    { sprint: 'Sprint 21', planned: 40, completed: 38 },
    { sprint: 'Sprint 22', planned: 42, completed: 40 },
    { sprint: 'Sprint 23', planned: 38, completed: 38 },
    { sprint: 'Sprint 24 (Active)', planned: 40, completed: 36 }
  ];

  const handleSaveConfig = () => {
    updateJiraConfig({
      serverType,
      hostUrl,
      projectKey,
      jqlQuery,
      apiTokenOrPassword: apiToken,
      connected: true,
      lastSyncedAt: new Date().toISOString()
    });
    setShowConfigModal(false);
  };

  const handleTriggerSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setSyncSuccessMsg(true);
      updateJiraConfig({ lastSyncedAt: new Date().toISOString() });
      setTimeout(() => setSyncSuccessMsg(false), 3000);
    }, 1200);
  };

  const filteredIssues = jiraIssues.filter(issue => {
    const matchesSearch = issue.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          issue.key.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || issue.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-blue-500/30 bg-gradient-to-r from-blue-950/40 via-slate-900 to-slate-950">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/40">
              <BarChart2 className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white">Jira Cloud & Data Center Metrics Hub</h2>
                <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 flex items-center gap-1">
                  {jiraConfig.serverType === 'cloud' ? <Cloud className="w-3 h-3" /> : <Server className="w-3 h-3" />}
                  {jiraConfig.serverType === 'cloud' ? 'Jira Cloud API' : 'Jira Data Center'}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Real-time synchronization engine for Velocity, Burndown, Cycle Time & CFD metrics
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowConfigModal(true)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all"
            >
              <Settings className="w-4 h-4 text-blue-400" />
              <span>Jira API Connection Settings</span>
            </button>

            <button
              disabled={isSyncing}
              onClick={handleTriggerSync}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-blue-500/25 transition-all"
            >
              <RefreshCw className={`w-4 h-4 text-cyan-300 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Syncing Jira...' : 'Sync Board Now'}</span>
            </button>
          </div>
        </div>
      </div>

      {syncSuccessMsg && (
        <div className="p-3 bg-emerald-500/20 border border-emerald-500/50 rounded-xl text-xs text-emerald-300 flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Jira project <strong>{jiraConfig.projectKey}</strong> successfully synchronized with latest sprint metrics!</span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">Last synced: Just now</span>
        </div>
      )}

      {/* Metrics Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sprint Burndown Line Chart */}
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-400" />
                Live Sprint Burndown Chart (Story Points)
              </h3>
              <p className="text-[11px] text-slate-400">Jira Sprint 24 ideal vs actual remaining points</p>
            </div>
            <span className="text-xs text-blue-400 font-mono font-semibold">Project: {jiraConfig.projectKey}</span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_BURNDOWN_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="day" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <YAxis stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }} />
                <Line type="monotone" dataKey="idealRemaining" stroke="#64748b" strokeDasharray="5 5" strokeWidth={2} name="Ideal" />
                <Line type="monotone" dataKey="actualRemaining" stroke="#38bdf8" strokeWidth={3} dot={{ r: 4, fill: '#38bdf8' }} name="Actual" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sprint Velocity Trend Bar Chart */}
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-blue-400" />
                Velocity Trend (Planned vs Completed Points)
              </h3>
              <p className="text-[11px] text-slate-400">Historical team throughput over last 5 sprints</p>
            </div>
            <span className="text-xs text-emerald-400 font-bold">Avg: 38.4 Pts</span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={velocityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="sprint" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <YAxis stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }} />
                <Bar dataKey="planned" fill="#3b82f6" opacity={0.5} radius={[4, 4, 0, 0]} name="Planned Points" />
                <Bar dataKey="completed" fill="#10b981" radius={[4, 4, 0, 0]} name="Completed Points" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Live Jira Issues Stream & Filter */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-blue-400" />
              Synchronized Jira Issues Stream ({filteredIssues.length})
            </h3>
            <p className="text-xs text-slate-400">JQL Filter: <code className="text-blue-300 font-mono">{jiraConfig.jqlQuery}</code></p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-56">
              <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                placeholder="Filter issues..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-slate-900 text-xs text-white rounded-xl border border-slate-800 focus:border-blue-500 focus:outline-none"
              />
            </div>

            {/* Status Dropdown */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 bg-slate-900 text-xs text-slate-300 rounded-xl border border-slate-800 focus:border-blue-500 focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="In Review">In Review</option>
              <option value="Done">Done</option>
            </select>
          </div>
        </div>

        {/* Jira Issues Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/90 text-slate-400 font-semibold border-b border-slate-800">
              <tr>
                <th className="p-3">Key</th>
                <th className="p-3">Summary</th>
                <th className="p-3">Type</th>
                <th className="p-3">Status</th>
                <th className="p-3">Points</th>
                <th className="p-3">Assignee</th>
                <th className="p-3">Cycle Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredIssues.map((issue) => (
                <tr key={issue.id} className="hover:bg-slate-900/40 transition-colors">
                  <td className="p-3 font-mono font-bold text-blue-400">{issue.key}</td>
                  <td className="p-3 text-white max-w-xs truncate">{issue.summary}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 text-[10px] rounded font-semibold ${
                      issue.issueType === 'Bug' ? 'bg-rose-500/20 text-rose-300' : 'bg-blue-500/20 text-blue-300'
                    }`}>
                      {issue.issueType}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 text-[10px] rounded font-semibold ${
                      issue.status === 'Done' ? 'bg-emerald-500/20 text-emerald-300' :
                      issue.status === 'In Progress' ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {issue.status}
                    </span>
                  </td>
                  <td className="p-3 font-bold text-slate-200">{issue.storyPoints} pts</td>
                  <td className="p-3 flex items-center gap-2">
                    <img src={issue.assignee.avatar} alt="" className="w-5 h-5 rounded-full object-cover" />
                    <span>{issue.assignee.name}</span>
                  </td>
                  <td className="p-3 font-mono text-slate-400">{issue.cycleTimeDays ? `${issue.cycleTimeDays}d` : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Connection Settings Modal */}
      {showConfigModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="glass-card w-full max-w-lg p-6 rounded-2xl border border-blue-500/40 space-y-4 animate-scaleUp">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Settings className="w-4 h-4 text-blue-400" />
                Configure Jira API Integration
              </h3>
              <button onClick={() => setShowConfigModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Server Architecture</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setServerType('cloud')}
                    className={`p-2.5 rounded-xl border flex items-center justify-center gap-2 font-semibold ${
                      serverType === 'cloud' ? 'bg-blue-600 text-white border-blue-500' : 'bg-slate-900 text-slate-400 border-slate-800'
                    }`}
                  >
                    <Cloud className="w-4 h-4" /> Jira Cloud API
                  </button>
                  <button
                    onClick={() => setServerType('data-center')}
                    className={`p-2.5 rounded-xl border flex items-center justify-center gap-2 font-semibold ${
                      serverType === 'data-center' ? 'bg-blue-600 text-white border-blue-500' : 'bg-slate-900 text-slate-400 border-slate-800'
                    }`}
                  >
                    <Server className="w-4 h-4" /> Jira Data Center
                  </button>
                </div>
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Jira Instance Host URL</label>
                <input
                  type="text"
                  value={hostUrl}
                  onChange={(e) => setHostUrl(e.target.value)}
                  className="w-full p-2.5 bg-slate-900 text-white rounded-xl border border-slate-800 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Project Key</label>
                  <input
                    type="text"
                    value={projectKey}
                    onChange={(e) => setProjectKey(e.target.value)}
                    className="w-full p-2.5 bg-slate-900 text-white rounded-xl border border-slate-800 focus:border-blue-500 focus:outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">API Token / OAuth Token</label>
                  <input
                    type="password"
                    value={apiToken}
                    onChange={(e) => setApiToken(e.target.value)}
                    className="w-full p-2.5 bg-slate-900 text-white rounded-xl border border-slate-800 focus:border-blue-500 focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Custom JQL Filter Query</label>
                <input
                  type="text"
                  value={jqlQuery}
                  onChange={(e) => setJqlQuery(e.target.value)}
                  className="w-full p-2.5 bg-slate-900 text-white rounded-xl border border-slate-800 focus:border-blue-500 focus:outline-none font-mono text-[11px]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowConfigModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveConfig}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-500 shadow-md"
              >
                Save Jira Credentials
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
