import type {
  AdminStudentRecord,
  FaqItem,
  PaymentTransaction,
  ProjectCategory,
  StudentProfile,
  StudentProject,
  SubscriptionState,
} from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_student_workspace_1798620448083.jpg';
export const LEAD_AVATAR = '/src/assets/images/avatar_student_lead_1798620449988.jpg';
export const IMG_AI = '/src/assets/images/project_ai_analytics_1798620449383.jpg';
export const IMG_WEB = '/src/assets/images/project_web_platform_1798620449821.jpg';
export const IMG_CYBER = '/src/assets/images/project_cyber_security_1798620448965.jpg';
export const IMG_MOBILE = '/src/assets/images/project_mobile_app_1798620450014.jpg';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Web Development',
  'Artificial Intelligence',
  'Machine Learning',
  'Cybersecurity',
  'Python',
  'Data Science',
  'Mobile Applications',
];

export const PLATFORM_DEMO_STATS = [
  { label: 'Demo Portfolios', value: '2,480+', note: 'Sample data' },
  { label: 'Projects Showcased', value: '8,920+', note: 'Sample data' },
  { label: 'Colleges Represented', value: '140+', note: 'Sample data' },
  { label: 'Monthly Premium', value: '₹99', note: 'No hidden fees' },
];

export const TARGET_AUDIENCES = [
  'BSc Computer Science',
  'BCA Students',
  'MSc Computer Science',
  'MCA Students',
  'Engineering Students',
  'Freshers & Job Seekers',
];

export const PREMIUM_BENEFITS = [
  'Create and customize professional portfolios.',
  'Upload unlimited projects.',
  'Upload certificates and achievements.',
  'Get a personalized portfolio URL.',
  'Access premium portfolio templates.',
  'Improve portfolio visibility.',
  'Get additional career resources.',
  'Access exclusive internship resources.',
];

export const INITIAL_STUDENT_PROFILE: StudentProfile = {
  id: 'stu_001',
  fullName: 'Ananya Deshmukh',
  email: 'ananya.deshmukh@college.edu.in',
  slug: 'ananya-deshmukh',
  photoUrl: LEAD_AVATAR,
  collegeName: 'Fergusson College, Pune',
  course: 'BSc Computer Science',
  academicYear: 'Third Year (2026)',
  location: 'Pune, Maharashtra',
  about:
    'Final-year Computer Science undergraduate focused on full-stack web applications, applied machine learning, and accessible product engineering. Seeking software engineering internships for 2027.',
  skills: ['React', 'TypeScript', 'Python', 'Node.js', 'SQL', 'TensorFlow', 'Tailwind CSS', 'Git'],
  githubUrl: 'https://github.com/ananya-deshmukh-dev',
  linkedinUrl: 'https://linkedin.com/in/ananya-deshmukh-cs',
  resumeFileName: 'Ananya_Deshmukh_CS_Resume_2026.pdf',
  template: 'executive',
  projects: [
    {
      id: 'proj_001',
      title: 'CampusPulse Placement Portal',
      description:
        'A responsive placement drive tracker built for university cells to coordinate recruiter schedules, student eligibility filters, and interview status updates.',
      category: 'Web Development',
      technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
      studentName: 'Ananya Deshmukh',
      studentCollege: 'Fergusson College, Pune',
      studentCourse: 'BSc Computer Science',
      imageUrl: IMG_WEB,
      visualVariant: 'web',
      githubUrl: 'https://github.com/ananya-deshmukh-dev/campus-pulse',
      liveDemoUrl: 'https://campuspulse.studentsportfoliohub.demo',
      createdAt: '2026-10-14',
    },
    {
      id: 'proj_002',
      title: 'StudyLens Document Summarizer',
      description:
        'An AI study assistant that turns dense academic PDFs into structured revision notes, key term flashcards, and topic outlines for exam preparation.',
      category: 'Artificial Intelligence',
      technologies: ['Python', 'FastAPI', 'React', 'NLP'],
      studentName: 'Ananya Deshmukh',
      studentCollege: 'Fergusson College, Pune',
      studentCourse: 'BSc Computer Science',
      imageUrl: IMG_AI,
      visualVariant: 'ai',
      githubUrl: 'https://github.com/ananya-deshmukh-dev/studylens-ai',
      liveDemoUrl: 'https://studylens.studentsportfoliohub.demo',
      createdAt: '2026-11-02',
    },
  ],
  certificates: [
    {
      id: 'cert_001',
      title: 'Full-Stack Web Development Specialization',
      issuer: 'Coursera / University of Helsinki',
      date: '2026-08',
      credentialId: 'FSW-2026-88412',
      fileName: 'FullStack_Certificate.pdf',
    },
    {
      id: 'cert_002',
      title: 'Python for Data Science and Machine Learning',
      issuer: 'NPTEL SWAYAM',
      date: '2026-04',
      credentialId: 'NPTEL26CS4192',
      fileName: 'NPTEL_Python_DS.pdf',
    },
  ],
  achievements: [
    {
      id: 'ach_001',
      title: 'First Runner-Up — Smart Campus Hackathon',
      organization: 'Pune Tech Student Forum',
      year: '2026',
      detail: 'Built a real-time lab occupancy dashboard among 64 competing college teams.',
    },
    {
      id: 'ach_002',
      title: 'Department Academic Merit Scholar',
      organization: 'Fergusson College Department of CS',
      year: '2025',
      detail: 'Ranked in the top 5% of the BSc Computer Science cohort with 9.4 CGPA.',
    },
  ],
};

export const INITIAL_COMMUNITY_PROJECTS: StudentProject[] = [
  ...INITIAL_STUDENT_PROFILE.projects,
  {
    id: 'proj_003',
    title: 'NetGuard Packet Inspector',
    description:
      'Lightweight intrusion detection interface that monitors local subnet traffic, flags anomalous port scans, and produces audit-ready security summaries.',
    category: 'Cybersecurity',
    technologies: ['Python', 'Scapy', 'Wireshark', 'React'],
    studentName: 'Rohan Kulkarni',
    studentCollege: 'COEP Technological University',
    studentCourse: 'BTech Computer Engineering',
    imageUrl: IMG_CYBER,
    visualVariant: 'cyber',
    githubUrl: 'https://github.com/rohan-kulkarni/netguard',
    liveDemoUrl: 'https://netguard.studentsportfoliohub.demo',
    createdAt: '2026-09-28',
  },
  {
    id: 'proj_004',
    title: 'DayPlan Student Companion App',
    description:
      'Mobile-first timetable, assignment reminder, and attendance tracker designed for semester-based undergraduate programs with offline-first sync.',
    category: 'Mobile Applications',
    technologies: ['React Native', 'TypeScript', 'SQLite'],
    studentName: 'Priya Nair',
    studentCollege: 'Christ University, Bengaluru',
    studentCourse: 'BCA',
    imageUrl: IMG_MOBILE,
    visualVariant: 'mobile',
    githubUrl: 'https://github.com/priya-nair/dayplan-app',
    liveDemoUrl: 'https://dayplan.studentsportfoliohub.demo',
    createdAt: '2026-10-19',
  },
  {
    id: 'proj_005',
    title: 'CropYield Regional Predictor',
    description:
      'Supervised regression model trained on rainfall, soil pH, and district yield histories to forecast seasonal agricultural output with interactive charts.',
    category: 'Machine Learning',
    technologies: ['Scikit-Learn', 'Pandas', 'Streamlit', 'Python'],
    studentName: 'Siddharth Verma',
    studentCollege: 'NIT Trichy',
    studentCourse: 'MCA',
    visualVariant: 'ml',
    githubUrl: 'https://github.com/siddharth-verma/cropyield-ml',
    liveDemoUrl: 'https://cropyield.studentsportfoliohub.demo',
    createdAt: '2026-11-12',
  },
  {
    id: 'proj_006',
    title: 'AutoInvoice PDF Parser CLI',
    description:
      'Command-line Python automation utility that extracts line items, GST numbers, and totals from scanned vendor invoices directly into structured CSV sheets.',
    category: 'Python',
    technologies: ['Python', 'PyMuPDF', 'Regex', 'Click'],
    studentName: 'Meera Joshi',
    studentCollege: 'SPPU Pune',
    studentCourse: 'MSc Computer Science',
    visualVariant: 'python',
    githubUrl: 'https://github.com/meera-joshi/autoinvoice-py',
    liveDemoUrl: 'https://autoinvoice.studentsportfoliohub.demo',
    createdAt: '2026-08-22',
  },
  {
    id: 'proj_007',
    title: 'TransitPulse Urban Ridership Study',
    description:
      'Exploratory data analysis notebook and interactive dashboard examining peak-hour metro congestion patterns across five Indian cities over 24 months.',
    category: 'Data Science',
    technologies: ['Python', 'Jupyter', 'Plotly', 'SQL'],
    studentName: 'Karthik Iyer',
    studentCollege: 'SRM Institute, Chennai',
    studentCourse: 'BSc Computer Science',
    visualVariant: 'data',
    githubUrl: 'https://github.com/karthik-iyer/transit-pulse',
    liveDemoUrl: 'https://transitpulse.studentsportfoliohub.demo',
    createdAt: '2026-11-28',
  },
];

export const INITIAL_SUBSCRIPTION: SubscriptionState = {
  status: 'Free',
  planName: 'Free Starter Plan',
  priceInr: 0,
  startDate: null,
  expiryDate: null,
  autoRenew: false,
  lastTransactionId: null,
  gatewayMode: 'sandbox',
};

export const INITIAL_PAYMENT_HISTORY: PaymentTransaction[] = [
  {
    transactionId: 'pay_sph_7f9a21bc40',
    orderId: 'order_sph_91dc420a',
    studentName: 'Rohan Kulkarni',
    studentEmail: 'rohan.k@coep.ac.in',
    planName: 'Student Portfolio Premium',
    amountInr: 99,
    method: 'Google Pay',
    status: 'Success',
    startDate: '2026-12-01',
    expiryDate: '2026-12-31',
    mode: 'sandbox',
  },
  {
    transactionId: 'pay_sph_5c2d89ef12',
    orderId: 'order_sph_73ae112b',
    studentName: 'Priya Nair',
    studentEmail: 'priya.nair@christ.edu.in',
    planName: 'Student Portfolio Premium',
    amountInr: 99,
    method: 'UPI',
    status: 'Success',
    startDate: '2026-12-05',
    expiryDate: '2027-01-04',
    mode: 'sandbox',
  },
  {
    transactionId: 'pay_sph_3e8b14ac77',
    orderId: 'order_sph_48fb901c',
    studentName: 'Siddharth Verma',
    studentEmail: 'siddharth.v@nitt.edu',
    planName: 'Student Portfolio Premium',
    amountInr: 99,
    method: 'PhonePe',
    status: 'Success',
    startDate: '2026-11-18',
    expiryDate: '2026-12-18',
    mode: 'sandbox',
  },
  {
    transactionId: 'pay_sph_1a4f66de93',
    orderId: 'order_sph_20ce754f',
    studentName: 'Meera Joshi',
    studentEmail: 'meera.joshi@sppu.edu.in',
    planName: 'Student Portfolio Premium',
    amountInr: 99,
    method: 'Debit Card',
    status: 'Success',
    startDate: '2026-12-12',
    expiryDate: '2027-01-11',
    mode: 'sandbox',
  },
  {
    transactionId: 'pay_sph_9b7e02ca55',
    orderId: 'order_sph_64aa318d',
    studentName: 'Karthik Iyer',
    studentEmail: 'karthik.iyer@srm.edu.in',
    planName: 'Student Portfolio Premium',
    amountInr: 99,
    method: 'Net Banking',
    status: 'Success',
    startDate: '2026-12-19',
    expiryDate: '2027-01-18',
    mode: 'sandbox',
  },
];

export const INITIAL_ADMIN_STUDENTS: AdminStudentRecord[] = [
  {
    id: 'stu_001',
    fullName: 'Ananya Deshmukh',
    email: 'ananya.deshmukh@college.edu.in',
    college: 'Fergusson College, Pune',
    course: 'BSc Computer Science',
    year: 'Third Year',
    portfolioSlug: 'ananya-deshmukh',
    projectCount: 2,
    membership: 'Free',
    expiryDate: '—',
    joinedDate: '2026-10-08',
  },
  {
    id: 'stu_002',
    fullName: 'Rohan Kulkarni',
    email: 'rohan.k@coep.ac.in',
    college: 'COEP Technological University',
    course: 'BTech Computer Engineering',
    year: 'Final Year',
    portfolioSlug: 'rohan-kulkarni',
    projectCount: 6,
    membership: 'Premium',
    expiryDate: '2026-12-31',
    joinedDate: '2026-09-14',
  },
  {
    id: 'stu_003',
    fullName: 'Priya Nair',
    email: 'priya.nair@christ.edu.in',
    college: 'Christ University, Bengaluru',
    course: 'BCA',
    year: 'Final Year',
    portfolioSlug: 'priya-nair',
    projectCount: 5,
    membership: 'Premium',
    expiryDate: '2027-01-04',
    joinedDate: '2026-10-02',
  },
  {
    id: 'stu_004',
    fullName: 'Siddharth Verma',
    email: 'siddharth.v@nitt.edu',
    college: 'NIT Trichy',
    course: 'MCA',
    year: 'Second Year',
    portfolioSlug: 'siddharth-verma',
    projectCount: 4,
    membership: 'Expired',
    expiryDate: '2026-12-18',
    joinedDate: '2026-08-29',
  },
  {
    id: 'stu_005',
    fullName: 'Meera Joshi',
    email: 'meera.joshi@sppu.edu.in',
    college: 'SPPU Pune',
    course: 'MSc Computer Science',
    year: 'Second Year',
    portfolioSlug: 'meera-joshi',
    projectCount: 7,
    membership: 'Premium',
    expiryDate: '2027-01-11',
    joinedDate: '2026-11-05',
  },
  {
    id: 'stu_006',
    fullName: 'Karthik Iyer',
    email: 'karthik.iyer@srm.edu.in',
    college: 'SRM Institute, Chennai',
    course: 'BSc Computer Science',
    year: 'Second Year',
    portfolioSlug: 'karthik-iyer',
    projectCount: 3,
    membership: 'Premium',
    expiryDate: '2027-01-18',
    joinedDate: '2026-11-21',
  },
];

export const MONTHLY_REVENUE_DEMO = [
  { month: 'Jul', amount: 18810 },
  { month: 'Aug', amount: 24750 },
  { month: 'Sep', amount: 31680 },
  { month: 'Oct', amount: 39600 },
  { month: 'Nov', amount: 46530 },
  { month: 'Dec', amount: 54450 },
];

export const SUPPORT_FAQS: FaqItem[] = [
  {
    id: 'faq_1',
    question: 'Who can create a portfolio on Students Portfolio Hub?',
    answer:
      'Any college student, postgraduate learner, or fresher from BSc CS, BCA, MSc CS, MCA, or Engineering streams can build and publish a structured portfolio with projects, skills, certificates, and resumes.',
  },
  {
    id: 'faq_2',
    question: 'What is included in the ₹99/month Premium Membership?',
    answer:
      'Premium unlocks unlimited project uploads, certificate and achievement galleries, a personalized portfolio URL, all three recruiter-ready templates, improved directory visibility, career prep guides, and curated internship resources.',
  },
  {
    id: 'faq_3',
    question: 'Will I be charged automatically every month?',
    answer:
      'No. We never charge your account automatically without your explicit opt-in consent during checkout. You can cancel recurring renewal or manually renew an expired membership anytime inside your Student Dashboard.',
  },
  {
    id: 'faq_4',
    question: 'Which payment methods are supported by Razorpay checkout?',
    answer:
      'Once live Razorpay credentials are configured on the server, checkout supports UPI, Google Pay, PhonePe, Debit Cards, Credit Cards, and Net Banking. In preview mode, a server-verified sandbox checkout lets you test the complete journey without real charges.',
  },
  {
    id: 'faq_5',
    question: 'How is my payment verified securely?',
    answer:
      'Your Razorpay Key Secret remains exclusively on the backend server. After checkout, the backend validates the order ID, payment ID, and HMAC-SHA256 cryptographic signature before activating your membership.',
  },
  {
    id: 'faq_6',
    question: 'Can I edit or update my portfolio after publishing?',
    answer:
      'Yes. Open the Portfolio Builder from the navigation bar or your Student Dashboard to update your bio, skills, photo, resume, projects, certificates, and template with instant live preview.',
  },
];
