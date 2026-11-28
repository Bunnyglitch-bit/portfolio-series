/** Central, typed profile and resume content used throughout the portfolio. */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'ML Shikhar',
  displayName: 'ML Shikhar',
  firstName: 'ML SHIKHAR',
  seriesTag: 'ENGINEERING PORTFOLIO',
  originalLabel: 'A PERSONAL ENGINEERING PORTFOLIO',
  role: 'Electrical & Electronics Engineering | Final Year (7th Semester)',
  tagline: ['Electrical & Electronics Engineering', 'EV Power Electronics', 'AI-Driven BMS'],
  intro:
    'Final-year Electrical & Electronics Engineering student at Nitte Meenakshi Institute of Technology, specializing in AI-driven Battery Management Systems and EV power electronics. Combines hands-on depth in SoC/SOH estimation and MATLAB/Simulink modeling with multi-domain industrial training and technical leadership. Seeking a core engineering internship in the Electric Vehicle or Autonomous Systems sector.',
  location: 'Bengaluru, India',
  email: 'Shikharm2115@gmail.com',
  phone: '+91 9972013931',
  links: {
    linkedin: 'https://linkedin.com/in/shikky',
    github: 'https://github.com/Shikky-bit',
    portfolio: 'https://github.com/Bunnyglitch-bit/portfolio-series',
  },
  interests: ['Electric Vehicles', 'Battery Management Systems', 'Autonomous Systems'],
  languages: ['English (Professional)', 'Hindi', 'Telugu', 'Kannada', 'Sanskrit'],
  portrait: {
    src: `${import.meta.env.BASE_URL}assets/ml-shikhar-720.webp`,
    srcSet: `${import.meta.env.BASE_URL}assets/ml-shikhar-420.webp 420w, ${import.meta.env.BASE_URL}assets/ml-shikhar-720.webp 720w, ${import.meta.env.BASE_URL}assets/ml-shikhar-1100.webp 1100w`,
    alt: 'Portrait of ML Shikhar',
  },
};

export const education = [
  {
    school: 'Nitte Meenakshi Institute of Technology (NMIT)',
    place: 'Bengaluru',
    degree: 'B.Tech in Electrical & Electronics Engineering',
    period: 'Expected 2027',
    details: 'Final Year (7th Semester) · Core focus: Electric Vehicles, Power Systems II, Control Systems, EV Power Electronics',
  },
  {
    school: 'Sri Chaitanya PU College',
    place: 'Bengaluru',
    degree: 'Class XII — PCMP',
    period: '',
    details: '',
  },
  {
    school: 'Sri Chaitanya Techno School',
    place: 'Bengaluru',
    degree: 'Class X — CBSE',
    period: '',
    details: '',
  },
];

export const experience = [
  {
    company: 'Emertxe',
    role: 'Embedded Systems Intern',
    place: 'Internship',
    period: '',
    points: ['Hands-on training in embedded systems design and development.'],
  },
  {
    company: 'Shadow Fox',
    role: 'AI/ML Intern',
    place: 'Internship',
    period: '',
    points: ['Applied artificial intelligence and machine learning concepts to practical, industry-oriented tasks.'],
  },
  {
    company: 'CodeAlpha (under MSME)',
    role: 'AI Virtual Intern',
    place: 'Remote',
    period: '',
    points: ['Project-based exposure to applied AI under the MSME virtual internship initiative.'],
  },
  {
    company: 'SSR Global Skills Park (SSR GSP)',
    role: 'Multi-Domain Skills Training',
    place: 'Bhopal',
    period: '15 days',
    points: ['Intensive hands-on training across HVAC fundamentals, IoT systems, drone technology, fire safety systems, power and control systems, and electric motors.'],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  palette: Palette;
  motif: 'battery' | 'robot';
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const projects: Project[] = [
  {
    id: 'ai-bms',
    title: 'Advancement AI-Based BMS',
    year: '2026 – Present',
    genre: '4th Year Project · EV · Machine Learning',
    logline: 'An intelligent battery management system using machine learning for high-precision SoC and SoH estimation in EV battery packs.',
    stack: ['MATLAB', 'Simulink R2023b/R2025a', 'LSTM', 'Stateflow'],
    build: [
      'Developing a five-module architecture in MATLAB/Simulink: Data Processing, LSTM-based SoC/SOH prediction, Battery Monitoring, Stateflow Decision Control, and a live dashboard.',
      'The dashboard analyzes voltage, current, and thermal transients. Core modules are developed and under active integration and testing, targeting extended battery cycle life and optimized discharge cycles.',
    ],
    features: [
      'Data processing for battery signals',
      'LSTM-based SoC and SoH prediction',
      'Battery monitoring',
      'Stateflow decision control',
      'Live voltage, current, and thermal dashboard',
    ],
    metrics: [
      { value: '5', label: 'integrated system modules' },
      { value: 'Ongoing', label: 'integration and testing' },
    ],
    palette: { from: '#24060b', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'battery',
  },
  {
    id: 'autonomous-dry-mop',
    title: 'IoT-Based Autonomous Dry Mop',
    year: 'Course Project',
    genre: 'Robotics · IoT · Autonomous Navigation',
    logline: 'An autonomous indoor cleaning robot designed to navigate independently and avoid obstacles.',
    stack: ['Arduino Nano', 'Ultrasonic Sensors', 'Gate-Motor Controls', 'Acrylic Chassis'],
    build: [
      'Built on an Arduino Nano platform with ultrasonic obstacle detection, a custom-fabricated acrylic chassis, and integrated gate-motor controls driving pathfinding logic.',
      'Completed a functional prototype demonstrating autonomous navigation and obstacle avoidance.',
    ],
    features: ['Independent indoor pathfinding', 'Ultrasonic obstacle detection', 'Custom-fabricated chassis', 'Autonomous motor control'],
    metrics: [{ value: 'Functional', label: 'autonomous prototype' }],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'robot',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
};

export const achievements: Achievement[] = [
  {
    id: 'nasa-space-settlement',
    title: 'NASA Space Settlement Design Program',
    org: '2019',
    detail: 'Project selected for presentation at NASA Headquarters, Washington D.C.',
    laurel: 'Selected for presentation',
  },
  {
    id: 'trinity-piano',
    title: 'Grade 6 Western Classical Piano',
    org: 'Trinity College London',
    detail: 'Grade 6 certification in Western Classical Piano.',
    laurel: 'Music achievement',
  },
];

export type Certification = { issuer: string; name: string };

export const certifications: Certification[] = [
  { issuer: 'IBM · Coursera', name: 'Introduction to Artificial Intelligence (AI)' },
  { issuer: 'Google', name: 'Gemini CLI Learning Badge' },
  { issuer: 'Springboard', name: 'Semiconductors, Electronic Devices & Circuits' },
  { issuer: 'Infosys', name: 'Analog & Digital Electronics' },
];

export const leadership = [
  {
    role: 'Vice Chair',
    organization: 'IEEE PELS & IES Joint Student Branch Chapter, NMIT',
    detail: '',
  },
  {
    role: 'Vice President',
    organization: 'NMIT Toastmasters Club',
    detail: '',
  },
  {
    role: 'Marketing & Sponsorship Team Member',
    organization: 'Q-bits Club, NMIT',
    detail: 'Secures sponsorship and hardware resources for campus hackathons through corporate outreach and pitching, digital and on-ground marketing campaigns, and industry-team communication.',
  },
  {
    role: 'Content Creator & Digital Strategist',
    organization: '',
    detail: 'Simplifies complex engineering concepts through video editing and storytelling.',
  },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'ev-energy',
    title: 'EV & Energy Systems',
    subtitle: 'Battery systems, electric mobility, and power',
    skills: [
      { name: 'AI-BMS Design', mono: 'AI' },
      { name: 'SoC/SOH Estimation', mono: 'So' },
      { name: 'EV Powertrains', mono: 'EV' },
      { name: 'Power Electronics', mono: 'PE' },
      { name: 'Battery Chemistry', mono: 'BC' },
      { name: 'Power Systems Analysis', mono: 'PS' },
    ],
  },
  {
    id: 'eee-core',
    title: 'EEE Core',
    subtitle: 'Electrical and electronics engineering',
    skills: [
      { name: 'Electrical Machines I & II', mono: 'EM' },
      { name: 'Analog & Digital Electronics', mono: 'AD' },
      { name: 'Circuit Analysis', mono: 'CA' },
      { name: 'Control Systems', mono: 'CS' },
      { name: 'Electromagnetic Fields', mono: 'EF' },
    ],
  },
  {
    id: 'software-tools',
    title: 'Software & Tools',
    subtitle: 'Modeling, programming, and prototyping',
    skills: [
      { name: 'MATLAB', mono: 'Ma' },
      { name: 'Simulink', mono: 'Si' },
      { name: 'Python', mono: 'Py' },
      { name: 'Scikit-learn', mono: 'Sk' },
      { name: 'TensorFlow', mono: 'Tf' },
      { name: 'SOLIDWORKS (CAD)', mono: 'SW' },
      { name: '3D Printing', mono: '3D' },
      { name: 'C Programming', mono: 'C' },
    ],
  },
  {
    id: 'robotics',
    title: 'Robotics & Emerging Tech',
    subtitle: 'Embedded, connected, and autonomous systems',
    skills: [
      { name: 'Arduino-based Systems', mono: 'Ar' },
      { name: 'UAV/Drone Technology', mono: 'Ua' },
      { name: 'IoT Systems', mono: 'Io' },
      { name: 'LEGO Mindstorms Engineering', mono: 'Lg' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  'AI-BMS Design': ['Advancement AI-Based BMS'],
  'SoC/SOH Estimation': ['LSTM-based BMS prediction module'],
  MATLAB: ['Advancement AI-Based BMS'],
  Simulink: ['Advancement AI-Based BMS'],
  Python: ['Scikit-learn', 'TensorFlow'],
  'Arduino-based Systems': ['IoT-Based Autonomous Dry Mop'],
  'IoT Systems': ['IoT-Based Autonomous Dry Mop', 'SSR GSP training'],
  'UAV/Drone Technology': ['SSR GSP training'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundations',
    period: 'School',
    synopsis: 'Building a foundation in science and mathematics in Bengaluru.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'Class X',
        description: 'Completed Class X under the CBSE curriculum at Sri Chaitanya Techno School, Bengaluru.',
        tags: ['CBSE', 'Bengaluru'],
        runtime: 'Education',
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'Class XII',
        description: 'Studied PCMP at Sri Chaitanya PU College, Bengaluru.',
        tags: ['PCMP', 'Bengaluru'],
        runtime: 'Education',
        palette: violet,
      },
    ],
  },
  {
    number: 2,
    title: 'Engineering',
    period: 'Expected 2027',
    synopsis: 'B.Tech in Electrical & Electronics Engineering at Nitte Meenakshi Institute of Technology, Bengaluru.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The EEE Student',
        description: 'Final Year (7th Semester), with core focus on Electric Vehicles, Power Systems II, Control Systems, and EV Power Electronics.',
        tags: ['B.Tech', 'EEE', 'NMIT'],
        runtime: 'Expected 2027',
        palette: ocean,
      },
    ],
  },
  {
    number: 3,
    title: 'Industry Exposure',
    period: 'Internships & training',
    synopsis: 'Applied learning across embedded systems, AI/ML, and six hands-on technical domains.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'Embedded Systems',
        description: 'Hands-on embedded systems design and development training through an internship at Emertxe.',
        tags: ['Embedded Systems', 'Emertxe'],
        runtime: 'Internship',
        palette: jade,
      },
      {
        code: 'S03 E02',
        title: 'Applied AI/ML',
        description: 'Industry-oriented AI/ML tasks at Shadow Fox and remote, project-based AI exposure with CodeAlpha under MSME.',
        tags: ['AI/ML', 'Shadow Fox', 'CodeAlpha'],
        runtime: 'Internships',
        palette: violet,
      },
      {
        code: 'S03 E03',
        title: 'Six Technical Domains',
        description: '15 days of training at SSR GSP, Bhopal: HVAC, IoT, drones, fire safety, power and control, and electric motors.',
        tags: ['SSR GSP', 'Multi-domain'],
        runtime: '15 days',
        palette: amber,
      },
    ],
  },
  {
    number: 4,
    title: 'Engineering Projects',
    period: '2026 – Present',
    synopsis: 'Building an AI-enabled battery management system and an autonomous indoor robot.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'AI-Based BMS',
        description: 'A five-module MATLAB/Simulink system with LSTM SoC/SOH prediction, monitoring, Stateflow decision control, and a live dashboard. Ongoing integration and testing.',
        tags: ['LSTM', 'MATLAB/Simulink', 'EV'],
        runtime: '2026 – Present',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'Autonomous Dry Mop',
        description: 'An Arduino Nano cleaning robot using ultrasonic obstacle detection and custom motor-control pathfinding.',
        tags: ['Arduino', 'IoT', 'Robotics'],
        runtime: 'Course Project',
        palette: ocean,
      },
    ],
  },
  {
    number: 5,
    title: 'Leadership & Next',
    period: 'Now',
    synopsis: 'Contributing to student engineering communities and pursuing a core EV or Autonomous Systems internship.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'Technical Leadership',
        description: 'Vice Chair of the IEEE PELS & IES Joint Student Branch Chapter and Vice President of NMIT Toastmasters Club.',
        tags: ['IEEE', 'NMIT', 'Leadership'],
        runtime: 'Student leadership',
        palette: jade,
      },
      {
        code: 'S05 E02',
        title: 'Next Chapter',
        description: 'Seeking a core engineering internship in the Electric Vehicle or Autonomous Systems sector.',
        tags: ['EV', 'Autonomous Systems'],
        runtime: 'Career focus',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Current project', title: 'AI-Based BMS', detail: 'LSTM SoC/SOH estimation · MATLAB/Simulink', palette: crimson },
  { label: 'Course project', title: 'Autonomous Dry Mop', detail: 'Arduino Nano · obstacle avoidance', palette: ocean },
  { label: 'Engineering focus', title: 'EV Power Electronics', detail: 'Electrical & Electronics Engineering', palette: amber },
  { label: 'Core systems', title: 'Power Systems', detail: 'Power Systems Analysis · Power Systems II', palette: jade },
  { label: 'Modeling tools', title: 'MATLAB + Simulink', detail: 'Battery system modeling and control', palette: violet },
  { label: 'Internship', title: 'Embedded Systems', detail: 'Hands-on training at Emertxe', palette: ocean },
  { label: 'Applied learning', title: 'AI / ML', detail: 'Shadow Fox · CodeAlpha under MSME', palette: crimson },
  { label: 'Industrial training', title: 'Six Domains', detail: 'SSR GSP · Bhopal · 15 days', palette: amber },
  { label: 'Student leadership', title: 'IEEE PELS & IES', detail: 'Vice Chair · NMIT', palette: jade },
  { label: 'Career goal', title: 'EV / Autonomy', detail: 'Seeking a core engineering internship', palette: violet },
];

/** Slides for the "Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'Electrical & Electronics',
    lines: ['B.Tech · Nitte Meenakshi Institute of Technology, Bengaluru', 'Final Year (7th Semester) · Expected 2027'],
    chips: ['Electric Vehicles', 'Power Systems II', 'Control Systems'],
  },
  {
    kicker: 'Specialization',
    title: 'AI-Driven BMS',
    lines: ['High-precision SoC and SoH estimation for EV battery packs', 'LSTM prediction · MATLAB/Simulink · Stateflow'],
    chips: ['Battery Systems', 'EV Power Electronics'],
  },
  {
    kicker: 'Projects',
    title: 'Built to Move',
    lines: ['Advancement AI-Based BMS — five-module architecture, ongoing', 'IoT-Based Autonomous Dry Mop — functional navigation prototype'],
  },
  {
    kicker: 'Industry',
    title: 'Hands-On Training',
    lines: ['Embedded Systems — Emertxe', 'AI/ML — Shadow Fox · Applied AI — CodeAlpha (under MSME)', 'Six technical domains — SSR GSP, Bhopal'],
  },
  {
    kicker: 'Leadership',
    title: 'Engineering Community',
    lines: ['Vice Chair — IEEE PELS & IES Joint Student Branch Chapter, NMIT', 'Vice President — NMIT Toastmasters Club', 'Marketing & Sponsorship — Q-bits Club, NMIT'],
  },
  {
    kicker: 'Next step',
    title: 'EV & Autonomous Systems',
    lines: ['Seeking a core engineering internship', 'Bengaluru, India'],
    chips: ['MATLAB', 'Simulink', 'Python', 'Power Electronics'],
  },
];

export type ProfileId = 'main' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'main',
    name: 'ML Shikhar',
    blurb: 'The full portfolio, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, projects & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Engineer',
    blurb: 'Projects, tools & technical journey first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'Leadership, highlights & story first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'Profile · Education & training', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} chapters of education and experience`, palette: amber },
  originals: { nav: 'Projects', card: 'My Projects', meta: `${projects.length} engineering projects`, palette: crimson },
  picks: { nav: 'Highlights', card: 'Highlights', meta: 'Selected engineering and leadership highlights', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} technical categories`, palette: ocean },
  moments: { nav: 'Achievements', card: 'Achievements', meta: `${achievements.length} achievements · ${certifications.length} certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume preview · download not yet available', palette: violet },
};
