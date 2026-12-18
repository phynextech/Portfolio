// src/data/profile.js
// Single source of truth for Prem M's personal portfolio (/about-me) and shared contact info.
// Note: Phone number is intentionally omitted from public display.

export const profile = {
  name: 'Prem M',
  initials: 'PM',
  headline: 'BSc CS (AI & ML) student | Full-stack & Android developer | AI enthusiast',
  location: 'Tindivanam, Tamil Nadu, India',
  brandName: 'PHYNEX',
  bio: [
    'I am Prem M, a BSc Computer Science (AI & ML) undergraduate at Takshashila University (CGPA 8.7) and the founder of PHYNEX — a personal tech brand focused on mobile apps, web platforms, and AI products.',
    'I have published multiple Android apps under PHYNEX on Google Play Store — including Moon AI, Target - File Transfer, and devotional music apps with custom lyrics-synced playback — filed and published a patent on multi-threaded Wi-Fi Direct file transfer, and actively build full-stack and IoT systems across hackathons and internships.',
  ],
  links: {
    email: 'prem005m@gmail.com',
    linkedin: 'https://www.linkedin.com/in/prem-05m/',
    linkedinHandle: 'linkedin.com/in/prem-05m',
    github: '[GITHUB_URL]',
    playStore: 'https://play.google.com/store/apps/developer?id=Phynex',
    resumePdf: '[RESUME_PDF_URL]',
  },
};

export const education = [
  {
    id: 'takshashila',
    period: 'July 2024 – Present',
    degree: 'BSc Computer Science (AI & ML)',
    institution: 'Takshashila University',
    location: 'Tamil Nadu, India',
    grade: 'CGPA: 8.7',
  },
  {
    id: 'vkm',
    period: '2021 – 2023',
    degree: 'Senior Secondary (CBSE)',
    institution: 'VKM Vidhyalaya Senior Secondary School',
    location: 'Tamil Nadu, India',
    grade: 'CBSE',
  },
];

export const experience = [
  {
    id: 'ibm-1m1b',
    role: 'AI + Sustainability Virtual Internship',
    organization: '1M1B via IBM SkillsBuild',
    period: '2026',
    type: 'Virtual Internship',
    points: [
      'Completed the 1M1B AI + Sustainability Virtual Internship delivered through IBM SkillsBuild.',
      'Explored practical applications of artificial intelligence for sustainability challenges.',
      'Applied structured problem-solving and project-based AI design workflows.',
    ],
  },
  {
    id: 'codtech',
    role: 'Full Stack Development Online Internship',
    organization: 'Codtech IT Solutions',
    period: 'July 2025',
    type: 'Internship',
    points: [
      'Built full-stack web applications integrating external and custom REST APIs.',
      'Developed a real-time chat application and a collaborative document editor.',
      'Created a Chrome extension for productivity analytics across browser workflows.',
    ],
  },
];

export const skillGroups = [
  {
    id: 'languages',
    title: 'Languages',
    items: ['Python', 'Java', 'Kotlin', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Runtime',
    items: ['Node.js', 'React.js', 'Flutter'],
  },
  {
    id: 'data-ml',
    title: 'Data & Machine Learning',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Tableau', 'Clustering', 'Regression'],
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    items: ['Android Studio', 'Google Play Store Publishing'],
  },
  {
    id: 'iot',
    title: 'IoT & Robotics',
    items: ['Arduino Uno', 'ESP32'],
  },
];

export const iotRobotics = {
  title: 'IoT & Robotics Builds',
  subtitle:
    'Hands-on embedded systems and autonomous robotics built with Arduino Uno, ESP32, motor drivers, and sensor arrays.',
  controlModes: [
    'Gesture-Controlled Robots',
    'Voice-Controlled Robots',
    'App-Controlled Robots',
    'Web-Controlled Robots',
    'Text-Controlled Robots',
  ],
  autonomousCapabilities: [
    'Self-Balancing Robot',
    'Line-Follower Robot',
    'Obstacle-Detection Robot',
  ],
};

export const achievements = [
  {
    id: 'patent',
    badge: 'Patent · Published',
    title: 'Published Patent — Wi-Fi Direct Data Transfer',
    description:
      'Published patent titled "Multi-Method Device Pairing and Multi-Threaded Data Transfer Over Wi-Fi Direct" for high-speed, secure peer-to-peer file transfer.',
  },
  {
    id: 'coding-comp',
    badge: '2nd Place',
    title: 'Inter-College Coding Competitions',
    description:
      'Secured 2nd Place in an inter-college coding competition, and represented university teams in technical contests at CIT Chennai, Dhanalakshmi College, SRM, and other institutions.',
  },
  {
    id: 'mailam-hackathon',
    badge: '24-Hour Sprint',
    title: '24-Hour Hackathon — Mailam Engineering College',
    description:
      'Designed and built PrepNPlay, an interview and placement preparation platform covering coding, aptitude, and communication readiness within 24 hours.',
  },
  {
    id: 'xcone-2024',
    badge: 'Hackathon 2024',
    title: 'X-Cone Hackathon 2024',
    description:
      'Collaborated in a time-bound technical innovation hackathon, applying algorithmic thinking and rapid prototyping under competitive constraints.',
  },
];

export const certifications = [
  {
    id: 'linkedin-learning',
    provider: 'LinkedIn Learning',
    category: 'Core Engineering & Domains',
    items: [
      'Python',
      'C Programming',
      'Java 21',
      'Machine Learning',
      'Blockchain',
      'FinTech',
      'Healthcare Analytics',
    ],
  },
  {
    id: 'microsoft-applied-skills',
    provider: 'Microsoft Applied Skills',
    category: 'Cloud & Azure AI',
    items: [
      'Azure AI Language',
      'Azure AI Document Intelligence',
      'Azure Files & Blob Storage',
      'SQL Server to Azure SQL Migration',
      'Active Directory Domain Services',
    ],
  },
  {
    id: 'cyber-python-sustainability',
    provider: 'Industry Programs',
    category: 'Security, Python & Sustainability',
    items: [
      'SkillUp / Simplilearn — Cyber Security',
      'Infosys Springboard — Python',
      '1M1B / IBM SkillsBuild — AI + Sustainability',
    ],
  },
];

export const contactConfig = {
  // Replace with your Formspree form endpoint (e.g., https://formspree.io/f/yourFormId)
  // Or set VITE_FORMSPREE_ENDPOINT in your .env file.
  formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
  analytics: {
    gaMeasurementId: import.meta.env.VITE_GA_MEASUREMENT_ID || '',
    plausibleDomain: import.meta.env.VITE_PLAUSIBLE_DOMAIN || '',
  },
};
