import React, { useState } from 'react';
import {
  REPEATED_PYQS,
  SUBJECT_INTELLIGENCE,
  LOCAL_VAULT_FILES,
  PyqQuestion,
  LocalVaultFile
} from '../data/notebookLmPyqData';
import {
  Sparkles,
  Flame,
  Search,
  BookOpen,
  Folder,
  FileText,
  Copy,
  Check,
  TrendingUp,
  Award,
  Zap,
  Volume2,
  Filter,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  FolderOpen,
  ArrowRight,
  ExternalLink
} from 'lucide-react';

export const NotebookLmVaultView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'repeated' | 'briefing' | 'vault' | 'aiSimulator'>('repeated');
  
  // Repeated PYQ tab filters
  const [selectedSemester, setSelectedSemester] = useState<number>(0); // 0 = All
  const [selectedSubject, setSelectedSubject] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedExamType, setSelectedExamType] = useState<string>('ALL');

  // Briefing tab selection
  const [briefingSubject, setBriefingSubject] = useState<string>('PH10005');

  // Local Vault filters
  const [vaultCategory, setVaultCategory] = useState<string>('ALL');
  const [vaultSearch, setVaultSearch] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // AI Simulator query state
  const [simQuery, setSimQuery] = useState<string>('');
  const [simResult, setSimResult] = useState<PyqQuestion[] | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filter repeated questions
  const filteredPyqs = REPEATED_PYQS.filter(pyq => {
    if (selectedSemester !== 0 && pyq.semester !== selectedSemester) return false;
    if (selectedSubject !== 'ALL' && pyq.subjectCode !== selectedSubject) return false;
    if (selectedExamType !== 'ALL' && pyq.examType !== selectedExamType && pyq.examType !== 'Both') return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return (
        pyq.questionText.toLowerCase().includes(q) ||
        pyq.chapterTitle.toLowerCase().includes(q) ||
        pyq.subjectName.toLowerCase().includes(q) ||
        pyq.solutionOutline.toLowerCase().includes(q)
      );
    }
    return true;
  });

  // Filter vault files
  const filteredVaultFiles = LOCAL_VAULT_FILES.filter(file => {
    if (vaultCategory !== 'ALL' && file.category !== vaultCategory) return false;
    if (vaultSearch.trim() !== '') {
      const q = vaultSearch.toLowerCase();
      return (
        file.fileName.toLowerCase().includes(q) ||
        file.subjectFolder.toLowerCase().includes(q) ||
        file.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleSimSearch = () => {
    if (!simQuery.trim()) {
      setSimResult(null);
      return;
    }
    const q = simQuery.toLowerCase();
    const matches = REPEATED_PYQS.filter(
      p =>
        p.questionText.toLowerCase().includes(q) ||
        p.chapterTitle.toLowerCase().includes(q) ||
        p.solutionOutline.toLowerCase().includes(q) ||
        p.notebookLmInsight.toLowerCase().includes(q)
    );
    setSimResult(matches);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-700 to-indigo-900 p-6 sm:p-8 text-white shadow-2xl">
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold text-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>NotebookLM AI Powered • KIIT Semester 1 & 2 PYQ Vault</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            PYQ & Notes Intelligence Engine
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
            Derived directly from your local <code className="bg-black/30 px-2 py-0.5 rounded font-mono text-emerald-300">D:\Documents\kiit</code> files & 10+ years of KIIT exam papers. Uncover high-yield repeated questions, exam frequency patterns, and formula cheat sheets.
          </p>
        </div>

        {/* Floating Quick Stats */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10 text-xs">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
            <p className="text-emerald-200 font-semibold">Analyzed PYQs</p>
            <p className="text-xl font-black text-white">60+ Papers</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
            <p className="text-emerald-200 font-semibold">Years Covered</p>
            <p className="text-xl font-black text-white">2014 – 2024</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
            <p className="text-emerald-200 font-semibold">Must-Know Questions</p>
            <p className="text-xl font-black text-amber-300">5x+ Repeated</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
            <p className="text-emerald-200 font-semibold">Local Notes</p>
            <p className="text-xl font-black text-emerald-300">D:\Documents\kiit</p>
          </div>
        </div>
      </div>

      {/* K-PREP EXTERNAL RESOURCE PORTAL CARD */}
      <a
        href="https://www.kprep.in/userboard"
        target="_blank"
        rel="noopener noreferrer"
        className="p-5 rounded-3xl bg-gradient-to-r from-purple-900/60 via-indigo-900/60 to-slate-900 border border-purple-500/30 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4 group hover:border-purple-400 transition-all"
      >
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-purple-500/20 text-purple-300 border border-purple-500/30 shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-black uppercase text-purple-300 tracking-wider">External Official Resource</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">kprep.in/userboard</span>
            </div>
            <h3 className="text-base font-extrabold text-white mt-0.5 flex items-center gap-1.5">
              <span>Access K-Prep Notes, PYQ Solutions & Smart Tools</span>
              <ExternalLink className="w-4 h-4 text-purple-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
            </h3>
            <p className="text-xs text-purple-200/80">Complement your AI NotebookLM vault with official KIIT notes, faculty contacts, and PYQ solutions.</p>
          </div>
        </div>
        <div className="shrink-0 flex items-center space-x-2 bg-purple-500/20 px-4 py-2 rounded-2xl border border-purple-500/30 text-xs font-bold text-purple-200">
          <span>Open K-Prep Portal</span>
          <ArrowRight className="w-4 h-4 text-purple-300" />
        </div>
      </a>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('repeated')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
            activeTab === 'repeated'
              ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'
          }`}
        >
          <Flame className="w-4 h-4 text-amber-400" />
          <span>🔥 Repeated PYQ Matrix</span>
        </button>

        <button
          onClick={() => setActiveTab('briefing')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
            activeTab === 'briefing'
              ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'
          }`}
        >
          <Volume2 className="w-4 h-4 text-sky-400" />
          <span>🎧 NotebookLM AI Briefing</span>
        </button>

        <button
          onClick={() => setActiveTab('vault')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
            activeTab === 'vault'
              ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'
          }`}
        >
          <FolderOpen className="w-4 h-4 text-indigo-400" />
          <span>📂 Local Directory Vault</span>
        </button>

        <button
          onClick={() => setActiveTab('aiSimulator')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
            activeTab === 'aiSimulator'
              ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'
          }`}
        >
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span>💬 Ask NotebookLM AI</span>
        </button>
      </div>

      {/* TAB 1: REPEATED PYQ MATRIX */}
      {activeTab === 'repeated' && (
        <div className="space-y-4">
          {/* Controls & Filter Bar */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
              {/* Search input */}
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search questions, topics..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border-none text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              {/* Semester Filter */}
              <div className="flex items-center space-x-2 overflow-x-auto w-full sm:w-auto">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center">
                  <Filter className="w-3.5 h-3.5 mr-1" /> Sem:
                </span>
                {[0, 1, 2].map(sem => (
                  <button
                    key={sem}
                    onClick={() => setSelectedSemester(sem)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all ${
                      selectedSemester === sem
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {sem === 0 ? 'All Sem' : `Sem ${sem}`}
                  </button>
                ))}
              </div>

              {/* Subject Filter */}
              <select
                value={selectedSubject}
                onChange={e => setSelectedSubject(e.target.value)}
                className="w-full sm:w-48 text-xs bg-slate-100 dark:bg-slate-800 border-none text-slate-900 dark:text-slate-100 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-500 font-bold"
              >
                <option value="ALL">All Subjects</option>
                <option value="PH10005">Physics (PH10005)</option>
                <option value="EE10002">Basic Electrical (EE10002)</option>
                <option value="EC10001">Basic Electronics (EC10001)</option>
                <option value="MA11009">Calculus & ODE (MA11009)</option>
                <option value="CH10015">Chemistry (CH10015)</option>
              </select>
            </div>
          </div>

          {/* Question List Grid */}
          <div className="grid grid-cols-1 gap-4">
            {filteredPyqs.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl text-center text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800">
                <AlertCircle className="w-8 h-8 mx-auto mb-2 text-amber-500" />
                <p className="font-bold">No repeated questions found matching your filter criteria.</p>
              </div>
            ) : (
              filteredPyqs.map(pyq => (
                <div
                  key={pyq.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm hover:shadow-md transition-shadow space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div className="flex items-center space-x-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-extrabold text-[11px]">
                        {pyq.subjectCode} • {pyq.subjectName}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold text-[11px]">
                        {pyq.module}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 font-extrabold text-[11px] flex items-center">
                        <Flame className="w-3 h-3 mr-1 text-amber-500" />
                        {pyq.importanceTag}
                      </span>
                    </div>

                    <div className="flex items-center space-x-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                      <span>Repeated {pyq.frequencyCount} Times</span>
                      <span>•</span>
                      <span className="text-emerald-600 dark:text-emerald-400">{pyq.marks} Marks</span>
                    </div>
                  </div>

                  {/* Question Text */}
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                      {pyq.questionText}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                      Appeared in KIIT Exams: {pyq.yearsAppeared.join(', ')} ({pyq.examType})
                    </p>
                  </div>

                  {/* Solution Outline */}
                  <div className="bg-slate-50 dark:bg-slate-950/60 p-4 rounded-xl space-y-2 border border-slate-200/60 dark:border-slate-800/60 text-xs">
                    <p className="font-extrabold text-slate-900 dark:text-slate-100 flex items-center">
                      <CheckCircle2 className="w-4 h-4 mr-1 text-emerald-500" />
                      Step-by-Step Exam Solution Outline:
                    </p>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-mono">
                      {pyq.solutionOutline}
                    </p>

                    {pyq.keyFormulas && pyq.keyFormulas.length > 0 && (
                      <div className="pt-2 flex flex-wrap gap-2">
                        <span className="font-bold text-slate-500">Key Formulas:</span>
                        {pyq.keyFormulas.map((f, i) => (
                          <code key={i} className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 rounded text-[11px] font-bold">
                            {f}
                          </code>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* NotebookLM AI Insight */}
                  <div className="bg-gradient-to-r from-indigo-500/10 to-purple-500/10 p-3.5 rounded-xl border border-indigo-500/20 text-xs flex items-start space-x-2">
                    <Sparkles className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-extrabold text-indigo-700 dark:text-indigo-300">NotebookLM AI Strategy Note: </span>
                      <span className="text-slate-700 dark:text-slate-300 font-medium">{pyq.notebookLmInsight}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 2: NOTEBOOKLM AI BRIEFING & FORMULA SHEETS */}
      {activeTab === 'briefing' && (
        <div className="space-y-6">
          {/* Subject Switcher */}
          <div className="flex overflow-x-auto gap-2 pb-2">
            {Object.keys(SUBJECT_INTELLIGENCE).map(code => {
              const sub = SUBJECT_INTELLIGENCE[code];
              const isSel = briefingSubject === code;
              return (
                <button
                  key={code}
                  onClick={() => setBriefingSubject(code)}
                  className={`px-4 py-3 rounded-2xl text-left border transition-all flex-shrink-0 w-60 ${
                    isSel
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md font-black'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <p className="text-xs font-black">{sub.subjectCode}</p>
                  <p className="text-sm font-bold truncate">{sub.subjectName}</p>
                  <p className="text-[10px] opacity-80">{sub.totalPyqAnalyzed} PYQs Analyzed ({sub.yearRange})</p>
                </button>
              );
            })}
          </div>

          {SUBJECT_INTELLIGENCE[briefingSubject] && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column: Audio Overview Script */}
              <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                <div className="flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <Volume2 className="w-5 h-5 text-sky-400" />
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    NotebookLM AI Audio Overview Transcript
                  </h3>
                </div>

                <div className="bg-sky-50 dark:bg-sky-950/40 p-4 rounded-xl border border-sky-200 dark:border-sky-800 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-sans space-y-3">
                  <p className="font-semibold italic text-sky-700 dark:text-sky-300">
                    "Deep Dive Analysis for KIIT B.Tech Semester {SUBJECT_INTELLIGENCE[briefingSubject].semester} Examination"
                  </p>
                  <p>{SUBJECT_INTELLIGENCE[briefingSubject].notebookLmOverviewScript}</p>
                </div>

                {/* Exam Breakdown Charts */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-black text-slate-500 uppercase tracking-wider">Exam Weightage Breakdown</h4>
                  <div className="grid grid-cols-3 gap-3 text-center text-xs">
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-950/60 rounded-xl border border-emerald-200 dark:border-emerald-800">
                      <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                        {SUBJECT_INTELLIGENCE[briefingSubject].examWeightage.derivationsPercent}%
                      </p>
                      <p className="font-bold text-slate-600 dark:text-slate-300">Derivations</p>
                    </div>
                    <div className="p-3 bg-blue-50 dark:bg-blue-950/60 rounded-xl border border-blue-200 dark:border-blue-800">
                      <p className="text-lg font-black text-blue-600 dark:text-blue-400">
                        {SUBJECT_INTELLIGENCE[briefingSubject].examWeightage.numericalsPercent}%
                      </p>
                      <p className="font-bold text-slate-600 dark:text-slate-300">Numericals</p>
                    </div>
                    <div className="p-3 bg-purple-50 dark:bg-purple-950/60 rounded-xl border border-purple-200 dark:border-purple-800">
                      <p className="text-lg font-black text-purple-600 dark:text-purple-400">
                        {SUBJECT_INTELLIGENCE[briefingSubject].examWeightage.theoryPercent}%
                      </p>
                      <p className="font-bold text-slate-600 dark:text-slate-300">Theory</p>
                    </div>
                  </div>
                </div>

                {/* Top High Yield Modules */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-black text-slate-500 uppercase tracking-wider">Top High-Yield Modules</h4>
                  <div className="space-y-2">
                    {SUBJECT_INTELLIGENCE[briefingSubject].topHighYieldModules.map((m, idx) => (
                      <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700/60 flex items-start justify-between text-xs">
                        <div>
                          <p className="font-extrabold text-slate-900 dark:text-white">{m.moduleName}</p>
                          <p className="text-slate-600 dark:text-slate-400 mt-0.5">{m.description}</p>
                        </div>
                        <span className="px-2 py-1 bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-extrabold rounded-lg text-[11px] ml-2 flex-shrink-0">
                          {m.weightagePercent}% Weight
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Formulas Cheat Sheet */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                <div className="flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <Zap className="w-5 h-5 text-amber-400" />
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Key Formula Cheat Sheet
                  </h3>
                </div>

                <div className="space-y-3">
                  {SUBJECT_INTELLIGENCE[briefingSubject].keyFormulasList.map((f, i) => (
                    <div key={i} className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
                      <p className="text-xs font-extrabold text-slate-800 dark:text-slate-200">{f.title}</p>
                      <code className="block p-2 bg-emerald-950 text-emerald-300 rounded font-mono text-xs font-bold text-center">
                        {f.formula}
                      </code>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 text-right italic">{f.context}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: LOCAL DIRECTORY VAULT */}
      {activeTab === 'vault' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search files in D:\Documents\kiit..."
                  value={vaultSearch}
                  onChange={e => setVaultSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border-none text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center space-x-2 w-full sm:w-auto">
                <button
                  onClick={() => setVaultCategory('ALL')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all ${
                    vaultCategory === 'ALL'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  All Files
                </button>
                <button
                  onClick={() => setVaultCategory('Notes')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all ${
                    vaultCategory === 'Notes'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Notes
                </button>
                <button
                  onClick={() => setVaultCategory('PYQ')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all ${
                    vaultCategory === 'PYQ'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  PYQs
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredVaultFiles.map(file => (
              <div
                key={file.id}
                className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-extrabold text-[10px]">
                      {file.category} • Sem {file.semester} • {file.subjectFolder}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{file.sizeFormatted}</span>
                  </div>

                  <div className="flex items-start space-x-2">
                    <FileText className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-extrabold text-slate-900 dark:text-white break-all">
                        {file.fileName}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{file.description}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <code className="text-[10px] text-slate-400 font-mono truncate max-w-[240px]">
                    {file.fullPath}
                  </code>
                  <button
                    onClick={() => copyToClipboard(file.fullPath, file.id)}
                    className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold transition-all"
                  >
                    {copiedId === file.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-emerald-500">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Path</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: ASK NOTEBOOKLM AI SIMULATOR */}
      {activeTab === 'aiSimulator' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center">
              <Sparkles className="w-5 h-5 mr-2 text-purple-400" />
              NotebookLM AI Question & Pattern Query
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Type any topic or concept (e.g., <code className="text-emerald-500 font-mono">Wedge film</code>, <code className="text-emerald-500 font-mono">Thevenin</code>, <code className="text-emerald-500 font-mono">Schrodinger</code>, <code className="text-emerald-500 font-mono">BJT</code>, <code className="text-emerald-500 font-mono">Variation of parameters</code>) to inspect exam frequency and step-by-step guidance.
            </p>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. Thevenin theorem, Quantum 1D box, OPAMP gain..."
              value={simQuery}
              onChange={e => setSimQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSimSearch()}
              className="flex-1 px-4 py-2.5 text-sm bg-slate-100 dark:bg-slate-800 rounded-xl border-none text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              onClick={handleSimSearch}
              className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-sm rounded-xl transition-all shadow-md flex items-center"
            >
              <Search className="w-4 h-4 mr-1.5" />
              Query AI
            </button>
          </div>

          {/* Quick Pill Suggestions */}
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="text-slate-400 font-bold self-center">Try asking:</span>
            {['Thevenin Theorem', 'Quantum Well', 'Wedge Thin Film', 'BJT CE', 'Laplace IVP'].map(kw => (
              <button
                key={kw}
                onClick={() => {
                  setSimQuery(kw);
                  const matches = REPEATED_PYQS.filter(
                    p =>
                      p.questionText.toLowerCase().includes(kw.toLowerCase()) ||
                      p.chapterTitle.toLowerCase().includes(kw.toLowerCase())
                  );
                  setSimResult(matches);
                }}
                className="px-3 py-1 bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 rounded-lg font-extrabold border border-purple-200 dark:border-purple-800 hover:scale-105 transition-transform"
              >
                {kw}
              </button>
            ))}
          </div>

          {/* Query Results */}
          {simResult && (
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Found {simResult.length} PYQ Exam Patterns for "{simQuery}"
              </h4>

              {simResult.length === 0 ? (
                <p className="text-xs text-slate-500 italic">No direct match found in database for this query.</p>
              ) : (
                simResult.map(res => (
                  <div key={res.id} className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-extrabold text-purple-600 dark:text-purple-400">{res.subjectCode} • {res.chapterTitle}</span>
                      <span className="font-bold text-amber-500">Repeated {res.frequencyCount}x</span>
                    </div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{res.questionText}</p>
                    <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-950/40 p-2 rounded">
                      Solution Step: {res.solutionOutline}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
