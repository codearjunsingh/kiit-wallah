export interface DiagnosticQuestion {
  id: number;
  level: number;
  levelTitle: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface NcertFilterItem {
  classLevel: string;
  mustStudy: string[];
  skim: string[];
  skip: string[];
}

export interface KreyszigExerciseModule {
  id: string;
  course: 'MA11009' | 'MA11011';
  moduleTitle: string;
  textbook: string;
  chapterAndSections: string;
  mustSolveExercises: string;
  keyTopicsCovered: string[];
}

export interface MathLecture {
  id: string;
  phaseNumber: number;
  levelCategory: string;
  chapterNumber: number | string;
  chapterTitle: string;
  moduleName: string;
  lectureTitle: string;
  bookReference: string;
  examImportance: string;
  ytSearchQuery: string;
  ytChannelRecommendation: string;
  ytPlaylistLink?: string;
  oneShotDuration?: string;
  keyFormulas: string[];
  algorithmSteps: string[];
  pyqSample: {
    question: string;
    solutionOutline: string;
  };
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  // Level 1
  {
    id: 1,
    level: 1,
    levelTitle: 'Level 1: Arithmetic & Basic Operations',
    question: 'Evaluate: 3/4 - 5/6 + 1/2',
    options: ['5/12', '1/12', '7/12', '1/2'],
    correctAnswerIndex: 0,
    explanation: 'LCM of 4, 6, 2 is 12. (9 - 10 + 6)/12 = 5/12.'
  },
  {
    id: 2,
    level: 1,
    levelTitle: 'Level 1: Arithmetic & Basic Operations',
    question: 'Simplify: (-7) * (-3) - 12 / (-4)',
    options: ['18', '24', '-18', '-24'],
    correctAnswerIndex: 1,
    explanation: '(-7)*(-3) = 21. 12/(-4) = -3. 21 - (-3) = 24.'
  },
  {
    id: 3,
    level: 1,
    levelTitle: 'Level 1: Arithmetic & Basic Operations',
    question: 'Evaluate: 2^3 * 2^(-5) / 2^(-4)',
    options: ['2', '4', '8', '1'],
    correctAnswerIndex: 1,
    explanation: '2^(3 - 5 - (-4)) = 2^(3 - 5 + 4) = 2^2 = 4.'
  },
  // Level 2
  {
    id: 4,
    level: 2,
    levelTitle: 'Level 2: Elementary Algebra & Equations',
    question: 'Solve for x: (x+2)/3 - (x-1)/2 = 5',
    options: ['x = -23', 'x = 23', 'x = -21', 'x = 25'],
    correctAnswerIndex: 0,
    explanation: 'Multiply by 6: 2(x+2) - 3(x-1) = 30 => 2x+4-3x+3=30 => -x+7=30 => x = -23.'
  },
  {
    id: 5,
    level: 2,
    levelTitle: 'Level 2: Elementary Algebra & Equations',
    question: 'Factorize completely: 2x^2 + 7x + 3',
    options: ['(2x+1)(x+3)', '(2x+3)(x+1)', '(x+7)(2x+3)', '(2x-1)(x-3)'],
    correctAnswerIndex: 0,
    explanation: '2x^2 + 6x + x + 3 = 2x(x+3) + 1(x+3) = (2x+1)(x+3).'
  },
  {
    id: 6,
    level: 2,
    levelTitle: 'Level 2: Elementary Algebra & Equations',
    question: 'Solve for x: x^2 - 5x + 6 = 0',
    options: ['x = 2, 3', 'x = -2, -3', 'x = 1, 6', 'x = -1, -6'],
    correctAnswerIndex: 0,
    explanation: '(x-2)(x-3) = 0 => x = 2 or x = 3.'
  },
  // Level 3
  {
    id: 7,
    level: 3,
    levelTitle: 'Level 3: Functions, Logarithms & Exponents',
    question: 'If f(x) = x^2 - 3x + 2, find f(a+1).',
    options: ['a^2 - a', 'a^2 + a', 'a^2 - 3a + 1', 'a^2 - 5a + 6'],
    correctAnswerIndex: 0,
    explanation: 'f(a+1) = (a+1)^2 - 3(a+1) + 2 = a^2+2a+1 - 3a - 3 + 2 = a^2 - a.'
  },
  {
    id: 8,
    level: 3,
    levelTitle: 'Level 3: Functions, Logarithms & Exponents',
    question: 'Simplify: ln(e^(4x) * e^(-x))',
    options: ['3x', '4x', 'e^(3x)', '3'],
    correctAnswerIndex: 0,
    explanation: 'ln(e^(4x-x)) = ln(e^(3x)) = 3x.'
  },
  {
    id: 9,
    level: 3,
    levelTitle: 'Level 3: Functions, Logarithms & Exponents',
    question: 'Find the domain of f(x) = 1 / sqrt(x - 3).',
    options: ['(3, inf)', '[3, inf)', '(-inf, 3)', 'x != 3'],
    correctAnswerIndex: 0,
    explanation: 'x - 3 > 0 => x > 3, so domain is (3, inf).'
  },
  // Level 4
  {
    id: 10,
    level: 4,
    levelTitle: 'Level 4: Trigonometry & Complex Numbers',
    question: 'Evaluate: sin^2(15 deg) + cos^2(15 deg)',
    options: ['1', '0.5', '0', 'sqrt(3)/2'],
    correctAnswerIndex: 0,
    explanation: 'Using identity sin^2 theta + cos^2 theta = 1.'
  },
  {
    id: 11,
    level: 4,
    levelTitle: 'Level 4: Trigonometry & Complex Numbers',
    question: 'Express cos(2 theta) in terms of sin theta only.',
    options: ['1 - 2 sin^2 theta', '2 sin^2 theta - 1', '1 - sin^2 theta', '2 sin theta cos theta'],
    correctAnswerIndex: 0,
    explanation: 'cos(2 theta) = cos^2 theta - sin^2 theta = 1 - 2 sin^2 theta.'
  },
  {
    id: 12,
    level: 4,
    levelTitle: 'Level 4: Trigonometry & Complex Numbers',
    question: 'If z = 1 + i sqrt(3), find |z| and Euler form.',
    options: ['|z| = 2, z = 2 e^(i pi/3)', '|z| = 4, z = 4 e^(i pi/3)', '|z| = 2, z = 2 e^(i pi/6)', '|z| = 1, z = e^(i pi/3)'],
    correctAnswerIndex: 0,
    explanation: '|z| = sqrt(1 + 3) = 2. theta = tan^-1(sqrt(3)/1) = pi/3. So z = 2 e^(i pi/3).'
  },
  // Level 5
  {
    id: 13,
    level: 5,
    levelTitle: 'Level 5: Calculus (Limits & Differentiation)',
    question: 'Evaluate: lim_{x -> 0} (sin(3x) / x)',
    options: ['3', '1', '0', '1/3'],
    correctAnswerIndex: 0,
    explanation: 'lim_{x->0} 3 * (sin(3x)/(3x)) = 3 * 1 = 3.'
  },
  {
    id: 14,
    level: 5,
    levelTitle: 'Level 5: Calculus (Limits & Differentiation)',
    question: 'Differentiate: y = x^3 e^(2x) sin x',
    options: [
      'x^2 e^(2x) [3 sin x + 2x sin x + x cos x]',
      '3x^2 e^(2x) sin x',
      'x^3 e^(2x) cos x',
      'x^2 e^(2x) [sin x + cos x]'
    ],
    correctAnswerIndex: 0,
    explanation: 'Applying product rule: d/dx(x^3 e^(2x) sin x) = 3x^2 e^(2x) sin x + 2x^3 e^(2x) sin x + x^3 e^(2x) cos x = x^2 e^(2x)[3 sin x + 2x sin x + x cos x].'
  },
  {
    id: 15,
    level: 5,
    levelTitle: 'Level 5: Calculus (Limits & Differentiation)',
    question: 'Find df/dx for f(x,y) = x^3 y^2 + sin(xy).',
    options: ['3x^2 y^2 + y cos(xy)', '2x^3 y + x cos(xy)', '3x^2 y^2 + cos(xy)', '3x^2 + y cos(xy)'],
    correctAnswerIndex: 0,
    explanation: 'df/dx holding y constant: 3x^2 y^2 + cos(xy) * d/dx(xy) = 3x^2 y^2 + y cos(xy).'
  },
  // Level 6
  {
    id: 16,
    level: 6,
    levelTitle: 'Level 6: Integration & Differential Equations',
    question: 'Evaluate: Integral of x cos x dx',
    options: ['x sin x + cos x + C', 'x sin x - cos x + C', '-x sin x + cos x + C', 'x cos x - sin x + C'],
    correctAnswerIndex: 0,
    explanation: 'Integration by parts: x sin x - integral(sin x dx) = x sin x + cos x + C.'
  },
  {
    id: 17,
    level: 6,
    levelTitle: 'Level 6: Integration & Differential Equations',
    question: 'Solve dy/dx + 2y = e^x.',
    options: ['y = (1/3) e^x + C e^(-2x)', 'y = e^x + C e^(-2x)', 'y = (1/2) e^x + C e^(2x)', 'y = 3 e^x + C e^(-x)'],
    correctAnswerIndex: 0,
    explanation: 'IF = e^(2x). y e^(2x) = integral(e^(3x) dx) = (1/3)e^(3x) + C => y = (1/3)e^x + C e^(-2x).'
  },
  // Level 7
  {
    id: 18,
    level: 7,
    levelTitle: 'Level 7: Linear Algebra',
    question: 'Compute determinant of A = [[2, 1], [4, 3]].',
    options: ['2', '10', '-2', '6'],
    correctAnswerIndex: 0,
    explanation: 'det(A) = 2*3 - 1*4 = 6 - 4 = 2.'
  },
  {
    id: 19,
    level: 7,
    levelTitle: 'Level 7: Linear Algebra',
    question: 'Find eigenvalues of diagonal matrix A = [[3, 0], [0, 5]].',
    options: ['3 and 5', '0 and 15', '8 and 15', '3 and -5'],
    correctAnswerIndex: 0,
    explanation: 'For diagonal matrices, eigenvalues are the diagonal entries lambda = 3, 5.'
  }
];

export const NCERT_FILTER_MATRIX: NcertFilterItem[] = [
  {
    classLevel: 'Class 6',
    mustStudy: ['Integers', 'Fractions', 'Decimals', 'Ratio & Proportion', 'Basic Algebra Concepts'],
    skim: ['Knowing Our Numbers', 'Whole Numbers'],
    skip: ['Mensuration', 'Practical Geometry', 'Symmetry']
  },
  {
    classLevel: 'Class 7',
    mustStudy: ['Simple Equations', 'Rational Numbers', 'Algebraic Expressions', 'Exponents & Powers'],
    skim: ['Lines & Angles', 'Comparing Quantities'],
    skip: ['Perimeter & Area', 'Visualising Solid Shapes']
  },
  {
    classLevel: 'Class 8',
    mustStudy: ['Linear Equations in 1 Variable', 'Algebraic Expressions & Identities', 'Factorisation'],
    skim: ['Rational Numbers', 'Squares & Square Roots'],
    skip: ['Understanding Quadrilaterals', 'Practical Geometry', 'Mensuration']
  },
  {
    classLevel: 'Class 9',
    mustStudy: ['Polynomials', 'Linear Equations in 2 Variables', 'Coordinate Geometry'],
    skim: ['Number Systems'],
    skip: ['Euclid Geometry', 'Triangles', 'Quadrilaterals', 'Heron Formula']
  },
  {
    classLevel: 'Class 10',
    mustStudy: ['Polynomials', 'Pair of Linear Equations', 'Quadratic Equations', 'Introduction to Trigonometry'],
    skim: ['Arithmetic Progressions', 'Coordinate Geometry'],
    skip: ['Circles', 'Constructions', 'Areas Related to Circles', 'Surface Areas']
  },
  {
    classLevel: 'Class 11',
    mustStudy: ['Sets, Relations & Functions', 'Trigonometric Functions', 'Complex Numbers', 'Sequences & Series', 'Limits & Derivatives'],
    skim: ['Straight Lines'],
    skip: ['Mathematical Induction', 'Permutations & Combinations', 'Binomial Theorem', 'Conic Sections', 'Mathematical Reasoning']
  },
  {
    classLevel: 'Class 12',
    mustStudy: ['Matrices', 'Determinants', 'Continuity & Differentiability', 'Application of Derivatives', 'Integrals', 'Differential Equations', 'Vector Algebra'],
    skim: ['Inverse Trigonometric Functions', '3D Geometry'],
    skip: ['Linear Programming']
  }
];

export const KREYSZIG_EXERCISE_GUIDE: KreyszigExerciseModule[] = [
  {
    id: 'k_mod1',
    course: 'MA11009',
    moduleTitle: 'First-Order Ordinary Differential Equations',
    textbook: 'Erwin Kreyszig (10th Ed.)',
    chapterAndSections: 'Chapter 1: Sec 1.1, 1.3, 1.4, 1.5',
    mustSolveExercises: 'Sec 1.3 (Ex 1–15 odd), Sec 1.4 (Ex 1–12)',
    keyTopicsCovered: ['Separable ODEs', 'Exact ODEs', 'Integrating Factors', 'Linear First-Order ODEs']
  },
  {
    id: 'k_mod2',
    course: 'MA11009',
    moduleTitle: 'Second & Higher-Order Linear ODEs',
    textbook: 'Erwin Kreyszig (10th Ed.)',
    chapterAndSections: 'Chapter 2: Sec 2.1, 2.2, 2.6, 2.7, 2.10',
    mustSolveExercises: 'Sec 2.1 (Ex 1–10), Sec 2.7 (Ex 1–14)',
    keyTopicsCovered: ['Homogeneous ODEs', 'Non-homogeneous ODEs', 'Euler-Cauchy Equations', 'Variation of Parameters']
  },
  {
    id: 'k_mod3',
    course: 'MA11009',
    moduleTitle: 'Multivariable Calculus & Partial Differentiation',
    textbook: 'Shanti Narayan & Kreyszig Ch. 12 & 13',
    chapterAndSections: 'Chapter 12: Sec 12.1–12.4; Chapter 13: Sec 13.1–13.4',
    mustSolveExercises: 'Sec 12.3 (Ex 1–20), Sec 13.2 (Ex 5–15)',
    keyTopicsCovered: ['Partial Derivatives', 'Chain Rule', 'Euler Theorem', 'Jacobians', 'Lagrange Multipliers']
  },
  {
    id: 'k_mod4',
    course: 'MA11009',
    moduleTitle: 'Laplace Transforms & Applications',
    textbook: 'Erwin Kreyszig (10th Ed.)',
    chapterAndSections: 'Chapter 6: Sec 6.1–6.6',
    mustSolveExercises: 'Sec 6.1 (Ex 1–20), Sec 6.3 (Ex 1–15)',
    keyTopicsCovered: ['Laplace Transform Definition', 's-Shifting', 'Unit Step Function', 'Inverse Transforms']
  },
  {
    id: 'k_mod5',
    course: 'MA11011',
    moduleTitle: 'Linear Systems, Matrices & Vector Spaces',
    textbook: 'Erwin Kreyszig (10th Ed.)',
    chapterAndSections: 'Chapter 7: Sec 7.3, 7.4, 7.5, 7.7, 7.9',
    mustSolveExercises: 'Sec 7.3 (Ex 1–15), Sec 7.4 (Ex 1–12)',
    keyTopicsCovered: ['Gauss Elimination', 'Row Echelon Form', 'Matrix Rank', 'Vector Space Basis & Dimension']
  },
  {
    id: 'k_mod6',
    course: 'MA11011',
    moduleTitle: 'Eigen-Theory & Matrix Diagonalization',
    textbook: 'Erwin Kreyszig (10th Ed.)',
    chapterAndSections: 'Chapter 8: Sec 8.1, 8.4, 8.5',
    mustSolveExercises: 'Sec 8.1 (Ex 1–18), Sec 8.4 (Ex 1–10)',
    keyTopicsCovered: ['Characteristic Equation det(A-lambda I)=0', 'Eigenvectors', 'Symmetric Matrices', 'Diagonalization P^-1 A P = D']
  },
  {
    id: 'k_mod7',
    course: 'MA11011',
    moduleTitle: 'Fourier Series & Fourier Transforms',
    textbook: 'Erwin Kreyszig (10th Ed.)',
    chapterAndSections: 'Chapter 11: Sec 11.1, 11.2, 11.4, 11.7, 11.9',
    mustSolveExercises: 'Sec 11.1 (Ex 1–16), Sec 11.2 (Ex 1–12)',
    keyTopicsCovered: ['Euler Coefficients a0, an, bn', 'Even/Odd Series', 'Half-Range Expansions', 'Fourier Transforms']
  }
];

export const MATHS_MASTERCLASS_LECTURES: MathLecture[] = [
  // STAGE 1: FOUNDATIONS
  {
    id: 'phase_1',
    phaseNumber: 1,
    levelCategory: 'Stage 1: Foundations (Class 6-8)',
    chapterNumber: 'NCERT Class 6-8',
    chapterTitle: 'Arithmetic & Pre-Algebra Foundation',
    moduleName: 'Phase 1: Arithmetic & Numbers',
    lectureTitle: '🔥 Phase 1: Prealgebra & Basic Arithmetic Foundation',
    bookReference: 'Shanti Narayan Ch. 1 (Real Numbers)',
    examImportance: 'Zero-Level Foundation',
    ytSearchQuery: 'prealgebra basic algebra organic chemistry tutor',
    ytChannelRecommendation: 'The Organic Chemistry Tutor',
    ytPlaylistLink: 'https://www.youtube.com/playlist?list=PL0o_zxa4K1BJJ4JWWkGq315w_hB3n3hI-',
    oneShotDuration: '3.0 Hours',
    keyFormulas: [
      'Signed Rules: (-a)(-b) = +ab, (-a)/(+b) = -a/b',
      'Fraction Sum: a/b + c/d = (ad + bc)/(bd)',
      'Exponent Rules: a^m * a^n = a^(m+n), (a^m)^n = a^(mn)'
    ],
    algorithmSteps: [
      '1. Practice mental fraction addition without calculators.',
      '2. Master signed integer operations to prevent matrix row operation errors.',
      '3. Solve exponent simplifications.'
    ],
    pyqSample: {
      question: 'Simplify (-7 + 12 - 5) * (3/4) + (5/6).',
      solutionOutline: '(-7+12-5) = 0. 0 * 3/4 = 0. Answer = 5/6.'
    }
  },
  {
    id: 'phase_2',
    phaseNumber: 2,
    levelCategory: 'Stage 1: Foundations (Class 9-10)',
    chapterNumber: 'NCERT Class 9-10',
    chapterTitle: 'Elementary Algebra & Quadratics',
    moduleName: 'Phase 2: Algebra & Equations',
    lectureTitle: '🔥 Phase 2: Polynomial Factoring & Quadratic Equations',
    bookReference: 'Shanti Narayan Ch. 2 (§2.3)',
    examImportance: 'High (Mid-Sem 5M)',
    ytSearchQuery: 'algebra 1 review study guide organic chemistry tutor',
    ytChannelRecommendation: 'The Organic Chemistry Tutor / Dear Sir',
    ytPlaylistLink: 'https://www.youtube.com/playlist?list=PL0o_zxa4K1BWniLpb5_nE071bS-b0vtrO',
    oneShotDuration: '4.0 Hours',
    keyFormulas: [
      'Quadratic Formula: x = (-b +/- sqrt(b^2 - 4ac))/(2a)',
      'Discriminant: D = b^2 - 4ac',
      'Factoring: ax^2 + bx + c = 0'
    ],
    algorithmSteps: [
      '1. Rewrite in standard form ax^2 + bx + c = 0.',
      '2. Calculate discriminant D = b^2 - 4ac to check root type.',
      '3. Factorize or apply quadratic formula.'
    ],
    pyqSample: {
      question: 'Solve for x: 3x^2 - 4x - 4 = 0.',
      solutionOutline: '3x^2 - 6x + 2x - 4 = 0 => (3x+2)(x-2) = 0 => x = 2, -2/3.'
    }
  },
  {
    id: 'phase_3',
    phaseNumber: 3,
    levelCategory: 'Stage 1: Foundations (Class 11)',
    chapterNumber: 'NCERT Class 11',
    chapterTitle: 'Functions, Logarithms & Complex Numbers',
    moduleName: 'Phase 3: Pre-Calculus',
    lectureTitle: '🔥 Phase 3: Functions, Domain, Range & Euler Formula',
    bookReference: 'Shanti Narayan Ch. 2 (§2.7)',
    examImportance: 'Very High',
    ytSearchQuery: 'khan academy precalculus domain range complex numbers',
    ytChannelRecommendation: 'Khan Academy / Professor Leonard',
    ytPlaylistLink: 'https://www.youtube.com/playlist?list=PLSQl0a2vh4HC5feHa6Rc5c0wbRTx56nF7',
    oneShotDuration: '4.5 Hours',
    keyFormulas: [
      'Euler Formula: e^(i theta) = cos theta + i sin theta',
      'Logarithm Identity: ln(a * b) = ln a + ln b, ln(e^x) = x',
      'Modulus |z| = sqrt(a^2 + b^2)'
    ],
    algorithmSteps: [
      '1. Find domain by setting denominators != 0 and square root expressions >= 0.',
      '2. Convert complex numbers z = a + ib into Euler form r e^(i theta).',
      '3. Use logarithmic properties for derivative simplifications.'
    ],
    pyqSample: {
      question: 'Express z = 1 + i sqrt(3) in Euler form.',
      solutionOutline: 'r = sqrt(1+3) = 2. theta = tan^-1(sqrt(3)) = pi/3. z = 2 e^(i pi/3).'
    }
  },
  {
    id: 'phase_4',
    phaseNumber: 4,
    levelCategory: 'Stage 1: Foundations (Class 10-12)',
    chapterNumber: 'NCERT Class 10-12',
    chapterTitle: 'Trigonometry & Periodic Functions',
    moduleName: 'Phase 4: Trigonometry',
    lectureTitle: '🔥 Phase 4: Complete Trigonometric Identities & Unit Circle',
    bookReference: 'Shanti Narayan Ch. 2 (§2.7)',
    examImportance: 'Extremely High (Underlies Fourier)',
    ytSearchQuery: 'trigonometry full course organic chemistry tutor',
    ytChannelRecommendation: 'The Organic Chemistry Tutor / Neha Agrawal',
    ytPlaylistLink: 'https://www.youtube.com/playlist?list=PL0o_zxa4K1BWYThyV4T2Allw6zY0jE68i',
    oneShotDuration: '5.0 Hours',
    keyFormulas: [
      'sin^2 x + cos^2 x = 1, 1 + tan^2 x = sec^2 x',
      'sin 2x = 2 sin x cos x, cos 2x = 2 cos^2 x - 1 = 1 - 2 sin^2 x',
      '1 - cos 2x = 2 sin^2 x, 1 + cos 2x = 2 cos^2 x'
    ],
    algorithmSteps: [
      '1. Memorize half-angle and double-angle transformations.',
      '2. Express squared and cubic trig terms into linear cosine terms for Fourier integration.',
      '3. Master ASTC quadrant rules.'
    ],
    pyqSample: {
      question: 'Express sin^3 x as a linear combination of sines.',
      solutionOutline: 'sin 3x = 3 sin x - 4 sin^3 x => sin^3 x = (1/4)(3 sin x - sin 3x).'
    }
  },
  {
    id: 'phase_5',
    phaseNumber: 5,
    levelCategory: 'Stage 1: Foundations (Visual Intuition)',
    chapterNumber: '3Blue1Brown Series',
    chapterTitle: 'Visual Intuition of Calculus & Linear Algebra',
    moduleName: 'Phase 5: Visual Intuition',
    lectureTitle: '🔥 Phase 5: 3Blue1Brown Essence of Calculus & Linear Algebra',
    bookReference: 'Kreyszig & Shanti Narayan Foundations',
    examImportance: 'Core Concept Clarity',
    ytSearchQuery: 'essence of calculus 3blue1brown essence of linear algebra',
    ytChannelRecommendation: '3Blue1Brown (Grant Sanderson)',
    ytPlaylistLink: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr',
    oneShotDuration: '4.0 Hours',
    keyFormulas: [
      'Derivative as slope: df/dx = lim_{dx->0} [f(x+dx)-f(x)]/dx',
      'Matrix as transformation: A x = linear combination of basis vectors',
      'Determinant: Area/Volume scaling factor of transformation'
    ],
    algorithmSteps: [
      '1. Watch Essence of Calculus to understand rate of change and area accumulation.',
      '2. Watch Essence of Linear Algebra to visualize matrices as space transformations.',
      '3. Connect geometric pictures to algebraic formulas.'
    ],
    pyqSample: {
      question: 'What is the geometric meaning of det(A) = 0?',
      solutionOutline: 'det(A)=0 means the matrix squashes n-dimensional space into a lower dimension (area or volume becomes zero).'
    }
  },

  // STAGE 2: SEMESTER 1 MA11009
  {
    id: 'phase_6',
    phaseNumber: 6,
    levelCategory: 'Stage 2: Sem 1 (MA11009 Calculus)',
    chapterNumber: 'Shanti Narayan Ch. 4, 5',
    chapterTitle: 'Limits & Successive Differentiation',
    moduleName: 'Phase 6: Calculus & Limits',
    lectureTitle: '🔥 Phase 6: Successive Differentiation & Leibniz Theorem',
    bookReference: 'Shanti Narayan Ch. 5 (pp. 166–190)',
    examImportance: 'Extremely High (End-Sem 7M Guaranteed)',
    ytSearchQuery: 'leibnitz theorem proof yn0 gajendra purohit',
    ytChannelRecommendation: 'Professor Leonard / Gajendra Purohit',
    ytPlaylistLink: 'https://www.youtube.com/playlist?list=PLF797E96157088705',
    oneShotDuration: '3.5 Hours',
    keyFormulas: [
      'Leibniz: (uv)_n = u_n v + nC1 u_(n-1) v_1 + nC2 u_(n-2) v_2 + ...',
      'd^n/dx^n [e^(ax) sin(bx)] = (a^2+b^2)^(n/2) e^(ax) sin(bx + n tan^-1(b/a))'
    ],
    algorithmSteps: [
      '1. Differentiate y = f(x) once, cross-multiply square roots and square both sides.',
      '2. Differentiate again to form 2nd-order ODE: (1-x^2)y_2 - x y_1 + m^2 y = 0.',
      '3. Apply Leibniz Theorem n times.',
      '4. Set x = 0 to evaluate y_n(0).'
    ],
    pyqSample: {
      question: 'If y = (x + sqrt(1+x^2))^m, prove (1+x^2)y_(n+2) + (2n+1)x y_(n+1) + (n^2-m^2)y_n = 0.',
      solutionOutline: 'y_1 = m y / sqrt(1+x^2) => (1+x^2)y_1^2 = m^2 y^2 => (1+x^2)y_2 + x y_1 - m^2 y = 0. Apply Leibniz n times to get the result.'
    }
  },
  {
    id: 'phase_7',
    phaseNumber: 7,
    levelCategory: 'Stage 2: Sem 1 (MA11009 Multivariable)',
    chapterNumber: 'Shanti Narayan Ch. 9, 11, 12',
    chapterTitle: 'Partial Differentiation & Jacobians',
    moduleName: 'Phase 7: Multivariable Calculus',
    lectureTitle: '🔥 Phase 7: Partial Derivatives, Euler Theorem & Jacobians',
    bookReference: 'Shanti Narayan Ch. 9, 11, 12 & Kreyszig Ch. 12',
    examImportance: 'Very High (End-Sem 7M)',
    ytSearchQuery: 'multivariable calculus partial differentiation dr trefor bazett gajendra purohit',
    ytChannelRecommendation: 'Dr. Trefor Bazett / Gajendra Purohit',
    ytPlaylistLink: 'https://www.youtube.com/playlist?list=PLHXZ9OQGMqxc4fHJgEC97XVpU4d402v1C',
    oneShotDuration: '4.5 Hours',
    keyFormulas: [
      'Euler Theorem: x u_x + y u_y = n u',
      'Euler Composite: x u_x + y u_y = n [F(u)/F\'(u)]',
      'Jacobian: J = d(u,v)/d(x,y) = det([u_x, u_y; v_x, v_y])',
      'Maxima-Minima: r=f_xx, s=f_xy, t=f_yy; Delta = rt - s^2 > 0 & r<0 => Max'
    ],
    algorithmSteps: [
      '1. Verify homogeneity degree n of function for Euler theorem.',
      '2. Calculate Jacobian determinant J. If J=0, state functional dependence.',
      '3. Solve f_x=0, f_y=0 for critical points and test Delta = rt - s^2.'
    ],
    pyqSample: {
      question: 'If u = tan^-1((x^3+y^3)/(x-y)), prove x u_x + y u_y = sin 2u.',
      solutionOutline: 'z = tan u = (x^3+y^3)/(x-y) has degree n=2. x z_x + y z_y = 2z => x sec^2 u u_x + y sec^2 u u_y = 2 tan u => x u_x + y u_y = sin 2u.'
    }
  },
  {
    id: 'phase_8',
    phaseNumber: 8,
    levelCategory: 'Stage 2: Sem 1 (MA11009 Integration)',
    chapterNumber: 'NCERT Class 12 & Kreyszig',
    chapterTitle: 'Integration Techniques & Definite Integrals',
    moduleName: 'Phase 8: Integration Techniques',
    lectureTitle: '🔥 Phase 8: Integration by Parts, Substitution & Partial Fractions',
    bookReference: 'Kreyszig Ch. 1 & 11 Integration Basis',
    examImportance: 'Very High',
    ytSearchQuery: 'calculus 2 integration techniques professor leonard',
    ytChannelRecommendation: 'Professor Leonard',
    ytPlaylistLink: 'https://www.youtube.com/playlist?list=PLDesaqWTN6EQ2J4vgsN1HyBeRADEh4C-U',
    oneShotDuration: '5.0 Hours',
    keyFormulas: [
      'Integration by Parts: integral(u dv) = u v - integral(v du)',
      'ILATE Rule for choosing u: Inverse, Log, Algebraic, Trig, Exponential',
      'Definite Property: integral_{-a}^{a} f(x) dx = 0 if f is odd'
    ],
    algorithmSteps: [
      '1. Check for u-substitution opportunities before expanding.',
      '2. Apply ILATE rule for integration by parts.',
      '3. Use Bernoulli rule for repeated integration by parts in Fourier series.'
    ],
    pyqSample: {
      question: 'Evaluate integral_0^pi x^2 cos(nx) dx.',
      solutionOutline: 'By Bernoulli formula: [x^2 (sin nx / n) - 2x (-cos nx / n^2) + 2 (-sin nx / n^3)]_0^pi = 2pi (-1)^n / n^2.'
    }
  },
  {
    id: 'phase_9',
    phaseNumber: 9,
    levelCategory: 'Stage 2: Sem 1 (MA11009 ODEs)',
    chapterNumber: 'Kreyszig Ch. 1, 2, 6',
    chapterTitle: 'Ordinary Differential Equations & Laplace',
    moduleName: 'Phase 9: ODEs & Laplace',
    lectureTitle: '🔥 Phase 9: 1st & 2nd Order ODEs & Laplace Transform',
    bookReference: 'Erwin Kreyszig Ch. 1, 2, 6 (pp. 1–100, 200–250)',
    examImportance: 'Extremely High (30% Sem 1 Weightage)',
    ytSearchQuery: 'differential equations dr trefor bazett gajendra purohit',
    ytChannelRecommendation: 'Dr. Trefor Bazett / Gajendra Purohit',
    ytPlaylistLink: 'https://www.youtube.com/playlist?list=PLHXZ9OQGMqxfw3gGL924c7lYvR47S2064',
    oneShotDuration: '5.5 Hours',
    keyFormulas: [
      '1st Order Linear: dy/dx + P y = Q => IF = e^(integral P dx), y * IF = integral(Q * IF) dx + C',
      'Auxiliary Eq: m^2 + p m + q = 0 for y\'\' + p y\' + q y = 0',
      'Laplace L{f(t)} = integral_0^inf e^(-st) f(t) dt'
    ],
    algorithmSteps: [
      '1. Identify ODE order & linearity.',
      '2. Solve 1st-order using Integrating Factor IF.',
      '3. For 2nd-order, find Complementary Function CF and Particular Integral PI.'
    ],
    pyqSample: {
      question: 'Solve (D^2 - 4D + 4)y = e^(2x).',
      solutionOutline: 'm^2-4m+4=0 => m=2,2. CF = (C1+C2 x)e^(2x). PI = e^(2x)/(D-2)^2 = (x^2/2)e^(2x). Total y = CF + PI.'
    }
  },

  // STAGE 3: SEMESTER 2 MA11011
  {
    id: 'phase_10',
    phaseNumber: 10,
    levelCategory: 'Stage 3: Sem 2 (MA11011 Linear Algebra)',
    chapterNumber: 'Kreyszig Ch. 7',
    chapterTitle: 'Linear Systems & Vector Spaces',
    moduleName: 'Phase 10: Linear Systems & Vector Spaces',
    lectureTitle: '🔥 Phase 10: Gauss Elimination, Matrix Rank & Vector Spaces',
    bookReference: 'Erwin Kreyszig Ch. 7 (pp. 256–300)',
    examImportance: 'Extremely High (Sem 2 Core)',
    ytSearchQuery: 'linear algebra full course dr trefor bazett gilbert strang',
    ytChannelRecommendation: 'Dr. Trefor Bazett / Prof. Gilbert Strang (MIT)',
    ytPlaylistLink: 'https://www.youtube.com/playlist?list=PLHXZ9OQGMqxfUl0tcqPNTJsb7R6BqS466',
    oneShotDuration: '5.0 Hours',
    keyFormulas: [
      'Row Echelon Form (REF): Matrix rank = number of non-zero rows',
      'System Consistency: Rank(A) = Rank(A|b)',
      'Vector Space Basis: Linearly independent set that spans space V'
    ],
    algorithmSteps: [
      '1. Perform Elementary Row Operations EROs to get Row Echelon Form.',
      '2. Determine Matrix Rank.',
      '3. Test linear independence using det(A) != 0.'
    ],
    pyqSample: {
      question: 'Find rank of A = [[1, 2, 3], [2, 4, 6], [1, 1, 1]].',
      solutionOutline: 'R2 -> R2 - 2R1 gives [0, 0, 0]. R3 -> R3 - R1 gives [0, -1, -2]. 2 non-zero rows => Rank = 2.'
    }
  },
  {
    id: 'phase_11',
    phaseNumber: 11,
    levelCategory: 'Stage 3: Sem 2 (MA11011 Eigen-Theory)',
    chapterNumber: 'Kreyszig Ch. 8',
    chapterTitle: 'Eigenvalues & Diagonalization',
    moduleName: 'Phase 11: Eigen-Theory',
    lectureTitle: '🔥 Phase 11: Eigenvalues, Eigenvectors & Diagonalization',
    bookReference: 'Erwin Kreyszig Ch. 8 (pp. 301–340)',
    examImportance: 'Extremely High (50% Sem 2 Weightage)',
    ytSearchQuery: 'eigenvalues and eigenvectors dr trefor bazett gajendra purohit',
    ytChannelRecommendation: 'Dr. Trefor Bazett / Gajendra Purohit',
    ytPlaylistLink: 'https://www.youtube.com/playlist?list=PLHXZ9OQGMqxfUl0tcqPNTJsb7R6BqS466',
    oneShotDuration: '5.0 Hours',
    keyFormulas: [
      'Characteristic Equation: det(A - lambda I) = 0',
      'Eigenvector Equation: (A - lambda I) x = 0',
      'Diagonalization: P^-1 A P = D where P = [x1 x2 ... xn]'
    ],
    algorithmSteps: [
      '1. Solve characteristic polynomial det(A - lambda I) = 0 for eigenvalues lambda_i.',
      '2. Substitute lambda_i into (A - lambda_i I) x = 0 to solve for eigenvectors.',
      '3. Construct modal matrix P and verify D = P^-1 A P.'
    ],
    pyqSample: {
      question: 'Find eigenvalues of A = [[1, 2], [2, 4]] and diagonalize A.',
      solutionOutline: 'det(A-lambda I) = lambda^2 - 5lambda = 0 => lambda = 0, 5. Eigenvectors x1 = [-2, 1]^T, x2 = [1, 2]^T. Modal P = [[-2, 1], [1, 2]], D = [[0, 0], [0, 5]].'
    }
  },
  {
    id: 'phase_12',
    phaseNumber: 12,
    levelCategory: 'Stage 3: Sem 2 (MA11011 Fourier)',
    chapterNumber: 'Kreyszig Ch. 11',
    chapterTitle: 'Fourier Series & Fourier Transforms',
    moduleName: 'Phase 12: Fourier Series & Transforms',
    lectureTitle: '🔥 Phase 12: Dirichlet Conditions, Fourier Coefficients & Transforms',
    bookReference: 'Erwin Kreyszig Ch. 11 (pp. 473–510)',
    examImportance: 'Extremely High (50% Sem 2 Weightage)',
    ytSearchQuery: 'fourier series and fourier transform gajendra purohit nptel',
    ytChannelRecommendation: 'Gajendra Purohit / NPTEL',
    ytPlaylistLink: 'https://www.youtube.com/playlist?list=PLU6SqdYcYsfS0G_WzE_6hL7105S0wB3E_',
    oneShotDuration: '5.5 Hours',
    keyFormulas: [
      'Fourier Series: f(x) = a0/2 + sum_{n=1}^inf [an cos(nx) + bn sin(nx)]',
      'a0 = (1/pi) integral_{-pi}^{pi} f(x) dx',
      'an = (1/pi) integral_{-pi}^{pi} f(x) cos(nx) dx',
      'bn = (1/pi) integral_{-pi}^{pi} f(x) sin(nx) dx',
      'Even Function f(-x)=f(x) => bn = 0 (Cosine Series)',
      'Odd Function f(-x)=-f(x) => a0 = an = 0 (Sine Series)'
    ],
    algorithmSteps: [
      '1. Check function parity (Even vs Odd) on interval [-L, L] to zero out an or bn.',
      '2. Compute Euler coefficient integrals using Bernoulli integration by parts.',
      '3. Write final Fourier series and evaluate at specific x (e.g. x=0) to deduce numerical series sums.'
    ],
    pyqSample: {
      question: 'Find Fourier series for f(x) = x^2 in [-pi, pi]. Deduce 1 - 1/2^2 + 1/3^2 - ... = pi^2/12.',
      solutionOutline: 'f(x) is even => bn = 0. a0 = (2/pi) integral_0^pi x^2 dx = 2 pi^2 / 3. an = 4(-1)^n / n^2. f(x) = pi^2/3 + 4 sum [(-1)^n/n^2] cos(nx). At x=0: sum = pi^2/12.'
    }
  },
  {
    id: 'phase_13',
    phaseNumber: 13,
    levelCategory: 'Stage 3: Advanced (Series Solutions & Special Functions)',
    chapterNumber: 'Kreyszig Ch. 5',
    chapterTitle: 'Series Solutions of ODEs, Frobenius & Special Functions',
    moduleName: 'Phase 13: Series Solutions & Special Functions',
    lectureTitle: '🔥 Phase 13: Power Series, Frobenius Method, Bessel & Legendre Functions',
    bookReference: 'Erwin Kreyszig Ch. 5 (pp. 167–215)',
    examImportance: 'Very High (Advanced BTech & GATE)',
    ytSearchQuery: 'frobenius method bessel functions legendre polynomials gajendra purohit',
    ytChannelRecommendation: 'Gajendra Purohit / NPTEL',
    ytPlaylistLink: 'https://www.youtube.com/playlist?list=PLU6SqdYcYsfS0G_WzE_6hL7105S0wB3E_',
    oneShotDuration: '4.5 Hours',
    keyFormulas: [
      'Power Series: y = sum_{n=0}^inf a_n x^n',
      'Frobenius Method: y = x^r sum_{n=0}^inf a_n x^n',
      'Bessel Equation: x^2 y\'\' + x y\' + (x^2 - nu^2)y = 0',
      'Legendre Equation: (1-x^2)y\'\' - 2x y\' + n(n+1)y = 0'
    ],
    algorithmSteps: [
      '1. Identify ordinary vs singular points of the ODE.',
      '2. For regular singular points, write indicial equation to solve for roots r1 and r2.',
      '3. Derive recurrence relations and express general solution in terms of Bessel or Legendre functions.'
    ],
    pyqSample: {
      question: 'Find indicial equation for x^2 y\'\' + x y\' + (x^2 - 1/4)y = 0.',
      solutionOutline: 'r(r-1) + r - 1/4 = 0 => r^2 - 1/4 = 0 => r = 1/2, -1/2.'
    }
  },
  {
    id: 'phase_14',
    phaseNumber: 14,
    levelCategory: 'Stage 4: Computational Math & Python Simulation',
    chapterNumber: 'Kreyszig Ch. 19 & 21',
    chapterTitle: 'Numerical DE Solutions & SymPy/SciPy Integration',
    moduleName: 'Phase 14: Computational DEs & Python Simulation',
    lectureTitle: '🔥 Phase 14: Euler, RK4 & Python Numerical Simulation',
    bookReference: 'Kreyszig Ch. 21 (pp. 890–930) & SymPy Docs',
    examImportance: 'High (Practical & AI/ML Projects)',
    ytSearchQuery: 'numerical methods python differential equations sympy scipy',
    ytChannelRecommendation: 'Corey Schafer / Computerphile',
    ytPlaylistLink: 'https://www.youtube.com/playlist?list=PL-osiE80TeTskrapNbzXhwoFUiLCjGgC7',
    oneShotDuration: '3.5 Hours',
    keyFormulas: [
      'Euler Method: y_{n+1} = y_n + h f(x_n, y_n)',
      'RK4 Step: k1=h f, k2=h f(x+h/2, y+k1/2), k3=h f(x+h/2, y+k2/2), k4=h f(x+h, y+k3)',
      'Python SymPy: sympy.dsolve(ode, y(x))'
    ],
    algorithmSteps: [
      '1. Define initial values x0, y0 and step size h.',
      '2. Calculate k1, k2, k3, k4 slopes for RK4 method.',
      '3. Update y_{n+1} = y_n + (1/6)(k1 + 2k2 + 2k3 + k4).',
      '4. Verify symbolic ODE solutions in Python using sympy.dsolve().'
    ],
    pyqSample: {
      question: 'Using Euler method with h=0.1, find y(0.1) for dy/dx = x + y, y(0)=1.',
      solutionOutline: 'y(0.1) = y(0) + h f(0, 1) = 1 + 0.1(0 + 1) = 1.1.'
    }
  }
];

