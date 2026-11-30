export const navLinks = [
  { id: 'hero', title: 'Home' },
  { id: 'about', title: 'About Me' },
  { id: 'projects', title: 'Projects' },
  { id: 'contact', title: 'Contact' },
];

export const projects = [
  {
    title: 'Talent Search (Cymonic)',
    description:
      'AI-powered talent discovery platform that connects recruiters with top candidates using intelligent matching algorithms. Built with a full-stack approach featuring real-time filtering, candidate profiling, and a polished recruiter dashboard.',
    tags: ['React', 'Node.js', 'AI', 'Full Stack', 'Vercel'],
    github: 'https://github.com/Athul-Titus/Talent-Search',
    liveUrl: 'https://talent-search-eight.vercel.app',
    image: 'projects/cymonic.jpg',
    featured: true,
    color: '#E63946',
  },
  {
    title: 'PlacePilot',
    description:
      'Personal placement and job application operating system built for engineering students managing On-Campus and Off-Campus drives. Features 30-second quick add, smart duplicate detection, and a Supabase-backed relational workflow.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel'],
    github: 'https://github.com/Athul-Titus/PlacePilot',
    liveUrl: 'https://placepilot-ashen.vercel.app',
    images: [
      'projects/placepilot-dashboard.png',
      'projects/placepilot-oncampus.png',
      'projects/placepilot-calendar.png',
    ],
    featured: true,
    color: '#65A30D',
  },
  {
    title: 'RoomMate OS',
    description:
      'Shared-rental and flatmate matching platform built for working professionals in India. Combines rapid lifestyle compatibility scoring, double opt-in real-time WebSocket chat, group formation, and admin-reviewed property listings.',
    tags: ['Python', 'WebSockets', 'Full Stack', 'Matching Engine'],
    github: 'https://github.com/Athul-Titus/RoomMate-OS',
    liveUrl: null,
    images: [
      'projects/roommate-dashboard.png',
      'projects/roommate-discover.png',
      'projects/roommate-properties.png',
    ],
    featured: true,
    color: '#F59E0B',
  },
  {
    title: 'OnboardOS',
    description:
      'Autonomous multi-agent employee onboarding and placement orchestrator for engineering teams. Automates corporate identity provisioning, GitHub-verified skill mapping, team placement scoring, hybrid RAG 30-day guides, and human-in-the-loop approvals.',
    tags: ['Python', 'Multi-Agent AI', 'Hybrid RAG', 'Vercel'],
    github: 'https://github.com/Athul-Titus/Onboard',
    liveUrl: 'https://onboard-two-khaki.vercel.app',
    images: [
      'projects/onboard-1.png',
      'projects/onboard-2.png',
      'projects/onboard-3.png',
    ],
    featured: true,
    color: '#3B82F6',
  },
  {
    title: 'QSafe (BB84 Quantum Key Distribution)',
    description:
      'End-to-end BB84 Quantum Key Distribution simulator with Recursive BB84 using rolling bias, Cascade error reconciliation, and smart abort classification. Enables secure P2P messaging using dynamically generated quantum keys.',
    tags: ['Qiskit', 'Flask', 'React', 'Quantum Computing', 'TypeScript'],
    github: 'https://github.com/Athul-Titus/bb84_new',
    liveUrl: null,
    featured: false,
    color: '#6929C4',
  },
  {
    title: 'WorldCup Predictor',
    description:
      'Machine learning-powered FIFA World Cup 2026 match predictor using historical match data, ELO ratings, and team statistics. Features live predictions via a Streamlit dashboard with interactive visualisations.',
    tags: ['Python', 'scikit-learn', 'Streamlit', 'ML', 'Data Science'],
    github: 'https://github.com/Athul-Titus/WorldCup_Predictor',
    liveUrl: 'https://worldcup-predictor-athul.streamlit.app/',
    image: 'projects/worldcup.png',
    featured: true,
    color: '#009B77',
  },
  {
    title: 'LLM-EduAttackGraph',
    description:
      'Research-grounded, human-in-the-loop security vulnerability analysis platform for educational web applications. Extends the IEEE LLM-EduAttackGraph framework with website fingerprinting and analyst decision support.',
    tags: ['Python', 'FastAPI', 'React', 'LLM', 'Cybersecurity'],
    github: 'https://github.com/Athul-Titus/EduAttackGraph',
    liveUrl: null,
    featured: false,
    color: '#EF4444',
  },
  {
    title: 'Green-Coin',
    description:
      'Blockchain-based eco-rewards application that incentivises sustainable actions with tokenised rewards. Built with TypeScript and a modern Web3 stack, connecting green habits to a decentralised reward ecosystem.',
    tags: ['TypeScript', 'Blockchain', 'Web3', 'Next.js'],
    github: 'https://github.com/Athul-Titus/Green-Coin',
    liveUrl: null,
    featured: false,
    color: '#2ECC71',
  },
  {
    title: 'Fixmate Web',
    description:
      'A full-stack web platform connecting users with trusted local repair and maintenance service providers. Features service listing, booking management, and provider profiles — your go-to fix for home services.',
    tags: ['React', 'Node.js', 'Web App', 'Service Platform'],
    github: 'https://github.com/Athul-Titus/Fixmate-Web',
    liveUrl: null,
    featured: false,
    color: '#339933',
  },
  {
    title: 'Fixmate App',
    description:
      'Flutter mobile companion to the Fixmate platform, providing a seamless on-the-go experience for booking and managing home repair services with real-time status tracking and in-app notifications.',
    tags: ['Flutter', 'Dart', 'Mobile App', 'Cross-Platform'],
    github: 'https://github.com/Athul-Titus/Fixmate-App',
    liveUrl: null,
    featured: false,
    color: '#54C5F8',
  },
  {
    title: 'Microplastic Detection',
    description:
      'Research project for detecting and classifying microplastic particles using image processing and data science. Applies computer vision techniques to environmental science for pollution monitoring.',
    tags: ['Python', 'Data Science', 'Computer Vision', 'Research'],
    github: 'https://github.com/Athul-Titus/microplastic_project',
    liveUrl: null,
    featured: false,
    color: '#3178C6',
  },
  {
    title: 'DBMS Project',
    description:
      'A comprehensive database management system project demonstrating advanced relational schema design, optimised SQL queries, stored procedures, and seamless backend integration with a web interface.',
    tags: ['SQL', 'PostgreSQL', 'DBMS', 'Backend'],
    github: 'https://github.com/Athul-Titus/DBMS_project',
    liveUrl: null,
    featured: false,
    color: '#4169E1',
  },
  {
    title: 'Vajra 2.0',
    description:
      'An upgraded, production-ready version of the Vajra system — a robust full-stack application engineered for high performance, reliability, and scalable system architecture.',
    tags: ['Full Stack', 'System Design', 'Performance'],
    github: 'https://github.com/Athul-Titus/Vajra2.0',
    liveUrl: null,
    featured: false,
    color: '#E7352C',
  },
];

export const skills = [
  { name: 'React', icon: '⚛️', color: '#61DAFB' },
  { name: 'Python', icon: '🐍', color: '#3776AB' },
  { name: 'TypeScript', icon: '📘', color: '#3178C6' },
  { name: 'JavaScript', icon: '📜', color: '#F7DF1E' },
  { name: 'Node.js', icon: '🟢', color: '#339933' },
  { name: 'Flutter', icon: '🐦', color: '#54C5F8' },
  { name: 'Flask', icon: '🌶️', color: '#000000' },
  { name: 'Qiskit', icon: '⚛️', color: '#6929C4' },
  { name: 'Three.js', icon: '🎮', color: '#000000' },
  { name: 'Streamlit', icon: '📊', color: '#FF4B4B' },
  { name: 'PostgreSQL', icon: '🐘', color: '#336791' },
  { name: 'Git', icon: '📂', color: '#F05032' },
  { name: 'Tailwind CSS', icon: '🎨', color: '#38BDF8' },
  { name: 'ESP32 / IoT', icon: '🔧', color: '#E7352C' },
];

export const education = [
  {
    school: 'APJ Abdul Kalam Technological University (KTU)',
    period: '2023 – 2027',
    degree: 'B.Tech in Computer Science & Engineering (Data Science)',
  },
];

export const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/Athul-Titus',
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/athultitus/',
    icon: 'linkedin',
  },
  {
    name: 'Email',
    url: 'mailto:athultitus2027@gmail.com',
    icon: 'email',
  },
];
