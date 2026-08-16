import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  DIAGNOSTIC_QUESTIONS,
  NCERT_FILTER_MATRIX,
  KREYSZIG_EXERCISE_GUIDE,
  MATHS_MASTERCLASS_LECTURES,
  MathLecture
} from '../data/mathsMasterclass';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  ExternalLink,
  Flame,
  Award,
  Search,
  Sparkles,
  Youtube,
  ChevronDown,
  ChevronUp,
  FileText,
  Zap,
  Target,
  GraduationCap,
  HelpCircle,
  Layers,
  Calendar,
  CheckSquare,
  Compass,
  ArrowRight
} from 'lucide-react';

export const MathsMasterclassView: React.FC = () => {
  const { checkedFoundationZero, toggleFoundationZeroTopic } = useApp();
  const [activeTab, setActiveTab] = useState<'roadmap' | 'quiz' | 'kreyszig' | 'ncert' | 'schedule'>('roadmap');

  // Filters for Roadmap
  const [selectedStage, setSelectedStage] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedLectureId, setExpandedLectureId] = useState<string | null>(null);

  // Diagnostic Quiz State
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  // Kreyszig Exercise Tracker State
  const [checkedExercises, setCheckedExercises] = useState<Record<string, boolean>>({});

  const toggleExerciseCheck = (id: string) => {
    setCheckedExercises(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelectAnswer = (questionId: number, optionIndex: number) => {
    if (quizSubmitted) return;
    setQuizAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const calculateQuizScore = () => {
    let score = 0;
    DIAGNOSTIC_QUESTIONS.forEach(q => {
      if (quizAnswers[q.id] === q.correctAnswerIndex) {
        score += 1;
      }
    });
    return score;
  };

  const getPlacementRecommendation = (score: number) => {
    if (score <= 5) {
      return {
        level: 'Below Level 2: Arithmetic & Algebra Rescue',
        path: 'Version A: Foundation Rescue (16-Week Plan)',
        desc: 'Start immediately at Phase 1 (Pre-Algebra & Arithmetic). Focus 3 weeks on mastering signed numbers, fraction arithmetic, and quadratic factoring before starting Calculus.'
      };
    } else if (score <= 10) {
      return {
        level: 'Level 2/3: Pre-Calculus & Functions',
        path: 'Version A: Standard Pace (12-Week Plan)',
        desc: 'Begin at Phase 3 (Functions & Logarithms) and Phase 4 (Trigonometry). Build strong pre-calculus roots before tackling Multivariable Calculus.'
      };
    } else if (score <= 15) {
      return {
        level: 'Level 4/5: Calculus & Integration Launchpad',
        path: 'Version B: Fast Track (8-Week Plan)',
        desc: 'You have solid algebraic mechanics. Jump straight to Phase 6 (Single-Variable & Multivariable Calculus) and focus heavily on Kreyszig exercises.'
      };
    } else {
      return {
        level: 'Level 6/7: Direct B.Tech Engineering Mathematics',
        path: 'Version B: Direct KIIT Coursework & PYQ Focus',
        desc: 'Excellent foundation! Focus directly on Phase 9 (ODEs), Phase 10-11 (Linear Algebra & Eigenvalues), Phase 12 (Fourier), and solving past 5-year KIIT PYQs.'
      };
    }
  };

  const filteredLectures = MATHS_MASTERCLASS_LECTURES.filter(lecture => {
    const matchesStage = selectedStage === 'All' || lecture.levelCategory.includes(selectedStage);
    const matchesSearch =
      lecture.lectureTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lecture.chapterTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lecture.keyFormulas.some(f => f.toLowerCase().includes(searchQuery.toLowerCase())) ||
      lecture.pyqSample.question.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStage && matchesSearch;
  });

  const totalLectures = MATHS_MASTERCLASS_LECTURES.length;
  const completedLectures = MATHS_MASTERCLASS_LECTURES.filter(l => checkedFoundationZero[`math_${l.id}`]).length;
  const progressPct = Math.round((completedLectures / totalLectures) * 100);

  const toggleExpand = (id: string) => {
    setExpandedLectureId(prev => (prev === id ? null : id));
  };

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-300">
      {/* HEADER BANNER */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 border border-indigo-500/20">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-800 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-indigo-500/20 px-3.5 py-1 rounded-full text-xs font-extrabold text-indigo-300 border border-indigo-500/40 shadow-xs">
              <Award className="w-4 h-4 text-indigo-400" />
              <span>KIIT B.Tech CSE-AIML • MA11009 & MA11011 Master Track</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              📐 KIIT Mathematics Master System (10 CGPA)
            </h1>
            <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
              Prescribed Textbooks: <strong className="text-amber-300">Advanced Engineering Mathematics</strong> by Erwin Kreyszig (10th Ed.) & <strong className="text-amber-300">Differential Calculus</strong> by Shanti Narayan. Complete zero-to-hero roadmap spanning school basics, diagnostic placement, Kreyszig problem sets & Fourier Analysis.
            </p>
          </div>

          <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3 shrink-0">
            <div className="flex items-center space-x-2 bg-indigo-900/60 px-4 py-2 rounded-2xl border border-indigo-700/50">
              <Flame className="w-5 h-5 text-amber-400 fill-amber-400 animate-pulse" />
              <span className="text-xs font-black text-amber-300">10 CGPA Target</span>
            </div>
            <span className="text-xs text-indigo-200 font-semibold bg-indigo-500/20 px-3 py-1 rounded-xl border border-indigo-500/30">
              12 Master Phases
            </span>
          </div>
        </div>

        {/* OVERALL PROGRESS */}
        <div className="space-y-2 pt-1">
          <div className="flex justify-between items-center text-xs font-bold">
            <span className="text-slate-300 flex items-center space-x-1.5">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Overall Mathematics Mastery Progress:</span>
            </span>
            <span className="text-emerald-400 font-black text-sm">{completedLectures} of {totalLectures} ({progressPct}%)</span>
          </div>
          <div className="w-full bg-slate-800 h-3.5 rounded-full overflow-hidden p-0.5 border border-slate-700">
            <div
              className="bg-gradient-to-r from-emerald-500 via-teal-400 to-indigo-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* NAVIGATION TABS */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
          <button
            onClick={() => setActiveTab('roadmap')}
            className={`inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all ${
              activeTab === 'roadmap'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>12-Phase Roadmap</span>
          </button>

          <button
            onClick={() => setActiveTab('quiz')}
            className={`inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all ${
              activeTab === 'quiz'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>7-Level Diagnostic Quiz</span>
          </button>

          <button
            onClick={() => setActiveTab('kreyszig')}
            className={`inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all ${
              activeTab === 'kreyszig'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Kreyszig Exercise Guide</span>
          </button>

          <button
            onClick={() => setActiveTab('ncert')}
            className={`inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all ${
              activeTab === 'ncert'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>NCERT Class 6-12 Matrix</span>
          </button>

          <button
            onClick={() => setActiveTab('schedule')}
            className={`inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all ${
              activeTab === 'schedule'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>90-Day Execution Plan</span>
          </button>
        </div>
      </div>

      {/* TAB 1: 12-PHASE ROADMAP */}
      {activeTab === 'roadmap' && (
        <div className="space-y-6">
          {/* SEARCH & FILTERS */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center space-x-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
              {['All', 'Stage 1', 'Stage 2', 'Stage 3'].map(stage => (
                <button
                  key={stage}
                  onClick={() => setSelectedStage(stage)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    selectedStage === stage
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {stage === 'All' ? 'All Stages' : stage}
                </button>
              ))}
            </div>

            <div className="relative shrink-0 sm:w-72">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search formulas, PYQs, topics..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border-none text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
          </div>

          {/* LECTURES LIST */}
          <div className="space-y-4">
            {filteredLectures.map(lecture => {
              const isDone = !!checkedFoundationZero[`math_${lecture.id}`];
              const isExpanded = expandedLectureId === lecture.id;
              const ytUrl = lecture.ytPlaylistLink || `https://www.youtube.com/results?search_query=${encodeURIComponent(lecture.ytSearchQuery)}`;

              return (
                <div
                  key={lecture.id}
                  className={`bg-white dark:bg-slate-900 rounded-2xl border transition-all shadow-xs ${
                    isDone
                      ? 'border-emerald-500/30 bg-emerald-50/20 dark:bg-emerald-950/10'
                      : 'border-slate-200 dark:border-slate-800 hover:border-indigo-500/40'
                  }`}
                >
                  {/* CARD HEADER */}
                  <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start space-x-3.5">
                      <button
                        onClick={() => toggleFoundationZeroTopic(`math_${lecture.id}`)}
                        className="mt-0.5 shrink-0 transition-transform active:scale-95"
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-6 h-6 text-emerald-500 fill-emerald-500/10" />
                        ) : (
                          <Circle className="w-6 h-6 text-slate-300 dark:text-slate-600 hover:text-indigo-500" />
                        )}
                      </button>

                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                            {lecture.levelCategory}
                          </span>
                          <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                            {lecture.bookReference}
                          </span>
                          <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                            lecture.examImportance.includes('Extremely High') || lecture.examImportance.includes('Very High')
                              ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-800'
                              : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-800'
                          }`}>
                            🔥 {lecture.examImportance}
                          </span>
                          {lecture.oneShotDuration && (
                            <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                              ⏱️ {lecture.oneShotDuration}
                            </span>
                          )}
                        </div>

                        <h3 className={`text-base sm:text-lg font-black ${isDone ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}`}>
                          {lecture.lectureTitle}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                          Recommended Channel: <span className="text-indigo-600 dark:text-indigo-400 font-bold">{lecture.ytChannelRecommendation}</span>
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-2 shrink-0 self-end sm:self-center">
                      <a
                        href={ytUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-2xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition-all shadow-xs"
                      >
                        <Youtube className="w-4 h-4" />
                        <span>Watch Playlist</span>
                        <ExternalLink className="w-3 h-3 ml-0.5" />
                      </a>

                      <button
                        onClick={() => toggleExpand(lecture.id)}
                        className="p-2 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                      >
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  {/* EXPANDABLE DETAILS */}
                  {isExpanded && (
                    <div className="p-5 pt-0 border-t border-slate-100 dark:border-slate-800/60 mt-2 grid grid-cols-1 lg:grid-cols-2 gap-5 animate-in slide-in-from-top-2 duration-200">
                      {/* FORMULAS & ALGORITHM */}
                      <div className="space-y-4">
                        <div className="space-y-2 bg-indigo-50/50 dark:bg-indigo-950/20 p-4 rounded-xl border border-indigo-100 dark:border-indigo-900/40">
                          <h4 className="text-xs font-black text-indigo-900 dark:text-indigo-300 flex items-center space-x-1.5 uppercase tracking-wider">
                            <Zap className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                            <span>Master Formulas & Identities</span>
                          </h4>
                          <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300 font-mono font-medium">
                            {lecture.keyFormulas.map((f, i) => (
                              <li key={i} className="flex items-start space-x-2">
                                <span className="text-indigo-500 font-bold">•</span>
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-2 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                          <h4 className="text-xs font-black text-slate-900 dark:text-slate-200 flex items-center space-x-1.5 uppercase tracking-wider">
                            <Target className="w-3.5 h-3.5 text-amber-500" />
                            <span>Step-by-Step 10 CGPA Algorithm</span>
                          </h4>
                          <ol className="space-y-1 text-xs text-slate-600 dark:text-slate-300 font-medium">
                            {lecture.algorithmSteps.map((step, i) => (
                              <li key={i}>{step}</li>
                            ))}
                          </ol>
                        </div>
                      </div>

                      {/* KIIT BENCHMARK PYQ SAMPLE */}
                      <div className="bg-amber-50/60 dark:bg-amber-950/20 p-4 rounded-xl border border-amber-200/60 dark:border-amber-900/40 space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-black text-amber-900 dark:text-amber-300 flex items-center space-x-1.5 uppercase tracking-wider">
                            <FileText className="w-3.5 h-3.5 text-amber-600" />
                            <span>Benchmark KIIT End-Sem PYQ</span>
                          </h4>
                          <span className="text-[10px] font-black text-amber-800 dark:text-amber-400 bg-amber-200/50 dark:bg-amber-900/50 px-2 py-0.5 rounded-full">
                            7 Marks Standard
                          </span>
                        </div>

                        <div className="space-y-2">
                          <p className="text-xs font-bold text-slate-900 dark:text-slate-100 font-mono bg-white dark:bg-slate-900 p-3 rounded-lg border border-amber-200/40 dark:border-slate-800">
                            {lecture.pyqSample.question}
                          </p>
                          <div className="space-y-1">
                            <span className="text-[10px] font-extrabold uppercase text-slate-500 dark:text-slate-400">Solution Proof Outline:</span>
                            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-mono bg-amber-100/40 dark:bg-slate-800/80 p-2.5 rounded-lg">
                              {lecture.pyqSample.solutionOutline}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: DIAGNOSTIC QUIZ */}
      {activeTab === 'quiz' && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-sm">
          <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center space-x-2">
              <HelpCircle className="w-5 h-5 text-indigo-500" />
              <span>7-Level Mathematics Diagnostic Placement Test</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Answer all 19 non-calculator diagnostic questions to evaluate your current mathematical foundation and receive your custom placement path.
            </p>
          </div>

          {/* QUESTION LIST */}
          <div className="space-y-6">
            {DIAGNOSTIC_QUESTIONS.map((q, idx) => {
              const selectedOpt = quizAnswers[q.id];
              const isCorrect = selectedOpt === q.correctAnswerIndex;

              return (
                <div key={q.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-2.5 py-1 rounded-full border border-indigo-200 dark:border-indigo-800">
                      {q.levelTitle}
                    </span>
                    <span className="text-xs font-bold text-slate-400">Q{idx + 1} of {DIAGNOSTIC_QUESTIONS.length}</span>
                  </div>

                  <p className="text-sm font-bold text-slate-900 dark:text-white font-mono">
                    {q.question}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {q.options.map((opt, optIdx) => {
                      let btnClass = "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-500";

                      if (quizSubmitted) {
                        if (optIdx === q.correctAnswerIndex) {
                          btnClass = "bg-emerald-500 text-white border-emerald-600 font-bold";
                        } else if (selectedOpt === optIdx && !isCorrect) {
                          btnClass = "bg-rose-500 text-white border-rose-600 font-bold";
                        }
                      } else if (selectedOpt === optIdx) {
                        btnClass = "bg-indigo-600 text-white border-indigo-600 font-bold shadow-xs";
                      }

                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleSelectAnswer(q.id, optIdx)}
                          className={`p-3 rounded-xl border text-xs text-left transition-all ${btnClass}`}
                        >
                          <span className="font-mono font-bold mr-2">{String.fromCharCode(65 + optIdx)}.</span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && (
                    <div className="mt-2 p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-xs text-indigo-950 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-800">
                      <strong>Explanation:</strong> {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* SUBMIT BUTTON & SCORE RESULT */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            {!quizSubmitted ? (
              <button
                onClick={() => setQuizSubmitted(true)}
                disabled={Object.keys(quizAnswers).length < DIAGNOSTIC_QUESTIONS.length}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-indigo-600 text-white text-xs font-black hover:bg-indigo-700 transition-all shadow-md disabled:opacity-50"
              >
                Submit Diagnostic Assessment ({Object.keys(quizAnswers).length} / {DIAGNOSTIC_QUESTIONS.length} Answered)
              </button>
            ) : (
              <div className="w-full p-5 rounded-2xl bg-gradient-to-r from-indigo-900 to-slate-900 text-white space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-amber-400 uppercase tracking-wider">Placement Test Result</span>
                  <span className="text-lg font-black text-emerald-400">{calculateQuizScore()} / {DIAGNOSTIC_QUESTIONS.length} Score</span>
                </div>

                {(() => {
                  const rec = getPlacementRecommendation(calculateQuizScore());
                  return (
                    <div className="space-y-2 bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                      <h4 className="text-sm font-black text-indigo-300">{rec.level}</h4>
                      <p className="text-xs font-extrabold text-amber-300">Recommended Path: {rec.path}</p>
                      <p className="text-xs text-slate-300 leading-relaxed">{rec.desc}</p>
                    </div>
                  );
                })()}

                <button
                  onClick={() => {
                    setQuizSubmitted(false);
                    setQuizAnswers({});
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-bold text-slate-300 hover:bg-slate-700 transition-all"
                >
                  Retake Diagnostic Test
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: KREYSZIG EXERCISE GUIDE */}
      {activeTab === 'kreyszig' && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-sm">
          <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-indigo-500" />
              <span>Erwin Kreyszig (10th Ed.) Section & Exercise Guide</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              KIIT semester examinations strictly mirror the standard exercise problems from Kreyszig. Use this checklist to mark off solved problem sets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {KREYSZIG_EXERCISE_GUIDE.map(mod => {
              const isChecked = !!checkedExercises[mod.id];

              return (
                <div
                  key={mod.id}
                  className={`p-5 rounded-2xl border transition-all ${
                    isChecked
                      ? 'bg-emerald-50/20 border-emerald-500/40 dark:bg-emerald-950/10'
                      : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                        {mod.course} • {mod.textbook}
                      </span>
                      <h3 className="text-base font-black text-slate-900 dark:text-white">
                        {mod.moduleTitle}
                      </h3>
                      <p className="text-xs font-bold text-slate-500 dark:text-slate-400 font-mono">
                        {mod.chapterAndSections}
                      </p>
                    </div>

                    <button
                      onClick={() => toggleExerciseCheck(mod.id)}
                      className="shrink-0 text-slate-400 hover:text-emerald-500"
                    >
                      {isChecked ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-500 fill-emerald-500/10" />
                      ) : (
                        <Circle className="w-6 h-6 text-slate-300 dark:text-slate-600" />
                      )}
                    </button>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-700/60 space-y-2">
                    <div className="flex items-center space-x-1.5 text-xs font-black text-amber-700 dark:text-amber-400">
                      <CheckSquare className="w-4 h-4" />
                      <span>Must-Solve Exercises:</span>
                    </div>
                    <p className="text-xs font-bold font-mono bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200">
                      {mod.mustSolveExercises}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {mod.keyTopicsCovered.map((topic, i) => (
                        <span key={i} className="text-[10px] font-extrabold bg-slate-200/60 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: NCERT CLASS 6-12 MATRIX */}
      {activeTab === 'ncert' && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-sm">
          <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center space-x-2">
              <Layers className="w-5 h-5 text-indigo-500" />
              <span>NCERT Class 6–12 Granular Filter Matrix</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Do NOT read NCERT Class 6 to 12 sequentially! Use this granular matrix to focus exclusively on topics that feed into KIIT B.Tech Engineering Mathematics.
            </p>
          </div>

          <div className="space-y-4">
            {NCERT_FILTER_MATRIX.map(item => (
              <div key={item.classLevel} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center space-x-2">
                  <GraduationCap className="w-5 h-5 text-indigo-500" />
                  <span>{item.classLevel} NCERT Filtering</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  {/* MUST STUDY */}
                  <div className="bg-rose-50 dark:bg-rose-950/20 p-3 rounded-xl border border-rose-200 dark:border-rose-900/40 space-y-1.5">
                    <span className="font-black text-rose-700 dark:text-rose-300 flex items-center space-x-1 uppercase text-[10px]">
                      <span>🔴 Must Study (High Priority)</span>
                    </span>
                    <ul className="space-y-1 text-slate-700 dark:text-slate-300 font-medium">
                      {item.mustStudy.map((t, i) => (
                        <li key={i} className="flex items-center space-x-1.5">
                          <span className="text-rose-500 font-bold">•</span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* SKIM */}
                  <div className="bg-amber-50 dark:bg-amber-950/20 p-3 rounded-xl border border-amber-200 dark:border-amber-900/40 space-y-1.5">
                    <span className="font-black text-amber-700 dark:text-amber-300 flex items-center space-x-1 uppercase text-[10px]">
                      <span>🟡 Skim (Low Priority)</span>
                    </span>
                    <ul className="space-y-1 text-slate-700 dark:text-slate-300 font-medium">
                      {item.skim.map((t, i) => (
                        <li key={i} className="flex items-center space-x-1.5">
                          <span className="text-amber-500 font-bold">•</span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* SKIP */}
                  <div className="bg-emerald-50 dark:bg-emerald-950/20 p-3 rounded-xl border border-emerald-200 dark:border-emerald-900/40 space-y-1.5">
                    <span className="font-black text-emerald-700 dark:text-emerald-300 flex items-center space-x-1 uppercase text-[10px]">
                      <span>🟢 Skip Completely</span>
                    </span>
                    <ul className="space-y-1 text-slate-700 dark:text-slate-300 font-medium">
                      {item.skip.map((t, i) => (
                        <li key={i} className="flex items-center space-x-1.5">
                          <span className="text-emerald-500 font-bold">•</span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: 90-DAY EXECUTION SCHEDULE */}
      {activeTab === 'schedule' && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-sm">
          <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-indigo-500" />
              <span>90-Day Execution Schedule & Two-Version Pacing</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Assuming 2.5 to 3 Hours per Day of dedicated mathematical practice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* VERSION A */}
            <div className="p-5 rounded-2xl bg-indigo-50/40 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900/40 space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase text-indigo-700 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-900/60 px-2.5 py-1 rounded-full">
                  Version A: Foundation Rescue
                </span>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  For Absolute Zero Starting Point (~16 Weeks)
                </h3>
              </div>

              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
                <li className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-slate-800">
                  <strong className="text-indigo-600 dark:text-indigo-400">Weeks 1–3:</strong> Phases 1, 2, 3 (Pre-Algebra, Quadratics, Functions & Complex Numbers)
                </li>
                <li className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-slate-800">
                  <strong className="text-indigo-600 dark:text-indigo-400">Weeks 4–5:</strong> Phase 4 & 5 (Trigonometric Identities & 3Blue1Brown Visual Intuition)
                </li>
                <li className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-slate-800">
                  <strong className="text-indigo-600 dark:text-indigo-400">Weeks 6–9:</strong> Phases 6, 7, 8 (Calculus 1, Multivariable & Integration Techniques)
                </li>
                <li className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-slate-800">
                  <strong className="text-indigo-600 dark:text-indigo-400">Weeks 10–12:</strong> Phase 9 & 10 (ODEs, Laplace Transforms & Vector Spaces)
                </li>
                <li className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-slate-800">
                  <strong className="text-indigo-600 dark:text-indigo-400">Weeks 13–16:</strong> Phase 11, 12 & KIIT PYQ Practice (Eigenvalues, Fourier & Past Exam Papers)
                </li>
              </ul>
            </div>

            {/* VERSION B */}
            <div className="p-5 rounded-2xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 px-2.5 py-1 rounded-full">
                  Version B: Fast Track
                </span>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  For Students Passing Diagnostic Levels 1–3 (~8 Weeks)
                </h3>
              </div>

              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
                <li className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-emerald-100 dark:border-slate-800">
                  <strong className="text-emerald-600 dark:text-emerald-400">Week 1:</strong> Phase 4 & 5 (Trigonometry Identities & Visual Intuition Refresh)
                </li>
                <li className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-emerald-100 dark:border-slate-800">
                  <strong className="text-emerald-600 dark:text-emerald-400">Weeks 2–4:</strong> Phases 6–8 (Single & Multivariable Calculus + Integration)
                </li>
                <li className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-emerald-100 dark:border-slate-800">
                  <strong className="text-emerald-600 dark:text-emerald-400">Weeks 5–6:</strong> Phases 9 & 10 (ODEs, Laplace & Linear Systems)
                </li>
                <li className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-emerald-100 dark:border-slate-800">
                  <strong className="text-emerald-600 dark:text-emerald-400">Weeks 7–8:</strong> Phases 11–12 & KIIT PYQ Exam Focus (Eigen-Theory & Fourier Series)
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
