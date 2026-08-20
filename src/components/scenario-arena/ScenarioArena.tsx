import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import type { ScenarioItem, ScenarioAttempt } from '../../types';
import { SCENARIO_ITEMS } from '../../data/mockData';
import { 
  Target, 
  Sparkles, 
  Brain, 
  HelpCircle, 
  Bot, 
  RotateCcw,
  BookOpen
} from 'lucide-react';

export const ScenarioArena: React.FC = () => {
  const { activeRole, submitScenarioAttempt } = useApp();
  
  const [selectedScenario, setSelectedScenario] = useState<ScenarioItem>(SCENARIO_ITEMS[0]);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [userCustomRationale, setUserCustomRationale] = useState<string>('');
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [currentAttempt, setCurrentAttempt] = useState<ScenarioAttempt | null>(null);

  const filteredScenarios = SCENARIO_ITEMS.filter(
    s => s.targetRole === 'both' || s.targetRole === activeRole
  );

  const handleEvaluateScenario = () => {
    if (!selectedOptionId && !userCustomRationale.trim()) return;

    setIsEvaluating(true);

    setTimeout(() => {
      const selectedOpt = selectedScenario.options.find(o => o.id === selectedOptionId);
      const score = selectedOpt ? selectedOpt.score : (userCustomRationale.length > 50 ? 92 : 75);

      const aiText = selectedOpt?.isOptimal
        ? `Exemplary decision! ${selectedScenario.expertGuidance} Your choice directly reflects Scrum Guide 2020 & Agile empirical control.`
        : `Good attempt. However, notice: ${selectedScenario.expertGuidance} Consider how to balance immediate pressure with long-term team autonomy.`;

      const attempt: ScenarioAttempt = {
        scenarioId: selectedScenario.id,
        selectedOptionId: selectedOptionId || 'custom',
        userRationale: userCustomRationale,
        score,
        aiCoachingText: aiText,
        timestamp: new Date().toLocaleTimeString()
      };

      submitScenarioAttempt(attempt);
      setCurrentAttempt(attempt);
      setIsEvaluating(false);
    }, 1200);
  };

  const handleResetScenario = () => {
    setSelectedOptionId(null);
    setUserCustomRationale('');
    setCurrentAttempt(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-violet-500/30 bg-gradient-to-r from-violet-950/40 via-slate-900 to-slate-950">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-violet-500/20 text-violet-400 border border-violet-500/40">
              <Target className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">AI Agile Scenario & Situational Simulator</h2>
              <p className="text-xs text-slate-400 mt-1">
                Test situational judgment in realistic team & enterprise dilemmas with instant AI coaching feedback
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 text-xs rounded-full bg-slate-900 text-violet-300 border border-violet-500/30 font-semibold flex items-center gap-1.5">
              <Brain className="w-3.5 h-3.5" />
              AI Evaluator Active
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Scenario Selector & Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scenario List Sidebar */}
        <div className="lg:col-span-1 glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-violet-400" />
              Scenario Bank ({filteredScenarios.length})
            </h3>
            <span className="text-[10px] text-slate-400 uppercase">Role: {activeRole}</span>
          </div>

          <div className="space-y-2.5">
            {filteredScenarios.map((scen) => {
              const isSelected = selectedScenario.id === scen.id;
              return (
                <button
                  key={scen.id}
                  onClick={() => { setSelectedScenario(scen); handleResetScenario(); }}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                    isSelected
                      ? 'bg-violet-500/15 border-violet-500/50 text-white shadow-lg shadow-violet-500/10'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-bold text-white truncate max-w-[170px]">{scen.title}</span>
                    <span className="px-2 py-0.5 text-[9px] rounded bg-violet-500/20 text-violet-300 font-semibold">
                      {scen.complexity}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-2">{scen.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Scenario Challenge Arena */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl border border-slate-800 space-y-6">
          {/* Scenario Details */}
          <div className="space-y-3 pb-4 border-b border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-violet-400 uppercase tracking-wider">
                [{selectedScenario.framework.toUpperCase()} DILEMMA]
              </span>
              <span className="text-xs text-slate-400 font-medium">
                Complexity: <span className="text-white">{selectedScenario.complexity}</span>
              </span>
            </div>

            <h3 className="text-lg font-bold text-white">{selectedScenario.title}</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-900/80 p-4 rounded-xl border border-slate-800">
              {selectedScenario.description}
            </p>
            <div className="p-3 bg-violet-950/20 border border-violet-500/30 rounded-xl text-xs text-violet-200">
              <strong className="text-violet-400">Dilemma Context: </strong> {selectedScenario.context}
            </div>
          </div>

          {/* User Response Section */}
          {!currentAttempt ? (
            <div className="space-y-5">
              <h4 className="text-xs font-bold text-white flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-violet-400" />
                Select Your Recommended Action
              </h4>

              {/* Multi-choice options */}
              <div className="space-y-3">
                {selectedScenario.options.map((opt) => {
                  const isSelected = selectedOptionId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => setSelectedOptionId(opt.id)}
                      className={`w-full text-left p-4 rounded-xl border text-xs transition-all flex items-start gap-3 ${
                        isSelected
                          ? 'bg-violet-500/20 border-violet-500 text-white shadow-md shadow-violet-500/10 font-medium'
                          : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800/80'
                      }`}
                    >
                      <span className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected ? 'border-violet-400 bg-violet-400' : 'border-slate-600'
                      }`}>
                        {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-slate-950"></span>}
                      </span>
                      <span>{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              {/* Optional Custom Free Text Rationale */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-400 block">
                  Add Your Own Written Rationale / Custom AI Strategy (Optional):
                </label>
                <textarea
                  rows={3}
                  value={userCustomRationale}
                  onChange={(e) => setUserCustomRationale(e.target.value)}
                  placeholder="Explain how you would coach the team, facilitate dialogue, or enforce framework rules..."
                  className="w-full p-3 bg-slate-900 text-xs text-white rounded-xl border border-slate-800 focus:border-violet-500 focus:outline-none"
                />
              </div>

              {/* Submit Evaluation Button */}
              <button
                disabled={!selectedOptionId && !userCustomRationale.trim() || isEvaluating}
                onClick={handleEvaluateScenario}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-violet-500/25 transition-all"
              >
                {isEvaluating ? (
                  <>
                    <Bot className="w-4 h-4 animate-spin text-amber-300" />
                    <span>AI Coaching Engine Analyzing Scenario...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Submit Choice for AI Feedback & Score</span>
                  </>
                )}
              </button>
            </div>
          ) : (
            /* AI Evaluation Result Card */
            <div className="space-y-5 animate-fadeIn">
              <div className="p-5 bg-slate-900/90 rounded-2xl border border-violet-500/40 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bot className="w-5 h-5 text-violet-400" />
                    <h4 className="text-sm font-bold text-white">AI Agile Coach Feedback Report</h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">Score:</span>
                    <span className="px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 font-bold text-sm border border-violet-500/40">
                      {currentAttempt.score} / 100
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-violet-950/30 rounded-xl border border-violet-500/30 text-xs text-slate-200 leading-relaxed">
                  {currentAttempt.aiCoachingText}
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs space-y-1">
                  <span className="font-bold text-amber-400 block">Framework Expert Recommendation:</span>
                  <p className="text-slate-300 text-[11px]">{selectedScenario.expertGuidance}</p>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleResetScenario}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-violet-400" />
                  <span>Try Scenario Again</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
