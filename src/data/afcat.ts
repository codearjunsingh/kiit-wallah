export interface AfcatTopic {
  id: string;
  title: string;
  category: string;
}

export interface AfcatSubject {
  id: string;
  name: string;
  marks: number;
  duration: string;
  questionCount: number;
  topics: AfcatTopic[];
}

export interface AfcatAttemptEvaluation {
  exam: string;
  examDate: string;
  courseCommencement: string;
  flyingStatus: 'Eligible' | 'Not Eligible (Underage)' | 'Not Eligible (Overaged)';
  groundDutyStatus: 'Eligible' | 'Not Eligible (Underage)' | 'Not Eligible (Overaged)';
  eligibleBranches: string;
  ageAtEntry: string;
  ageYearsDecimal: number;
  isPrimaryTarget?: boolean;
}

export interface CandidateAgeDetail {
  dobFormatted: string;
  currentAgeYearsMonths: string;
  currentAgeYearsDecimal: number;
  birthYear: number;
  birthMonth: number;
  birthDay: number;
}

export const AFCAT_ELIGIBILITY_INFO = {
  dob: '2006-11-27',
  targetExam: 'AFCAT II 2029 (August 2029)',
  branches: 'Flying Branch / Ground Duty (Technical - Aeronautical Engineering) / Ground Duty (Non-Technical)',
  gender: 'Male / Female',
  qualification: 'B.Tech CSE-AIML (4-Year Degree)',
  totalAttemptsCount: 8
};

/**
 * Robust date parser supporting YYYY-MM-DD, DD/MM/YYYY, DD-MM-YYYY, YYYY/MM/DD
 */
export function parseDobDate(dobStr: string = '2006-11-27'): Date {
  if (!dobStr) return new Date(2006, 10, 27);

  const clean = dobStr.trim();
  const parts = clean.split(/[\/-]/);
  if (parts.length !== 3) return new Date(2006, 10, 27);

  let year: number, month: number, day: number;

  if (parts[0].length === 4) {
    year = parseInt(parts[0], 10);
    month = parseInt(parts[1], 10) - 1;
    day = parseInt(parts[2], 10);
  } else if (parts[2].length === 4) {
    day = parseInt(parts[0], 10);
    month = parseInt(parts[1], 10) - 1;
    year = parseInt(parts[2], 10);
  } else {
    return new Date(2006, 10, 27);
  }

  if (isNaN(year) || isNaN(month) || isNaN(day)) {
    return new Date(2006, 10, 27);
  }

  return new Date(year, month, day);
}

/**
 * Computes exact Years, Months, and Days between two local dates.
 */
export function calculateAgeYearsMonths(dob: Date, targetDate: Date = new Date()): {
  years: number;
  months: number;
  days: number;
  formatted: string;
  decimalYears: number;
} {
  let years = targetDate.getFullYear() - dob.getFullYear();
  let months = targetDate.getMonth() - dob.getMonth();
  let days = targetDate.getDate() - dob.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonthLastDay = new Date(targetDate.getFullYear(), targetDate.getMonth(), 0).getDate();
    days += prevMonthLastDay;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const decimalYears = Number((years + months / 12 + days / 365.25).toFixed(1));
  const formatted = `${years} Yrs ${months} Mo${months === 1 ? '' : 's'}`;

  return { years, months, days, formatted, decimalYears };
}

/**
 * Calculates current candidate age breakdown as of today.
 */
export function getCandidateAgeDetail(dobStr: string = '2006-11-27', referenceDate: Date = new Date()): CandidateAgeDetail {
  const dob = parseDobDate(dobStr);
  const age = calculateAgeYearsMonths(dob, referenceDate);

  const monthsList = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const formattedDob = `${dob.getDate()} ${monthsList[dob.getMonth()]} ${dob.getFullYear()}`;

  return {
    dobFormatted: formattedDob,
    currentAgeYearsMonths: age.formatted,
    currentAgeYearsDecimal: age.decimalYears,
    birthYear: dob.getFullYear(),
    birthMonth: dob.getMonth() + 1,
    birthDay: dob.getDate()
  };
}

/**
 * IAF AFCAT Official Age Criteria (Course Commencement Cutoffs):
 * 1. Flying Branch: 20 to 24 years at commencement of course.
 *    (e.g., AFCAT I 2028 commencement Jan 2029: Born 2nd Jan 2005 to 1st Jan 2009)
 * 2. Ground Duty (Technical & Non-Technical): 20 to 26 years at commencement of course.
 *    (e.g., AFCAT I 2028 commencement Jan 2029: Born 2nd Jan 2003 to 1st Jan 2009)
 */
export function calculateAfcatAttempts(dobStr: string = '2006-11-27'): AfcatAttemptEvaluation[] {
  const dob = parseDobDate(dobStr);

  const attemptsConfig = [
    {
      exam: 'AFCAT I 2027',
      examDate: '2027-02-21',
      courseCommencement: '2028-01-01',
      commencementYear: 2028,
      commencementMonth: 0,
      commencementDay: 1,
      flyingCutoffStart: new Date(2004, 0, 2),  // 2 Jan 2004
      flyingCutoffEnd: new Date(2008, 0, 1),    // 1 Jan 2008
      gdCutoffStart: new Date(2002, 0, 2),      // 2 Jan 2002
      gdCutoffEnd: new Date(2008, 0, 1),        // 1 Jan 2008
    },
    {
      exam: 'AFCAT II 2027',
      examDate: '2027-08-22',
      courseCommencement: '2028-07-01',
      commencementYear: 2028,
      commencementMonth: 6,
      commencementDay: 1,
      flyingCutoffStart: new Date(2004, 6, 2),  // 2 July 2004
      flyingCutoffEnd: new Date(2008, 6, 1),    // 1 July 2008
      gdCutoffStart: new Date(2002, 6, 2),      // 2 July 2002
      gdCutoffEnd: new Date(2008, 6, 1),        // 1 July 2008
    },
    {
      exam: 'AFCAT I 2028',
      examDate: '2028-02-20',
      courseCommencement: '2029-01-01',
      commencementYear: 2029,
      commencementMonth: 0,
      commencementDay: 1,
      flyingCutoffStart: new Date(2005, 0, 2),  // 2 Jan 2005
      flyingCutoffEnd: new Date(2009, 0, 1),    // 1 Jan 2009
      gdCutoffStart: new Date(2003, 0, 2),      // 2 Jan 2003
      gdCutoffEnd: new Date(2009, 0, 1),        // 1 Jan 2009
    },
    {
      exam: 'AFCAT II 2028',
      examDate: '2028-08-27',
      courseCommencement: '2029-07-01',
      commencementYear: 2029,
      commencementMonth: 6,
      commencementDay: 1,
      flyingCutoffStart: new Date(2005, 6, 2),  // 2 July 2005
      flyingCutoffEnd: new Date(2009, 6, 1),    // 1 July 2009
      gdCutoffStart: new Date(2003, 6, 2),      // 2 July 2003
      gdCutoffEnd: new Date(2009, 6, 1),        // 1 July 2009
    },
    {
      exam: 'AFCAT I 2029',
      examDate: '2029-02-18',
      courseCommencement: '2030-01-01',
      commencementYear: 2030,
      commencementMonth: 0,
      commencementDay: 1,
      flyingCutoffStart: new Date(2006, 0, 2),  // 2 Jan 2006
      flyingCutoffEnd: new Date(2010, 0, 1),    // 1 Jan 2010
      gdCutoffStart: new Date(2004, 0, 2),      // 2 Jan 2004
      gdCutoffEnd: new Date(2010, 0, 1),        // 1 Jan 2010
    },
    {
      exam: 'AFCAT II 2029',
      examDate: '2029-08-26',
      courseCommencement: '2030-07-01',
      commencementYear: 2030,
      commencementMonth: 6,
      commencementDay: 1,
      flyingCutoffStart: new Date(2006, 6, 2),  // 2 July 2006
      flyingCutoffEnd: new Date(2010, 6, 1),    // 1 July 2010
      gdCutoffStart: new Date(2004, 6, 2),      // 2 July 2004
      gdCutoffEnd: new Date(2010, 6, 1),        // 1 July 2010
      isPrimaryTarget: true
    },
    {
      exam: 'AFCAT I 2030',
      examDate: '2030-02-17',
      courseCommencement: '2031-01-01',
      commencementYear: 2031,
      commencementMonth: 0,
      commencementDay: 1,
      flyingCutoffStart: new Date(2007, 0, 2),  // 2 Jan 2007
      flyingCutoffEnd: new Date(2011, 0, 1),    // 1 Jan 2011
      gdCutoffStart: new Date(2005, 0, 2),      // 2 Jan 2005
      gdCutoffEnd: new Date(2011, 0, 1),        // 1 Jan 2011
    },
    {
      exam: 'AFCAT II 2030',
      examDate: '2030-08-25',
      courseCommencement: '2031-07-01',
      commencementYear: 2031,
      commencementMonth: 6,
      commencementDay: 1,
      flyingCutoffStart: new Date(2007, 6, 2),  // 2 July 2007
      flyingCutoffEnd: new Date(2011, 6, 1),    // 1 July 2011
      gdCutoffStart: new Date(2005, 6, 2),      // 2 July 2005
      gdCutoffEnd: new Date(2011, 6, 1),        // 1 July 2011
    }
  ];

  return attemptsConfig.map(cfg => {
    const entryDate = new Date(cfg.commencementYear, cfg.commencementMonth, cfg.commencementDay);
    const ageInfo = calculateAgeYearsMonths(dob, entryDate);

    const flyingEligible = dob >= cfg.flyingCutoffStart && dob <= cfg.flyingCutoffEnd;
    const gdEligible = dob >= cfg.gdCutoffStart && dob <= cfg.gdCutoffEnd;

    let flyingStatus: AfcatAttemptEvaluation['flyingStatus'] = 'Eligible';
    if (dob < cfg.flyingCutoffStart) flyingStatus = 'Not Eligible (Overaged)';
    if (dob > cfg.flyingCutoffEnd) flyingStatus = 'Not Eligible (Underage)';

    let groundDutyStatus: AfcatAttemptEvaluation['groundDutyStatus'] = 'Eligible';
    if (dob < cfg.gdCutoffStart) groundDutyStatus = 'Not Eligible (Overaged)';
    if (dob > cfg.gdCutoffEnd) groundDutyStatus = 'Not Eligible (Underage)';

    const eligibleList: string[] = [];
    if (flyingEligible) eligibleList.push('Flying Branch');
    if (gdEligible) eligibleList.push('Ground Duty (Tech & Non-Tech)');

    const eligibleBranches = eligibleList.length > 0 ? eligibleList.join(' / ') : 'None';

    return {
      exam: cfg.exam,
      examDate: cfg.examDate,
      courseCommencement: cfg.courseCommencement,
      flyingStatus,
      groundDutyStatus,
      eligibleBranches,
      ageAtEntry: `${ageInfo.formatted} (${ageInfo.decimalYears} Yrs)`,
      ageYearsDecimal: ageInfo.decimalYears,
      isPrimaryTarget: cfg.isPrimaryTarget
    };
  });
}

export const AFCAT_SYLLABUS: AfcatSubject[] = [
  {
    id: 'afcat_ga',
    name: 'Section 1: General Awareness',
    marks: 75,
    duration: 'Integrated in 2 Hrs',
    questionCount: 25,
    topics: [
      { id: 'afcat_ga_1', title: 'Indian History: Freedom Movement, Ancient & Medieval India', category: 'History' },
      { id: 'afcat_ga_2', title: 'Geography: Earth Dynamics, Indian Climate, Rivers & Solar System', category: 'Geography' },
      { id: 'afcat_ga_3', title: 'Indian Polity: Constitution, Fundamental Rights, Parliament & Judiciary', category: 'Polity' },
      { id: 'afcat_ga_4', title: 'Basic Sciences: Physics, Chemistry & Biology (NCERT 9-10 Standard)', category: 'Science' },
      { id: 'afcat_ga_5', title: 'Indian Air Force & Defence: Aircrafts (Sukhoi, Rafale, Tejas), Radar Systems & Air Commands', category: 'Defence' },
      { id: 'afcat_ga_6', title: 'Defence Joint Exercises, Missiles (BrahMos, Akash) & Military Awards', category: 'Defence' },
      { id: 'afcat_ga_7', title: 'Current Affairs: National, International, Sports & Books/Authors', category: 'Current Affairs' },
      { id: 'afcat_ga_8', title: 'Environment & Ecology: Biodiversity, National Parks & Climate Conventions', category: 'Environment' }
    ]
  },
  {
    id: 'afcat_verbal',
    name: 'Section 2: Verbal Ability in English',
    marks: 90,
    duration: 'Integrated in 2 Hrs',
    questionCount: 30,
    topics: [
      { id: 'afcat_va_1', title: 'Comprehension Passages (Contextual Questions & Main Idea)', category: 'Comprehension' },
      { id: 'afcat_va_2', title: 'Spotting Errors (Subject-Verb Agreement, Tenses, Prepositions)', category: 'Grammar' },
      { id: 'afcat_va_3', title: 'Sentence Completion & Fillers', category: 'Grammar' },
      { id: 'afcat_va_4', title: 'Synonyms & Antonyms (Advanced English Vocabulary)', category: 'Vocabulary' },
      { id: 'afcat_va_5', title: 'Idioms & Phrases (Meanings and Usage)', category: 'Vocabulary' },
      { id: 'afcat_va_6', title: 'One-Word Substitution & Spelling Test', category: 'Vocabulary' },
      { id: 'afcat_va_7', title: 'Cloze Test & Paragraph Jumbles (S1-S6)', category: 'Comprehension' },
      { id: 'afcat_va_8', title: 'Analogy & Word Relationship Pairs', category: 'Verbal Reasoning' }
    ]
  },
  {
    id: 'afcat_math',
    name: 'Section 3: Numerical Ability',
    marks: 60,
    duration: 'Integrated in 2 Hrs',
    questionCount: 20,
    topics: [
      { id: 'afcat_na_1', title: 'Decimal Fractions, Divisibility Rules & Number Systems', category: 'Arithmetic' },
      { id: 'afcat_na_2', title: 'Averages, Weighted Averages & Mixture Problems', category: 'Arithmetic' },
      { id: 'afcat_na_3', title: 'Percentages, Profit & Loss, Discount Calculations', category: 'Arithmetic' },
      { id: 'afcat_na_4', title: 'Ratio & Proportion, Partnership & Ages', category: 'Arithmetic' },
      { id: 'afcat_na_5', title: 'Simple Interest & Compound Interest', category: 'Arithmetic' },
      { id: 'afcat_na_6', title: 'Time & Work, Pipes & Cisterns', category: 'Arithmetic' },
      { id: 'afcat_na_7', title: 'Speed, Distance, Time, Trains & Relative Velocity', category: 'Arithmetic' },
      { id: 'afcat_na_8', title: 'Area, Perimeter & Mensuration (2D & 3D Basic Geometry)', category: 'Mensuration' }
    ]
  },
  {
    id: 'afcat_reasoning',
    name: 'Section 4: Reasoning & Military Aptitude',
    marks: 75,
    duration: 'Integrated in 2 Hrs',
    questionCount: 25,
    topics: [
      { id: 'afcat_rm_1', title: 'Spatial Ability & Rotated 3D Blocks Test', category: 'Spatial Aptitude' },
      { id: 'afcat_rm_2', title: 'Pattern Completion & Figure Matrix', category: 'Non-Verbal' },
      { id: 'afcat_rm_3', title: 'Dot Situation Test (Dot Placement in Intersecting Geometries)', category: 'Non-Verbal' },
      { id: 'afcat_rm_4', title: 'Embedded Figures & Hidden Shapes', category: 'Non-Verbal' },
      { id: 'afcat_rm_5', title: 'Odd One Out (Verbal & Figure Classification)', category: 'Reasoning' },
      { id: 'afcat_rm_6', title: 'Venn Diagrams & Logical Syllogisms', category: 'Logic' },
      { id: 'afcat_rm_7', title: 'Verbal Analogy & Series Completion (Letter/Number/Figure)', category: 'Reasoning' },
      { id: 'afcat_rm_8', title: 'Coding-Decoding, Blood Relations & Direction Sense', category: 'Reasoning' }
    ]
  },
  {
    id: 'afcat_ekt',
    name: 'EKT: Engineering Knowledge Test (Computer Science)',
    marks: 150,
    duration: '45 Mins (Technical Branch)',
    questionCount: 50,
    topics: [
      { id: 'afcat_ekt_1', title: 'Engineering Mathematics: Linear Algebra, Calculus & Differential Equations', category: 'Engg Fundamentals' },
      { id: 'afcat_ekt_2', title: 'Digital Electronics: Logic Gates, Boolean Algebra, Multiplexers & Flip-Flops', category: 'Hardware' },
      { id: 'afcat_ekt_3', title: 'Computer Architecture: Microprocessors (8085/8086), Pipelining & Cache Memory', category: 'Hardware' },
      { id: 'afcat_ekt_4', title: 'Data Structures: Arrays, Linked Lists, Stacks, Queues, Trees & Graphs', category: 'Computer Science' },
      { id: 'afcat_ekt_5', title: 'Algorithms: Sorting, Searching, Complexity Analysis (Big-O) & Dynamic Programming', category: 'Computer Science' },
      { id: 'afcat_ekt_6', title: 'Operating Systems: Process Management, Memory Paging, Deadlocks & Systems Calls', category: 'Systems' },
      { id: 'afcat_ekt_7', title: 'Database Management Systems: Relational Algebra, SQL, Normalization (1NF-3NF) & ACID', category: 'Data' },
      { id: 'afcat_ekt_8', title: 'Computer Networks & Security: OSI/TCP-IP Models, Routing, Cryptography & Firewalls', category: 'Networks' },
      { id: 'afcat_ekt_9', title: 'Software Engineering & OOPs: SDLC Models, C++/Java Polymorphism & Inheritance', category: 'Software' }
    ]
  }
];

export const AFSB_INTERVIEW_STAGES = [
  {
    day: 'Day 1',
    stage: 'Screening Test (Stage-1)',
    tasks: 'Officer Intelligence Rating (OIR) Test + Picture Perception & Discussion Test (PPDT)',
    elimination: 'Mandatory screening round. Screened-in candidates stay for remaining 4 days.'
  },
  {
    day: 'Day 2',
    stage: 'Psychological Testing',
    tasks: 'Thematic Apperception Test (TAT) + Word Association Test (WAT) + Situation Reaction Test (SRT) + Self Description Test (SDT)',
    elimination: 'Assesses subconscious psychological profile & Officer Like Qualities (OLQs).'
  },
  {
    day: 'Day 3 & 4',
    stage: 'Group Testing Officer (GTO) Tasks & Personal Interview',
    tasks: 'Group Discussion, Group Planning Exercise (GPE), Progressive Group Task (PGT), Half Group Task (HGT), Individual Obstacles, Command Task, Snake Race, Lecturette + Interview by Board President/Deputy',
    elimination: 'Evaluates outdoor leadership, stamina, teamwork and decision making under stress.'
  },
  {
    day: 'CPSS Test',
    stage: 'Computerised Pilot Selection System (Flying Branch Only)',
    tasks: 'Instrument Battery Test (INSB) + Machine Test (Cognitive psychomotor skill & hand-eye coordination simulator)',
    elimination: 'ONCE IN A LIFETIME TEST. Clearing CPSS is mandatory for Flying Branch in IAF/Army/Navy.'
  },
  {
    day: 'Day 5',
    stage: 'Final Board Conference',
    tasks: 'Individual candidate interaction with all board assessors + Recommendation Results Announcement',
    elimination: 'Recommended candidates proceed to Air Force Central Medical Establishment (AFCME).'
  }
];

export const IAF_AIRCRAFT_KNOWLEDGE = [
  { name: 'Rafale', role: 'Omnirole Fighter Aircraft', origin: 'France (Dassault Aviation)', detail: 'Meteor & Scalp missiles, SPECTRA electronic warfare suite.' },
  { name: 'Su-30MKI', role: 'Air Superiority Heavy Fighter', origin: 'Russia / HAL India', detail: 'BrahMos air-launched cruise missile, Thrust Vector Control.' },
  { name: 'LCA Tejas Mk1A', role: 'Light Combat Aircraft', origin: 'India (HAL)', detail: 'Indigenous AESA radar, Astra BVR missile, Air-to-Air Refueling.' },
  { name: 'Mirage 2000', role: 'Multi-role Fighter', origin: 'France', detail: 'Precision strike heritage (Balakot & Kargil Operations).' },
  { name: 'C-17 Globemaster III', role: 'Heavy Tactical Transport', origin: 'USA (Boeing)', detail: '77-tonne payload strategic airlift operations.' },
  { name: 'Apache AH-64E', role: 'Attack Helicopter', origin: 'USA (Boeing)', detail: 'Hellfire missiles, Longbow fire-control radar.' },
  { name: 'CH-47F Chinook', role: 'Heavy Lift Helicopter', origin: 'USA (Boeing)', detail: 'Tandem rotor design for high-altitude Himalayan operations.' }
];
