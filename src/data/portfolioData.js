export const PROFILE = {
  brand: 'PK.dev',
  name: 'Praveen Kumar',
  roles: [
    'SOC Analyst & Threat Hunter',
    'AI-Native Full-Stack Engineer',
    'Security Researcher',
  ],
  bio: 'B.E. CSE student (7.71 CGPA) bridging offensive/defensive network security with production-grade AI and full-stack engineering.',
  email: 'praveenkumarcoder.in@gmail.com',
  github: 'https://github.com/Praveen050-tech',
  linkedin: 'https://www.linkedin.com/in/praveenkumar2305',
  resumePath: '/Praveen_Kumar_Resume.pdf',
  education: {
    degree: 'B.E. Computer Science & Engineering',
    university: 'Anna University R2021',
    college: 'Akshaya College of Engineering and Technology',
    cgpa: '7.71 CGPA',
  },
};

export const TRACKS = [
  { id: 'all', label: 'All' },
  { id: 'cyber', label: 'Cybersecurity' },
  { id: 'fullstack', label: 'AI & Full-Stack' },
];

export const CYBER_PROJECTS = [
  {
    id: 'l2-unmasker',
    track: 'cyber',
    title: 'L2-Unmasker',
    badge: 'SOC Defense',
    subtitle: 'Layer-2 ARP Sweep Subnet Security Daemon & SOC Dashboard',
    tech: ['Python', 'SQLite', 'ARP/Network Forensics', 'SOC Dashboard'],
    impact: 'Real-time IP-to-MAC resolution, rogue device isolation, and automated subnet incident logging.',
    problem:
      'Rogue devices and ARP spoofing inside local subnets often go undetected without continuous Layer-2 visibility.',
    architecture: [
      'Runs a lightweight Python ARP sweep daemon across target subnets to fingerprint active hosts.',
      'Maintains a baseline IP-to-MAC table in SQLite and flags anomalies or MAC spoofing immediately.',
      'Streams structured incident logs to a dark-mode SOC dashboard for rapid triage and isolation.',
    ],
    github: 'https://github.com/Praveen050-tech',
    demo: null,
  },
  {
    id: 'saypay',
    track: 'cyber',
    title: 'SayPay (Patent-Pending Prototype)',
    badge: '3rd Place · SmartBiz',
    subtitle: 'Zero-Trust Voice-Operated UPI Security Suite',
    tech: ['Python', 'Voice Biometrics', 'Anti-Spoofing', 'Cryptography'],
    impact: 'Won 3rd Place at SmartBiz 24-Hr Hackathon; prevents fake-UPI spoofing and unauthorized voice transactions.',
    problem:
      'Voice-assisted payment workflows are vulnerable to replay attacks, synthetic voice cloning, and fake-UPI spoofing.',
    architecture: [
      'Captures live voiceprints and extracts MFCC + spectral liveness features to reject replay or synthetic audio.',
      'Binds speaker identity to cryptographic session tokens before authorizing any UPI intent.',
      'Validates recipient VPA integrity in real time to block fake-UPI spoofing attempts.',
    ],
    github: 'https://github.com/Praveen050-tech',
    demo: null,
  },
  {
    id: 'zenos',
    track: 'cyber',
    title: 'ZENOS',
    badge: 'Threat Intel',
    subtitle: 'Anti-Piracy Digital Asset Protection & Leak-Tracking System',
    tech: ['Python', 'Telegram OSINT', 'Digital Watermarking', 'Threat Intel'],
    impact: 'Automated monitoring and forensic tracking of pirated digital media leaks.',
    problem:
      'Digital creators and studios lose revenue when pirated assets spread rapidly across encrypted messaging channels.',
    architecture: [
      'Automates OSINT monitoring across public Telegram channels and leak indexes using Python.',
      'Embeds forensic digital watermarks to trace leaked copies back to their distribution source.',
      'Generates actionable takedown and threat-intelligence reports.',
    ],
    github: 'https://github.com/Praveen050-tech',
    demo: null,
  },
];

export const FULLSTACK_PROJECTS = [
  {
    id: 'stock-bridge',
    track: 'fullstack',
    title: 'Stock Bridge',
    badge: 'AWS Zero to Shipped',
    subtitle: 'Multilingual Voice-First Inventory Bridge',
    tech: ['Amazon Bedrock', 'React', 'Node.js', 'MySQL', 'Socket.io'],
    impact: 'Real-time inventory sync between local retail shops and godowns with regional voice AI queries.',
    problem:
      'Local retail shops and godowns struggle with manual stock reconciliation and language barriers in inventory software.',
    architecture: [
      'Uses Amazon Bedrock to parse regional-language voice queries into structured inventory lookups and updates.',
      'Synchronizes stock levels in real time between retail counters and godowns via Socket.io.',
      'Persists transactional inventory state in MySQL with low-latency REST endpoints.',
    ],
    github: 'https://github.com/Praveen050-tech',
    demo: null,
  },
  {
    id: 'shield-ai',
    track: 'fullstack',
    title: 'ShieldAI',
    badge: 'SRIT 24-Hr Hackathon',
    subtitle: 'Explainable AI & Domain-Intelligence Fake Job Detector',
    tech: ['Python', 'Machine Learning', 'WHOIS/DNS Intel', 'React'],
    impact: 'Built in 24 hours at SRIT (Yuvasoft Technologies) to detect fraudulent job postings with explainable risk scores.',
    problem:
      'Job seekers and campus placement cells face a surge of fraudulent recruitment listings using lookalike domains.',
    architecture: [
      'Combines NLP classification on job descriptions with live WHOIS/DNS domain age and registrar checks.',
      'Outputs explainable risk factors so users see why a listing was flagged as suspicious.',
      'Delivers instant verification through a clean React interface.',
    ],
    github: 'https://github.com/Praveen050-tech',
    demo: null,
  },
  {
    id: 'student-council-election',
    track: 'fullstack',
    title: 'STUDENT COUNCIL e-LECTION',
    badge: 'Live Production',
    subtitle: 'Multi-Tenant Campus Voting Platform',
    tech: ['React', 'Supabase', 'Email OTP Auth', 'Vercel'],
    impact: 'Deployed live (evote-acet.vercel.app) for college elections with strict voter isolation and OTP verification.',
    problem:
      'Campus elections require strict voter isolation, zero duplicate ballots, and verifiable authentication.',
    architecture: [
      'Enforces Row-Level Security (RLS) in Supabase for strict voter database isolation.',
      'Authenticates eligible students via single-use Email OTP verification before ballot access.',
      'Provides real-time, tamper-resistant vote tallying for election administrators.',
    ],
    github: 'https://github.com/Praveen050-tech',
    demo: 'https://evote-acet.vercel.app',
  },
  {
    id: 'quickmark-pro',
    track: 'fullstack',
    title: 'QuickMark Pro',
    badge: '12-Hr Build-a-thon',
    subtitle: '3-Factor Smart Campus Attendance App',
    tech: ['Flutter', 'Dart', 'Firebase', 'Bluetooth BLE'],
    impact: 'Built in 12 hours at Dawn to Dusk Build-a-thon; eliminates proxy attendance via QR + BLE proximity + device binding.',
    problem:
      'Traditional QR or roll-call attendance systems are easily bypassed through proxy check-ins.',
    architecture: [
      'Requires simultaneous dynamic QR scan, Bluetooth BLE beacon proximity, and hardware device ID binding.',
      'Logs verified attendance events in Firebase with sub-second instructor dashboard updates.',
      'Eliminates remote QR sharing and multi-account proxy check-ins.',
    ],
    github: 'https://github.com/Praveen050-tech',
    demo: null,
  },
];

export const CYBER_ARSENAL = {
  title: 'Cybersecurity & Forensics',
  groups: [
    {
      label: 'Tools',
      items: ['Kali Linux', 'Wireshark', 'Nmap', 'Burp Suite', 'Splunk', 'Metasploit', 'Netcat', 'Ngrok'],
    },
    {
      label: 'Domains',
      items: [
        'SOC Analysis',
        'Network Security',
        'Digital Forensics',
        'Cryptography',
        'Vulnerability Assessment',
        'CTF Design',
      ],
    },
  ],
};

export const FULLSTACK_ARSENAL = {
  title: 'AI & Full-Stack Development',
  groups: [
    {
      label: 'Frontend & Mobile',
      items: ['React (Vite)', 'Next.js', 'Tailwind CSS', 'JavaScript (ES6+)', 'HTML5/CSS3', 'Flutter', 'Dart'],
    },
    {
      label: 'Backend, AI & Cloud',
      items: [
        'Python',
        'C',
        'C++',
        'Java',
        'Node.js',
        'Express',
        'PHP',
        'MySQL',
        'PostgreSQL (Prisma/Neon)',
        'MongoDB',
        'Firebase',
        'Supabase',
        'Amazon Bedrock',
        'AWS CLI',
      ],
    },
  ],
};

export const TIMELINE = [
  {
    role: 'Webmaster — IEEE Student Branch',
    org: 'Akshaya College of Engineering and Technology',
    tag: 'Leadership',
    track: 'fullstack',
    summary:
      'Managing the official IEEE Student Branch web presence, event portals, and technical infrastructure.',
  },
  {
    role: 'Cybersecurity & Ethical Hacking Virtual Intern',
    org: 'ApexPlanet Software Pvt Ltd',
    tag: '8 Weeks',
    track: 'cyber',
    summary:
      'Conducted vulnerability assessments, network reconnaissance, and hands-on security testing across simulated enterprise environments.',
  },
  {
    role: 'Machine Learning & Applied AI Intern',
    org: 'AICTE, IBM SkillsBuild & BharatCares',
    tag: 'AI/ML Intern',
    track: 'fullstack',
    summary:
      'Built and evaluated applied machine learning models, focusing on data preprocessing, feature engineering, and deployment.',
  },
  {
    role: 'CTF Event Organizer & Challenge Author',
    org: 'picoCTF Classroom Competition',
    tag: 'Security Community',
    track: 'cyber',
    summary:
      'Hosted a custom picoCTF Classroom competition with challenges in Cryptography, Web, Steganography, and Forensics.',
  },
];

export const CERTIFICATIONS = [
  {
    issuer: 'IIT Madras (NPTEL)',
    items: [
      'Programming, Data Structures & Algorithms Using Python',
      'Blockchain and its Applications',
    ],
  },
  {
    issuer: 'IIT Bombay (Spoken Tutorial)',
    items: ['JavaScript (95% Score)', 'PHP & MySQL (SWAYAM Plus)'],
  },
  {
    issuer: 'Cisco & Infosys Springboard',
    items: ['Networking/Security', 'Generative AI', 'Design Thinking'],
  },
];
