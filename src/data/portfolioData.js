export const PROFILE = {
  name: 'Sanjitha Sridhar',
  firstName: 'SANJITHA',
  lastName: 'SRIDHAR',
  location: 'Bengaluru, India',
  email: 'sanjithasridhar2@gmail.com',
  phone: '+91 7624856472',
  linkedin: 'https://www.linkedin.com/in/sanjitha-sridhar-a3b693291',
  linkedinDisplay: 'linkedin.com/in/sanjitha-sridhar-a3b693291',
  github: 'https://github.com/sanjithasridhar',
  githubDisplay: 'github.com/sanjithasridhar',
  leetcode: '200+ LeetCode',
  summary:
    'Final-year Computer Science Engineering student and Full Stack Developer with internship experience at Infosys and Homely Hub. Builds web applications with React, Node.js, Flask, REST APIs, MongoDB, and MySQL alongside LLM-powered backends and machine learning models for healthcare.',
  quote: 'Turning complex AI and data into reliable, human-centered software.',
  education: {
    degree: 'B.E. in Computer Science and Engineering',
    institution: 'Don Bosco Institute of Technology (DBIT), Bengaluru',
    period: 'Sep 2023 – Jun 2027',
    cgpa: '8.7',
  },
};

export const HERO_HIGHLIGHTS = [
  { id: 'internships', icon: 'zap', label: '2 Industry Internships' },
  { id: 'leetcode', icon: 'search', label: '200+ DSA Solved' },
  { id: 'nasa', icon: 'star', label: 'NASA Galactic Solver' },
];

export const CAPABILITY_PILLARS = [
  {
    id: 'fullstack',
    icon: 'layers',
    title: 'FULL STACK WEB',
    description:
      'Responsive React.js, HTML5, and CSS3 frontends paired with Node.js and Flask backends.',
  },
  {
    id: 'llm',
    icon: 'brain',
    title: 'LLM & GEN-AI SYSTEMS',
    description:
      'Prompt architectures, multi-turn persona memory-state, and async LLM API orchestration.',
  },
  {
    id: 'ml',
    icon: 'activity',
    title: 'APPLIED MACHINE LEARNING',
    description:
      'Scikit-learn, Pandas, NumPy, Deep Learning, Neural Networks, and CNN diagnostic models.',
  },
  {
    id: 'apis',
    icon: 'server',
    title: 'SCALABLE REST APIS',
    description:
      'Concurrent batch processing pipelines, asynchronous programming, and structured JSON output.',
  },
  {
    id: 'databases',
    icon: 'database',
    title: 'SQL & NOSQL DATA',
    description:
      'Relational schemas in MySQL & SQL alongside flexible MongoDB document persistence.',
  },
  {
    id: 'core',
    icon: 'cpu',
    title: 'CORE CS & DSA',
    description:
      '200+ LeetCode problems solved across DSA, OOP, DBMS, OS, and Computer Networks.',
  },
];

export const EXPERIENCE_TABS = [
  {
    id: 'infosys',
    tabLabel: 'Infosys • AI Intern',
    eyebrow: 'JUL 2026 – OCT 2026 • INFOSYS',
    headline: 'AI SOFTWARE DEVELOPER INTERN',
    summary:
      'Engineered a synthetic user research backend for a petcare website using Python and Flask, integrating an LLM API to generate role-playing personas for automated product feedback.',
    bullets: [
      'Designed prompt architectures and memory-state handling to keep AI personas consistent across multi-turn interactions.',
      'Developed scalable REST APIs for concurrent batch surveys, orchestrating asynchronous LLM calls and parsing outputs into structured JSON.',
    ],
    stack: ['Python', 'Flask', 'LLM APIs', 'Async Programming', 'Prompt Design', 'JSON'],
  },
  {
    id: 'homelyhub',
    tabLabel: 'Homely Hub • Full Stack',
    eyebrow: 'AUG 2026 – SEP 2026 • HOMELY HUB',
    headline: 'FULL STACK DEVELOPER INTERN',
    summary:
      'Built an Airbnb-style rental listing website end-to-end as a full stack developer using React.js, Node.js, and relational SQL.',
    bullets: [
      'Developed modular React.js frontend components for browsing, inspecting, and managing rental listings.',
      'Implemented Node.js backend REST APIs connected cleanly to a structured SQL database.',
    ],
    stack: ['React.js', 'Node.js', 'REST APIs', 'SQL', 'JavaScript'],
  },
  {
    id: 'education',
    tabLabel: 'Education & Foundation',
    eyebrow: 'SEP 2023 – JUN 2027 • DBIT BENGALURU',
    headline: 'B.E. COMPUTER SCIENCE (8.7 CGPA)',
    summary:
      'Strong academic and competitive engineering foundation across algorithms, databases, operating systems, and applied machine learning.',
    bullets: [
      'Languages: JavaScript, Python, Java, SQL — plus Power BI, Git, GitHub, VS Code, and Jupyter Notebook.',
      'Recognized at NASA Space Apps Challenge 2025 (Galactic Problem Solver) and Byte for Bait 2025.',
    ],
    stack: ['Java', 'Python', 'JavaScript', 'MySQL', 'MongoDB', 'Scikit-learn'],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'femishield',
    title: 'FemiShield',
    subtitle: 'AI-Based Health Screening Web App',
    year: '2025',
    badge: '92% ACCURACY',
    category: 'Python • Flask • Scikit-learn',
    summary:
      'Full stack Flask web application for PCOS/PCOD and breast cancer risk screening from structured health and symptom data.',
    details: [
      'Built a full stack Flask web app accepting structured health and symptom inputs.',
      'Integrated Scikit-learn models for risk prediction, achieving 92% accuracy across 36 evaluated records.',
    ],
    stack: ['Python', 'Flask', 'Scikit-learn', 'HTML', 'CSS'],
  },
  {
    id: 'cancercare',
    title: 'Cancer Care AI',
    subtitle: 'Prediction & Patient Support Platform',
    year: '2025',
    badge: 'MERN + ML',
    category: 'React.js • Node.js • MongoDB',
    summary:
      'AI-powered full stack cancer risk prediction platform pairing a React.js, Node.js, and MongoDB stack with a patient support assistant.',
    details: [
      'Developed a responsive React.js frontend and Node.js REST API layer connected to MongoDB.',
      'Integrated an interactive healthcare assistant for patient guidance alongside the ML prediction module.',
    ],
    stack: ['Python', 'React.js', 'Node.js', 'MongoDB', 'Machine Learning', 'REST APIs'],
  },
  {
    id: 'spacebio',
    title: 'Space Bio AI',
    subtitle: 'NASA Space Apps Research Dashboard',
    year: '2025',
    badge: 'GALACTIC SOLVER',
    category: 'NASA Space Apps Challenge 2025',
    summary:
      'AI research insight dashboard summarizing NASA bioscience papers, built with a 4-member team and recognized as Galactic Problem Solver.',
    details: [
      'Collaborated in a 4-member team to summarize dense NASA biological research publications.',
      'Delivered an interactive web dashboard presenting concise AI research insights.',
    ],
    stack: ['Python', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'smartspecs',
    title: 'Smart Specs',
    subtitle: 'Real-Time Speech-to-Text Wearable',
    year: '2025',
    badge: 'BYTE FOR BAIT',
    category: 'Assistive Wearable Concept',
    summary:
      'Wearable smart-glasses concept built at Byte for Bait 2025 to convert live speech into real-time readable text for deaf users.',
    details: [
      'Designed an assistive wearable workflow transforming spoken dialogue into real-time captions.',
      'Prioritized clarity and accessibility for everyday face-to-face conversations.',
    ],
    stack: ['Speech-to-Text', 'Assistive UX', 'Product Prototyping'],
  },
];

export const CERTIFICATIONS = [
  { title: 'Programming in Java', issuer: 'IIT Kharagpur' },
  { title: 'Software Project Management', issuer: 'IIT Kharagpur' },
  { title: 'DBMS and SQL', issuer: 'Infosys' },
  { title: 'Python for Data Science', issuer: 'Infosys' },
  { title: 'Generative AI with LLMs', issuer: 'Coursera (Ongoing)' },
];
