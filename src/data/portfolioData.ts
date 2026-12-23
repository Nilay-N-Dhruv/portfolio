import voiceAssistantImg from '../assets/images/project_voice_assistant_1797951358589.jpg';
import handGameImg from '../assets/images/project_hand_game_1797951359748.jpg';
import voiceTranslatorImg from '../assets/images/project_voice_translator_1797951359333.jpg';
import canteenAppImg from '../assets/images/project_canteen_app_1797951360491.jpg';
import womenSafetyImg from '../assets/images/project_women_safety_1797951360379.jpg';
import examMonitorImg from '../assets/images/project_exam_monitor_1797951359341.jpg';

export interface HighlightItem {
  title: string;
  value: string;
  detail: string;
}

export interface JourneyItem {
  period: string;
  title: string;
  description: string;
}

export interface AchievementItem {
  id: string;
  badge: string;
  date: string;
  title: string;
  organization: string;
  description: string;
  highlights: string[];
  certificateUrl?: string;
  patentUrl?: string;
  linkedinUrl?: string;
}

export interface SkillItem {
  name: string;
  note: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  icon: 'code' | 'globe' | 'smartphone' | 'brain' | 'database';
  items: SkillItem[];
}

export type ProjectFilter = 'All' | 'AI & Automation' | 'Computer Vision' | 'Mobile & Web' | 'Educational';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filterGroup: Exclude<ProjectFilter, 'All'>;
  status?: string;
  featured?: boolean;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string;
  implementedFeatures?: string[];
  plannedFeatures?: string[];
  features?: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  location: string;
  role: string;
  company: string;
  type: string;
  points: string[];
}

export interface EducationItem {
  id: string;
  period: string;
  status: string;
  degree: string;
  institution: string;
  details: string;
}

export interface InterestItem {
  title: string;
  description: string;
}

export interface FaqEntry {
  question: string;
  keywords: string[];
  answer: string;
}

export interface GitHubProfileData {
  login: string;
  name: string;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
}

export interface GitHubRepoData {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  stargazers_count: number;
  fork: boolean;
  updated_at?: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Nilay Dhruv',
    headline: 'NILAY DHRUV',
    initials: 'ND',
    greeting: "HELLO WORLD, I'M",
    roles: [
      'Aspiring AI Engineer',
      'Python Developer',
      'Computer Vision Builder',
      'Robotics Enthusiast',
      'Full-Stack Problem Solver',
    ],
    heroDescription:
      'Building intelligent experiences, exploring emerging technologies, and turning ideas into impactful solutions.',
    badgeText: 'B.Tech IT • Gandhinagar University',
    badgeMeta: 'AI / Python',
    profileImage: './assets/images/nilay-profile.png',
    footerStatement: 'Building Today. Imagining Tomorrow. Engineering the Future.',
  },
  about: {
    heading: 'BEYOND THE CODE',
    introduction: [
      "Hello, I'm Nilay Dhruv, an aspiring to be a AI Engineer and developer ,i am passionate about building intelligent applications, exploring emerging technologies, and transforming innovative ideas into practical solutions.",
      'My journey involves Python development, computer vision, application development, robotics innovation, and AI-powered projects.',
      'I enjoy experimenting with technology, learning new concepts, and creating solutions that make a meaningful difference.',
    ],
    currentFocus: {
      label: 'CURRENT FOCUS',
      description:
        'Pursuing a B.Tech in Information Technology at Gandhinagar University as an aspiring AI Engineer and Python Developer. Focused on Artificial Intelligence, machine learning, Python, and software development—building practical projects, exploring emerging technologies, and driving continuous learning and problem-solving.',
      items: [
        'Artificial Intelligence',
        'Machine Learning',
        'Python Development',
        'Computer Vision',
        'Software Development',
      ],
    },
    highlights: [
      {
        title: 'Education',
        value: 'B.Tech in Information Technology',
        detail: 'Gandhinagar University',
      },
      {
        title: 'Core Stack',
        value: 'Python, OpenCV, Django & Flutter',
        detail: 'AI, Computer Vision & Cross-Platform Apps',
      },
      {
        title: 'Key Initiative',
        value: 'SkillSetra AI',
        detail: 'Ongoing AI Skills & Career Platform',
      },
    ] as HighlightItem[],
    journeyTimeline: [
      {
        period: '2025 – Present',
        title: 'AI Engineering & SkillSetra AI',
        description:
          'Architecting computer vision systems, voice automation tools, and the SkillSetra AI skills & career platform while completing B.Tech IT.',
      },
      {
        period: 'May – Jun 2025',
        title: 'Python / Django Industry Internship',
        description:
          'Built a full-featured shopping web application remotely at Brinly Beam with clean templates and purchasing workflows.',
      },
      {
        period: 'Foundations',
        title: 'Diploma & Robotics Prototyping',
        description:
          'Completed Diploma at Marwadi University, Rajkot, and competed in Robofest 4.0 and Aithôn 2.0 (Top 20 in India).',
      },
    ] as JourneyItem[],
  },
  achievements: [
    {
      id: 'aithon-2',
      badge: 'National Hackathon',
      date: '23 oct 2026',
      title: 'Aithôn 2.0 – Top 20 in India',
      organization: 'Team Provexa • Gandhinagar University',
      description:
        'Earned Top 20 recognition across India with Team Provexa, representing Gandhinagar University in AI innovation.',
      highlights: [
        'Top 20 team nationwide',
        'AI innovation & prototyping',
        'Developed Skillsetra, an innovative skill-development project',
        'Represented Gandhinagar University at Amrutvahini College of Engineering, Sangamner, Maharashtra',
      ],
      certificateUrl: '/assets/certificates/aithon-certificate.pdf',
      linkedinUrl: 'https://lnkd.in/p/dxPDj_5F', // Add the URL of your LinkedIn post here
    },
    {
      id: 'robofest-4',
      badge: 'Robotics Competition',
      date: '23 Mar 2026',
      title: "Robofest 5.0 – India's biggest Robotics Innovation",
      organization: 'Robotics & Hardware Prototyping',
      description:
        "Participated in India's major robotics competition & reached at final round, exploring applied robotics engineering and intelligent automation.",
      highlights: [
        'Represented Marwadi University',
        'Robot design & engineering innovation',
        'Contributed to a patented innovation',
      ],
      certificateUrl: '/assets/certificates/robofest-certificate.pdf',
      linkedinUrl: 'https://lnkd.in/p/dQgZc5Ch', // Add the URL of your LinkedIn post here
      image: './assets/images/robofest-patent.jpg',
      patentUrl: './assets/certificates/robofest-patent.pdf'
    },
    {
      id: 'be10x-workshop',
      badge: 'AI Workshop',
      date: '17 Dec 2026',
      title: 'Be10x – Claude-Powered AI Tools & Side Income Workshop',
      organization: 'Be10x',
      description:
        'Completed hands-on workshop on AI-powered productivity, Claude tools, and practical AI applications.',
      highlights: [
        'Completed on 17 December 2026',
        'Explored Claude-powered AI tools',
        'Discovered practical AI applications',
        'Enhanced prompt engineering and AI tool utilization skills',
        'Explored AI applications for problem-solving and efficiency',
        'Claude AI productivity workflows',
      ],
      certificateUrl: '/assets/certificates/be10x-certificate.pdf',
      linkedinUrl: 'https://lnkd.in/p/dHe5SkA4', // Add the URL of your LinkedIn post here
    },
    {
      id: 'codealpha-internship',
      badge: 'Online Internship',
      date: '20 Dec 2026',
      title: 'Completed Online Internship',
      organization: 'CodeAlpha (Verified via GitHub)',
      description:
        'Completed Python AI internship tasks documented on GitHub including Music Generation, FAQ Chatbot, and Language Translation.',
      highlights: [
        'CodeAlpha_MusicGeneration',
        'CodeAlpha_FAQChatbot',
        'CodeAlpha_Language-Translation-Tool',
      ],
      certificateUrl: '/assets/certificates/codealpha-certificate.pdf',
      linkedinUrl: 'https://lnkd.in/p/dMWnaieF', // Add the URL of your LinkedIn post here
    },
    {
      id: 'brinly-beam',
      badge: 'Industry Internship',
      date: 'May – Jun 2025',
      title: 'Python / Django Internship – Brinly Beam',
      organization: 'Brinly Beam (Remote)',
      description:
        'Developed a shopping web application using Python, Django, HTML, and CSS with product browsing and purchasing.',
      highlights: [
        'Django & Python backend',
        'HTML & CSS frontend',
        'Product browsing & purchasing',
      ],
      certificateUrl: '/assets/certificates/brinly-beam-certificate.pdf',
      linkedinUrl: 'https://lnkd.in/p/dRcGCnUn', // Add the URL of your LinkedIn post here
    },
  ] as AchievementItem[],
  skills: [
    {
      id: 'programming',
      category: 'Programming',
      icon: 'code',
      items: [
        { name: 'Python', note: 'Primary language for AI, CV & automation' },
        { name: 'Java Basics', note: 'OOP & GUI simulation tools' },
        { name: 'C', note: 'Core systems & logic foundations' },
      ],
    },
    {
      id: 'web',
      category: 'Web Development',
      icon: 'globe',
      items: [
        { name: 'HTML', note: 'Semantic markup & accessibility' },
        { name: 'CSS', note: 'Responsive layouts & modern UI' },
        { name: 'JavaScript', note: 'Interactive web interfaces' },
      ],
    },
    {
      id: 'app',
      category: 'App Development',
      icon: 'smartphone',
      items: [
        { name: 'Flutter', note: 'Cross-platform mobile apps' },
        { name: 'Dart', note: 'Reactive UI & app state' },
      ],
    },
    {
      id: 'ai',
      category: 'AI & Computer Vision',
      icon: 'brain',
      items: [
        { name: 'OpenCV', note: 'Real-time tracking & gesture control' },
        { name: 'Machine Learning Concepts', note: 'Applied models & workflows' },
      ],
    },
    {
      id: 'backend',
      category: 'Backend & Database',
      icon: 'database',
      items: [
        { name: 'Django', note: 'Full-stack Python web apps' },
        { name: 'Supabase', note: 'Auth, storage & realtime DB' },
      ],
    },
  ] as SkillCategory[],
  projects: [
    {
      id: 'voice-assistant',
      title: 'Voice Assistant',
      category: 'AI & Automation',
      filterGroup: 'AI & Automation',
      featured: true,
      shortDescription:
        'A voice-controlled assistant that manages PC functions and supports hands-free interaction.',
      fullDescription:
        'Built in Python, this voice-controlled desktop assistant interprets spoken commands to automate everyday PC functions, open applications, and streamline hands-free interaction with low latency.',
      technologies: ['Python', 'Speech Recognition', 'Automation'],
      image: voiceAssistantImg,
      githubUrl: 'https://github.com/Nilay-N-Dhruv/voice-controller',
      liveUrl: 'https://voice-controller-gamma.vercel.app',
      implementedFeatures: [
        'Hands-free voice command parsing and dispatch',
        'System function controls & app launching',
        'Web companion showcase deployed on Vercel',
      ],
      plannedFeatures: [
        'Context-aware multi-step macro workflows',
        'Custom wake-word detection tuning',
      ],
    },
    {
      id: 'hand-controlled-game',
      title: 'Hand-Controlled Game',
      category: 'Computer Vision',
      filterGroup: 'Computer Vision',
      shortDescription:
        'A racing game where an open palm increases speed and a closed fist slows the car.',
      fullDescription:
        'A real-time computer vision racing experience using Python and OpenCV. Live webcam hand-landmark detection maps natural gestures directly to throttle and braking controls for intuitive touchless gameplay.',
      technologies: ['Python', 'OpenCV'],
      image: handGameImg,
      githubUrl: 'https://github.com/Nilay-N-Dhruv/Hand-control-game.',
      features: [
        'Real-time webcam palm and fist gesture classification',
        'Smooth acceleration and deceleration mapping',
        'Zero-hardware touchless gaming interface',
      ],
    },
    {
      id: 'voice-translator',
      title: 'Voice Translator',
      category: 'Speech & UI',
      filterGroup: 'AI & Automation',
      shortDescription:
        'A speech-based application that listens, translates, and speaks the translated output.',
      fullDescription:
        'An accessible desktop speech-to-speech translator crafted with Python and PyQt5. It captures spoken audio, translates across languages, and synthesizes clear audio playback inside a clean desktop interface.',
      technologies: ['Python', 'PyQt5'],
      image: voiceTranslatorImg,
      githubUrl: 'https://github.com/Nilay-N-Dhruv/voice-Translator',
      features: [
        'Live microphone capture and speech-to-text conversion',
        'Multi-language translation pipeline with text-to-speech output',
        'Clean PyQt5 desktop GUI for fast interaction',
      ],
    },
    {
      id: 'canteen-app',
      title: 'Canteen App',
      category: 'Mobile App',
      filterGroup: 'Mobile & Web',
      shortDescription:
        'A digital canteen application designed to simplify food ordering.',
      fullDescription:
        'Built with Flutter and Dart, this cross-platform mobile canteen application streamlines campus food browsing, cart management, and quick order placement to reduce queue wait times.',
      technologies: ['Flutter', 'Dart'],
      image: canteenAppImg,
      githubUrl: 'https://github.com/Nilay-N-Dhruv',
      features: [
        'Intuitive menu browsing and category layout',
        'Fast cart management and digital order workflow',
        'Responsive Flutter UI for Android & iOS',
      ],
    },
    {
      id: 'logic-gate-simulator',
      title: 'Logic Gate Simulator',
      category: 'Educational Tool',
      filterGroup: 'Educational',
      shortDescription:
        'A GUI-based logic gate simulator supporting AND, OR, NOT, and XOR.',
      fullDescription:
        'An interactive educational desktop tool written in Java that helps students visualize digital logic circuits, toggle inputs in real time, and understand truth tables for AND, OR, NOT, and XOR gates.',
      technologies: ['Java'],
      image: './assets/images/project-logic-gate.svg',
      githubUrl: 'https://github.com/Nilay-N-Dhruv',
      features: [
        'Interactive AND, OR, NOT, and XOR gate simulation',
        'Instant boolean output feedback for learning digital circuits',
        'Lightweight Java GUI interface',
      ],
    },
    {
      id: 'women-safety-app',
      title: 'Women Safety App',
      category: 'Safety & Mobile',
      filterGroup: 'Mobile & Web',
      shortDescription:
        'An application featuring SOS alerts, location sharing, and emergency support.',
      fullDescription:
        'A mobile safety companion built with Flutter and Supabase that empowers users with one-tap SOS alerts, live GPS location sharing, and quick access to emergency contacts and support services.',
      technologies: ['Flutter', 'Supabase'],
      image: womenSafetyImg,
      githubUrl: 'https://github.com/Nilay-N-Dhruv',
      features: [
        'One-tap emergency SOS alert dispatch',
        'Realtime location sharing backed by Supabase',
        'Fast access to trusted emergency contacts',
      ],
    },
    {
      id: 'skillsetra',
      title: 'SkillSetra',
      category: 'Ongoing AI Platform',
      filterGroup: 'AI & Automation',
      status: 'In Progress',
      featured: true,
      shortDescription:
        'An AI-focused skills and career development platform (ongoing project).',
      fullDescription:
        'SkillSetra AI is Nilay’s flagship ongoing initiative: an intelligent skills and career development platform combining structured learning pathways, AI-assisted workflows, and practical career growth tools.',
      technologies: ['Python', 'AI Workflows', 'Web Platform'],
      image: './assets/aistudio/image_cb6b09e9.png',
      githubUrl: 'https://github.com/Nilay-N-Dhruv/skillsetra-ai',
      liveUrl: 'https://skillsetra-ai.vercel.app',
      implementedFeatures: [
        'Core web platform architecture deployed on Vercel',
        'AI workflow integration for skill exploration',
        'Responsive learner-focused UI foundation',
      ],
      plannedFeatures: [
        'Personalized learning roadmap generation',
        'Interactive assessment and portfolio milestones',
      ],
    },
    {
      id: 'exam-monitoring',
      title: 'Smart Online Exam Monitoring System',
      category: 'Computer Vision',
      filterGroup: 'Computer Vision',
      shortDescription:
        'A project involving online exam monitoring and computer vision concepts.',
      fullDescription:
        'An intelligent remote exam proctoring prototype applying Python and computer vision concepts to assist with candidate presence detection and fair online assessment monitoring.',
      technologies: ['Python', 'Computer Vision'],
      image: examMonitorImg,
      githubUrl: 'https://github.com/Nilay-N-Dhruv/smart-online-exam-monitoring-system',
      liveUrl: 'https://smart-online-exam-monitoring-system.vercel.app',
      features: [
        'Computer vision-based candidate monitoring concepts',
        'Automated focus and integrity check workflow',
        'Interactive demo preview hosted on Vercel',
      ],
    },
  ] as ProjectItem[],
  experience: [
    {
      id: 'independent-python',
      period: 'Ongoing',
      location: 'Remote',
      role: 'Python Programmer',
      company: 'Remote',
      type: 'Independent Development',
      points: [
        'Designing and building Python applications across AI automation, speech processing, and computer vision.',
        'Developing modular scripts, desktop GUIs (PyQt5), and real-time OpenCV interaction systems.',
        'Applying clean software engineering practices and publishing open-source projects on GitHub.',
      ],
    },
    {
      id: 'brinly-beam-intern',
      period: 'May 2025 – June 2025',
      location: 'Remote',
      role: 'Python (Django) Intern',
      company: 'Brinly Beam',
      type: 'Internship',
      points: [
        'Developed a shopping web application using Django and Python.',
        'Implemented clean HTML and CSS frontend templates.',
        'Created product browsing and purchasing functionality.',
      ],
    },
    {
      id: 'codealpha-intern',
      period: 'December 2026',
      location: 'Remote',
      role: 'Online AI / Python Intern',
      company: 'CodeAlpha',
      type: 'Verified via GitHub',
      points: [
        'Built CodeAlpha_Language-Translation-Tool in Python.',
        'Built CodeAlpha_FAQChatbot in Python.',
        'Built CodeAlpha_MusicGeneration in Python.',
      ],
    },
  ] as ExperienceItem[],
  education: [
    {
      id: 'btech-it',
      period: 'Current',
      status: 'Pursuing',
      degree: 'B.Tech in Information Technology',
      institution: 'Gandhinagar University',
      details:
        'Focusing on Artificial Intelligence, Python development, Computer Vision, and full-stack software engineering.',
    },
    {
      id: 'diploma',
      period: 'Completed',
      status: 'Completed',
      degree: 'Diploma',
      institution: 'Marwadi University, Rajkot',
      details:
        'Built strong foundational engineering, programming logic, and practical technical problem-solving skills.',
    },
    {
      id: 'high-school',
      period: 'Completed',
      status: 'Completed',
      degree: 'High School Education',
      institution: 'Evershine High School',
      details:
        'Completed secondary schooling with a focus on science, mathematics, and early computing.',
    },
  ] as EducationItem[],
  githubFallback: {
    profile: {
      login: 'Nilay-N-Dhruv',
      name: 'Nilay Dhruv',
      avatar_url: 'https://avatars.githubusercontent.com/u/272210642?v=4',
      html_url: 'https://github.com/Nilay-N-Dhruv',
      public_repos: 13,
      followers: 0,
    } as GitHubProfileData,
    repos: [
      {
        id: 1,
        name: 'CodeAlpha_MusicGeneration',
        description: 'Python AI internship project exploring algorithmic music generation.',
        language: 'Python',
        html_url: 'https://github.com/Nilay-N-Dhruv/CodeAlpha_MusicGeneration',
        stargazers_count: 0,
        fork: false,
      },
      {
        id: 2,
        name: 'CodeAlpha_FAQChatbot',
        description: 'Interactive FAQ chatbot implemented in Python.',
        language: 'Python',
        html_url: 'https://github.com/Nilay-N-Dhruv/CodeAlpha_FAQChatbot',
        stargazers_count: 0,
        fork: false,
      },
      {
        id: 3,
        name: 'CodeAlpha_Language-Translation-Tool',
        description: 'Language translation utility developed in Python.',
        language: 'Python',
        html_url: 'https://github.com/Nilay-N-Dhruv/CodeAlpha_Language-Translation-Tool',
        stargazers_count: 0,
        fork: false,
      },
      {
        id: 4,
        name: 'skillsetra-ai',
        description: 'Ongoing AI-focused skills and career development platform.',
        language: 'Python',
        html_url: 'https://github.com/Nilay-N-Dhruv/skillsetra-ai',
        stargazers_count: 0,
        fork: false,
      },
      {
        id: 5,
        name: 'Nilay_Dhruv_Portfolio-',
        description: 'Personal developer portfolio showcasing AI and Python projects.',
        language: 'CSS',
        html_url: 'https://github.com/Nilay-N-Dhruv/Nilay_Dhruv_Portfolio-',
        stargazers_count: 0,
        fork: false,
      },
      {
        id: 6,
        name: 'voice-controller',
        description: 'Voice-controlled assistant for PC functions and hands-free interaction.',
        language: 'Python',
        html_url: 'https://github.com/Nilay-N-Dhruv/voice-controller',
        stargazers_count: 0,
        fork: false,
      },
    ] as GitHubRepoData[],
  },
  innovation: {
    heading: 'CURIOUS BY NATURE. INNOVATIVE BY DESIGN.',
    subtitle:
      'Exploring Artificial Intelligence, computer vision, and Python engineering to build technology that solves real-world problems.',
    spotlight: {
      badge: 'Future Vision • Real-World Impact',
      title: 'SkillSetra & Applied AI',
      liveUrl: 'https://skillsetra-ai.vercel.app',
      githubUrl: 'https://github.com/Nilay-N-Dhruv/skillsetra-ai',
    },
    interests: [
      {
        title: 'Artificial Intelligence & ML',
        description:
          'Designing intelligent systems that reason, learn patterns, and adapt to real user needs.',
      },
      {
        title: 'AI-Powered Applications',
        description:
          'Shipping end-to-end products like SkillSetra that turn AI into everyday utility.',
      },
      {
        title: 'Computer Vision',
        description:
          'Translating live camera feeds into gesture controls and smart exam monitoring.',
      },
      {
        title: 'Python Development',
        description:
          'Engineering clean, modular backends, desktop tools, and scalable software workflows.',
      },
      {
        title: 'Intelligent Automation',
        description:
          'Building voice-driven and scriptable utilities that eliminate repetitive friction.',
      },
      {
        title: 'Research & Experimentation',
        description:
          'Continuously testing emerging models, robotics ideas, and real-world problem-solving prototypes.',
      },
    ] as InterestItem[],
  },
  contact: {
    heading: "LET'S BUILD SOMETHING INTELLIGENT",
    subtitle: "Have an idea, opportunity, or collaboration in mind? Let's connect.",
    email: 'nilaydhruv1709@gmail.com',
    githubUsername: 'Nilay-N-Dhruv',
    github: 'https://github.com/Nilay-N-Dhruv',
    linkedin: 'https://www.linkedin.com/in/nilay-dhruv',
  },
  voiceAssistant: {
    greeting: "Hi! Welcome to Nilay Dhruv's portfolio.",
    buttonLabel: 'LISTEN TO MY INTRODUCTION',
    script:
      "Hey there! Welcome to my portfolio! I'm Nilay Dhruv, an aspiring a AI Engineer and Python Developer,currently pursuing B.Tech in Information Technology at Gandhinagar University. I'm passionate about Artificial Intelligence, Machine Learning, and building innovative technology solutions. I've worked on projects like SkillSetra, Voice Assistant, Hand-Controlled Game, and Women Safety App. Some of my proud achievements include reaching the Top 20 in India at AITHÔN 2.0 with Team Provexa and Top 10 in india at Robofest 5.0, where I also contributed to a patented design. I love learning new technologies, solving real-world problems, and turning ideas into reality. Feel free to explore my work, and let's connect and build something amazing together!",
    faqs: [
      {
        question: 'What are Nilay’s core skills?',
        keywords: ['skill', 'stack', 'tech', 'language', 'python', 'flutter', 'django', 'opencv'],
        answer:
          'Nilay works primarily with Python, OpenCV, Django, Flutter, Dart, Supabase, HTML, CSS, JavaScript, Java Basics, and C—focusing on AI, computer vision, and full-stack software development.',
      },
      {
        question: 'What is SkillSetra AI?',
        keywords: ['skillsetra', 'flagship', 'ongoing', 'platform', 'career'],
        answer:
          'SkillSetra AI is Nilay’s ongoing flagship project: an AI-focused skills and career development platform built to help learners discover pathways and grow practical capabilities. Live demo: skillsetra-ai.vercel.app.',
      },
      {
        question: 'What achievements has he earned?',
        keywords: ['achievement', 'award', 'hackathon', 'aithon', 'robofest', 'be10x', 'recognition'],
        answer:
          'With Team Provexa, Nilay achieved Top 20 in India at Aithôn 2.0 representing Gandhinagar University. He also participated in Robofest 5.0 which at final round, completed the Be10x Claude AI Tools Workshop, and completed internships at Brinly Beam and CodeAlpha.',
      },
      {
        question: 'How can I contact Nilay?',
        keywords: ['contact', 'email', 'hire', 'intern', 'linkedin', 'github', 'reach'],
        answer:
          'You can reach Nilay directly via email at nilaydhruv1709@gmail.com, connect on LinkedIn, or view his open-source work at github.com/Nilay-N-Dhruv.',
      },
      {
        question: 'Where does he study?',
        keywords: ['education', 'college', 'university', 'btech', 'diploma', 'study', 'school'],
        answer:
          'Nilay is pursuing a B.Tech in Information Technology at Gandhinagar University. Previously, he completed a Diploma at Marwadi University, Rajkot, and high school at Evershine High School.',
      },
    ] as FaqEntry[],
  },
};
