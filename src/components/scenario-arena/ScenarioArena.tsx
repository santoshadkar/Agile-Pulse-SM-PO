import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SCENARIO_ITEMS } from '../../data/mockData';
import type { ScenarioItem } from '../../types';
import { 
  Target, 
  BrainCircuit, 
  CheckCircle2, 
  ChevronRight, 
  Sparkles, 
  BookOpen
} from 'lucide-react';

export const ScenarioArena: React.FC = () => {
  const { activeRole, submitScenarioAttempt } = useApp();
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    SCENARIO_ITEMS.find(s => s.targetRole === activeRole || s.targetRole === 'all')?.id || SCENARIO_ITEMS[0].id
  );
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [hasEvaluated, setHasEvaluated] = useState(false);

  const availableScenarios = SCENARIO_ITEMS.filter(s => s.targetRole === 'all' || s.targetRole === activeRole);
  const currentScenario: ScenarioItem = availableScenarios.find(s => s.id === selectedScenarioId) || availableScenarios[0] || SCENARIO_ITEMS[0];

  const handleOptionSelect = (optionId: string) => {
    if (hasEvaluated) return;
    setSelectedOptionId(optionId);
  };

  const handleEvaluateChoice = () => {
    if (!selectedOptionId) return;
    setHasEvaluated(true);

    const chosenOption = currentScenario.options.find(o => o.id === selectedOptionId);
    const score = chosenOption ? chosenOption.score : 50;

    submitScenarioAttempt({
      scenarioId: currentScenario.id,
      selectedOptionId,
      score,
      aiCoachingText: currentScenario.expertGuidance,
      timestamp: new Date().toLocaleTimeString()
    });
  };

  const handleNextScenario = () => {
    const currentIndex = availableScenarios.findIndex(s => s.id === selectedScenarioId);
    const nextIndex = (currentIndex + 1) % availableScenarios.length;
    setSelectedScenarioId(availableScenarios[nextIndex].id);
    setSelectedOptionId(null);
    setHasEvaluated(false);
  };

  const selectedOption = currentScenario.options.find(o => o.id === selectedOptionId);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-indigo-500/30 bg-gradient-to-r from-indigo-950/40 via-slate-900 to-purple-950/40">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/40 shadow-lg shadow-indigo-500/20">
              <BrainCircuit className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-white">AI Scenario Arena & Simulator</h2>
                <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                  Role: {activeRole.toUpperCase().replace('-', ' ')}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Situational Judgment Simulator & AI Coaching Evaluator for Real Workplace Dilemmas
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Simulator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scenario List */}
        <div className="lg:col-span-1 glass-card p-5 rounded-2xl border border-slate-800 space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-indigo-400" />
            Workplace Dilemmas ({availableScenarios.length})
          </h3>

          <div className="space-y-2">
            {availableScenarios.map((scen) => {
              const isSelected = scen.id === currentScenario.id;
              return (
                <button
                  key={scen.id}
                  onClick={() => {
                    setSelectedScenarioId(scen.id);
                    setSelectedOptionId(null);
                    setHasEvaluated(false);
                  }}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                    isSelected
                      ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg shadow-indigo-500/10'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 text-[9px] rounded font-bold uppercase bg-slate-800 text-indigo-300">
                      {scen.complexity}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono uppercase">{scen.framework}</span>
                  </div>
                  <h4 className="text-xs font-bold text-white mt-1.5 line-clamp-1">{scen.title}</h4>
                  <p className="text-[11px] text-slate-400 line-clamp-2 mt-0.5">{scen.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Scenario Evaluation Console */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl border border-slate-800 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 text-xs font-bold uppercase bg-indigo-500/20 text-indigo-300 rounded-full border border-indigo-500/30">
                {currentScenario.complexity} • {currentScenario.framework.toUpperCase()}
              </span>
              <span className="text-xs text-slate-400">Target Role: <strong className="text-white capitalize">{currentScenario.targetRole}</strong></span>
            </div>

            <h3 className="text-lg font-bold text-white">{currentScenario.title}</h3>
            <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/80 p-4 rounded-xl border border-slate-800">
              {currentScenario.description}
            </p>
            <div className="p-3 bg-indigo-950/20 rounded-xl border border-indigo-500/30 text-xs text-indigo-200 italic">
              <strong>Context & Friction: </strong> {currentScenario.context}
            </div>
          </div>

          {/* Action Options */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-300 block">
              Choose your recommended practitioner response:
            </label>

            {currentScenario.options.map((opt) => {
              const isSelected = selectedOptionId === opt.id;
              let btnStyle = 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800';

              if (isSelected) {
                btnStyle = 'bg-indigo-600/20 border-indigo-500 text-white font-semibold shadow-md shadow-indigo-500/10';
              }

              if (hasEvaluated) {
                if (opt.isOptimal) {
                  btnStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-200 font-bold';
                } else if (isSelected && !opt.isOptimal) {
                  btnStyle = 'bg-rose-500/20 border-rose-500 text-rose-200';
                } else {
                  btnStyle = 'bg-slate-900/40 border-slate-800/40 text-slate-500 opacity-50';
                }
              }

              return (
                <button
                  key={opt.id}
                  disabled={hasEvaluated}
                  onClick={() => handleOptionSelect(opt.id)}
                  className={`w-full text-left p-4 rounded-xl border text-xs transition-all flex items-start gap-3 ${btnStyle}`}
                >
                  <span className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                    {opt.id.split('_')[1] || opt.id}
                  </span>
                  <span className="flex-1 leading-relaxed">{opt.text}</span>
                  {hasEvaluated && opt.isOptimal && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between items-center pt-2">
            {hasEvaluated ? (
              <button
                onClick={handleNextScenario}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-500/20 transition-all"
              >
                <span>Next Scenario</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleEvaluateChoice}
                disabled={!selectedOptionId}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-indigo-500/20 transition-all"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Evaluate Choice with AI Coach</span>
              </button>
            )}
          </div>

          {/* AI Guidance Box */}
          {hasEvaluated && selectedOption && (
            <div className="p-5 bg-slate-950 rounded-xl border border-indigo-500/40 space-y-2 text-xs animate-fadeIn">
              <div className="flex items-center justify-between">
                <span className="font-bold text-indigo-300 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-indigo-400" />
                  AI Coach Empirical Evaluation
                </span>
                <span className={`font-bold px-2.5 py-0.5 rounded ${
                  selectedOption.score >= 80 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                }`}>
                  Score: {selectedOption.score} / 100
                </span>
              </div>
              <p className="text-slate-300 leading-relaxed pt-1">{currentScenario.expertGuidance}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
