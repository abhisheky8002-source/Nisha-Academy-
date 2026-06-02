import { Course, Subject, Testimonial, SupportItem, FAQItem } from './types';

export const HERO_IMAGE = "https://res.cloudinary.com/dr5obadvt/image/upload/v1780393756/premium_photo-1683887033886-6c45d4b659f3_hzfcws.jpg"; // Beautiful library/classroom desk setting with student vibe
export const ABOUT_IMAGE = "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1200"; // Professional classroom teaching scene
export const COUNSELING_IMAGE = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200"; // Counseling and guidance scene
export const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800", // Mentoring
  "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800", // Structured learning
  "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800", // Classroom atmosphere
  "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800"  // Self-study and focus
];

export const COURSES: Course[] = [
  // School Classes
  {
    id: 'school-ix-x',
    name: 'Class IX & X Foundation',
    category: 'school',
    duration: '1 Year Academic Program',
    targetAudience: 'CBSE & Competitive Foundations',
    description: 'Thorough conceptual understanding, regular assessments, and board-level groundwork in crucial foundation subjects to score 95%+ in boards.',
    highlights: ['Comprehensive Board Coverage', 'Bi-weekly Mock Tests', 'Personalized Doubt Counters', 'NCERT + Extra Practice Modules'],
    iconName: 'GraduationCap',
    imageUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'school-xi-xii',
    name: 'Class XI & XII Boards Prep',
    category: 'school',
    duration: '1 to 2 Years Integrated Program',
    targetAudience: 'CBSE Commerce & Science Students',
    description: 'Advanced concepts, complete syllabus delivery ahead of time, rigorous writing practice, past year paper decoders, and final CBSE board blueprint mock exams.',
    highlights: ['Rigorous Syllabus Coverage', 'Past 15 Years Paper Solution', 'Special Board Exam Formula Sheets', 'Strategic Scoring Mentorship'],
    iconName: 'BookMarked',
    imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600'
  },
  // Higher Education
  {
    id: 'higher-bba',
    name: 'BBA Tutorials (Sem I - VI)',
    category: 'higher',
    duration: 'Semesterwise / Year-long Plan',
    targetAudience: 'Delhi University, IP University & Other Top Colleges',
    description: 'Comprehensive tutorials for all core BBA subjects. High focus on building numerical, theoretical and case-study analysis skills required for gold-standard college marks.',
    highlights: ['Detailed Notes & Case Studies', 'Past University Paper Solving', 'Flexible Batches', 'Industry-relevant Insights'],
    iconName: 'Building',
    imageUrl: 'https://res.cloudinary.com/dr5obadvt/image/upload/v1780393673/premium_photo-1677567996070-68fa4181775a_gwdjgy.jpg'
  },
  {
    id: 'higher-mba',
    name: 'MBA Core Academics Support',
    category: 'higher',
    duration: 'Trimester / Semester Module',
    targetAudience: 'MBA Candidates looking for Academic Edge',
    description: 'Highly specialized coaching in complex MBA quantitative methods, advanced statistics, financial management, managerial economics, and operational research.',
    highlights: ['Simplifying Complex Analytics', 'Project / Case Mentoring', 'Industry-ready Insights', 'Flexible Weekend Batches'],
    iconName: 'Award',
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'higher-tybcom',
    name: 'T.Y.B.Com Academic Masterclass',
    category: 'higher',
    duration: 'Final Year Comprehensive',
    targetAudience: 'B.Com / B.Com (Hons) Students',
    description: 'Rigorous and result-oriented coaching specifically focusing on T.Y.B.Com core advanced subjects such as Costing, Financial Accounting, Income Tax, and Business Stats.',
    highlights: ['100% Core Numerical Mastery', 'Delhi University Pattern Exams', 'Special Formula Notebooks', 'Outstanding Past Year Results'],
    iconName: 'Calculator',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600'
  },
  // Entrance Prep
  {
    id: 'entrance-bba',
    name: 'BBA Entrance Preparation',
    category: 'entrance',
    duration: 'Crash Course & Comprehensive Programs',
    targetAudience: 'IPU CET, CUET, NPAT, SET Seekers',
    description: 'Structured preparation targeting prestigious BBA entrances. Covers Quantitative Aptitude, Logical Reasoning, General English, and Business Awareness.',
    highlights: ['Mock Exams in Computer-Based Layout', 'Daily Speed-Math Sessions', 'Personalized General Knowledge Capsules', 'All-India Rank Benchmarking'],
    iconName: 'Target',
    imageUrl: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'entrance-mba',
    name: 'MBA Entrance Coaching',
    category: 'entrance',
    duration: '6 to 12 Months Intensive',
    targetAudience: 'CAT, MAT, CMAT Aspirants',
    description: 'In-depth coverage of Verbal Ability & Reading Comprehension (VARC), Data Interpretation & Logical Reasoning (DILR), and Quantitative Aptitude (QA).',
    highlights: ['Adaptive Test Practice Platform', 'Percentile Predictor Tests', 'One-on-One GD/PI Mentoring Sessions', 'Shortcut Tricks & Time Management Techniques'],
    iconName: 'Briefcase',
    imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'entrance-nda',
    name: 'NDA Entrance Gateway',
    category: 'entrance',
    duration: '6 Months Rigorous Course',
    targetAudience: 'UPSC NDA Aspirants',
    description: 'Comprehensive preparation for NDA written test focusing on high-weightage Maths, English, Physics, Chemistry, History, and Current Affairs under physical/mental mentor alignment.',
    highlights: ['Rigorous Daily Practice Papers', 'SSB Interview Orientation', 'Strategic Subject Prioritization', 'Weekly NDA Replica Tests'],
    iconName: 'ShieldAlert',
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'entrance-icwa',
    name: 'ICWA / CMA Preparation',
    category: 'entrance',
    duration: 'Foundation & Intermediate Levels',
    targetAudience: 'Cost & Management Accountancy Candidates',
    description: 'Dedicated professional coaching for ICWA/CMA Foundation and Intermediate groups. Highly structured focus on Financial Accounting, Laws & Ethics, and Cost Accounting papers.',
    highlights: ['Taught by Experienced Professionals', 'Continuous Problem-Solving Clinics', 'Comprehensive Revision Charts', 'Exam Pattern Test Series'],
    iconName: 'Coins',
    imageUrl: 'https://images.unsplash.com/photo-1606857521015-7f9fcf423740?auto=format&fit=crop&q=80&w=600'
  }
];

export const SUBJECTS: Subject[] = [
  {
    id: 'sub-accounts',
    name: 'Accounts',
    iconName: 'BookOpenCheck',
    description: 'From double-entry bookkeeping foundations to corporate accounting standards and balance sheets. We master the numerical logic.',
    classes: ['Class XI', 'Class XII', 'B.Com', 'BBA', 'MBA', 'ICWA'],
    imageUrl: 'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'sub-economics',
    name: 'Economics',
    iconName: 'TrendingUp',
    description: 'Microeconomics, Macroeconomics, Indian Economic Development, and Managerial Economics explained with powerful diagrammatic mastery.',
    classes: ['Class XI', 'Class XII', 'BBA', 'MBA', 'B.Com'],
    imageUrl: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'sub-maths',
    name: 'Mathematics',
    iconName: 'Percent',
    description: 'Algebra, Calculus, Trignometry, and Linear Programming. We eliminate math-phobia by focusing on step-by-step logic.',
    classes: ['Class IX', 'Class X', 'Class XI', 'Class XII', 'NDA Prep', 'CUET BBA'],
    imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'sub-statistics',
    name: 'Statistics',
    iconName: 'BarChart3',
    description: 'Measures of Central Tendency, Dispersion, Correlation, Probability, and advanced Business Statistics for university syllabus.',
    classes: ['Class XI', 'B.Com', 'BBA', 'MBA'],
    imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'sub-costing',
    name: 'Costing',
    iconName: 'Receipt',
    description: 'Material, Labor, Overheads, Process Costing, Contract Costing and Marginal Costing formulas practiced until conceptual perfection.',
    classes: ['T.Y.B.Com', 'BBA Sem III/IV', 'CMA / ICWA', 'MBA'],
    imageUrl: 'https://images.unsplash.com/photo-1583521214690-73421a1829a9?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'sub-english',
    name: 'English',
    iconName: 'PenTool',
    description: 'Grammar mechanics, flawless creative writing formats, rich literature answers, Reading Comprehensions, and verbal aptitude for exams.',
    classes: ['Class IX', 'Class X', 'Class XI', 'Class XII', 'Entrance Exams'],
    imageUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=600'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Rohan Sharma',
    role: 'Class XII Board Student (96.2% Overall)',
    course: 'Accounts & Economics Core Batch',
    text: 'Nisha Academy has the best and most cooperative tutors in Vikaspuri. The way teachers simplify accounts and economics is amazing. They never hesitate to clear doubts even multiple times. The mock tests were highly realistic!',
    rating: 5,
    date: 'CBSE 2025 Board Topper',
    isVerified: true
  },
  {
    id: 't2',
    name: 'Pooja Sachdeva',
    role: 'T.Y.B.Com Final Year Student',
    course: 'Advanced Costing & Accounts Masterclass',
    text: 'I was really struggling with Advanced Costing at DU. Nisha Academy provided an excellent learning environment with highly structured preparation. My score jumped to 92/100, which helped me secure an MBA seat.',
    rating: 5,
    date: 'Delhi University (Batch of 2025)',
    isVerified: true
  },
  {
    id: 't3',
    name: 'Abhishek Khanna',
    role: 'IP University BBA Student',
    course: 'BBA Entrance Intensive Program',
    text: 'The entrance preparation structured at Nisha Academy is unparalleled. Strategic shortcut tricks in Quant and reasoning helped me clear my CET with high rank. They provide mentoring that builds strong confidence.',
    rating: 4.8,
    date: 'IPU BBA Admission Holder',
    isVerified: true
  },
  {
    id: 't4',
    name: 'Mrs. Neha Gupta',
    role: 'Parent of Class X Student (Aryan Gupta - 94.6%)',
    course: 'Class X Comprehensive Boards program',
    text: 'As a parent, I am deeply grateful to Nisha Academy. They offer exam-oriented teaching, but also focus on student well-being. Regular doubt solving sessions and teacher-parent mock reports kept us fully tension-free.',
    rating: 5,
    date: 'Parent Review',
    isVerified: true
  }
];

export const SUPPORT_SYSTEM: SupportItem[] = [
  {
    id: 'support-doubt',
    title: 'Daily Doubt Solving Clinics',
    description: 'Students do not have to wait for the next class. We have dedicated expert faculty sitting 10 AM to 8 PM on call/in-person to instantly solve individual doubts.',
    iconName: 'HelpCircle'
  },
  {
    id: 'support-material',
    title: 'Nisha Academy Special Notes',
    description: 'Meticulously crafted, easy-to-understand comprehensive study materials, smart revision booklets, and step-by-step formula cards optimized for board scoring.',
    iconName: 'FileText'
  },
  {
    id: 'support-mock',
    title: 'Weekly Simulated Mock Exams',
    description: 'Real-time environment exam simulation. Detailed progress metrics and step-by-step script marking reports sent automatically to parents via digital scorecard.',
    iconName: 'CheckSquare'
  },
  {
    id: 'support-library',
    title: 'Quiet Study Library Zone',
    description: 'Air-conditioned, modern, distraction-free study cabins stocked with extensive reference books, previous DU drafts, and entrance catalogs.',
    iconName: 'Library'
  },
  {
    id: 'support-career',
    title: '1-on-1 Academic Counseling',
    description: 'Expert mapping of DU admissions, BBA/MBA entrance rules, NDA guidelines, and strategic career paths led directly by our director.',
    iconName: 'Users'
  },
  {
    id: 'support-safety',
    title: 'Secure & Student-Centric Space',
    description: 'Modern premise in Vikaspuri equipped with proper security cameras, separate hygiene areas, bright well-aerated classrooms, and friendly staff support.',
    iconName: 'ShieldCheck'
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "Experienced Faculty",
    description: "Our instructors are highly cooperative, subject-matter experts with 15+ years of average teaching experience in Delhi schools and colleges.",
    iconName: "Award"
  },
  {
    title: "Established Since 2003",
    description: "Over 22+ years of educational legacy in Vikaspuri, Delhi with a record of raising thousands of successful board score getters and professionals.",
    iconName: "History"
  },
  {
    title: "Student-Focused Learning",
    description: "Every student learns differently. We limit batch sizes to guarantee individual performance tracking and personal mentoring guidance.",
    iconName: "Target"
  },
  {
    title: "Continuous Parent Engagement",
    description: "We work as a team with parents. Monthly updates, attendance indicators, checkpoint audits, and friendly counseling updates.",
    iconName: "MessageSquareText"
  }
];

export const ADMISSION_STEPS = [
  {
    step: "01",
    title: "Free Inquiry & Counseling",
    description: "Schedule a physical or online guidance talk. Submit current academic credentials and details of current core weaknesses."
  },
  {
    step: "02",
    title: "Diagnostic Test & Goal Mapping",
    description: "Our teachers administer a gentle conceptual diagnostic test to spot core knowledge gaps, customized around CBSE or professional syllabus goals."
  },
  {
    step: "03",
    title: "Tailored Batch & Learning Journey",
    description: "Get assigned to a targeted batch size with a high-touch syllabus chart, constant mock feedback, and daily clinical doubt counters."
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Do you offer demo classes before joining?",
    answer: "Yes, we offer up to 2 trial sessions for school and entrance candidates so that students can experience our cooperative teachers, visual teaching speed, and premium classroom environment firsthand."
  },
  {
    question: "Where is Nisha Academy precisely located in Vikaspuri, Delhi?",
    answer: "Our academy is located at GG-1/143 B, 1st Floor, Near PVR Vikaspuri on the main PVR Road, Delhi – 110018. It is extremely accessible via any public transport or Vikaspuri metro systems."
  },
  {
    question: "How do you track and verify parent engagement & student progress?",
    answer: "We send immediate automated student attendance logs. Our mock exam result cards are shared with detailed marks breakdowns. We also conduct interactive physical and telephonic parent-teacher meetings monthly."
  },
  {
    question: "Do you cover non-commerce fields for class XI/XII?",
    answer: "We highly specialize in commerce and mathematics (Accounts, Economics, Core & Applied Maths, Statistics, Costing) and humanities english, along with key NDA/entrance science foundations."
  },
  {
    question: "What is the fee payment structure?",
    answer: "We provide pocket-friendly commercial structures. Fees can be deposited in flexible monthly or quarterly installments, with merit scholarships available for toppers scoring above 90% in prior assessments."
  }
];
