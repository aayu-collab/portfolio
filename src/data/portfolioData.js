export const PERSONAL_INFO = {
  name: 'Ayushi Rai',
  initials: 'AR',
  avatarUrl: '/profile.jpg',
  email: 'aayuknwn@gmail.com',
  location: 'Ghaziabad, Uttar Pradesh',
  headline: 'Building Ideas Into Real-World Digital Experiences.',
  subheading:
    'Computer Science Engineering Student | Software Developer | AI/ML Enthusiast',
  heroIntro:
    'I design and engineer practical software systems—bridging full-stack web development, applied machine learning, and computer vision into clean, impactful products.',
  animatedInterests: [
    'Full-Stack Software Development',
    'Applied AI & Deep Learning Systems',
    'Computer Vision & Predictive ML',
    'Data Structures & Algorithmic Problem Solving',
  ],
  resumeUrl: '/Ayushi_Rai_Resume.pdf',
  resumeFilename: 'Ayushi_Rai_Resume.pdf',
  profiles: {
    github: 'https://github.com/aayu-collab',
    linkedin: 'https://www.linkedin.com/in/ayushi-rai-130a1632b/',
    leetcode: 'https://leetcode.com/u/a_u_sii/',
  },
};

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'profiles', label: 'Profiles' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_CONTENT = {
  paragraphs: [
    "I'm a Computer Science and Engineering undergraduate at IMS Engineering College (IMSEC, AKTU) in Ghaziabad with a strong focus on building software that solves tangible, real-world problems. My curiosity spans across full-stack application engineering, artificial intelligence, and algorithmic problem-solving.",
    'From developing AeroTwin—an AI-enabled digital twin prototype for MALE UAV engine health monitoring showcased at Smart India Hackathon (SIH)—to building a MediaPipe Holistic sign language recognition platform with text-to-speech and safety-indexed mobile systems, I enjoy taking ideas from early architecture to functional, user-ready products.',
    "I'm continuously expanding my engineering toolkit across Core CS fundamentals, contributing to open-source communities like GirlScript Summer of Code (GSSoC '25), and looking for opportunities to learn from experienced teams and contribute to impactful software products.",
  ],
  pillars: [
    {
      title: 'Practical Engineering',
      description:
        'Focused on clean architecture, RESTful APIs, maintainable codebases, and shipping end-to-end applications for real users.',
      accent: 'purple',
    },
    {
      title: 'Applied AI & Computer Vision',
      description:
        'Hands-on experience integrating LSTM networks, Scikit-learn, MediaPipe Holistic pipelines, and LLM APIs into interactive tools.',
      accent: 'blue',
    },
    {
      title: 'Strong CS Foundations',
      description:
        'Grounded in Data Structures & Algorithms, OOPs, DBMS, Operating Systems, and Computer Networks alongside daily coding in C++ and Python.',
      accent: 'violet',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core coding & query fluency',
    accent: 'purple',
    skills: [
      { name: 'C++', tag: 'DSA & Logic' },
      { name: 'Python', tag: 'AI/ML & Scripting' },
      { name: 'JavaScript', tag: 'Web & Async' },
      { name: 'SQL', tag: 'Relational Queries' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive & interactive interfaces',
    accent: 'blue',
    skills: [
      { name: 'HTML', tag: 'Semantic Markup' },
      { name: 'CSS', tag: 'Modern Layouts' },
      { name: 'React.js', tag: 'Component UI' },
      { name: 'Tailwind CSS', tag: 'Design Systems' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs & server-side architecture',
    accent: 'violet',
    skills: [
      { name: 'Node.js', tag: 'Runtime' },
      { name: 'Express.js', tag: 'API Framework' },
      { name: 'Flask', tag: 'Python Web' },
      { name: 'REST APIs', tag: 'Service Design' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Structured & document persistence',
    accent: 'blue',
    skills: [
      { name: 'MongoDB', tag: 'NoSQL' },
      { name: 'SQLite', tag: 'Relational' },
    ],
  },
  {
    id: 'corecs',
    title: 'Core CS Fundamentals',
    subtitle: 'Software engineering & systems theory',
    accent: 'violet',
    skills: [
      { name: 'Data Structures & Algorithms', tag: 'Problem Solving' },
      { name: 'OOPs', tag: 'Design' },
      { name: 'DBMS', tag: 'Data Systems' },
      { name: 'Operating Systems', tag: 'Concurrency' },
      { name: 'Computer Networks', tag: 'Protocols' },
    ],
  },
  {
    id: 'aiml',
    title: 'AI / ML & Developer Tools',
    subtitle: 'Deep learning, computer vision, data & workflow',
    accent: 'purple',
    skills: [
      { name: 'TensorFlow/Keras', tag: 'Deep Learning' },
      { name: 'Scikit-learn', tag: 'ML Modeling' },
      { name: 'OpenCV', tag: 'Computer Vision' },
      { name: 'MediaPipe', tag: 'Holistic Landmarks' },
      { name: 'Pandas', tag: 'Data Analysis' },
      { name: 'NumPy', tag: 'Numerical Computing' },
      { name: 'Plotly', tag: 'Visualization' },
      { name: 'Git', tag: 'Version Control' },
      { name: 'GitHub', tag: 'Collaboration' },
      { name: 'VS Code', tag: 'IDE' },
      { name: 'Streamlit', tag: 'ML Dashboards' },
    ],
  },
];

// Placeholder repository links point to Ayushi's GitHub repositories tab
// until individual repository URLs are published. Replace `githubUrl` with the
// exact repository URL for each project when ready.
const GITHUB_REPOS_PLACEHOLDER = 'https://github.com/aayu-collab?tab=repositories';

export const PROJECTS = [
  {
    id: 'aerotwin',
    name: 'AeroTwin',
    category: 'AI / ML',
    title: 'AI-Enabled Real-Time Digital Twin for MALE UAV Engine Health Monitoring',
    description:
      'An AI-enabled digital twin prototype for real-time health monitoring, fault prediction, and Remaining Useful Life (RUL) estimation of MALE UAV piston engines using simulated telemetry data.',
    highlights: [
      'Built an interactive Streamlit and Plotly dashboard to visualize engine parameters, detect abnormal conditions, and monitor engine health.',
      'Developed LSTM-based temporal sequence modeling with TensorFlow/Keras for predictive maintenance and fault detection.',
      'Explored Remaining Useful Life (RUL) estimation workflows powered by Pandas and NumPy to support mission reliability.',
    ],
    techStack: [
      'Python',
      'Streamlit',
      'TensorFlow/Keras',
      'LSTM',
      'Pandas',
      'NumPy',
      'Plotly',
    ],
    githubUrl: GITHUB_REPOS_PLACEHOLDER,
    isPlaceholderRepo: true,
    accent: 'from-[#DEB67C]/20 via-[#9A8168]/12 to-[#614E3E]/30',
    borderAccent: 'group-hover:border-[#DEB67C]/55',
    badgeColor: 'text-[#F5EBD4] border-[#DEB67C]/40 bg-[#614E3E]/55',
    visualType: 'aerotwin',
  },
  {
    id: 'safeher',
    name: 'SafeHer',
    category: 'Full-Stack',
    title: 'Smart Women Safety Application',
    description:
      'A women safety application featuring location-based safety indexing, voice-activated SOS alerts, live location sharing, a community-assisted alert system, and an AI-powered safety assistant.',
    highlights: [
      'Location-based safety indexing with Google Maps API to help users identify potentially unsafe localities.',
      'Voice-activated SOS feature to trigger emergency alerts and share live location with trusted contacts during emergencies.',
      'Community-assisted alert system and AI-powered safety assistant backed by Node.js APIs and MongoDB.',
    ],
    techStack: ['Flutter', 'Node.js', 'MongoDB', 'Google Maps API', 'APIs'],
    githubUrl: GITHUB_REPOS_PLACEHOLDER,
    isPlaceholderRepo: true,
    accent: 'from-[#9A8168]/25 via-[#614E3E]/20 to-[#DEB67C]/15',
    borderAccent: 'group-hover:border-[#9A8168]/65',
    badgeColor: 'text-[#edd9b7] border-[#9A8168]/45 bg-[#9A8168]/20',
    visualType: 'safeher',
  },
  {
    id: 'docuquiz',
    name: 'DocuQuiz',
    category: 'Full-Stack',
    title: 'AI-Based PDF Learning Assistant',
    description:
      'A web application that converts PDF study materials into summaries and interactive quizzes to make learning easier.',
    highlights: [
      'Automated PDF text extraction using PyPDF2 and Flask backend processing.',
      'Transforms dense study documents into concise summaries and interactive quiz modules.',
      'Persistent quiz history and study sessions stored cleanly with SQLite.',
    ],
    techStack: [
      'Python',
      'Flask',
      'HTML',
      'CSS',
      'JavaScript',
      'SQLite',
      'PyPDF2',
    ],
    githubUrl: GITHUB_REPOS_PLACEHOLDER,
    isPlaceholderRepo: true,
    accent: 'from-[#DEB67C]/20 via-[#614E3E]/20 to-[#9A8168]/20',
    borderAccent: 'group-hover:border-[#DEB67C]/55',
    badgeColor: 'text-[#F5EBD4] border-[#DEB67C]/40 bg-[#614E3E]/55',
    visualType: 'docuquiz',
  },
  {
    id: 'signbridge',
    name: 'SignBridge',
    category: 'Computer Vision',
    title: 'Indian Sign Language Recognition & Communication Platform',
    description:
      'A real-time sign language recognition platform using computer vision and deep learning to classify sequential sign movements and convert recognized gestures into spoken output.',
    highlights: [
      'Extracted body and hand landmarks in real time using OpenCV and MediaPipe Holistic.',
      'Trained a TensorFlow/Keras LSTM model to classify sequential sign gestures accurately.',
      'Integrated text-to-speech using pyttsx3 alongside an interactive Streamlit & SQLite interface.',
    ],
    techStack: [
      'Python',
      'Streamlit',
      'OpenCV',
      'MediaPipe',
      'TensorFlow/Keras',
      'LSTM',
      'pyttsx3',
      'SQLite',
    ],
    githubUrl: GITHUB_REPOS_PLACEHOLDER,
    isPlaceholderRepo: true,
    accent: 'from-[#9A8168]/25 via-[#DEB67C]/12 to-[#614E3E]/25',
    borderAccent: 'group-hover:border-[#9A8168]/65',
    badgeColor: 'text-[#edd9b7] border-[#9A8168]/45 bg-[#9A8168]/20',
    visualType: 'signbridge',
  },
  {
    id: 'noteflow',
    name: 'NoteFlow',
    category: 'AI / ML',
    title: 'AI-Powered PDF Summarizer and Flowchart Generator',
    description:
      'An AI-powered application that summarizes PDF documents and generates structured flowcharts using Gemini.',
    highlights: [
      'Leverages the Gemini API to distill long PDF documents into structured, readable summaries.',
      'Automatically converts key concepts and relationships into clear flowchart representations.',
      'Stores generated notes and structured outputs in MongoDB for easy retrieval.',
    ],
    techStack: ['Python', 'Gemini API', 'MongoDB'],
    githubUrl: GITHUB_REPOS_PLACEHOLDER,
    isPlaceholderRepo: true,
    accent: 'from-[#DEB67C]/22 via-[#614E3E]/20 to-[#9A8168]/18',
    borderAccent: 'group-hover:border-[#DEB67C]/55',
    badgeColor: 'text-[#F5EBD4] border-[#DEB67C]/40 bg-[#614E3E]/55',
    visualType: 'noteflow',
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science and Engineering',
    institution: 'IMS Engineering College (IMSEC, AKTU) • Ghaziabad, Uttar Pradesh',
    period: 'July 2024 – Present',
    status: '8.1 / 10.00 GPA',
    summary:
      'Building strong foundations in Data Structures & Algorithms, OOPs, DBMS, Operating Systems, Computer Networks, and Applied AI/ML.',
    semesters: [
      { label: 'Semester 1', value: '8.7 CGPA' },
      { label: 'Semester 2', value: '7.7 CGPA' },
      { label: 'Semester 3', value: '8.1 CGPA' },
      { label: 'Semester 4', value: '7.8 CGPA' },
    ],
  },
  {
    id: 'class12',
    degree: 'Senior Secondary Education (Class 12)',
    field: 'Science & Mathematics',
    institution: 'SSNIC • Ballia, Uttar Pradesh',
    period: 'July 2024',
    status: 'Completed',
    highlightStat: {
      label: 'Class 12 Percentage',
      value: '89.2%',
    },
    summary:
      'Completed higher secondary schooling with a strong academic record in core quantitative and analytical subjects.',
  },
  {
    id: 'class10',
    degree: 'High School (Class 10)',
    field: 'Secondary Education',
    institution: 'SSNIC • Ballia, Uttar Pradesh',
    period: 'July 2022',
    status: 'Completed',
    highlightStat: {
      label: 'High School Percentage',
      value: '88.67%',
    },
    summary:
      'Built early academic discipline and analytical foundations in mathematics and science.',
  },
];

export const EXPERIENCES = [
  {
    id: 'gssoc',
    role: 'Open Source Contributor',
    organization: "GirlScript Summer of Code (GSSoC '25)",
    type: 'Open Source Program',
    description:
      'Contributed to community-driven open-source repositories—collaborating through Git and GitHub workflows, resolving issues, writing clean code, and participating in peer code reviews.',
    tags: ['Open Source', 'Git & GitHub', 'Collaboration'],
    accent: 'purple',
  },
  {
    id: 'hackathons',
    role: 'Team Builder & Innovator',
    organization: 'Smart India Hackathon (SIH) Participant',
    type: 'National Hackathon',
    description:
      'Participated in Smart India Hackathon (SIH) with an AI-enabled MALE UAV Engine Digital Twin project (AeroTwin)—translating real-time telemetry monitoring and RUL prediction into a working prototype.',
    tags: ['SIH', 'Digital Twin', 'Applied AI'],
    accent: 'blue',
  },
  {
    id: 'ibm-ai',
    role: 'Certified Learner (July 2026)',
    organization: 'IBM SkillsBuild — Getting Started with Artificial Intelligence',
    type: 'Certification',
    description:
      'Earned the IBM SkillsBuild certificate in Getting Started with Artificial Intelligence, strengthening conceptual foundations in modern AI workflows and applications.',
    tags: ['IBM SkillsBuild', 'Artificial Intelligence'],
    accent: 'violet',
  },
  {
    id: 'dsa',
    role: 'Problem Solver',
    organization: 'Problem-Solving & Coding Practice',
    type: 'Core CS Foundations',
    description:
      'Practicing Data Structures, Algorithms, and computational logic consistently in C++ and Python on LeetCode to write efficient, reliable, and well-structured code.',
    tags: ['DSA', 'C++', 'Python', 'LeetCode'],
    accent: 'blue',
  },
];

export const CODING_PROFILES = [
  {
    id: 'github',
    name: 'GitHub',
    handle: '@aayu-collab',
    url: 'https://github.com/aayu-collab',
    role: 'Code & Open Source',
    description:
      "Explore my software engineering repositories, AI/ML prototypes, and open-source contributions from GSSoC '25.",
    cta: 'Visit GitHub Profile',
    accent: 'from-[#614E3E]/60 to-[#221a14]/95 border-[#DEB67C]/30 hover:border-[#DEB67C]/65',
    iconColor: 'text-[#DEB67C]',
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    handle: '@a_u_sii',
    url: 'https://leetcode.com/u/a_u_sii/',
    role: 'Algorithms & DSA',
    description:
      'Tracking my continuous practice across arrays, trees, graphs, dynamic programming, and core problem-solving patterns.',
    cta: 'View LeetCode Profile',
    accent: 'from-[#614E3E]/60 to-[#221a14]/95 border-[#9A8168]/40 hover:border-[#DEB67C]/60',
    iconColor: 'text-[#cbb6a0]',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Ayushi Rai',
    url: 'https://www.linkedin.com/in/ayushi-rai-130a1632b/',
    role: 'Professional Network',
    description:
      'Connect with me for software engineering internships, project collaborations, and technical discussions.',
    cta: 'Connect on LinkedIn',
    accent: 'from-[#614E3E]/60 to-[#221a14]/95 border-[#F5EBD4]/20 hover:border-[#DEB67C]/65',
    iconColor: 'text-[#F5EBD4]',
  },
];
