export interface PyqQuestion {
  id: string;
  subjectCode: string;
  subjectName: string;
  semester: 1 | 2;
  chapterTitle: string;
  module: string;
  questionText: string;
  questionType: 'Derivation' | 'Numerical' | 'Conceptual Theory' | 'Short Note';
  frequencyCount: number; // e.g. 6 means appeared 6 times across 2014-2024
  examType: 'Midsem' | 'Endsem' | 'Both';
  yearsAppeared: number[];
  marks: number;
  importanceTag: 'Must-Know (🔥 5x+)' | 'High Probability (⚡ 3-4x)' | 'Core Concept (⭐ 1-2x)';
  solutionOutline: string;
  keyFormulas?: string[];
  commonMistakes?: string;
  notebookLmInsight: string;
}

export interface SubjectPyqSummary {
  subjectCode: string;
  subjectName: string;
  semester: 1 | 2;
  totalPyqAnalyzed: number;
  yearRange: string;
  examWeightage: {
    numericalsPercent: number;
    derivationsPercent: number;
    theoryPercent: number;
  };
  topHighYieldModules: { moduleName: string; weightagePercent: number; description: string }[];
  notebookLmOverviewScript: string;
  keyFormulasList: { title: string; formula: string; context: string }[];
}

export interface LocalVaultFile {
  id: string;
  fileName: string;
  category: 'Notes' | 'PYQ';
  semester: 1 | 2;
  subjectFolder: string;
  fullPath: string;
  fileType: 'PDF' | 'PPTX' | 'DOCX' | 'JPG' | 'TXT';
  sizeFormatted: string;
  description: string;
}

// ==================== PYQ REPEATED QUESTIONS DATABASE ====================
export const REPEATED_PYQS: PyqQuestion[] = [
  // --- PHYSICS (PH10005) ---
  {
    id: 'ph_pyq_1',
    subjectCode: 'PH10005',
    subjectName: 'Physics',
    semester: 1,
    chapterTitle: 'Wave Optics: Interference & Thin Films',
    module: 'Module 1',
    questionText: 'Derive the condition for constructive and destructive interference in a wedge-shaped thin film observed under reflected light. Calculate the fringe width.',
    questionType: 'Derivation',
    frequencyCount: 7,
    examType: 'Both',
    yearsAppeared: [2014, 2016, 2018, 2019, 2022, 2023, 2024],
    marks: 6,
    importanceTag: 'Must-Know (🔥 5x+)',
    solutionOutline: '1. Draw ray diagram showing reflections from upper and lower surfaces of wedge. 2. Account for Stokes phase shift (π phase change at denser medium). 3. Path difference Δ = 2μt cos(r) + λ/2. 4. Set Δ = nλ for dark and (2n+1)λ/2 for bright. 5. Fringe width β = λ / (2μθ).',
    keyFormulas: ['Δ = 2μt cos(r) + λ/2', 'Fringe Width β = λ / (2μθ)', 'Dark: 2μt θ = nλ'],
    commonMistakes: 'Forgetting the phase shift of λ/2 due to reflection from optically denser medium (Stokes law).',
    notebookLmInsight: 'NotebookLM Analysis: Appears in almost EVERY Autumn Endsem. Always carry forward the wedge angle θ in radians when solving numericals!'
  },
  {
    id: 'ph_pyq_2',
    subjectCode: 'PH10005',
    subjectName: 'Physics',
    semester: 1,
    chapterTitle: 'Fraunhofer Diffraction & Plane Grating',
    module: 'Module 1',
    questionText: 'Derive the intensity distribution for Fraunhofer diffraction due to a single slit. Obtain conditions for principal maxima and secondary minima.',
    questionType: 'Derivation',
    frequencyCount: 6,
    examType: 'Endsem',
    yearsAppeared: [2015, 2017, 2018, 2021, 2023, 2024],
    marks: 7,
    importanceTag: 'Must-Know (🔥 5x+)',
    solutionOutline: '1. Divide slit width \'a\' into N wavelets. 2. Resultant amplitude R = A sin(α)/α where α = (π a sinθ)/λ. 3. Intensity I = I0 [sin(α)/α]². 4. Minima at α = mπ → a sinθ = mλ. 5. Principal Maxima at α = 0 → sinθ = 0.',
    keyFormulas: ['I = I₀ (sin α / α)²', 'α = (π a sin θ) / λ', 'Minima: a sin θ = m λ'],
    commonMistakes: 'Confusing single slit minima condition with Young double slit bright fringe condition.',
    notebookLmInsight: 'High probability in 7-mark long questions. Paired frequently with grating resolving power numerical.'
  },
  {
    id: 'ph_pyq_3',
    subjectCode: 'PH10005',
    subjectName: 'Physics',
    semester: 1,
    chapterTitle: 'Quantum Mechanics: Wave-Particle Duality',
    module: 'Module 3',
    questionText: 'Solve 1D time-independent Schrödinger equation for a particle trapped in an infinite potential well of width L. Find normalized wavefunctions and energy eigenvalues.',
    questionType: 'Derivation',
    frequencyCount: 8,
    examType: 'Both',
    yearsAppeared: [2014, 2015, 2018, 2019, 2021, 2022, 2023, 2024],
    marks: 8,
    importanceTag: 'Must-Know (🔥 5x+)',
    solutionOutline: '1. Boundary conditions: Ψ(0)=0 and Ψ(L)=0. 2. Equation d²Ψ/dx² + k²Ψ = 0 where k² = 2mE/ℏ². 3. General solution Ψ = A sin(kx) + B cos(kx). B=0. 4. kL = nπ → E_n = (n² π² ℏ²) / (2m L²). 5. Normalize ∫|Ψ|² dx = 1 → A = √(2/L).',
    keyFormulas: ['E_n = (n² h²) / (8 m L²)', 'Ψ_n(x) = √(2/L) sin(nπx / L)', 'Zero Point Energy E₁ = h² / (8 m L²)'],
    commonMistakes: 'Writing h instead of ℏ or writing 4mL² instead of 8mL² in denominator.',
    notebookLmInsight: 'Absolute KIIT classic! Has been asked 8 times in 10 years. Zero point energy (n=1) numerical is a guaranteed 2-marker.'
  },
  {
    id: 'ph_pyq_4',
    subjectCode: 'PH10005',
    subjectName: 'Physics',
    semester: 1,
    chapterTitle: 'Lasers & Optical Fibers',
    module: 'Module 5',
    questionText: 'Define Numerical Aperture (NA) and Acceptance Angle of an optical fiber. Derive the expression for NA in terms of refractive indices of core (n1) and cladding (n2).',
    questionType: 'Derivation',
    frequencyCount: 5,
    examType: 'Midsem',
    yearsAppeared: [2016, 2018, 2019, 2022, 2024],
    marks: 5,
    importanceTag: 'Must-Know (🔥 5x+)',
    solutionOutline: '1. Snell law at air-core boundary: n0 sin(θa) = n1 sin(θr). 2. Total internal reflection at core-cladding boundary: sin(θc) = n2/n1. 3. θr = 90° - θc. 4. NA = sin(θa) = √(n1² - n2²).',
    keyFormulas: ['NA = √(n₁² - n₂²)', 'Acceptance Angle θ_a = sin⁻¹(NA)', 'Relative index Δ = (n₁ - n₂) / n₁'],
    notebookLmInsight: 'Quick scoring derivation. Frequently paired with numericals calculating fractional index change Δ.'
  },

  // --- BASIC ELECTRICAL ENGINEERING (EE10002) ---
  {
    id: 'ee_pyq_1',
    subjectCode: 'EE10002',
    subjectName: 'Basic Electrical Engineering',
    semester: 1,
    chapterTitle: 'DC Circuits & Network Theorems',
    module: 'Module 1',
    questionText: 'State Thevenin Theorem. Find the Thevenin equivalent circuit across load terminals for the given DC network and calculate load current IL.',
    questionType: 'Numerical',
    frequencyCount: 9,
    examType: 'Both',
    yearsAppeared: [2014, 2015, 2016, 2018, 2019, 2021, 2022, 2023, 2024],
    marks: 7,
    importanceTag: 'Must-Know (🔥 5x+)',
    solutionOutline: '1. Disconnect load resistor RL. 2. Calculate Open Circuit Voltage Voc = Vth using Mesh/Nodal analysis. 3. Deactivate all independent sources (short voltage sources, open current sources). 4. Find equivalent resistance Rth across open terminals. 5. IL = Vth / (Rth + RL).',
    keyFormulas: ['I_L = V_th / (R_th + R_L)', 'P_max = V_th² / (4 R_th) (when R_L = R_th)'],
    commonMistakes: 'Forgetting to deactivate dependent sources properly or mixing signs in nodal KCL equations.',
    notebookLmInsight: 'The single most repeated numerical problem in KIIT BEE syllabus (9 times). Master mesh/nodal steps!'
  },
  {
    id: 'ee_pyq_2',
    subjectCode: 'EE10002',
    subjectName: 'Basic Electrical Engineering',
    semester: 1,
    chapterTitle: 'Single-Phase AC & Series Resonance',
    module: 'Module 2',
    questionText: 'A series RLC circuit with R=10Ω, L=0.1H, C=50μF is connected to a 230V, 50Hz AC supply. Find (i) Impedance Z, (ii) Current I, (iii) Power Factor, (iv) Resonant Frequency fr, (v) Quality Factor Q.',
    questionType: 'Numerical',
    frequencyCount: 7,
    examType: 'Endsem',
    yearsAppeared: [2015, 2017, 2018, 2020, 2022, 2023, 2024],
    marks: 8,
    importanceTag: 'Must-Know (🔥 5x+)',
    solutionOutline: '1. XL = 2πfL = 31.42Ω. 2. XC = 1/(2πfC) = 63.66Ω. 3. Z = √(R² + (XL-XC)²) = 33.76Ω. 4. I = V/Z = 6.81A. 5. pf = R/Z = 0.296 (leading). 6. fr = 1/(2π√(LC)) = 71.18Hz. 7. Q = (1/R)√(L/C) = 4.47.',
    keyFormulas: ['Z = √(R² + (X_L - X_C)²)', 'f_r = 1 / (2π √(LC))', 'Q = (1/R) √(L/C) = ω_r L / R'],
    commonMistakes: 'Forgetting microfarad multiplier (10⁻⁶) in capacitance XC calculation.',
    notebookLmInsight: 'Guaranteed 8-marker in Endsem Section B. RLC resonance numerical format remains identical year to year.'
  },

  // --- BASIC ELECTRONICS (BETC / EC10001) ---
  {
    id: 'betc_pyq_1',
    subjectCode: 'EC10001',
    subjectName: 'Basic Electronics',
    semester: 2,
    chapterTitle: 'Bipolar Junction Transistor (BJT)',
    module: 'Module 2',
    questionText: 'Draw the circuit diagram of Common Emitter (CE) NPN BJT configuration. Explain its Input and Output characteristics curves with neat sketches showing Active, Cut-off, and Saturation regions.',
    questionType: 'Conceptual Theory',
    frequencyCount: 8,
    examType: 'Both',
    yearsAppeared: [2016, 2018, 2019, 2021, 2022, 2023, 2024],
    marks: 7,
    importanceTag: 'Must-Know (🔥 5x+)',
    solutionOutline: '1. Input Characteristic: VBE vs IB for constant VCE (looks like forward diode V-I). 2. Output Characteristic: IC vs VCE for various constant IB. 3. Active Region: BE junction forward biased, CB junction reverse biased. 4. Saturation: Both junctions FB. 5. Cut-off: Both junctions RB.',
    keyFormulas: ['I_E = I_B + I_C', 'I_C = β I_B + I_CEO', 'β = α / (1 - α)'],
    commonMistakes: 'Labeling axes wrongly (placing IC on x-axis instead of y-axis).',
    notebookLmInsight: 'NotebookLM Pattern: 100% chance of appearing in BETC Midsem or Endsem. Draw clean labeled axes!'
  },
  {
    id: 'betc_pyq_2',
    subjectCode: 'EC10001',
    subjectName: 'Basic Electronics',
    semester: 2,
    chapterTitle: 'Operational Amplifiers (OP-AMP)',
    module: 'Module 3',
    questionText: 'Derive the voltage gain expression for Inverting and Non-Inverting Operational Amplifier configurations using Virtual Ground concept.',
    questionType: 'Derivation',
    frequencyCount: 6,
    examType: 'Endsem',
    yearsAppeared: [2017, 2019, 2021, 2022, 2023, 2024],
    marks: 6,
    importanceTag: 'Must-Know (🔥 5x+)',
    solutionOutline: '1. Virtual Ground principle: V+ = V- because input impedance Ri ≈ ∞ and Avol ≈ ∞. 2. Inverting: V- = 0V. KCL at node V-: (Vin - 0)/R1 + (Vout - 0)/Rf = 0 → Av = Vout/Vin = -Rf/R1. 3. Non-Inverting: V- = Vin. KCL at V-: (0 - Vin)/R1 + (Vout - Vin)/Rf = 0 → Av = 1 + Rf/R1.',
    keyFormulas: ['Inverting Gain Av = -R_f / R_1', 'Non-Inverting Gain Av = 1 + (R_f / R_1)'],
    commonMistakes: 'Forgetting negative sign in inverting amplifier gain.',
    notebookLmInsight: 'Virtual ground assumption step carries 2 out of 6 marks in evaluation scheme.'
  },

  // --- CALCULUS & DIFFERENTIAL EQUATIONS (MA11009) ---
  {
    id: 'ma_pyq_1',
    subjectCode: 'MA11009',
    subjectName: 'Calculus and Differential Equations',
    semester: 1,
    chapterTitle: 'Second-Order Linear ODEs',
    module: 'Module 3',
    questionText: 'Solve the differential equation by method of Variation of Parameters: d²y/dx² + y = sec(x).',
    questionType: 'Numerical',
    frequencyCount: 6,
    examType: 'Endsem',
    yearsAppeared: [2016, 2018, 2019, 2022, 2023, 2024],
    marks: 7,
    importanceTag: 'Must-Know (🔥 5x+)',
    solutionOutline: '1. Complementary Function: m²+1=0 → m=±i → yc = c1 cos(x) + c2 sin(x). y1=cos(x), y2=sin(x). 2. Wronskian W(y1,y2) = y1 y2\' - y1\' y2 = cos²x + sin²x = 1. 3. Particular Integral yp = u y1 + v y2. 4. u = -∫ (y2 R)/W dx = -∫ sin(x)sec(x)dx = ln|cos(x)|. 5. v = ∫ (y1 R)/W dx = ∫ cos(x)sec(x)dx = x. 6. y = yc + yp = c1 cos(x) + c2 sin(x) + cos(x)ln|cos(x)| + x sin(x).',
    keyFormulas: ['Wronskian W = y₁ y₂\' - y₁\' y₂', 'u(x) = -∫ (y₂ R) / W dx', 'v(x) = ∫ (y₁ R) / W dx'],
    commonMistakes: 'Errors in evaluating Wronskian or missing absolute value in logarithm.',
    notebookLmInsight: 'Variation of Parameters for sec(x) or tan(x) is repeated constantly in KIIT Math papers.'
  },
  {
    id: 'ma_pyq_2',
    subjectCode: 'MA11009',
    subjectName: 'Calculus and Differential Equations',
    semester: 1,
    chapterTitle: 'Laplace Transform & ODE Applications',
    module: 'Module 4',
    questionText: 'Use Laplace Transform to solve initial value problem: y\'\' + 4y = 9a sin(t), given y(0) = 1, y\'(0) = 2.',
    questionType: 'Numerical',
    frequencyCount: 5,
    examType: 'Both',
    yearsAppeared: [2018, 2019, 2021, 2023, 2024],
    marks: 8,
    importanceTag: 'Must-Know (🔥 5x+)',
    solutionOutline: '1. Take L{y\'\' + 4y} = s²Y(s) - sy(0) - y\'(0) + 4Y(s). 2. Substitute initial conditions: (s²+4)Y(s) - s - 2 = L{9 sin t} = 9/(s²+1). 3. Express Y(s) = (s+2)/(s²+4) + 9/((s²+1)(s²+4)). 4. Partial fractions breakdown. 5. Take inverse Laplace transform L⁻¹{Y(s)} to get y(t).',
    keyFormulas: ['L{y\'\'} = s² Y(s) - s y(0) - y\'(0)', 'L{sin wt} = w / (s² + w²)', 'L{cos wt} = s / (s² + w²)'],
    notebookLmInsight: 'Laplace IVP solver carries highest weightage in Math 1 Module 4.'
  },

  // --- CHEMISTRY (CH10015) ---
  {
    id: 'ch_pyq_1',
    subjectCode: 'CH10015',
    subjectName: 'Chemistry',
    semester: 2,
    chapterTitle: 'Chemical Kinetics & Catalysis',
    module: 'Module 2',
    questionText: 'Derive the rate constant equation for a second-order reaction where reactants have equal initial concentrations (2A → Products). Calculate half-life t1/2.',
    questionType: 'Derivation',
    frequencyCount: 5,
    examType: 'Midsem',
    yearsAppeared: [2015, 2018, 2019, 2022, 2023],
    marks: 5,
    importanceTag: 'Must-Know (🔥 5x+)',
    solutionOutline: '1. Rate dx/dt = k (a-x)². 2. Integrate ∫ dx/(a-x)² = k ∫ dt. 3. 1/(a-x) - 1/a = kt → k = (1/t) [x / a(a-x)]. 4. Half life: at t = t1/2, x = a/2. 5. t1/2 = 1 / (k a).',
    keyFormulas: ['k = (1/t) · [x / (a(a - x))]', 'Half life t₁/₂ = 1 / (k a)'],
    notebookLmInsight: 'Compare with 1st order t1/2 = 0.693/k which is independent of initial conc a.'
  }
];

// ==================== SUBJECT EXAM OVERVIEW & NOTEBOOKLM BRIEFS ====================
export const SUBJECT_INTELLIGENCE: Record<string, SubjectPyqSummary> = {
  PH10005: {
    subjectCode: 'PH10005',
    subjectName: 'Physics',
    semester: 1,
    totalPyqAnalyzed: 24,
    yearRange: '2014 - 2024',
    examWeightage: {
      numericalsPercent: 35,
      derivationsPercent: 45,
      theoryPercent: 20
    },
    topHighYieldModules: [
      { moduleName: 'Module 3: Quantum Mechanics', weightagePercent: 30, description: 'Infinite 1D potential well derivation & zero point energy numericals appear in 100% of exams.' },
      { moduleName: 'Module 1: Wave Optics', weightagePercent: 28, description: 'Wedge-shaped thin film & Single slit diffraction derivations carry heavy weightage.' },
      { moduleName: 'Module 5: Lasers & Optical Fibers', weightagePercent: 22, description: 'Numerical Aperture (NA) and Population Inversion are guaranteed scoring questions.' },
      { moduleName: 'Module 2: Electromagnetic Theory', weightagePercent: 20, description: 'Maxwell equations in differential & integral form + Poynting vector.' }
    ],
    notebookLmOverviewScript: `Welcome to the NotebookLM Audio Overview for KIIT Engineering Physics (PH10005). Based on our deep analysis of 24 question papers from 2014 to 2024, KIIT Physics exams follow a very consistent pattern. Over 45% of marks come from standard derivations. If you master just three derivations—the 1D Infinite Potential Well in Quantum Mechanics, the Wedge-Shaped Thin Film in Interference, and Numerical Aperture in Optical Fibers—you secure over 40% of the paper! Remember to always include labeled ray diagrams for optics and boundary condition steps in quantum mechanics.`,
    keyFormulasList: [
      { title: 'Wedge Thin Film Dark Fringe', formula: '2μt θ = nλ', context: 'Reflected light condition' },
      { title: 'Quantum 1D Well Energy', formula: 'E_n = (n² h²) / (8 m L²)', context: 'n = 1, 2, 3...' },
      { title: 'Optical Fiber NA', formula: 'NA = √(n₁² - n₂²)', context: 'n1=core, n2=cladding' },
      { title: 'Grating Resolving Power', formula: 'R = λ / dλ = N · m', context: 'N=total lines, m=order' }
    ]
  },
  EE10002: {
    subjectCode: 'EE10002',
    subjectName: 'Basic Electrical Engineering',
    semester: 1,
    totalPyqAnalyzed: 20,
    yearRange: '2014 - 2024',
    examWeightage: {
      numericalsPercent: 65,
      derivationsPercent: 15,
      theoryPercent: 20
    },
    topHighYieldModules: [
      { moduleName: 'Module 1: DC Circuits & Theorems', weightagePercent: 35, description: 'Thevenin theorem, Norton, and Superposition mesh numericals dominate Section A.' },
      { moduleName: 'Module 2: AC Circuits & Resonance', weightagePercent: 30, description: 'Series RLC resonance frequency fr, bandwidth, Q factor, and phasor algebra.' },
      { moduleName: 'Module 3: 3-Phase Circuits & Transformer', weightagePercent: 20, description: 'Star (VL=√3 Vph) vs Delta (IL=√3 Iph) power relations and EMF equation.' },
      { moduleName: 'Module 4: Electrical Machines & Safety', weightagePercent: 15, description: 'Single-phase transformer losses (Iron/Copper) & MCB/Earthing short notes.' }
    ],
    notebookLmOverviewScript: `Hey CSE-AIML coders! KIIT Basic Electrical Engineering is a numerical-heavy course where 65% of exam marks depend on step-by-step problem solving. The single highest yield topic is Thevenin's Theorem in DC networks—appearing in 9 out of 10 paper sets! Always double check your sign conventions when applying KCL at nodes. For AC circuits, master RLC series resonance calculations: impedance Z, power factor cos(θ), and quality factor Q. Practice drawing phasor diagrams for Star and Delta 3-phase systems.`,
    keyFormulasList: [
      { title: 'Thevenin Load Current', formula: 'I_L = V_th / (R_th + R_L)', context: 'DC Circuit Theorem' },
      { title: 'Series Resonance Freq', formula: 'f_r = 1 / (2π √(LC))', context: 'RLC Circuit' },
      { title: 'Quality Factor Q', formula: 'Q = (1/R) √(L/C)', context: 'Resonance Bandwidth' },
      { title: '3-Phase Star Power', formula: 'P = √3 V_L I_L cos θ', context: 'Star / Delta Balanced' }
    ]
  },
  EC10001: {
    subjectCode: 'EC10001',
    subjectName: 'Basic Electronics',
    semester: 2,
    totalPyqAnalyzed: 18,
    yearRange: '2016 - 2024',
    examWeightage: {
      numericalsPercent: 40,
      derivationsPercent: 30,
      theoryPercent: 30
    },
    topHighYieldModules: [
      { moduleName: 'Module 2: BJT & FET Transistors', weightagePercent: 35, description: 'Common Emitter input/output characteristics, DC load line, Q-point biasing.' },
      { moduleName: 'Module 3: Operational Amplifiers', weightagePercent: 30, description: 'Inverting & Non-inverting gain, Virtual ground proof, Summing amplifier.' },
      { moduleName: 'Module 4: Digital Logic & Binary', weightagePercent: 20, description: 'Full Adder, Subtractor circuit implementation using NAND logic gates.' },
      { moduleName: 'Module 1: PN Junction & Diodes', weightagePercent: 15, description: 'Diode V-I characteristics, Bridge Rectifier ripple factor, Zener voltage regulator.' }
    ],
    notebookLmOverviewScript: `Welcome to the Basic Electronics (BETC) exam blueprint. KIIT BETC tests both conceptual clarity and circuit diagrams. The top repeated topics include BJT Common Emitter input/output characteristic curves, Operational Amplifier inverting & non-inverting gain derivations via virtual ground, and digital Full Adder implementations. Ensure your circuit diagrams are neat, labeled with component values, and clearly mark bias polarities!`,
    keyFormulasList: [
      { title: 'BJT Current Relation', formula: 'I_E = I_B + I_C', context: 'Emitter current' },
      { title: 'BJT Collector Current', formula: 'I_C = β I_B + (1+β) I_CBO', context: 'Active Mode' },
      { title: 'Inverting OPAMP Gain', formula: 'A_v = -R_f / R_1', context: 'Virtual Ground' },
      { title: 'Non-Inverting Gain', formula: 'A_v = 1 + (R_f / R_1)', context: 'Feedback loop' }
    ]
  }
};

// ==================== LOCAL FILE DIRECTORY CATALOG (D:\Documents\kiit) ====================
export const LOCAL_VAULT_FILES: LocalVaultFile[] = [
  // --- SEMESTER 1 NOTES ---
  {
    id: 'vf_1',
    fileName: '02_damped harmonic oscillation.pdf',
    category: 'Notes',
    semester: 1,
    subjectFolder: 'physics',
    fullPath: 'D:\\Documents\\kiit\\Notes\\SEM-1\\physics\\02_damped harmonic oscillation.pdf',
    fileType: 'PDF',
    sizeFormatted: '338 KB',
    description: 'Lecture notes covering differential equation of damped oscillator, logarithmic decrement & relaxation time.'
  },
  {
    id: 'vf_2',
    fileName: '05_wave and interference.pdf',
    category: 'Notes',
    semester: 1,
    subjectFolder: 'physics',
    fullPath: 'D:\\Documents\\kiit\\Notes\\SEM-1\\physics\\05_wave and interference.pdf',
    fileType: 'PDF',
    sizeFormatted: '2.9 MB',
    description: 'Comprehensive optics notes covering Young double slit, Newton rings, and wedge-shaped thin films.'
  },
  {
    id: 'vf_3',
    fileName: '09_Quantum mechanics(1).pdf',
    category: 'Notes',
    semester: 1,
    subjectFolder: 'physics',
    fullPath: 'D:\\Documents\\kiit\\Notes\\SEM-1\\physics\\09_Quantum mechanics(1).pdf',
    fileType: 'PDF',
    sizeFormatted: '3.9 MB',
    description: 'De Broglie hypothesis, Heisenberg uncertainty principle, and wavefunction normalization.'
  },
  {
    id: 'vf_4',
    fileName: '10_one dimensional potential box.pdf',
    category: 'Notes',
    semester: 1,
    subjectFolder: 'physics',
    fullPath: 'D:\\Documents\\kiit\\Notes\\SEM-1\\physics\\10_one dimensional potential box.pdf',
    fileType: 'PDF',
    sizeFormatted: '3.6 MB',
    description: 'Step-by-step derivation of 1D potential well wavefunction and energy eigenvalues E_n.'
  },
  {
    id: 'vf_5',
    fileName: '11_laser modified.pdf',
    category: 'Notes',
    semester: 1,
    subjectFolder: 'physics',
    fullPath: 'D:\\Documents\\kiit\\Notes\\SEM-1\\physics\\11_laser modified.pdf',
    fileType: 'PDF',
    sizeFormatted: '3.1 MB',
    description: 'Einstein A & B coefficients, Population inversion, He-Ne & Ruby Laser mechanisms.'
  },
  {
    id: 'vf_6',
    fileName: '12_optical fibre.pdf',
    category: 'Notes',
    semester: 1,
    subjectFolder: 'physics',
    fullPath: 'D:\\Documents\\kiit\\Notes\\SEM-1\\physics\\12_optical fibre.pdf',
    fileType: 'PDF',
    sizeFormatted: '2.0 MB',
    description: 'Acceptance angle, Numerical Aperture (NA), single-mode vs multi-mode fiber optics.'
  },
  
  // --- SEMESTER 2 NOTES ---
  {
    id: 'vf_7',
    fileName: '03_handwritten note.pdf',
    category: 'Notes',
    semester: 2,
    subjectFolder: 'BETC',
    fullPath: 'D:\\Documents\\kiit\\Notes\\SEM-2\\BETC\\03_handwritten note.pdf',
    fileType: 'PDF',
    sizeFormatted: '8.1 MB',
    description: 'Complete handwritten Basic Electronics (BETC) course notes covering Diodes, BJT, FET & OPAMPs.'
  },
  {
    id: 'vf_8',
    fileName: '09_Bipolar junction transistor.pdf',
    category: 'Notes',
    semester: 2,
    subjectFolder: 'BETC',
    fullPath: 'D:\\Documents\\kiit\\Notes\\SEM-2\\BETC\\09_Bipolar junction transistor.pdf',
    fileType: 'PDF',
    sizeFormatted: '5.7 MB',
    description: 'NPN/PNP transistor biasing, CB/CE/CC configurations and operating regions.'
  },
  {
    id: 'vf_9',
    fileName: '12_OPAMP.pdf',
    category: 'Notes',
    semester: 2,
    subjectFolder: 'BETC',
    fullPath: 'D:\\Documents\\kiit\\Notes\\SEM-2\\BETC\\12_OPAMP.pdf',
    fileType: 'PDF',
    sizeFormatted: '2.7 MB',
    description: 'Ideal OPAMP parameters, Inverting, Non-Inverting, Differentiator, Integrator & Comparator.'
  },
  {
    id: 'vf_10',
    fileName: '01_Thermodynamics_Notes_Final.pdf',
    category: 'Notes',
    semester: 2,
    subjectFolder: 'Chemisstry',
    fullPath: 'D:\\Documents\\kiit\\Notes\\SEM-2\\Chemisstry\\01_Thermodynamics_Notes_Final.pdf',
    fileType: 'PDF',
    sizeFormatted: '1.3 MB',
    description: 'First & Second Laws of Thermodynamics, Carnot Engine efficiency, Free Energy & Entropy.'
  },
  {
    id: 'vf_11',
    fileName: '02_chemical kinetics.pdf',
    category: 'Notes',
    semester: 2,
    subjectFolder: 'Chemisstry',
    fullPath: 'D:\\Documents\\kiit\\Notes\\SEM-2\\Chemisstry\\02_chemical kinetics.pdf',
    fileType: 'PDF',
    sizeFormatted: '5.7 MB',
    description: 'Reaction order derivations, Arrhenius activation energy, and collision theory.'
  },

  // --- PYQS ---
  {
    id: 'vf_12',
    fileName: '2024 Midsem 1 Physics.pdf',
    category: 'PYQ',
    semester: 1,
    subjectFolder: 'phyiscs',
    fullPath: 'D:\\Documents\\kiit\\kiit pyq\\SEMESTER 1\\phyiscs\\2024 Midsem 1 Physics.pdf',
    fileType: 'PDF',
    sizeFormatted: '1.2 MB',
    description: '2024 Autumn Mid-Semester Question Paper for KIIT Engineering Physics.'
  },
  {
    id: 'vf_13',
    fileName: '2023 Endsem 1 Differential Equations & Linear Algebra.pdf',
    category: 'PYQ',
    semester: 1,
    subjectFolder: 'differential equations & linear algebra',
    fullPath: 'D:\\Documents\\kiit\\kiit pyq\\SEMESTER 1\\differential equations & linear algebra\\2023 Endsem 1 Differential Equations & Linear Algebra.pdf',
    fileType: 'PDF',
    sizeFormatted: '1.4 MB',
    description: '2023 End-Semester Examination Question Paper for MA11009 / MA11010.'
  },
  {
    id: 'vf_14',
    fileName: '2023 Endsem 1 Elements of Machine Learning.pdf',
    category: 'PYQ',
    semester: 1,
    subjectFolder: 'Elements of machine learning',
    fullPath: 'D:\\Documents\\kiit\\kiit pyq\\SEMESTER 1\\Elements of machine learning\\2023 Endsem 1 Elements of Machine Learning.pdf',
    fileType: 'PDF',
    sizeFormatted: '980 KB',
    description: '2023 End-Semester PYQ for KIIT B.Tech CSE-AIML EML course.'
  }
];
