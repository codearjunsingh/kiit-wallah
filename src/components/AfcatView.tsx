import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  AFCAT_SYLLABUS,
  calculateAfcatAttempts,
  AFSB_INTERVIEW_STAGES,
  IAF_AIRCRAFT_KNOWLEDGE,
  getCandidateAgeDetail
} from '../data/afcat';
import { STUDENT_PROFILE } from '../data/profile';
import {
  Shield,
  Award,
  CheckSquare,
  Square,
  Clock,
  Target,
  BookOpen,
  Calendar,
  Zap,
  Star,
  Users,
  ChevronRight,
  Flame,
  Check,
  X,
  UserCheck,
  Plane,
  Radio,
  Cpu,
  Compass,
  AlertTriangle
} from 'lucide-react';

export const AfcatView: React.FC = () => {
  const { checkedAfcat, toggleAfcatTopic } = useApp();

  const [inputDob, setInputDob] = useState<string>(() => {
    return localStorage.getItem('afcat_dob') || '2006-11-27';
  });

  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>('all');

  const handleDobChange = (newDob: string) => {
    setInputDob(newDob);
    localStorage.setItem('afcat_dob', newDob);
  };

  const [questionsSolved, setQuestionsSolved] = useState<number>(() => {
    const saved = localStorage.getItem('afcat_questions_solved');
    return saved ? parseInt(saved, 10) : 0;
  });

  const incrementQuestions = () => {
    const next = questionsSolved + 5;
    setQuestionsSolved(next);
    localStorage.setItem('afcat_questions_solved', next.toString());
  };

  const resetQuestions = () => {
    setQuestionsSolved(0);
    localStorage.setItem('afcat_questions_solved', '0');
  };

  const calculatedAttempts = calculateAfcatAttempts(inputDob);
  const candidateAgeDetail = getCandidateAgeDetail(inputDob);

  const eligibleFlyingAttempts = calculatedAttempts.filter(a => a.flyingStatus === 'Eligible').length;
  const eligibleGdAttempts = calculatedAttempts.filter(a => a.groundDutyStatus === 'Eligible').length;

  let totalTopics = 0;
  let doneTopics = 0;
  AFCAT_SYLLABUS.forEach(paper => {
    paper.topics.forEach(t => {
      totalTopics++;
      if (checkedAfcat[t.id]) doneTopics++;
    });
  });

  const overallPct = totalTopics > 0 ? Math.round((doneTopics / totalTopics) * 100) : 0;

  // Dynamic AFCAT II 2029 Countdown (Approx Aug 26, 2029)
  const today = new Date();
  const afcatDate = new Date(2029, 7, 26);
  const daysToAfcat = Math.max(0, Math.ceil((afcatDate.getTime() - today.getTime()) / (1000 * 3600 * 24)));

  return (
    <div className="space-y-6 pb-20">
      {/* Top Header Banner */}
      <div className="bg-gradient-to-r from-sky-950 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 bg-sky-500/30 backdrop-blur-md border border-sky-400/30 px-3 py-1 rounded-full text-xs font-semibold text-sky-200 mb-3">
              <Plane className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span>Indian Air Force • Air Force Common Admission Test (AFCAT)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              IAF AFCAT II 2029 Preparation Center ✈️
            </h1>
            <p className="text-sky-200 text-sm mt-1 max-w-xl font-medium">
              Candidate: <strong>{STUDENT_PROFILE.studentName}</strong> • Current Age: <strong className="text-amber-300">{candidateAgeDetail.currentAgeYearsMonths}</strong> ({candidateAgeDetail.dobFormatted})
            </p>
          </div>

          {/* Countdown & Attempt Badge */}
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 shrink-0">
            <div className="text-center px-2">
              <p className="text-[10px] text-sky-200 uppercase font-extrabold">Eligible AFCAT Attempts</p>
              <p className="text-lg sm:text-xl font-black text-amber-300">
                {eligibleFlyingAttempts} Flying / {eligibleGdAttempts} Ground Duty
              </p>
            </div>
            <div className="text-center border-l border-white/10 pl-4">
              <p className="text-[10px] text-sky-200 uppercase font-extrabold">Target Exam Countdown</p>
              <p className="text-2xl font-black text-white">{daysToAfcat} Days</p>
            </div>
          </div>
        </div>
      </div>

      {/* DYNAMIC IAF AFCAT AGE & ELIGIBILITY CALCULATOR WIDGET */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-sky-600 dark:text-sky-400" />
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                Dynamic IAF AFCAT Age & Eligibility Calculator
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Current Age: <strong className="text-sky-600 dark:text-sky-400">{candidateAgeDetail.currentAgeYearsMonths}</strong> ({candidateAgeDetail.currentAgeYearsDecimal} Yrs) • Born {candidateAgeDetail.dobFormatted}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <label className="text-xs font-bold text-slate-500 shrink-0">Date of Birth:</label>
            <input
              type="date"
              value={inputDob}
              onChange={e => handleDobChange(e.target.value)}
              className="p-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        {/* Rules Banner */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-sky-50/50 dark:bg-sky-950/20 p-4 rounded-2xl border border-sky-200 dark:border-sky-900/40 text-xs">
          <div>
            <h4 className="font-extrabold text-sky-900 dark:text-sky-200 flex items-center space-x-1.5 mb-1">
              <Plane className="w-4 h-4 text-sky-500" />
              <span>Flying Branch (20 to 24 Years)</span>
            </h4>
            <p className="text-slate-600 dark:text-slate-300">
              Upper age limit relaxable up to 26 years for candidates holding valid Commercial Pilot License (CPL) issued by DGCA.
            </p>
          </div>
          <div>
            <h4 className="font-extrabold text-sky-900 dark:text-sky-200 flex items-center space-x-1.5 mb-1">
              <Cpu className="w-4 h-4 text-indigo-500" />
              <span>Ground Duty (Technical & Non-Technical) (20 to 26 Years)</span>
            </h4>
            <p className="text-slate-600 dark:text-slate-300">
              B.Tech CSE-AIML candidates qualify for Technical Branch (Aeronautical Engineer Electronics) and Non-Tech Admin/Logistics/Education.
            </p>
          </div>
        </div>

        {/* Attempt Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {calculatedAttempts.map((att, i) => (
            <div
              key={i}
              className={`p-3.5 rounded-xl border text-xs space-y-2 transition-all ${
                att.isPrimaryTarget
                  ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-400 dark:border-sky-700 ring-2 ring-sky-500 shadow-sm'
                  : 'bg-slate-50/50 dark:bg-slate-800/30 border-slate-100 dark:border-slate-800'
              }`}
            >
              <div className="flex justify-between items-center font-bold">
                <span className="text-slate-900 dark:text-white text-sm">{att.exam}</span>
                <span className="text-[10px] text-slate-500 font-mono">{att.examDate}</span>
              </div>

              <div className="space-y-1 text-[11px]">
                <p className="text-slate-600 dark:text-slate-400 font-medium">
                  Age at Entry: <strong className="text-slate-900 dark:text-slate-100">{att.ageAtEntry}</strong>
                </p>
                <p className="text-[10px] text-slate-400">
                  Course: {att.courseCommencement}
                </p>

                {/* Branch Statuses */}
                <div className="space-y-1 pt-1.5 border-t border-slate-200/60 dark:border-slate-700/60">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-semibold text-[10px]">Flying (20-24):</span>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-black flex items-center gap-0.5 ${
                      att.flyingStatus === 'Eligible'
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                        : 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300'
                    }`}>
                      {att.flyingStatus === 'Eligible' ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                      <span>{att.flyingStatus === 'Eligible' ? 'Eligible' : att.flyingStatus.includes('Over') ? 'Overaged' : 'Underage'}</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-semibold text-[10px]">Ground Duty (20-26):</span>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-black flex items-center gap-0.5 ${
                      att.groundDutyStatus === 'Eligible'
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                        : 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300'
                    }`}>
                      {att.groundDutyStatus === 'Eligible' ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                      <span>{att.groundDutyStatus === 'Eligible' ? 'Eligible' : att.groundDutyStatus.includes('Over') ? 'Overaged' : 'Underage'}</span>
                    </span>
                  </div>
                </div>
              </div>

              {att.isPrimaryTarget && (
                <span className="block text-center mt-1 px-2 py-1 rounded bg-sky-600 text-white font-black text-[10px]">
                  🎯 PRIMARY TARGET EXAM
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* STATS & DAILY PRACTICE TRACKER */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Daily Practice Counter */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-sky-200 dark:border-sky-900/60 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
              AFCAT Question Logger
            </span>
            <Zap className="w-4 h-4 text-amber-500" />
          </div>
          <div className="my-3 flex items-baseline justify-between">
            <div>
              <div className="text-3xl font-black text-slate-900 dark:text-white">{questionsSolved}</div>
              <p className="text-xs text-slate-500 mt-0.5">MCQs Solved (AFCAT & EKT PYQs)</p>
            </div>
            <button
              onClick={incrementQuestions}
              className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs transition-transform active:scale-95 shadow-md shadow-sky-500/20"
            >
              +5 Solved
            </button>
          </div>
          <div className="flex justify-between items-center text-[11px] text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-2">
            <span>Goal: 20 MCQs/day</span>
            <button onClick={resetQuestions} className="hover:underline text-slate-500">Reset</button>
          </div>
        </div>

        {/* Real-time AFCAT Completion Progress */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">AFCAT Syllabus Completion</span>
            <Target className="w-4 h-4 text-sky-500" />
          </div>
          <div className="my-3">
            <div className="text-3xl font-black text-slate-900 dark:text-white">{overallPct}%</div>
            <p className="text-xs text-slate-500 mt-0.5">{doneTopics} of {totalTopics} AFCAT topics covered</p>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
            <div className="bg-sky-600 h-full rounded-full transition-all duration-300" style={{ width: `${overallPct}%` }} />
          </div>
        </div>

        {/* Written Exam Cutoff Target */}
        <div className="bg-gradient-to-br from-sky-600 to-indigo-700 text-white rounded-2xl p-5 shadow-md flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-sky-100 uppercase tracking-wider">AFCAT + EKT Cutoff Target</span>
            <Award className="w-4 h-4 text-white" />
          </div>
          <div className="my-2">
            <p className="text-2xl font-black">Target: 165+ / 300 Marks</p>
            <p className="text-xs text-sky-100 mt-1 leading-snug">
              Verbal Ability (60+) + Reasoning (60+) + Math (30+) + GA (30+) + EKT Tech CSE (60+/150) ensures merit list clearance!
            </p>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/20 text-white self-start">
            IAF Flying & Tech CSE Entry Strategy
          </span>
        </div>
      </div>

      {/* SYLLABUS CHECKLISTS */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-sky-600 dark:text-sky-400" />
            <span>IAF AFCAT Written & EKT Computer Science Syllabus Checklists</span>
          </h2>

          {/* Subject Filter Pills */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1">
            <button
              onClick={() => setSelectedSubjectFilter('all')}
              className={`px-3 py-1 rounded-xl text-xs font-extrabold shrink-0 transition-all ${
                selectedSubjectFilter === 'all'
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              All ({AFCAT_SYLLABUS.length})
            </button>
            {AFCAT_SYLLABUS.map(sub => (
              <button
                key={sub.id}
                onClick={() => setSelectedSubjectFilter(sub.id)}
                className={`px-2.5 py-1 rounded-xl text-xs font-extrabold shrink-0 transition-all ${
                  selectedSubjectFilter === sub.id
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {sub.name.split(':')[0]}
              </button>
            ))}
          </div>
        </div>

        {AFCAT_SYLLABUS.filter(s => selectedSubjectFilter === 'all' || selectedSubjectFilter === s.id).map(paper => {
          const paperDone = paper.topics.filter(t => checkedAfcat[t.id]).length;
          const paperTotal = paper.topics.length;
          const paperPct = paperTotal > 0 ? Math.round((paperDone / paperTotal) * 100) : 0;
          const isEkt = paper.id === 'afcat_ekt';

          return (
            <div
              key={paper.id}
              className={`bg-white dark:bg-slate-900 rounded-2xl border shadow-sm p-5 space-y-3 ${
                isEkt
                  ? 'border-indigo-300 dark:border-indigo-800/80 ring-1 ring-indigo-500/20'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-base font-black text-slate-900 dark:text-white">{paper.name}</h3>
                    <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded ${
                      isEkt
                        ? 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300'
                        : 'bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300'
                    }`}>
                      {paper.marks} Marks • {paper.duration}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{paper.questionCount} Questions</p>
                </div>

                <div className="flex items-center space-x-2 self-start sm:self-center">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{paperPct}% Done</span>
                  <div className="w-16 bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className={`${isEkt ? 'bg-indigo-500' : 'bg-sky-600'} h-full rounded-full transition-all duration-300`} style={{ width: `${paperPct}%` }} />
                  </div>
                </div>
              </div>

              {/* Topics List */}
              <div className="space-y-2 pt-1">
                {paper.topics.map(topic => {
                  const isChecked = !!checkedAfcat[topic.id];
                  return (
                    <div
                      key={topic.id}
                      onClick={() => toggleAfcatTopic(topic.id)}
                      className={`p-3 rounded-xl border text-xs font-medium cursor-pointer transition-all flex items-start space-x-3 ${
                        isChecked
                          ? 'bg-sky-50/60 dark:bg-sky-950/40 border-sky-200 dark:border-sky-900 text-slate-800 dark:text-slate-200'
                          : 'bg-slate-50/50 dark:bg-slate-800/30 border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                      }`}
                    >
                      <div className="mt-0.5 shrink-0 text-sky-600 dark:text-sky-400">
                        {isChecked ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4 text-slate-400" />}
                      </div>
                      <div>
                        <span className={isChecked ? 'line-through opacity-75 font-semibold' : 'font-semibold'}>
                          {topic.title}
                        </span>
                        <span className="text-[10px] text-slate-400 block mt-0.5 font-normal">{topic.category}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* AFSB INTERVIEW 5-DAY GUIDE, CPSS WARNING & OFFICER LIKE QUALITIES (OLQs) */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">5-Day AFSB Interview Procedure, CPSS Pilot Test & 15 OLQs Guide</h2>
          </div>
          <span className="text-xs font-bold text-slate-500">Air Force Selection Board</span>
        </div>

        {/* CPSS Warning Box */}
        <div className="p-4 rounded-xl bg-amber-50/60 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs space-y-1.5">
          <div className="flex items-center space-x-2 text-amber-900 dark:text-amber-200 font-extrabold">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
            <span className="uppercase tracking-wider">CPSS (Computerised Pilot Selection System) - Once in a Lifetime Test</span>
          </div>
          <p className="text-slate-700 dark:text-slate-300 font-medium">
            CPSS evaluates psychomotor skills and cognitive abilities for Flying Branch candidates. It can only be attempted <strong>ONCE IN A LIFETIME</strong> across IAF, Army, and Navy. Passing CPSS opens doors to Fighter Pilot training at Air Force Academy (AFA) Dundigal!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* AFSB Stages */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold text-sky-600 dark:text-sky-400 uppercase tracking-wider">AFSB 5-Day Selection Testing Process</h3>
            {AFSB_INTERVIEW_STAGES.map((stg, idx) => (
              <div key={idx} className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 text-xs space-y-1">
                <div className="flex justify-between items-center font-bold">
                  <span className="text-sky-600 dark:text-sky-400 font-extrabold">{stg.day}: {stg.stage}</span>
                </div>
                <p className="text-slate-800 dark:text-slate-200 font-semibold">{stg.tasks}</p>
                <p className="text-slate-500 text-[11px]">{stg.elimination}</p>
              </div>
            ))}
          </div>

          {/* OLQs Breakdown */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold text-amber-500 uppercase tracking-wider">The 15 Officer Like Qualities (OLQs) Assessed</h3>
            <div className="space-y-2.5 text-xs">
              <div className="p-3 bg-sky-50/50 dark:bg-sky-950/20 rounded-xl border border-sky-100 dark:border-sky-900/40">
                <h4 className="font-extrabold text-sky-900 dark:text-sky-200 mb-0.5">Factor 1: Mind & Intellect</h4>
                <p className="text-slate-600 dark:text-slate-300">Effective Intelligence, Reasoning Ability, Organizing Ability, Power of Expression.</p>
              </div>

              <div className="p-3 bg-indigo-50/50 dark:bg-indigo-950/20 rounded-xl border border-indigo-100 dark:border-indigo-900/40">
                <h4 className="font-extrabold text-indigo-900 dark:text-indigo-200 mb-0.5">Factor 2: Social Heart</h4>
                <p className="text-slate-600 dark:text-slate-300">Social Adaptability, Cooperation, Sense of Responsibility.</p>
              </div>

              <div className="p-3 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-xl border border-emerald-100 dark:border-emerald-900/40">
                <h4 className="font-extrabold text-emerald-900 dark:text-emerald-200 mb-0.5">Factor 3: Dynamic Leadership</h4>
                <p className="text-slate-600 dark:text-slate-300">Initiative, Self-Confidence, Speed of Decision, Ability to Influence Group, Liveliness.</p>
              </div>

              <div className="p-3 bg-rose-50/50 dark:bg-rose-950/20 rounded-xl border border-rose-100 dark:border-rose-900/40">
                <h4 className="font-extrabold text-rose-900 dark:text-rose-200 mb-0.5">Factor 4: Grit & Physical Stamina</h4>
                <p className="text-slate-600 dark:text-slate-300">Determination, Courage, Physical Stamina & Obstacle Course Mastery.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* IAF FLEET & AIRCRAFT KNOWLEDGE BASE */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Plane className="w-5 h-5 text-sky-500" />
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">IAF Aircraft & Weapons Fleet (Essential for AFCAT GA & AFSB Interview)</h2>
          </div>
          <span className="text-xs font-bold text-slate-500">{IAF_AIRCRAFT_KNOWLEDGE.length} Fleet Items</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {IAF_AIRCRAFT_KNOWLEDGE.map((plane, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-1.5 text-xs"
            >
              <div className="flex justify-between items-center">
                <h4 className="text-sm font-black text-slate-900 dark:text-white">{plane.name}</h4>
                <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 rounded-full">
                  {plane.origin}
                </span>
              </div>
              <p className="text-xs font-bold text-sky-600 dark:text-sky-400">{plane.role}</p>
              <p className="text-slate-600 dark:text-slate-300 font-medium text-[11px]">{plane.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

