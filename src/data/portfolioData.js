export const profile = {
  name: 'Jack Davenport',
  fullName: 'Jack W Davenport',
  location: 'Jasper, FL',
  phone: '229-507-7155',
  email: 'jackwd2020@gmail.com',
  portfolioUrl: 'https://jqackkk.github.io/Portfolio/',
  githubUrl: 'https://github.com/jqackkk',
  tagline:
    'Systems & OS Developer, Language Designer, Community Educator, and Neuroscience Student bridging low-level architecture with human-centered design.',
  bio:
    'Based in Jasper, Florida, I build operating system interfaces, custom programming languages, and web platforms while pursuing an Associate Degree in Neurology at North Florida College. Driven by investigative curiosity, altruism, and creative engineering, I love making technology—and the world—better person by person, step by step.',
  hollandCode: [
    { code: 'I', label: 'Investigative', subtitle: 'The Thinkers' },
    { code: 'S', label: 'Social', subtitle: 'The Helpers' },
    { code: 'C', label: 'Conventional', subtitle: 'The Organizers' },
  ],
};

export const projects = [
  {
    id: 'ravynos',
    title: 'ravynOS',
    org: 'ravynsoft/ravynos',
    role: 'Core Developer',
    category: 'Operating Systems',
    url: 'https://github.com/ravynsoft/ravynos',
    accent: '#38bdf8',
    shape: 'torusKnot',
    summary:
      'Contributing developer to ravynOS, an open-source operating system aiming to deliver the finesse of macOS with FreeBSD power and Cocoa compatibility.',
    highlights: ['OS Development', 'Cocoa / Objective-C', 'System Architecture'],
  },
  {
    id: 'ravynos-hig',
    title: 'ravynOS HIG',
    org: 'jqackkk/ravynOS-HIG',
    role: 'Author & Interface Architect',
    category: 'Design Systems',
    url: 'https://github.com/jqackkk/ravynOS-HIG',
    accent: '#a78bfa',
    shape: 'icosahedron',
    summary:
      'Authored the Human Interface Guidelines for ravynOS, defining spatial clarity, windowing ergonomics, typography, and native interaction patterns.',
    highlights: ['Human Interface Guidelines', 'UX Architecture', 'Design Standards'],
  },
  {
    id: 'ravynsoft-web',
    title: 'ravynsoft Website',
    org: 'ravynsoft/website',
    role: 'Lead Web Designer',
    category: 'Web Experience',
    url: 'https://github.com/ravynsoft/website',
    accent: '#f472b6',
    shape: 'octahedron',
    summary:
      'Designed the official web presence for ravynsoft, translating desktop OS aesthetics into a crisp, accessible web experience.',
    highlights: ['UI/UX Design', 'Brand Identity', 'Web Architecture'],
  },
  {
    id: 'ysharp',
    title: 'YSharp (Y#)',
    org: 'jqackkk/YSharp',
    role: 'Creator & Language Designer',
    category: 'Compilers & Languages',
    url: 'https://github.com/jqackkk/YSharp',
    accent: '#34d399',
    shape: 'dodecahedron',
    summary:
      'Designed and implemented Y# (YSharp), a custom programming language exploring expressive syntax, structured semantics, and custom toolchain design.',
    highlights: ['Language Design', 'Parsing & Runtime', 'Custom Tooling'],
  },
  {
    id: 'sangaia',
    title: 'Sangaia & Sangaia.org',
    org: 'jqackkk/Sangaia',
    role: 'Founder & Full-Stack Builder',
    category: 'Civic & Web Platform',
    url: 'https://github.com/jqackkk/Sangaia',
    liveUrl: 'https://sangaia.org',
    accent: '#fbbf24',
    shape: 'torus',
    summary:
      'The digital home and software ecosystem for my micronation, Sangaia—combining civic identity, governance concepts, and interactive web engineering.',
    highlights: ['Sangaia.org', 'Civic Design', 'Full-Stack Web'],
  },
  {
    id: 'condict',
    title: 'ConDict',
    org: 'jqackkk/ConDict',
    role: 'Creator & Developer',
    category: 'Linguistics Software',
    url: 'https://github.com/jqackkk/ConDict',
    accent: '#fb7185',
    shape: 'tetrahedron',
    summary:
      'A constructed-language dictionary and lexicon management application built for worldbuilders, linguists, and conlang creators.',
    highlights: ['Lexicon Engine', 'Linguistics', 'App Development'],
  },
];

export const programmingLanguages = [
  { name: 'Swift', group: 'Apple & Systems' },
  { name: 'Objective-C', group: 'Apple & Systems' },
  { name: 'Cocoa', group: 'Apple & Systems' },
  { name: 'Metal', group: 'Graphics & Low-Level' },
  { name: 'C', group: 'Systems & Low-Level' },
  { name: 'C++', group: 'Systems & Low-Level' },
  { name: 'C#', group: 'Application' },
  { name: 'Y#', group: 'Custom / Esoteric' },
  { name: 'F# (Forth)', group: 'Functional / Stack' },
  { name: 'Fortran', group: 'Scientific & Legacy' },
  { name: 'Python', group: 'Scripting & Data' },
  { name: 'JavaScript', group: 'Web & Interactive' },
  { name: 'Java', group: 'Application' },
  { name: 'Ruby', group: 'Scripting' },
  { name: 'QB64BASIC', group: 'BASIC Heritage' },
  { name: 'QBASIC', group: 'BASIC Heritage' },
  { name: 'Applesoft BASIC', group: 'BASIC Heritage' },
  { name: 'Alice', group: 'Educational 3D' },
  { name: 'BrainFuck', group: 'Custom / Esoteric' },
];

export const spokenLanguages = [
  {
    name: 'English',
    level: 'Native',
    detail: 'Primary communication, academic instruction, and technical writing.',
    badge: 'EN',
  },
  {
    name: 'Chinese (Mandarin)',
    level: 'Communicative & Literate',
    detail: 'Communicating effectively in Mandarin Chinese and reading Chinese characters.',
    badge: '中文',
  },
  {
    name: 'Esperanto',
    level: 'Constructed International',
    detail: 'Constructed auxiliary language fluency aligned with linguistic & conlang work.',
    badge: 'EO',
  },
];

export const competencies = [
  { name: 'Communication', score: 100, note: 'Conflict mitigation, clarity, and relationship building' },
  { name: 'Critical Thinking', score: 100, note: 'Systems breakdown, root-cause analysis, and logic' },
  { name: 'Leadership', score: 100, note: 'Stepping up to teach and organize under pressure' },
  { name: 'Technology', score: 100, note: 'OS dev, custom languages, Canva, Apple & MS suites' },
  { name: 'Career & Self-Dev', score: 92, note: 'Continuous growth and local community building' },
  { name: 'Equity & Inclusion', score: 92, note: 'Welcoming diverse perspectives and helping others' },
  { name: 'Professionalism', score: 67, note: 'Calm public demeanor and direct issue resolution' },
  { name: 'Teamwork', score: 58, note: 'Growing ensemble collaboration via orchestra' },
];

export const experience = [
  {
    role: 'Student Teacher Assistant',
    org: 'Hamilton County High School',
    period: 'Aug 2023 – Present',
    location: 'Jasper, FL',
    bullets: [
      'Assisted teachers with daily classroom tasks and student needs.',
      'Prepared educational materials, learning activities, and operated classroom equipment safely.',
      'Supported classroom routines with sound judgment when teachers were unavailable.',
      'Helped students master learning materials with patience and clear communication.',
    ],
  },
  {
    role: 'Tutor',
    org: 'Davenport Tutoring Services',
    period: '2023 – Present',
    location: 'Jasper, FL',
    bullets: [
      'Guided students through science and health-related topics in one-on-one sessions.',
      'Translated difficult concepts into clear, approachable mental models.',
      'Fostered independent problem-solving skills and academic confidence.',
    ],
  },
  {
    role: 'Livestock Care Technician',
    org: 'Horsecraft Farms',
    period: '2018 – Present',
    location: 'North Florida',
    bullets: [
      'Monitored livestock health and behavior for early signs of illness or injury.',
      'Assisted with administering medications, basic treatments, daily feeding, and clean water.',
      'Maintained sanitary living areas and reported health observations to supervisors.',
    ],
  },
  {
    role: 'Marketing Lead',
    org: 'Cozy Cabin Creations LLC',
    period: '2019 – 2023',
    location: 'Florida',
    bullets: [
      'Planned and organized marketing campaigns, social media content, and promotional materials.',
      'Collaborated with team members to promote events, products, and services.',
      'Monitored audience engagement and proposed data-informed improvements.',
    ],
  },
];

export const education = [
  {
    degree: 'Associate Degree in Neurology',
    school: 'North Florida College',
    period: '2026 – Present',
    highlights: [
      'Developing foundational knowledge of medical terminology and scientific research in brain health.',
      'Focus2 Saved Major: Neuroscience — combining medicine, technology, and human care.',
    ],
  },
  {
    degree: 'High School Diploma',
    school: 'Hamilton County High School',
    period: '2023 – Present',
    highlights: [
      '4.0 GPA, A-Honor-Roll, Beta Club member.',
      '3 on the AP Exam (2109420).',
      'Entrepreneurship & Small Business Certification (May 2025).',
    ],
  },
];

export const certificates = [
  {
    title: 'Software Engineer',
    issuer: 'HackerRank Role Certification',
    date: '11 Nov, 2026',
    credentialId: '92D4E8E13D6E',
    accent: '#38bdf8',
  },
  {
    title: 'SQL (Advanced)',
    issuer: 'HackerRank Skill Certification',
    date: '11 Nov, 2026',
    credentialId: '47A0903EFC79',
    accent: '#34d399',
  },
  {
    title: 'Entrepreneurship & Small Business',
    issuer: 'Hamilton County High School',
    date: 'May 2025',
    credentialId: 'ESB-HCHS-2025',
    accent: '#fbbf24',
  },
];

export const outreach = [
  {
    title: 'Church Volunteer & Community Band',
    schedule: 'Wednesdays & Sundays',
    description:
      'Active volunteer in Jasper, FL—performing in weekly community band practices and supporting Sunday & Wednesday sermons to strengthen our small town.',
    tag: 'Faith & Music',
  },
  {
    title: 'South Georgia String Project (Orchestra)',
    schedule: 'Nov 2026 – Present',
    description:
      'Performing across instruments and mediums in an orchestral ensemble, sharpening collaborative listening and musical discipline.',
    tag: 'Orchestra',
  },
  {
    title: 'Peer Classroom Leadership',
    schedule: 'Hamilton County High School',
    description:
      'When a math class lacked an instructor, stepped up to teach the curriculum directly to classmates so everyone stayed on track together.',
    tag: 'Education',
  },
  {
    title: 'Beta Club & Youth Mentorship',
    schedule: 'Aug 2024 – Present',
    description:
      'Combining Beta Club service with one-on-one science and health tutoring at Davenport Tutoring Services to help peers thrive.',
    tag: 'Community Service',
  },
];

export const initialReviews = [
  {
    id: 'r1',
    author: 'Classroom & Tutoring Feedback',
    role: 'Science & Math Support (Representative)',
    rating: 5,
    quote:
      'Jack breaks down complex science and math concepts with remarkable patience—even stepping up to guide the entire class when we were without an instructor.',
    isSample: true,
  },
  {
    id: 'r2',
    author: 'ravynOS Collaborator Note',
    role: 'Interface & OS Architecture (Representative)',
    rating: 5,
    quote:
      'From authoring the ravynOS Human Interface Guidelines to designing the ravynsoft web presence, Jack brings rare clarity between low-level systems and visual polish.',
    isSample: true,
  },
  {
    id: 'r3',
    author: 'Local Community & Band',
    role: 'Jasper, FL Outreach (Representative)',
    rating: 5,
    quote:
      'Dependable every Wednesday and Sunday—whether in community band practice, helping neighbors, or organizing local initiatives, Jack shows up with energy and heart.',
    isSample: true,
  },
];
