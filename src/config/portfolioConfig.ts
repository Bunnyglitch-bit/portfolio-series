export type ProjectDetails = {
  id: string;
  title: string;
  category: string;
  summary: string;
  objective: string;
  problem: string;
  technologies: string[];
  architecture: string[];
  implementation: string;
  outcomes: string;
  status: string;
};

export const portfolioConfig = {
  name: 'SHIKHAR',
  role: 'Electrical and Electronics Engineering Student',
  discipline: 'Electrical Engineer',
  finalFocus: 'Automotive Technology | Electric Mobility | Battery Systems',
  intro:
    'I am an Electrical and Electronics Engineering student drawn to the systems that make electric mobility safer, smarter, and more capable.',
  objective:
    'Seeking an opportunity to contribute to electric vehicle, battery management, or intelligent mobility engineering while growing through hands-on product development.',
  interests: [
    'Automotive Engineering',
    'Electric Vehicles',
    'Battery Management Systems',
    'Intelligent Mobility',
    'Automotive Technology',
  ],
  location: 'Bengaluru, India',
  contact: {
    email: 'Shikharm2115@gmail.com',
    linkedin: 'https://linkedin.com/in/shikky',
    github: 'https://github.com/Shikky-bit',
  },
  resumePdfPath: `${import.meta.env.BASE_URL}assets/ML_Shikhar_Resume.pdf`,
  vehicleModelPath: null as string | null,
  vehicleModelScale: 0.01,
  characterModelPath: null as string | null,
  characterModelScale: 1,
  projects: [
    {
      id: 'bms',
      title: 'AI-Integrated Battery Management System',
      category: 'EV SYSTEMS / ACTIVE PROJECT',
      summary:
        'A MATLAB and Simulink study of battery-pack monitoring, state estimation, and AI-assisted diagnostics.',
      objective:
        'Explore an AI-assisted BMS workflow for a 4S2P battery architecture, with visibility into state, thermal conditions, and cell balance.',
      problem:
        'Battery packs require coordinated monitoring of state of charge, state of health, remaining useful life, temperature, cell voltage balance, and discharge behavior.',
      technologies: [
        'MATLAB',
        'Simulink',
        'Simscape',
        'Simscape Electrical',
        'AI-based monitoring',
      ],
      architecture: [
        '4S2P battery pack model',
        'Voltage, temperature & current signals',
        'SoC / SoH / RUL monitoring',
        'Cell imbalance & discharge analysis',
        'Persistent battery-state simulation',
      ],
      implementation:
        'Building a system-level simulation and monitoring workflow. Model behavior and telemetry are illustrative and are not represented as measured vehicle or cell performance.',
      outcomes:
        'The project is in progress. No benchmark or real-world performance figures are claimed.',
      status: 'IN DEVELOPMENT',
    },
    {
      id: 'hridaya',
      title: 'HRIDAYA MEDHA',
      category: 'HEALTHCARE TECHNOLOGY / RESEARCH',
      summary:
        'A healthcare technology research project exploring deep-learning-assisted analysis of ECG signals and echocardiography images.',
      objective:
        'Explore how deep-learning methods can support analysis workflows for ECG data and echocardiography imagery.',
      problem:
        'Cardiac signals and imaging are different data modalities and require suitable processing and analysis pipelines.',
      technologies: ['ECG analysis', 'Echocardiography image analysis', 'Deep learning'],
      architecture: [
        'ECG signal input',
        'Signal preparation & analysis',
        'Echocardiography image input',
        'Image preparation & analysis',
        'Research review of model outputs',
      ],
      implementation:
        'Research and development across ECG analysis, echocardiography image analysis, and deep-learning methods.',
      outcomes:
        'Research project description; no clinical validation, diagnostic claims, or benchmark figures are stated.',
      status: 'RESEARCH',
    },
    {
      id: 'autonomous-mop',
      title: 'IoT-Based Autonomous Dry Mop',
      category: 'EMBEDDED SYSTEMS / COURSE PROJECT',
      summary:
        'An Arduino Nano prototype built to navigate an indoor environment and respond to nearby obstacles.',
      objective:
        'Build a functional autonomous indoor cleaning prototype with obstacle detection and motor control.',
      problem:
        'A small mobile platform needs to sense nearby obstacles and coordinate motor movement to navigate independently.',
      technologies: [
        'Arduino Nano',
        'Ultrasonic sensors',
        'Motor controls',
        'Acrylic chassis',
      ],
      architecture: [
        'Ultrasonic obstacle sensing',
        'Arduino Nano control logic',
        'Motor-control output',
        'Mobile acrylic chassis',
      ],
      implementation:
        'Integrated ultrasonic sensing and motor-control logic on an Arduino Nano platform with a custom-fabricated acrylic chassis.',
      outcomes:
        'A functional prototype demonstrated autonomous navigation and obstacle avoidance.',
      status: 'FUNCTIONAL PROTOTYPE',
    },
  ] satisfies ProjectDetails[],
  skillGroups: [
    {
      category: 'EV & BATTERY SYSTEMS',
      skills: [
        'Battery Management Systems',
        'Electric Vehicle Technology',
        'Automotive Technology',
        'Battery State Monitoring',
      ],
    },
    {
      category: 'MODELING & ANALYSIS',
      skills: [
        'MATLAB',
        'Simulink',
        'Simscape',
        'Simscape Electrical',
        'Data Analysis',
        'Machine Learning',
      ],
    },
    {
      category: 'SOFTWARE & TOOLS',
      skills: ['Python', 'Java', 'C/C++', 'React', 'JavaScript', 'GitHub'],
    },
  ],
  timeline: [
    {
      type: 'EDUCATION',
      title: 'B.Tech — Electrical & Electronics Engineering',
      place: 'Nitte Meenakshi Institute of Technology · Bengaluru',
      date: 'Expected 2027',
      detail:
        'Final year. Academic focus includes electric vehicles, power systems, control systems, and EV power electronics.',
    },
    {
      type: 'LEADERSHIP',
      title: 'President',
      place: 'QBITS-The Quantum Tech Club, NITTE',
      date: '',
      detail: '',
    },
    {
      type: 'INDUSTRY TRAINING',
      title: 'Embedded Systems',
      place: 'Emertxe',
      date: 'Internship',
      detail: 'Hands-on embedded systems design and development training.',
    },
    {
      type: 'INDUSTRY TRAINING',
      title: 'AI / ML',
      place: 'Shadow Fox',
      date: 'Internship',
      detail: 'Industry-oriented applied AI and machine-learning tasks.',
    },
    {
      type: 'INDUSTRY TRAINING',
      title: 'Applied AI',
      place: 'CodeAlpha · under MSME',
      date: 'Virtual internship',
      detail: 'Project-based exposure to applied AI.',
    },
    {
      type: 'TECHNICAL TRAINING',
      title: 'Multi-domain technical training',
      place: 'SSR Global Skills Park · Bhopal',
      date: '15 days',
      detail:
        'Hands-on exposure across HVAC, IoT, drone technology, fire safety, power and control systems, and electric motors.',
    },
    {
      type: 'EDUCATION',
      title: 'Class XII — PCMP',
      place: 'Sri Chaitanya PU College · Bengaluru',
      date: '',
      detail: '',
    },
    {
      type: 'EDUCATION',
      title: 'Class X — CBSE',
      place: 'Sri Chaitanya Techno School · Bengaluru',
      date: '',
      detail: '',
    },
  ],
  achievements: [
    {
      title: 'NASA Space Settlement Design Program',
      place: 'Selected for presentation at NASA Headquarters, Washington, D.C.',
      date: '2019',
    },
    {
      title: 'Grade 6 Western Classical Piano',
      place: 'Trinity College London',
      date: 'Certification',
    },
  ],
  certifications: [
    'Introduction to Artificial Intelligence (AI) — IBM / Coursera',
    'Gemini CLI Learning Badge — Google',
    'Semiconductors, Electronic Devices & Circuits — Springboard',
    'Analog & Digital Electronics — Infosys',
  ],
  milestones: [] as string[],
  checkpoints: [
    { id: 'about', number: '01', label: 'ABOUT ME', camera: 'garage' },
    { id: 'projects', number: '02', label: 'ENGINEERING', camera: 'chase' },
    { id: 'skills', number: '03', label: 'SYSTEMS', camera: 'side' },
    { id: 'timeline', number: '04', label: 'JOURNEY', camera: 'front' },
    { id: 'resume', number: '05', label: 'RESUME', camera: 'aerial' },
    { id: 'contact', number: '06', label: 'CONTACT', camera: 'sunset' },
  ],
} as const;
