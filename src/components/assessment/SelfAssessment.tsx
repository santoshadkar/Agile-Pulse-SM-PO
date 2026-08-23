import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import type { FrameworkDomain, AssessmentResult } from '../../types';
import { ASSESSMENT_QUESTIONS } from '../../data/mockData';
import confetti from 'canvas-confetti';
import { 
  Award, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  ChevronRight, 
  BookOpen, 
  BrainCircuit
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar 
} from 'recharts';

export const SelfAssessment: React.FC = () => {
  const { submitAssessmentResult, activeRole } = useApp();
  
  const [selectedDomainFilter, setSelectedDomainFilter] = useState<FrameworkDomain | 'all'>('all');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});
  const [isTestCompleted, setIsTestCompleted] = useState(false);
  const [latestResult, setLatestResult] = useState<AssessmentResult | null>(null);

  const filteredQuestions = selectedDomainFilter === 'all'
    ? ASSESSMENT_QUESTIONS
    : ASSESSMENT_QUESTIONS.filter(q => q.domain === selectedDomainFilter);

  const currentQ = filteredQuestions[currentQuestionIndex] || ASSESSMENT_QUESTIONS[0];

  const handleOptionSelect = (questionId: string, optionIndex: number) => {
    if (userAnswers[questionId] !== undefined) return;
    setUserAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
    setShowExplanation(prev => ({ ...prev, [questionId]: true }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < filteredQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      calculateAndFinishAssessment();
    }
  };

  const calculateAndFinishAssessment = () => {
    const domainScores: Record<FrameworkDomain, number> = {
      scrum: 0,
      agile: 0,
      kanban: 0,
      scrumban: 0,
      scaling: 0,
      'product-strategy': 0
    };

    const domainTotals: Record<FrameworkDomain, number> = {
      scrum: 0,
      agile: 0,
      kanban: 0,
      scrumban: 0,
      scaling: 0,
      'product-strategy': 0
    };

    filteredQuestions.forEach(q => {
      domainTotals[q.domain] += 1;
      if (userAnswers[q.id] === q.correctIndex) {
        domainScores[q.domain] += 1;
      }
    });

    const finalDomainScores: Record<FrameworkDomain, number> = {
      scrum: domainTotals.scrum ? Math.round((domainScores.scrum / domainTotals.scrum) * 100) : 85,
      agile: domainTotals.agile ? Math.round((domainScores.agile / domainTotals.agile) * 100) : 90,
      kanban: domainTotals.kanban ? Math.round((domainScores.kanban / domainTotals.kanban) * 100) : 80,
      scrumban: domainTotals.scrumban ? Math.round((domainScores.scrumban / domainTotals.scrumban) * 100) : 85,
      scaling: domainTotals.scaling ? Math.round((domainScores.scaling / domainTotals.scaling) * 100) : 75,
      'product-strategy': domainTotals['product-strategy'] ? Math.round((domainScores['product-strategy'] / domainTotals['product-strategy']) * 100) : 88
    };

    const overallPct = Math.round(
      Object.values(finalDomainScores).reduce((a, b) => a + b, 0) / 6
    );

    const passedDomains = Object.entries(finalDomainScores)
      .filter(([_, score]) => score >= 75)
      .map(([dom, _]) => dom);

    const growthAreas = Object.entries(finalDomainScores)
      .filter(([_, score]) => score < 75)
      .map(([dom, _]) => dom);

    const result: AssessmentResult = {
      date: new Date().toLocaleDateString(),
      domainScores: finalDomainScores,
      overallScore: overallPct,
      passedDomains,
      growthAreas
    };

    submitAssessmentResult(result);
    setLatestResult(result);
    setIsTestCompleted(true);

    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // Confetti fallback
    }
  };

  const restartAssessment = () => {
    setUserAnswers({});
    setShowExplanation({});
    setCurrentQuestionIndex(0);
    setIsTestCompleted(false);
    setLatestResult(null);
  };

  const domainLabels: Record<FrameworkDomain, { name: string; color: string; desc: string }> = {
    scrum: { name: 'Scrum Framework', color: 'text-cyan-400', desc: 'Events, Artifacts, Roles & Empiricism' },
    agile: { name: 'Agile Principles', color: 'text-emerald-400', desc: 'Agile Manifesto Values & Mindset' },
    kanban: { name: 'Kanban & Flow', color: 'text-purple-400', desc: 'WIP Limits, Bottlenecks & Lead/Cycle Time' },
    scrumban: { name: 'Scrumban Hybrid', color: 'text-amber-400', desc: 'Pull Systems, On-demand Replenishment' },
    scaling: { name: 'Scaling Agile', color: 'text-pink-400', desc: 'SAFe 6.0, LeSS, Nexus & PI Planning' },
    'product-strategy': { name: 'Product Strategy & PM', color: 'text-indigo-400', desc: 'Vision, Roadmapping, OKRs & Growth' }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-950">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/40">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Agile & Product Self-Assessment Engine</h2>
              <p className="text-xs text-slate-400 mt-1">
                Evaluate knowledge across Scrum, Agile Manifesto, Kanban, Scrumban, Scaling Frameworks & Product Strategy
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 text-xs rounded-full bg-slate-900 text-amber-400 border border-amber-500/30 font-semibold">
              6 Core Domains Included
            </span>
          </div>
        </div>
      </div>

      {/* Domain Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => { setSelectedDomainFilter('all'); restartAssessment(); }}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold shrink-0 transition-all ${
            selectedDomainFilter === 'all'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800'
          }`}
        >
          All 6 Framework Domains
        </button>
        {(['scrum', 'agile', 'kanban', 'scrumban', 'scaling', 'product-strategy'] as FrameworkDomain[]).map(dom => (
          <button
            key={dom}
            onClick={() => { setSelectedDomainFilter(dom); restartAssessment(); }}
            className={`px-3 py-2 rounded-xl text-xs font-semibold shrink-0 transition-all ${
              selectedDomainFilter === dom
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800'
            }`}
          >
            {domainLabels[dom].name}
          </button>
        ))}
      </div>

      {/* Main Assessment Container */}
      {!isTestCompleted ? (
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-6">
          {/* Header Progress */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className={`font-bold ${domainLabels[currentQ.domain]?.color || 'text-amber-400'}`}>
                [{domainLabels[currentQ.domain]?.name || currentQ.domain}]
              </span>
              <span className="text-slate-400">Question {currentQuestionIndex + 1} of {filteredQuestions.length}</span>
            </div>
            <div className="w-36 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-cyan-500 transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / filteredQuestions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Scenario Context Box */}
          <div className="p-4 bg-slate-900/90 rounded-xl border border-slate-800 space-y-2">
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <BrainCircuit className="w-3.5 h-3.5" />
              Real-World Scenario Challenge
            </div>
            <p className="text-xs text-slate-300 italic">{currentQ.scenario}</p>
          </div>

          {/* Question Text */}
          <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
            {currentQ.question}
          </h3>

          {/* Options List */}
          <div className="space-y-3">
            {currentQ.options.map((optionText, idx) => {
              const isSelected = userAnswers[currentQ.id] === idx;
              const isCorrect = idx === currentQ.correctIndex;
              const hasAnswered = userAnswers[currentQ.id] !== undefined;

              let btnStyle = 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800/80 hover:border-slate-700';

              if (hasAnswered) {
                if (isCorrect) {
                  btnStyle = 'bg-emerald-500/20 border-emerald-500/60 text-emerald-200 shadow-md shadow-emerald-500/10';
                } else if (isSelected && !isCorrect) {
                  btnStyle = 'bg-rose-500/20 border-rose-500/60 text-rose-200';
                } else {
                  btnStyle = 'bg-slate-900/40 border-slate-800/50 text-slate-500 opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  disabled={hasAnswered}
                  onClick={() => handleOptionSelect(currentQ.id, idx)}
                  className={`w-full flex items-start gap-3 p-4 rounded-xl border text-left text-xs transition-all ${btnStyle}`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 ${
                    hasAnswered && isCorrect ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1">{optionText}</span>
                  {hasAnswered && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                  {hasAnswered && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-400 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Explanation Box */}
          {showExplanation[currentQ.id] && (
            <div className="p-4 bg-cyan-950/30 rounded-xl border border-cyan-500/40 text-xs space-y-1.5 animate-fadeIn">
              <div className="font-bold text-cyan-300 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                Agile & Product Best Practice Explanation
              </div>
              <p className="text-slate-300 leading-relaxed">{currentQ.explanation}</p>
            </div>
          )}

          {/* Next Button */}
          {userAnswers[currentQ.id] !== undefined && (
            <div className="flex justify-end pt-2">
              <button
                onClick={handleNextQuestion}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all"
              >
                <span>{currentQuestionIndex < filteredQuestions.length - 1 ? 'Next Scenario' : 'View Assessment Scorecard'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Completed Scorecard & Radar View */
        <div className="glass-card p-6 rounded-2xl border border-amber-500/40 space-y-6 animate-fadeIn">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider">ASSESSMENT COMPLETED</span>
              <h3 className="text-2xl font-bold text-white mt-1">Your Agile & Product Mastery Profile</h3>
              <p className="text-xs text-slate-400">Scorecard registered for role: <span className="text-white capitalize">{activeRole}</span></p>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-center p-3 bg-slate-900 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Overall Mastery</span>
                <span className="text-2xl font-bold text-amber-400">{latestResult?.overallScore}%</span>
              </div>
              <button
                onClick={restartAssessment}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all"
              >
                <RotateCcw className="w-4 h-4 text-amber-400" />
                <span>Retake Assessment</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Domain Radar Chart */}
            <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800 space-y-2">
              <h4 className="text-xs font-bold text-white text-center">6-Domain Knowledge Distribution</h4>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={
                    Object.entries(latestResult?.domainScores || {}).map(([key, val]) => ({
                      domain: domainLabels[key as FrameworkDomain]?.name || key,
                      score: val,
                      fullMark: 100
                    }))
                  }>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="domain" stroke="#94a3b8" tick={{ fill: '#cbd5e1', fontSize: 9 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" />
                    <Radar name="Domain Scores" dataKey="score" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.4} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Scorecard Table & Recommendations */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-white">Domain Breakdown</h4>
              <div className="space-y-2">
                {Object.entries(latestResult?.domainScores || {}).map(([key, score]) => {
                  const domKey = key as FrameworkDomain;
                  const label = domainLabels[domKey];
                  return (
                    <div key={key} className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-semibold text-white block">{label?.name || key}</span>
                        <span className="text-[10px] text-slate-400">{label?.desc || ''}</span>
                      </div>
                      <div className="text-right">
                        <span className={`font-bold ${score >= 75 ? 'text-emerald-400' : 'text-amber-400'}`}>
                          {score}%
                        </span>
                        <span className="text-[10px] text-slate-500 block">
                          {score >= 75 ? 'Passed' : 'Needs Review'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
