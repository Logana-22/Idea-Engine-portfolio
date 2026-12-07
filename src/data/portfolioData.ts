export interface OrbitDestination {
  id: string;
  code: string;
  label: string;
  href: string;
  orbitRadius: number;
  tiltX: number;
  tiltZ: number;
  angle: number;
  color: string;
}

export interface ProjectCaseStudy {
  id: string;
  number: string;
  environmentTag: string;
  title: string;
  subtitle: string;
  domain: string;
  sceneType: 'revenora' | 'chargewise' | 'equipment' | 'edbytes';
  environmentImage: string;
  accentColor: string;
  summary: string;
  highlights: string[];
  problemStatement: string;
  proposedSolution: string;
  contribution: string;
  techStack: string[];
  implementationDetails: string[];
  githubUrl?: string;
  liveUrl?: string;
  availabilityNote?: string;
}

export interface LabArtifact {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillStar {
  id: string;
  label: string;
  constellation: 'Core Languages' | 'Web Architecture' | 'AI & Intelligence' | 'Data & Systems';
  x: number;
  y: number;
  magnitude: 'bright' | 'standard';
  description: string;
  connections: string[];
  relatedProjects: string[];
}

export interface AchievementStar {
  id: string;
  title: string;
  rank: string;
  event: string;
  date: string;
  category: string;
  magnitude: 'supergiant' | 'pulsar';
  x: number;
  y: number;
  description: string;
  teamRole?: string;
  image?: string;
  link?: string;
}

export interface JourneyOrbitNode {
  id: string;
  period: string;
  type: 'Education' | 'Internship' | 'Hackathon' | 'Certification';
  orbitLabel: string;
  title: string;
  organization: string;
  detail: string;
  certificateImage?: string;
}

export interface CertificateItem {
  id: string;
  issuer: string;
  title: string;
  image: string;
}

export const IDENTITY = {
  brand: 'THE IDEA ENGINE',
  tagline: 'A UNIVERSE BUILT FROM CURIOSITY',
  name: 'LOGANA LATCHMI E.',
  shortName: 'Logana Latchmi E',
  roleLine: 'DIGITAL ENGINEER | WEB & AI DEVELOPER',
  heroQuote: 'A CURIOUS MIND. AN INFINITE POSSIBILITY.',
  heroSupport: 'Exploring ideas. Building intelligent solutions. Creating meaningful technology.',
  closingStatement: "EVERY GREAT SYSTEM BEGINS WITH A QUESTION. WHAT'S YOURS?",
  degree: 'B.E. Computer Science and Engineering (Pursuing)',
  college: 'SNS College of Engineering',
  location: 'Coimbatore, India',
  academicYears: '2024 – 2028',
  cgpa: '8.4',
  email: 'loganalatchmie@gmail.com',
  phone: '+91 98650 55111',
  linkedin: 'https://www.linkedin.com/in/logana-latchmi-e/',
  github: 'https://github.com/Logana-22',
  leetcode: 'https://leetcode.com/u/Logana_2006_/',
  portraitUrl: '/assets/profile_star.jpg',
  resumeUrl: '/assets/resume.png',
};

export const ORBIT_DESTINATIONS: OrbitDestination[] = [
  {
    id: 'about',
    code: '01',
    label: 'ABOUT',
    href: '#about',
    orbitRadius: 2.15,
    tiltX: 0.42,
    tiltZ: -0.2,
    angle: 1.18,
    color: '#65DDF5',
  },
  {
    id: 'projects',
    code: '02',
    label: 'PROJECTS',
    href: '#projects',
    orbitRadius: 2.35,
    tiltX: -0.34,
    tiltZ: 0.24,
    angle: 4.35,
    color: '#4B8DFF',
  },
  {
    id: 'skills',
    code: '03',
    label: 'SKILLS',
    href: '#skills',
    orbitRadius: 2.65,
    tiltX: 0.26,
    tiltZ: 0.36,
    angle: 5.15,
    color: '#EAF5FF',
  },
  {
    id: 'achievements',
    code: '04',
    label: 'ACHIEVEMENTS',
    href: '#achievements',
    orbitRadius: 2.25,
    tiltX: -0.48,
    tiltZ: -0.26,
    angle: 2.15,
    color: '#6854B8',
  },
  {
    id: 'education',
    code: '05',
    label: 'EDUCATION',
    href: '#education',
    orbitRadius: 2.55,
    tiltX: 0.18,
    tiltZ: -0.36,
    angle: 1.82,
    color: '#65DDF5',
  },
];

export const INTERESTS = [
  'Web Development',
  'Artificial Intelligence',
  'Generative AI Systems',
  'Workflow Automation',
  'Data Analytics',
  'Collaborative Innovation',
];

export const PLANET_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'revenora-ai',
    number: '01',
    environmentTag: 'Healthcare Intelligence Environment',
    title: 'REVENORA AI',
    subtitle: 'Intelligent Claim Quality & Validation Platform',
    domain: 'Healthcare AI & Compliance',
    sceneType: 'revenora',
    environmentImage: '/assets/projects/revenora_env.jpg',
    accentColor: '#65DDF5',
    summary:
      'A healthcare intelligence platform built to validate claim quality, verify medical coding alignment, surface compliance gaps, and automate claim-to-claim review workflows.',
    highlights: [
      'Healthcare AI',
      'Claim Quality Validation',
      'Medical Coding',
      'Compliance Checks',
      'Workflow Automation',
    ],
    problemStatement:
      'Healthcare revenue operations frequently face claim rejections and processing bottlenecks due to coding inconsistencies, missing documentation, and manual compliance verification.',
    proposedSolution:
      'Revenora AI introduces an intelligent claim-to-claim validation engine that cross-checks medical coding criteria and compliance rules automatically before claim submission.',
    contribution:
      'Architected the claim-to-claim validation flow, structured compliance rule checks, and designed the intelligent workflow orchestration layer.',
    techStack: ['Python', 'Artificial Intelligence', 'Generative AI', 'Workflow Automation', 'Git and GitHub'],
    implementationDetails: [
      'Claim-to-claim validation structure designed to identify coding mismatches and compliance gaps early.',
      'Modular validation layers separating medical coding checks, compliance logic, and review routing.',
      'Structured diagnostic output designed for clear, auditable human review.',
    ],
    availabilityNote:
      'Project architecture and validation design documented; live deployment and screenshots are being prepared.',
  },
  {
    id: 'chargewise-ev',
    number: '02',
    environmentTag: 'Electric Mobility & Charging Network',
    title: 'CHARGEWISE EV',
    subtitle: 'AI-Powered EV Intelligence & Battery Guidance System',
    domain: 'Electric Mobility & Energy Grid',
    sceneType: 'chargewise',
    environmentImage: '/assets/projects/chargewise_env.jpg',
    accentColor: '#4B8DFF',
    summary:
      'A smart EV charging management platform helping drivers locate nearby charging stations, monitor charging status in real time, estimate charging costs, and receive intelligent charging recommendations.',
    highlights: [
      'Station Discovery',
      'Real-Time Status Tracking',
      'Cost Estimation',
      'Charging Recommendations',
    ],
    problemStatement:
      'Electric vehicle drivers often encounter fragmented station availability, unclear charging cost estimates, and uncertainty around optimal charging schedules.',
    proposedSolution:
      'ChargeWise EV brings station discovery, real-time status monitoring, cost estimation, and data-informed charging guidance together in one responsive web application.',
    contribution:
      'Built the responsive React frontend, implemented Node.js backend logic, integrated Firebase data storage, and processed charging station datasets in Google Colab.',
    techStack: ['React', 'Node.js', 'JavaScript', 'HTML', 'CSS', 'Google Colab', 'Firebase'],
    implementationDetails: [
      'Responsive React interface presenting nearby station details, live charging status, and estimated charging costs.',
      'Node.js backend services paired with Firebase for charging station management and real-time updates.',
      'Charging station datasets analyzed and prepared in Google Colab to power intelligent charging recommendations.',
    ],
    availabilityNote:
      'Verified from portfolio and resume; public repository and live deployment URL are not yet linked.',
  },
  {
    id: 'equipment-failure-detection',
    number: '03',
    environmentTag: 'Industrial Sensor & Predictive Diagnostics',
    title: 'EQUIPMENT FAILURE DETECTION',
    subtitle: 'Predictive Maintenance & Sensor Anomaly Intelligence',
    domain: 'Industrial Telemetry & Predictive Analytics',
    sceneType: 'equipment',
    environmentImage: '/assets/projects/equipment_env.jpg',
    accentColor: '#6854B8',
    summary:
      'An AI-powered predictive maintenance system that monitors equipment health from sensor data, detects abnormal operating behavior early, and generates proactive maintenance alerts.',
    highlights: [
      'Sensor Telemetry',
      'Abnormal Behavior Detection',
      'Automated Alerts',
      'Maintenance Dashboard',
    ],
    problemStatement:
      'Unplanned machinery failures disrupt operations and escalate maintenance costs when organizations rely on reactive repairs instead of early anomaly detection.',
    proposedSolution:
      'A continuous sensor-monitoring and predictive maintenance system that evaluates equipment behavior patterns, syncs health state to Firebase, and triggers automated n8n alerts.',
    contribution:
      'Developed Python predictive analysis logic for abnormal equipment behavior, connected Firebase telemetry storage, automated alerting via n8n, and designed the monitoring dashboard.',
    techStack: ['Python', 'Artificial Intelligence', 'IoT Sensors', 'Firebase', 'n8n'],
    implementationDetails: [
      'Sensor telemetry ingestion tracking abnormal equipment patterns before failure occurs.',
      'Monitoring dashboard built to visualize equipment health and alert triggers.',
      'Automated n8n alert workflows synchronized with Firebase for timely operator notifications.',
    ],
    availabilityNote:
      'Verified from portfolio and resume; public repository and live deployment URL are not yet linked.',
  },
  {
    id: 'edbytes-data-analytics',
    number: '04',
    environmentTag: 'Analytical Dashboards & Data Streams',
    title: 'EDBYTES DATA ANALYTICS',
    subtitle: 'Data Preprocessing, Feature Engineering & Visual Intelligence',
    domain: 'Data Analytics & Decision Systems',
    sceneType: 'edbytes',
    environmentImage: '/assets/projects/edbytes_env.jpg',
    accentColor: '#EAF5FF',
    summary:
      'Data analytics work centered on structured dataset preprocessing, feature engineering, exploratory visualization, and SQL-backed reporting grounded in verified analytics training and internship work.',
    highlights: [
      'Data Preprocessing',
      'Feature Engineering',
      'Exploratory Visualization',
      'SQL & BI Foundations',
    ],
    problemStatement:
      'Raw multi-source datasets often suffer from noise, missing values, and unengineered attributes that prevent clear analytical interpretation.',
    proposedSolution:
      'Apply disciplined preprocessing, feature engineering, SQL querying, and visual synthesis workflows to transform raw datasets into structured insights.',
    contribution:
      'Performed data preprocessing, feature engineering, and visualization on industry-oriented datasets during the Appin Technology internship alongside Databricks SQL & AI/BI training.',
    techStack: ['Python', 'Data Analytics', 'SQL', 'Databricks', 'Feature Engineering'],
    implementationDetails: [
      'Data cleaning, normalization, and feature engineering workflows across industry-oriented datasets.',
      'SQL querying and BI analysis grounded in Databricks SQL & AI/BI Fundamentals.',
      'Specific EDBytes dataset metrics and repository links are intentionally omitted rather than invented until published.',
    ],
    availabilityNote:
      'Grounded strictly in verified Data Analytics experience; EDBytes-specific screenshots and repository links are pending publication.',
  },
];

export const COSMIC_ARCHIVE: LabArtifact[] = [
  {
    id: 'creator-planet',
    title: 'Creator Planet: Asgard (Funobotz)',
    category: "3D Three.js Adventure • VIT Gravitas'26 Top 10",
    description:
      'Playable 3D vertical-slice world-building game featuring 4 animated Funobotz companions and a 3-stage Water Restoration Engineering Puzzle.',
    tech: ['Three.js', 'TypeScript', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 'itinerary-creator',
    title: 'AI-Powered Itinerary Creator',
    category: 'Generative AI • Automation',
    description:
      'Generates personalized travel itineraries tailored to preferences, budget, duration, and destination using Gemini API and n8n webhooks.',
    tech: ['Python', 'Streamlit', 'Gemini API', 'n8n'],
  },
  {
    id: 'careerforge-ai',
    title: 'CareerForge AI',
    category: 'AI Interview Readiness Analyzer',
    description:
      'Provides interview readiness scoring, resume analysis, skill gap detection, and personalized improvement plans.',
    tech: ['JavaScript', 'AI APIs', 'Lovable AI'],
    liveUrl: 'https://rapid-readiness-ai.lovable.app',
  },
  {
    id: 'rag-capstone',
    title: 'Research Paper QA System (RAG)',
    category: 'Analytics Vidhya Pinnacle Plus Capstone',
    description:
      'Multi-PDF Retrieval-Augmented Generation pipeline indexing AI research papers in FAISS with Similarity/MMR search and page-level citations.',
    tech: ['Python', 'FAISS', 'Sentence-Transformers', 'Streamlit'],
  },
];

export const SKILL_STARS: SkillStar[] = [
  {
    id: 'python',
    label: 'Python',
    constellation: 'Core Languages',
    x: 24,
    y: 30,
    magnitude: 'bright',
    description:
      'Primary language for artificial intelligence pipelines, predictive maintenance logic, data preprocessing, and backend automation.',
    connections: ['ai', 'genai', 'data-analytics', 'sql', 'git'],
    relatedProjects: ['Revenora AI', 'Equipment Failure Detection', 'EDBytes Data Analytics', 'AI Itinerary Creator'],
  },
  {
    id: 'java',
    label: 'Java',
    constellation: 'Core Languages',
    x: 11,
    y: 48,
    magnitude: 'standard',
    description:
      'Strong foundation in object-oriented programming, core data structures, and algorithmic problem solving.',
    connections: ['python', 'javascript', 'git'],
    relatedProjects: ['LeetCode 200+ Day Streak', 'B.E. CSE Academic Systems'],
  },
  {
    id: 'react',
    label: 'React',
    constellation: 'Web Architecture',
    x: 47,
    y: 18,
    magnitude: 'bright',
    description:
      'Component-based frontend engineering for interactive user experiences, real-time dashboards, and 3D-integrated web apps.',
    connections: ['javascript', 'html', 'css', 'nodejs', 'git'],
    relatedProjects: ['ChargeWise EV', 'The Idea Engine Cosmic Portfolio'],
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    constellation: 'Web Architecture',
    x: 40,
    y: 39,
    magnitude: 'bright',
    description:
      'Core web scripting language powering dynamic interfaces, API integration, and interactive Three.js/TypeScript systems.',
    connections: ['react', 'html', 'css', 'nodejs', 'java', 'gemini'],
    relatedProjects: ['ChargeWise EV', 'CareerForge AI', 'Creator Planet: Asgard'],
  },
  {
    id: 'html',
    label: 'HTML',
    constellation: 'Web Architecture',
    x: 20,
    y: 66,
    magnitude: 'standard',
    description:
      'Semantic document structure, accessible landmarks, and clean markup foundations across web applications.',
    connections: ['css', 'javascript', 'react'],
    relatedProjects: ['ChargeWise EV', 'AI Itinerary Creator', 'InternPe Web Projects'],
  },
  {
    id: 'css',
    label: 'CSS',
    constellation: 'Web Architecture',
    x: 31,
    y: 78,
    magnitude: 'standard',
    description:
      'Responsive layouts, modern grid/flex architecture, visual hierarchy, and smooth motion styling.',
    connections: ['html', 'javascript', 'react'],
    relatedProjects: ['ChargeWise EV', 'AI Itinerary Creator', 'InternPe Web Projects'],
  },
  {
    id: 'nodejs',
    label: 'Node.js',
    constellation: 'Web Architecture',
    x: 64,
    y: 26,
    magnitude: 'standard',
    description:
      'Server-side JavaScript environment used to build backend routes, data orchestration, and charging platform logic.',
    connections: ['javascript', 'react', 'n8n', 'sql'],
    relatedProjects: ['ChargeWise EV'],
  },
  {
    id: 'ai',
    label: 'Artificial Intelligence',
    constellation: 'AI & Intelligence',
    x: 54,
    y: 55,
    magnitude: 'bright',
    description:
      'Designing intelligent decision systems for healthcare claim validation, predictive maintenance, and smart recommendations.',
    connections: ['python', 'genai', 'gemini', 'data-analytics'],
    relatedProjects: ['Revenora AI', 'Equipment Failure Detection', 'ChargeWise EV'],
  },
  {
    id: 'genai',
    label: 'Generative AI',
    constellation: 'AI & Intelligence',
    x: 68,
    y: 47,
    magnitude: 'bright',
    description:
      'Building grounded LLM workflows, retrieval-augmented generation (RAG) pipelines, and prompt-driven assistants.',
    connections: ['ai', 'gemini', 'python', 'n8n'],
    relatedProjects: ['Revenora AI', 'Research Paper QA (RAG)', 'CareerForge AI'],
  },
  {
    id: 'gemini',
    label: 'Gemini API',
    constellation: 'AI & Intelligence',
    x: 82,
    y: 36,
    magnitude: 'standard',
    description:
      'Integrating Google Gemini models into interactive applications for personalized scheduling and structured reasoning.',
    connections: ['genai', 'ai', 'n8n', 'javascript'],
    relatedProjects: ['AI-Powered Itinerary Creator', 'Revenora AI'],
  },
  {
    id: 'n8n',
    label: 'n8n',
    constellation: 'AI & Intelligence',
    x: 88,
    y: 56,
    magnitude: 'standard',
    description:
      'Automated workflow orchestration connecting webhooks, AI APIs, Firebase events, and alert pipelines.',
    connections: ['gemini', 'genai', 'nodejs'],
    relatedProjects: ['Equipment Failure Detection', 'AI-Powered Itinerary Creator'],
  },
  {
    id: 'data-analytics',
    label: 'Data Analytics',
    constellation: 'Data & Systems',
    x: 49,
    y: 80,
    magnitude: 'bright',
    description:
      'Data preprocessing, feature engineering, exploratory visualization, and extracting actionable insights from datasets.',
    connections: ['python', 'sql', 'ai'],
    relatedProjects: ['EDBytes Data Analytics', 'ChargeWise EV', 'Appin Technology Internship'],
  },
  {
    id: 'sql',
    label: 'SQL',
    constellation: 'Data & Systems',
    x: 68,
    y: 83,
    magnitude: 'standard',
    description:
      'Structured querying, relational modeling, and analytical reporting certified via Databricks SQL.',
    connections: ['data-analytics', 'python', 'nodejs'],
    relatedProjects: ['EDBytes Data Analytics', 'Databricks SQL Certification'],
  },
  {
    id: 'git',
    label: 'Git and GitHub',
    constellation: 'Data & Systems',
    x: 84,
    y: 74,
    magnitude: 'standard',
    description:
      'Version control, collaborative team workflows, and open-source repository management across hackathon builds.',
    connections: ['python', 'java', 'react', 'nodejs'],
    relatedProjects: ['Revenora AI', 'Creator Planet: Asgard', 'CareerForge AI'],
  },
];

export const ACHIEVEMENTS_CONSTELLATION: AchievementStar[] = [
  {
    id: 'swafinix',
    title: 'SWAFINIX Global AI Agent Hackathon',
    rank: 'Global Top 10 (2500+ Participants) • State 1st',
    event: 'SWAFINIX AI Hackathon 2025 — Hospitality & Travel',
    date: '2025',
    category: 'Global Recognition',
    magnitude: 'supergiant',
    x: 20,
    y: 28,
    description:
      'Secured Global Rank 10 out of 2,500+ participants and State 1st by developing an AI-powered hospitality & travel solution with Team Innovators.',
    teamRole: 'Documentation Creator — Team Innovators (II CSE 2024–28, SNS Institutions)',
    image: '/assets/swafinix.jpg',
  },
  {
    id: 'pathway',
    title: 'Pathway GenAI Hackathon',
    rank: 'Top 30 among 2,200+ Participants',
    event: 'Pathway Generative AI Hackathon',
    date: '2025–2026',
    category: 'Global Recognition',
    magnitude: 'supergiant',
    x: 42,
    y: 19,
    description:
      'Ranked in the Top 30 among 2,200+ competing builders by engineering a real-time Generative AI solution.',
  },
  {
    id: 'funobotz',
    title: 'Funobotz World-Building Game',
    rank: "Top 10 — VIT Gravitas'26",
    event: "Creator Planet Hackathon @ VIT Gravitas'26",
    date: '2026',
    category: '3D & Game Engineering',
    magnitude: 'supergiant',
    x: 68,
    y: 25,
    description:
      'Achieved Top 10 at VIT Gravitas’26 with Creator Planet: Asgard, a 3D Three.js world-building adventure featuring 4 animated Funobotz and a water-restoration systems puzzle.',
  },
  {
    id: 'maayai',
    title: 'MAAYAI Gaming Hackathon',
    rank: '4th Place',
    event: 'MAAYAI Gaming Hackathon',
    date: '2026',
    category: '3D & Game Engineering',
    magnitude: 'supergiant',
    x: 84,
    y: 44,
    description:
      'Earned 4th Place in the MAAYAI Gaming Hackathon through interactive gameplay engineering and rapid team execution.',
  },
  {
    id: 'vit-tetherx',
    title: 'VIT Chennai "TetherX" Hackathon',
    rank: 'Finalist',
    event: 'CodeChef VIT Chennai Chapter — VIT Chennai',
    date: 'Mar 2026',
    category: 'National Hackathon',
    magnitude: 'pulsar',
    x: 56,
    y: 52,
    description:
      'Selected as a Finalist at the TetherX hackathon hosted by CodeChef VIT Chennai (06–07 Mar 2026).',
    image: '/assets/vit.jpg',
  },
  {
    id: 'leetcode',
    title: 'LeetCode Coding Streak',
    rank: '200+ Days Daily Coding Streak',
    event: 'LeetCode Daily Challenge',
    date: '2025–2026',
    category: 'Engineering Discipline',
    magnitude: 'pulsar',
    x: 31,
    y: 62,
    description:
      'Maintained a 200+ day daily coding streak solving algorithmic problems consistently.',
    image: '/assets/leetcode.jpg',
    link: 'https://leetcode.com/u/Logana_2006_/',
  },
  {
    id: 'hackspora',
    title: 'HackSpora 2K25',
    rank: 'National 24-Hour Hackathon Participant',
    event: 'Karpagam Academy of Higher Education',
    date: 'Sep 2025',
    category: 'National Hackathon',
    magnitude: 'pulsar',
    x: 16,
    y: 77,
    description:
      'Competed in the 24-hour national-level HackSpora 2K25 hackathon (12–13 Sep 2025).',
    image: '/assets/hackspora.jpg',
  },
  {
    id: 'mobilityx',
    title: 'MobilityX 2.0 (IEEE VTS)',
    rank: 'Smart Mobility Innovation Participant',
    event: 'IEEE VTS Student Branch Chapter — KPRIET',
    date: 'Sep 2025',
    category: 'National Hackathon',
    magnitude: 'pulsar',
    x: 73,
    y: 76,
    description:
      'Collaborated on smart mobility and future transportation solutions during IEEE VTS MobilityX 2.0 (26–27 Sep 2025).',
    image: '/assets/mobility.jpg',
  },
];

export const JOURNEY_ORBITS: JourneyOrbitNode[] = [
  {
    id: 'edu-cse',
    period: '2024 — 2028',
    type: 'Education',
    orbitLabel: 'Orbit I • Foundation',
    title: 'B.E. Computer Science and Engineering (Pursuing)',
    organization: 'SNS College of Engineering, Coimbatore',
    detail:
      'Undergraduate Computer Science & Engineering student (CGPA: 8.4) focused on software engineering, AI systems, and collaborative design thinking. Prior schooling: HSC 90% & SSLC 95% at Nagamani Ammal Memorial Higher Secondary School.',
  },
  {
    id: 'intern-internpe',
    period: 'Jun — Jul 2025',
    type: 'Internship',
    orbitLabel: 'Orbit II • Web Craft',
    title: 'Web Development Intern',
    organization: 'InternPe',
    detail:
      'Built responsive web applications using HTML, CSS, and JavaScript during a structured summer internship (30 Jun 2025 – 27 Jul 2025).',
    certificateImage: '/assets/internpe.png',
  },
  {
    id: 'hackathons-orbit',
    period: '2025 — 2026',
    type: 'Hackathon',
    orbitLabel: 'Orbit III • Exploration',
    title: 'Hackathons & Team Engineering',
    organization: "SWAFINIX • Pathway • VIT Gravitas'26 • MAAYAI • TetherX • HackSpora • MobilityX",
    detail:
      "Built AI agents, healthcare claim validators, and 3D WebGL worlds across national and global hackathons—achieving SWAFINIX Global Top 10 & State 1st, Pathway Top 30, VIT Gravitas'26 Top 10, and MAAYAI 4th Place.",
  },
  {
    id: 'intern-appin',
    period: 'Jun — Jul 2026',
    type: 'Internship',
    orbitLabel: 'Orbit IV • Data Intelligence',
    title: 'Data Analytics Intern',
    organization: 'Appin Technology, Coimbatore',
    detail:
      'Completed 30-day internship (05 Jun 2026 – 05 Jul 2026) executing data preprocessing, feature engineering, visualization, and analytics on industry-oriented datasets.',
    certificateImage: '/assets/appin.png',
  },
  {
    id: 'certs-orbit',
    period: '2025 — Present',
    type: 'Certification',
    orbitLabel: 'Orbit V • Mastery',
    title: 'Workshops, Certifications & Capstone Learning',
    organization: 'Databricks • IBM SkillsBuild • Analytics Vidhya • ByteXL',
    detail:
      'Completed industry certifications in Databricks SQL & AI/BI Fundamentals, IBM SkillsBuild Web Development, Analytics Vidhya Pinnacle Plus (RAG Capstone), and ByteXL Python & Digital Marketing.',
  },
];

export const PINNACLE_FEATURED_CERTIFICATE = {
  issuer: 'Analytics Vidhya',
  title: 'Pinnacle Plus Program — AI Accelerator Program',
  recipient: 'LOGANA LATCHMI E',
  date: '30-09-26',
  certificationId: 'ILROCXVHWU',
  image: '/assets/certificates/pinnacle_plus_official.png',
};

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'databricks-sql',
    issuer: 'Databricks',
    title: 'SQL Fundamentals',
    image: '/assets/certificates/databrick2.jpg',
  },
  {
    id: 'databricks-aibi',
    issuer: 'Databricks',
    title: 'AI / BI Fundamentals',
    image: '/assets/certificates/databrick.jpg',
  },
  {
    id: 'ibm-web',
    issuer: 'IBM SkillsBuild',
    title: 'Web Development',
    image: '/assets/certificates/ibm.jpg',
  },
  {
    id: 'av-pinnacle',
    issuer: 'Analytics Vidhya',
    title: 'Pinnacle Plus Program (AI Accelerator)',
    image: '/assets/certificates/pinnacle_plus_official.png',
  },
  {
    id: 'bytexl-python',
    issuer: 'ByteXL',
    title: 'Python for Placement Training',
    image: '/assets/certificates/python_bytexl.jpg',
  },
  {
    id: 'bytexl-dm',
    issuer: 'ByteXL',
    title: 'Digital Marketing',
    image: '/assets/certificates/bytexl.jpg',
  },
];
