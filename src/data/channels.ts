export interface ChannelInfo {
  name: string;
  handle?: string;
  language: 'Hindi' | 'English' | 'Hinglish';
  category: 'Class 11-12 Foundation' | 'C-C++-Python' | 'CSE Core' | 'AIML Specialization';
  description: string;
  topicsCovered: string[];
}

export const YOUTUBE_CHANNELS: ChannelInfo[] = [
  {
    name: 'Physics Wallah - Alakh Pandey',
    language: 'Hindi',
    category: 'Class 11-12 Foundation',
    description: 'Gold standard for Class 11-12 Physics, Chemistry, and Mathematics fundamentals.',
    topicsCovered: ['Physics (Waves, EM, Optics)', 'Chemistry (Thermodynamics, Kinetics)', 'Maths Calculus']
  },
  {
    name: 'Khan Academy',
    language: 'English',
    category: 'Class 11-12 Foundation',
    description: 'World-renowned step-by-step visual explainers for basic algebra, calculus, and physics.',
    topicsCovered: ['Fractions & Algebra', 'Limits & Derivatives', 'Vectors & Geometry']
  },
  {
    name: '3Blue1Brown',
    language: 'English',
    category: 'Class 11-12 Foundation',
    description: 'Unmatched animated visual intuition for linear algebra, calculus, and neural network math.',
    topicsCovered: ['Essence of Calculus', 'Essence of Linear Algebra', 'Neural Networks Math']
  },
  {
    name: 'CodeWithHarry',
    language: 'Hindi',
    category: 'C-C++-Python',
    description: 'Massive, beginner-friendly programming catalog with full project walkthroughs.',
    topicsCovered: ['C Programming (CS13003)', 'C++ & OOP', 'Python Masterclass']
  },
  {
    name: 'Apna College',
    language: 'Hindi',
    category: 'C-C++-Python',
    description: 'Crisp, modern programming tutorials and structured placement preparation tracks.',
    topicsCovered: ['C++ & STL', 'DSA Alpha Batch', 'Web & Coding Basics']
  },
  {
    name: 'Love Babbar',
    language: 'Hindi',
    category: 'C-C++-Python',
    description: 'DSA-focused channel creator of the famous 450 DSA Sheet.',
    topicsCovered: ['C++ STL', 'Data Structures & Algorithms', 'Placement Strategy']
  },
  {
    name: 'Neso Academy',
    language: 'English',
    category: 'CSE Core',
    description: 'Academic excellence for university exams and GATE. Extremely clean structured slides.',
    topicsCovered: ['C Programming', 'Digital Electronics (EC10005)', 'OS', 'DBMS', 'CN', 'TOC']
  },
  {
    name: 'Striver / takeUforward',
    language: 'English',
    category: 'CSE Core',
    description: 'Creator of the definitive A2Z DSA Sheet used worldwide for technical interview prep.',
    topicsCovered: ['A2Z DSA Course', 'Trees & Graphs', 'Dynamic Programming', 'System Design']
  },
  {
    name: 'Abdul Bari',
    language: 'English',
    category: 'CSE Core',
    description: 'Legendary educator for understanding algorithm mechanics and time/space complexity.',
    topicsCovered: ['Algorithms', 'Data Structures', 'Divide & Conquer', 'Greedy & DP']
  },
  {
    name: 'Gate Smashers',
    language: 'Hindi',
    category: 'CSE Core',
    description: 'The go-to exam prep channel for Indian engineering students covering 100% of CS core.',
    topicsCovered: ['Operating Systems', 'DBMS & SQL', 'Computer Networks', 'Automata / TOC']
  },
  {
    name: 'StatQuest with Josh Starmer',
    language: 'English',
    category: 'AIML Specialization',
    description: 'The clearest statistics and Machine Learning explainer on YouTube, breaking complex math into simple steps.',
    topicsCovered: ['Probability Distributions', 'Hypothesis Testing', 'Regression & SVM', 'Neural Net Intuition']
  },
  {
    name: 'CampusX',
    language: 'Hinglish',
    category: 'AIML Specialization',
    description: 'Comprehensive 100 Days of ML and Deep Learning practical playlists.',
    topicsCovered: ['NumPy & Pandas', '100 Days of Machine Learning', 'Deep Learning & PyTorch', 'NLP']
  },
  {
    name: 'Krish Naik',
    language: 'Hinglish',
    category: 'AIML Specialization',
    description: 'End-to-end data science and AI project building, covering everything from ML to Generative AI.',
    topicsCovered: ['Machine Learning', 'Deep Learning & CNNs', 'NLP & LLMs', 'Computer Vision']
  },
  {
    name: 'codebasics',
    language: 'English',
    category: 'AIML Specialization',
    description: 'Beginner-friendly real-world data science projects and resume building guidance.',
    topicsCovered: ['Python for Data Science', 'Pandas & EDA', 'PowerBI & SQL', 'Machine Learning']
  },
  {
    name: 'Corey Schafer',
    language: 'English',
    category: 'C-C++-Python',
    description: 'Gold-standard in-depth Python software development and web development tutorials.',
    topicsCovered: ['Python OOP', 'Decorators & Generators', 'Git & Environment Setup']
  },
  {
    name: 'Telusko',
    language: 'Hinglish',
    category: 'C-C++-Python',
    description: 'Concise and clear programming conceptual explainers for beginners.',
    topicsCovered: ['Python Fundamentals', 'Java & Web', 'Database Basics']
  }
];

export interface KIITPlaylist {
  subject: string;
  code: string;
  title: string;
  creator: string;
  url: string;
  category: string;
}

export const KIIT_1ST_SEM_PLAYLISTS: KIITPlaylist[] = [
  {
    subject: 'C Programming & Lab',
    code: 'CS10001',
    title: 'C Programming Complete Lecture Series',
    creator: 'Bindu Agarwalla (KIIT Faculty)',
    url: 'https://www.youtube.com/playlist?list=PLdaj4mrS1BKBKic8N5CcipttgvfHiX_vg',
    category: 'C Programming'
  },
  {
    subject: 'C Programming & Lab',
    code: 'CS10001',
    title: 'C Language One-Shot Masterclass',
    creator: 'Apna College',
    url: 'https://www.youtube.com/watch?v=irqbmMNs2Bo&t=29815s',
    category: 'C Programming'
  },
  {
    subject: 'C Programming & Lab',
    code: 'CS10001',
    title: 'C Language Full Course for Beginners',
    creator: 'CodeWithHarry',
    url: 'https://www.youtube.com/watch?v=ZSPZob_1TOk&t=322s',
    category: 'C Programming'
  },
  {
    subject: 'Engineering Drawing & Graphics',
    code: 'ME10001',
    title: 'Engineering Drawing & Graphics Full Series',
    creator: "Tikle's Academy",
    url: 'https://www.youtube.com/watch?v=j5nwO-JwVv4&list=PLDN15nk5uLiD3MEUiqsYPnZOHcVu7um6_',
    category: 'Engineering Graphics'
  },
  {
    subject: 'Engineering Drawing & Graphics',
    code: 'ME10001',
    title: 'Engineering Graphics Pathshala',
    creator: 'Engineers ki Pathshala by Umesh Dhande',
    url: 'https://www.youtube.com/watch?v=uojN7SOHPBw&list=PL9RcWoqXmzaJT-fliqTSwUjWU4zCX_H2A',
    category: 'Engineering Graphics'
  },
  {
    subject: 'Engineering Drawing & Graphics',
    code: 'ME10001',
    title: 'Engineering Drawing Online',
    creator: 'Education Point Online',
    url: 'https://www.youtube.com/watch?v=s4P7rQnaSIY&list=PLg2LVpcRrOF4Lc4jNrsUDFmUUrUosgQsH',
    category: 'Engineering Graphics'
  },
  {
    subject: 'Differential Equations & Linear Algebra',
    code: 'MA11009',
    title: 'Engineering Mathematics (DE & Linear Algebra)',
    creator: 'Dr. Gajendra Purohit',
    url: 'https://www.youtube.com/watch?v=bjJZKTrCBNw&list=PLU6SqdYcYsfIuZVt20v-eNZBfFLENrM1F',
    category: 'Mathematics'
  },
  {
    subject: 'Differential Equations & Linear Algebra',
    code: 'MA11009',
    title: 'Differential Equations & Linear Algebra Lectures',
    creator: "Tikle's Academy",
    url: 'https://www.youtube.com/watch?v=wAAAOeEkwHo&list=PLNKD1qB9pptvUxOO7rpOc6Jf5xvdiQe0g',
    category: 'Mathematics'
  },
  {
    subject: 'Differential Equations & Linear Algebra',
    code: 'MA11009',
    title: 'Engineering Mathematics 1 & 2',
    creator: 'Saurabh Dahivadkar',
    url: 'https://www.youtube.com/watch?v=K-gs_ZHRbl8&list=PLKS7ZMKnbPrQukeSraYiel-cNtwscFtlQ',
    category: 'Mathematics'
  },
  {
    subject: 'Engineering Physics',
    code: 'PH10005',
    title: 'Engineering Physics Complete Playlist',
    creator: 'Fadu Engineer',
    url: 'https://www.youtube.com/watch?v=mDh7KWFBPXQ&list=PLnU_6InKwomFPUn1k5np6NtnoU38TW2PT',
    category: 'Physics'
  },
  {
    subject: 'Engineering Physics',
    code: 'PH10005',
    title: 'Engineering Physics Essentials',
    creator: 'RGS Classes Engineering Essential',
    url: 'https://www.youtube.com/watch?v=2Eqe7jPv-Bw&list=PLTYLC3XcJGZ5D3ohTYfOIR39L-H69f9Ca',
    category: 'Physics'
  },
  {
    subject: 'Environmental Science',
    code: 'CH10009',
    title: 'Environmental Science (EVS) Video Series',
    creator: 'Neha Green Planet',
    url: 'https://www.youtube.com/watch?v=zuSFs85kuJs&list=PLIC0i9IRboHb19v2dF0yuenG7xDOGJLeP',
    category: 'Environmental Science'
  },
  {
    subject: 'Environmental Science',
    code: 'CH10009',
    title: 'EVS Engineering Course',
    creator: 'Study Circle 2.0',
    url: 'https://www.youtube.com/watch?v=TCRSiosYHl0&list=PLhc1EpSGc3oNHOEtC_gDeazKbyOrF-wkP',
    category: 'Environmental Science'
  },
  {
    subject: 'Optimization Techniques',
    code: 'MA10013',
    title: 'Optimization Techniques & Simplex Method',
    creator: 'Dr. Gajendra Purohit',
    url: 'https://www.youtube.com/watch?v=knZrhVkZ71Q&list=PLU6SqdYcYsfLewoQPYjgg7SMBLjSV704v',
    category: 'Mathematics'
  },
  {
    subject: 'Bio Medical Engineering',
    code: 'EC10007',
    title: 'Biomedical Engineering & Sensors',
    creator: 'Electronics Desk',
    url: 'https://www.youtube.com/watch?v=KqrAjfqRptI&list=PLL_6qtCTrqLmRjr9GP3d_mn6Zu5iMgfV_',
    category: 'Electives'
  }
];

