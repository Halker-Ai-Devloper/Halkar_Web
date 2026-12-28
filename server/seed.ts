import type {
  ActivityLog,
  BlogPost,
  CommunityApplication,
  CommunityEvent,
  ContactMessage,
  OrganizationSettings,
  Project,
  ServiceItem,
  TeamMember,
} from '../src/types/index.ts';

export interface StoreSchema {
  adminCredential: {
    email: string;
    passwordHash: string;
    salt: string;
    role: 'SUPER_ADMIN';
    claimedAt: string;
  } | null;
  settings: OrganizationSettings;
  services: ServiceItem[];
  projects: Project[];
  team: TeamMember[];
  posts: BlogPost[];
  events: CommunityEvent[];
  messages: ContactMessage[];
  applications: CommunityApplication[];
  activities: ActivityLog[];
}

export function createInitialSeed(): StoreSchema {
  const now = new Date().toISOString();

  return {
    adminCredential: null,
    settings: {
      name: 'HALKAR AI DEVELOPERS',
      slogan: 'Empowering Innovation Through Technology',
      brandMessage:
        'Welcome to Halkar AI Developers! Solve your technology challenges, save valuable time, and build a smarter digital future.',
      email: 'info@halkaraidev.org',
      phone: '+252 63 400 8120',
      location: 'Hargeisa, Somaliland',
      officeHours: 'Saturday – Thursday, 8:30 AM – 5:30 PM EAT',
      mission:
        'To empower individuals, businesses, and communities through innovative technology, artificial intelligence, and accessible digital solutions.',
      vision:
        'To become a leading technology and AI development organization contributing to digital transformation and technological advancement in Somaliland and beyond.',
      heroHeadline:
        'Building Tomorrow Through Artificial Intelligence & Technology.',
      heroDescription:
        'We transform innovative ideas into powerful digital solutions through artificial intelligence, software engineering, and modern technologies.',
      socialLinks: {
        github: 'https://github.com/Halker-Ai-Devloper',
        linkedin: 'https://linkedin.com',
        twitter: 'https://x.com',
        youtube: 'https://youtube.com',
        facebook: 'https://facebook.com',
        instagram: 'https://instagram.com',
      },
    },
    services: [
      {
        id: 'srv-ai',
        number: '01',
        title: 'Artificial Intelligence Development',
        shortDescription:
          'Custom machine learning models, intelligent assistants, computer vision pipelines, and NLP systems tailored for real-world operations.',
        fullDescription:
          'We design, train, evaluate, and deploy production AI systems—ranging from multilingual Somali and English conversational assistants to predictive analytics and document intelligence pipelines.',
        icon: 'BrainCircuit',
        deliverables: [
          'Custom LLM & RAG Assistants',
          'Predictive Forecasting Models',
          'Document & OCR Automation',
          'Model Evaluation & Deployment',
        ],
        featured: true,
        order: 1,
      },
      {
        id: 'srv-web',
        number: '02',
        title: 'Web Application Development',
        shortDescription:
          'Fast, accessible, SEO-ready full-stack web platforms engineered with modern TypeScript, React, Next.js, and robust APIs.',
        fullDescription:
          'From enterprise portals and e-commerce platforms to civic service portals, our web engineering team builds resilient systems built for low-latency performance and effortless scaling.',
        icon: 'Globe',
        deliverables: [
          'Full-Stack Web Portals',
          'Custom SaaS Platforms',
          'API Design & Integration',
          'Performance & SEO Audits',
        ],
        featured: true,
        order: 2,
      },
      {
        id: 'srv-mobile',
        number: '03',
        title: 'Mobile Application Development',
        shortDescription:
          'Cross-platform iOS and Android apps built for reliability, offline-first resilience, and clean everyday usability.',
        fullDescription:
          'We craft native-feeling mobile experiences tailored to regional connectivity realities, complete with mobile money integrations, push notifications, and offline synchronization.',
        icon: 'Smartphone',
        deliverables: [
          'iOS & Android Cross-Platform Apps',
          'Offline-First Architecture',
          'Mobile Payment Integrations',
          'App Store Release Management',
        ],
        featured: true,
        order: 3,
      },
      {
        id: 'srv-uiux',
        number: '04',
        title: 'UI/UX Design',
        shortDescription:
          'Human-centered product interfaces, interactive prototypes, and scalable design systems grounded in usability research.',
        fullDescription:
          'Every product starts with clear user journeys. We conduct discovery workshops, map workflows, craft accessible component libraries, and validate designs before writing production code.',
        icon: 'PenTool',
        deliverables: [
          'User Research & Flows',
          'Wireframes & Interactive Prototypes',
          'Design Systems & Tokens',
          'Accessibility Testing',
        ],
        featured: true,
        order: 4,
      },
      {
        id: 'srv-se',
        number: '05',
        title: 'Software Engineering',
        shortDescription:
          'Maintainable backend architectures, distributed microservices, automated testing, and reliable cloud deployment pipelines.',
        fullDescription:
          'We partner with teams to architect mission-critical software from first principles, refactor legacy platforms, introduce CI/CD automation, and establish high engineering standards.',
        icon: 'Code2',
        deliverables: [
          'System Architecture & Specs',
          'Database Schema Design',
          'Automated Testing & CI/CD',
          'Codebase Modernization',
        ],
        featured: false,
        order: 5,
      },
      {
        id: 'srv-it',
        number: '06',
        title: 'IT Solutions & Technical Support',
        shortDescription:
          'Dependable infrastructure administration, security hardening, cloud migrations, and responsive technical support.',
        fullDescription:
          'Keep your organization running without interruption. Our technical specialists handle cloud infrastructure, backups, monitoring, endpoint security, and day-to-day operational troubleshooting.',
        icon: 'ShieldCheck',
        deliverables: [
          'Cloud Infrastructure Setup',
          'Security Hardening & Backups',
          'Network & System Support',
          'Technical Advisory',
        ],
        featured: false,
        order: 6,
      },
      {
        id: 'srv-dt',
        number: '07',
        title: 'Digital Transformation',
        shortDescription:
          'Strategic roadmaps that modernize paper-heavy workflows into connected, measurable digital operations.',
        fullDescription:
          'We help institutions, NGOs, and growing enterprises replace fragmented spreadsheets and manual processes with integrated platforms, clear governance, and team onboarding.',
        icon: 'Layers',
        deliverables: [
          'Technology Readiness Audits',
          'Workflow Digitization Plans',
          'Data Governance Frameworks',
          'Staff Change Management',
        ],
        featured: false,
        order: 7,
      },
      {
        id: 'srv-rd',
        number: '08',
        title: 'Research & Technology Innovation',
        shortDescription:
          'Applied R&D exploring low-resource language AI, edge computing, civic technology, and emerging engineering paradigms.',
        fullDescription:
          'Our research group investigates practical technology questions for East Africa—publishing open prototypes, benchmarks, and technical notes that accelerate regional innovation.',
        icon: 'FlaskConical',
        deliverables: [
          'Feasibility Prototypes',
          'Somali NLP Datasets & Benchmarks',
          'Technical Whitepapers',
          'Open-Source Tooling',
        ],
        featured: false,
        order: 8,
      },
      {
        id: 'srv-auto',
        number: '09',
        title: 'Automation Solutions',
        shortDescription:
          'Workflow automation, data synchronization pipelines, and intelligent scheduling systems that reclaim hours every week.',
        fullDescription:
          'We connect CRMs, messaging channels, reporting dashboards, and internal tools so repetitive manual tasks execute accurately and reliably around the clock.',
        icon: 'Workflow',
        deliverables: [
          'Business Process Automation',
          'Automated Reporting Pipelines',
          'API & Webhook Orchestration',
          'Notification Workflows',
        ],
        featured: false,
        order: 9,
      },
      {
        id: 'srv-train',
        number: '10',
        title: 'Technology Training & Mentorship',
        shortDescription:
          'Practical bootcamps, engineering mentorship, and hands-on workshops preparing the next generation of builders.',
        fullDescription:
          'Through university partnerships, community cohorts, and corporate upskilling tracks, we teach modern software engineering, AI fundamentals, UI/UX craft, and real project delivery.',
        icon: 'GraduationCap',
        deliverables: [
          'Developer Bootcamps',
          'Corporate AI Literacy Workshops',
          '1-on-1 Engineering Mentorship',
          'University Guest Labs',
        ],
        featured: false,
        order: 10,
      },
    ],
    projects: [
      {
        id: 'prj-sahmiye-ai',
        name: 'Sahmiye Civic Intelligence Platform',
        slug: 'sahmiye-civic-intelligence',
        category: 'AI & Machine Learning',
        status: 'Completed',
        summary:
          'Multilingual document retrieval and analytics engine built for public-service teams processing thousands of regional reports.',
        description:
          'Sahmiye indexes structured and scanned policy documents across English and Somali, allowing researchers and municipal teams to locate verified passages in seconds instead of days. Includes semantic search, citation highlighting, and audit trails.',
        impactMetric: 'Reduced manual report lookup time by 74% across 4 pilot departments.',
        technologies: ['Python', 'TypeScript', 'PostgreSQL', 'Vector Search', 'React'],
        imageUrl: '/images/project-ai-analytics.jpg',
        liveDemoUrl: 'https://github.com/Halker-Ai-Devloper',
        githubUrl: 'https://github.com/Halker-Ai-Devloper',
        featured: true,
        createdAt: '2026-08-14T10:00:00.000Z',
        updatedAt: '2026-11-02T14:20:00.000Z',
      },
      {
        id: 'prj-berbera-ledger',
        name: 'HornPay Merchant Analytics Suite',
        slug: 'hornpay-merchant-analytics',
        category: 'Web Development',
        status: 'Completed',
        summary:
          'Real-time settlement tracking, invoicing, and cash-flow dashboard engineered for SMEs and trade distributors.',
        description:
          'A responsive web application enabling finance teams to reconcile digital transfers, monitor inventory turnover, issue digital receipts, and export monthly tax-ready ledgers with role-based permissions.',
        impactMetric: 'Adopted by 180+ regional merchants processing daily reconciliations.',
        technologies: ['Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Recharts'],
        imageUrl: '/images/project-fintech-web.jpg',
        liveDemoUrl: 'https://github.com/Halker-Ai-Devloper',
        githubUrl: 'https://github.com/Halker-Ai-Devloper',
        featured: true,
        createdAt: '2026-06-21T09:00:00.000Z',
        updatedAt: '2026-10-18T11:45:00.000Z',
      },
      {
        id: 'prj-caafimaad-mobile',
        name: 'Caafimaad Field Health Companion',
        slug: 'caafimaad-field-health',
        category: 'Mobile Applications',
        status: 'Ongoing',
        summary:
          'Offline-first mobile intake and immunization reminder app supporting rural community health workers.',
        description:
          'Designed specifically for intermittent connectivity environments, Caafimaad encrypts patient records locally on-device and synchronizes automatically once a clinic reconnects, reducing duplicate forms and missed follow-ups.',
        impactMetric: 'Currently piloting with 35 community clinics across Maroodi Jeex.',
        technologies: ['React Native', 'TypeScript', 'SQLite Sync', 'REST API'],
        imageUrl: '/images/project-mobile-health.jpg',
        liveDemoUrl: 'https://github.com/Halker-Ai-Devloper',
        githubUrl: 'https://github.com/Halker-Ai-Devloper',
        featured: true,
        createdAt: '2026-09-04T08:30:00.000Z',
        updatedAt: '2026-12-10T16:10:00.000Z',
      },
      {
        id: 'prj-halkar-design-system',
        name: 'Halkar Accessible UI System',
        slug: 'halkar-ui-design-system',
        category: 'UI/UX Design',
        status: 'Completed',
        summary:
          'Unified bilingual-ready component library, color token architecture, and interaction guidelines for modern web products.',
        description:
          'Created to standardize usability and WCAG AA contrast across internal and client applications, complete with Figma tokens, dark/light surfaces, keyboard navigation specs, and responsive layout grids.',
        impactMetric: 'Cut frontend prototyping turnaround by 45% across 6 product teams.',
        technologies: ['Figma', 'Tailwind CSS', 'React', 'Storybook', 'WCAG AA'],
        imageUrl: '/images/hero-ai-workspace.jpg',
        liveDemoUrl: 'https://github.com/Halker-Ai-Devloper',
        githubUrl: 'https://github.com/Halker-Ai-Devloper',
        featured: false,
        createdAt: '2026-05-12T12:00:00.000Z',
        updatedAt: '2026-09-29T10:00:00.000Z',
      },
      {
        id: 'prj-somali-voice-lab',
        name: 'Somali Speech & Text Research Corpus',
        slug: 'somali-speech-text-corpus',
        category: 'AI & Machine Learning',
        status: 'Ongoing',
        summary:
          'Open benchmark project evaluating transcription accuracy and natural language understanding for Somali dialects.',
        description:
          'Led by our applied research team with university contributors, this ongoing initiative builds clean evaluation sets and lightweight fine-tuned models to unlock accessible voice interfaces.',
        impactMetric: '120+ hours of community-reviewed benchmark audio curated so far.',
        technologies: ['PyTorch', 'Whisper', 'FastAPI', 'Dataset QA'],
        imageUrl: '/images/about-team-collab.jpg',
        liveDemoUrl: 'https://github.com/Halker-Ai-Devloper',
        githubUrl: 'https://github.com/Halker-Ai-Devloper',
        featured: false,
        createdAt: '2026-10-01T07:00:00.000Z',
        updatedAt: '2026-12-18T12:00:00.000Z',
      },
      {
        id: 'prj-learn-hub',
        name: 'Hargeisa Builders Learning Portal',
        slug: 'hargeisa-builders-portal',
        category: 'Web Development',
        status: 'Ongoing',
        summary:
          'Community workshop calendar, mentor directory, and project submission platform for student developers.',
        description:
          'Centralizes cohort tracks, weekly lab materials, peer code reviews, and hackathon team formation for hundreds of emerging software engineers across Somaliland.',
        impactMetric: 'Supporting 420+ active student developers and 18 volunteer mentors.',
        technologies: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS'],
        imageUrl: '/images/community-hackathon.jpg',
        liveDemoUrl: 'https://github.com/Halker-Ai-Devloper',
        githubUrl: 'https://github.com/Halker-Ai-Devloper',
        featured: false,
        createdAt: '2026-07-19T11:00:00.000Z',
        updatedAt: '2026-12-01T09:15:00.000Z',
      },
    ],
    team: [
      {
        id: 'tm-1',
        fullName: 'Abdirahman Hassan',
        role: 'Founder & Lead AI Architect',
        department: 'Founder & Leadership',
        bio: 'Software architect and AI systems engineer focused on bringing practical machine learning and modern digital infrastructure to East Africa.',
        skills: ['AI Architecture', 'TypeScript', 'Python', 'System Design'],
        imageUrl: '',
        linkedinUrl: 'https://linkedin.com',
        githubUrl: 'https://github.com/Halker-Ai-Devloper',
        featured: true,
        order: 1,
      },
      {
        id: 'tm-2',
        fullName: 'Amina Yusuf',
        role: 'Head of Engineering',
        department: 'Software Developers',
        bio: 'Full-stack engineer leading web platform delivery, API governance, and developer mentorship across client and open-source initiatives.',
        skills: ['React', 'Node.js', 'PostgreSQL', 'Cloud Ops'],
        imageUrl: '',
        linkedinUrl: 'https://linkedin.com',
        githubUrl: 'https://github.com',
        featured: true,
        order: 2,
      },
      {
        id: 'tm-3',
        fullName: 'Mohamed Duale',
        role: 'Senior AI & NLP Engineer',
        department: 'AI Engineers',
        bio: 'Applied machine learning engineer specializing in low-resource language modeling, evaluation pipelines, and document understanding.',
        skills: ['PyTorch', 'NLP', 'RAG Systems', 'MLOps'],
        imageUrl: '',
        linkedinUrl: 'https://linkedin.com',
        githubUrl: 'https://github.com',
        featured: true,
        order: 3,
      },
      {
        id: 'tm-4',
        fullName: 'Hodan Farah',
        role: 'Lead UI/UX Product Designer',
        department: 'UI/UX Designers',
        bio: 'Product designer crafting clean, accessible interfaces, design systems, and research-backed digital workflows.',
        skills: ['Figma', 'Design Systems', 'UX Research', 'Prototyping'],
        imageUrl: '',
        linkedinUrl: 'https://linkedin.com',
        githubUrl: 'https://github.com',
        featured: true,
        order: 4,
      },
      {
        id: 'tm-5',
        fullName: 'Ismail Warsame',
        role: 'Applied Technology Researcher',
        department: 'Researchers',
        bio: 'Investigates civic tech adoption, offline-first synchronization protocols, and regional digital transformation frameworks.',
        skills: ['Applied Research', 'Data Science', 'Technical Writing'],
        imageUrl: '',
        linkedinUrl: 'https://linkedin.com',
        githubUrl: 'https://github.com',
        featured: false,
        order: 5,
      },
      {
        id: 'tm-6',
        fullName: 'Fadumo Jama',
        role: 'Systems & Technical Support Specialist',
        department: 'Technical Team',
        bio: 'Manages cloud deployments, security audits, infrastructure reliability, and hands-on technical support for partner organizations.',
        skills: ['Linux', 'Docker', 'Security', 'DevOps'],
        imageUrl: '',
        linkedinUrl: 'https://linkedin.com',
        githubUrl: 'https://github.com',
        featured: false,
        order: 6,
      },
    ],
    posts: [
      {
        id: 'post-1',
        title: 'Designing Practical AI Systems for Local Languages in East Africa',
        slug: 'practical-ai-systems-local-languages',
        category: 'Artificial Intelligence',
        excerpt:
          'How careful dataset curation, evaluation benchmarks, and human feedback outperform raw model size when serving Somali-speaking communities.',
        content: `Building artificial intelligence systems that genuinely serve communities in Somaliland requires moving beyond one-size-fits-all global benchmarks. Many off-the-shelf models perform admirably in English yet struggle with Somali morphology, everyday idioms, and domain-specific public-service terminology.\n\nAt Halkar AI Developers, our approach starts with clear task boundaries. Rather than chasing oversized models with unpredictable latency, we pair compact open-weight architectures with grounded retrieval pipelines verified against trusted organizational documents.\n\nKey lessons from our pilot deployments:\n\n1. Start with clean evaluation sets: Before integrating any model, assemble 150–250 representative real questions reviewed by native domain experts.\n2. Prioritize citations and auditability: Users trust AI assistants when every summary points back to its exact source passage.\n3. Optimize for bandwidth realities: Streaming responses, caching frequent queries, and supporting offline fallbacks dramatically increase everyday adoption.\n\nBy combining engineering discipline with community collaboration, teams can deliver trustworthy AI tools that save real hours every single day.`,
        authorName: 'Mohamed Duale',
        authorRole: 'Senior AI & NLP Engineer',
        readTimeMinutes: 6,
        imageUrl: '/images/project-ai-analytics.jpg',
        published: true,
        publishedAt: '2026-12-12T09:00:00.000Z',
        updatedAt: '2026-12-12T09:00:00.000Z',
      },
      {
        id: 'post-2',
        title: 'Building Offline-First Web and Mobile Apps That Never Lose User Work',
        slug: 'building-offline-first-apps',
        category: 'Software Development',
        excerpt:
          'Architectural patterns for local caching, optimistic updates, and conflict-free synchronization in variable-connectivity environments.',
        content: `Reliable software respects the real network conditions of its users. When a clinic intake form or merchant inventory update fails silently on a brief connection drop, trust evaporates immediately.\n\nOffline-first engineering treats the local device store as the immediate source of truth for user interactions, then synchronizes deltas safely in the background when connectivity returns.\n\nOur recommended baseline checklist:\n\n1. Persist drafts automatically to local storage before issuing network mutations.\n2. Design idempotent server endpoints so retried requests never duplicate invoices or records.\n3. Surface calm, clear sync indicators rather than blocking spinners or frightening error dialogs.\n4. Version records with server timestamps to resolve concurrent edits predictably.\n\nThese practices elevate both user satisfaction and data integrity for regional businesses and field teams alike.`,
        authorName: 'Amina Yusuf',
        authorRole: 'Head of Engineering',
        readTimeMinutes: 5,
        imageUrl: '/images/project-mobile-health.jpg',
        published: true,
        publishedAt: '2026-11-28T10:30:00.000Z',
        updatedAt: '2026-11-28T10:30:00.000Z',
      },
      {
        id: 'post-3',
        title: 'Halkar AI Developers Launches 2027 Hargeisa Innovation Fellowship',
        slug: 'hargeisa-innovation-fellowship-2027',
        category: 'Organization Updates',
        excerpt:
          'Applications are open for our 12-week hands-on cohort focused on full-stack engineering, applied AI, and product design mentorship.',
        content: `We are proud to open applications for the 2027 Hargeisa Innovation Fellowship—a free, project-based community program designed to help emerging builders transition from classroom fundamentals to shipping production software.\n\nFellows will collaborate in multidisciplinary teams alongside Halkar mentors across three core tracks:\n\n1. Full-Stack Web & API Engineering (TypeScript, React, Node.js, relational data modeling).\n2. Applied Artificial Intelligence (prompt evaluation, RAG architectures, ethical deployment).\n3. Product UI/UX Design (research, accessible component systems, interactive prototyping).\n\nThe program culminates in an open community demo day in Hargeisa featuring local founders, educators, and technology leaders. Visit our Community page to submit your application.`,
        authorName: 'Abdirahman Hassan',
        authorRole: 'Founder & Lead AI Architect',
        readTimeMinutes: 4,
        imageUrl: '/images/community-hackathon.jpg',
        published: true,
        publishedAt: '2026-11-10T08:00:00.000Z',
        updatedAt: '2026-11-10T08:00:00.000Z',
      },
      {
        id: 'post-4',
        title: 'A Practical TypeScript Pattern for Safe API Validation with Zod',
        slug: 'typescript-safe-api-validation-zod',
        category: 'Programming Tutorials',
        excerpt:
          'Eliminate silent runtime bugs by sharing strict validation schemas between your React forms and Express REST endpoints.',
        content: `TypeScript protects your codebase at compile time, but external network payloads arrive as untrusted JSON at runtime. Without explicit boundary validation, unexpected nulls or oversized strings can slip directly into your database.\n\nUsing Zod, you define a single schema contract that validates incoming payloads cleanly and infers exact static types automatically:\n\n1. Validate request bodies before invoking business logic or database writes.\n2. Return structured field-level HTTP 400 error responses so frontend forms can show helpful guidance.\n3. Reject unexpected URL schemes such as javascript: or data: on user-supplied links.\n\nStrict boundary checks take only a few lines of code and dramatically improve reliability across growing teams.`,
        authorName: 'Amina Yusuf',
        authorRole: 'Head of Engineering',
        readTimeMinutes: 5,
        imageUrl: '/images/project-fintech-web.jpg',
        published: true,
        publishedAt: '2026-10-22T14:00:00.000Z',
        updatedAt: '2026-10-22T14:00:00.000Z',
      },
      {
        id: 'post-5',
        title: 'Digital Transformation Roadmap for Growing Organizations in Somaliland',
        slug: 'digital-transformation-roadmap-somaliland',
        category: 'Innovation',
        excerpt:
          'Practical, low-risk stages for moving from paper records and scattered spreadsheets to connected, measurable digital workflows.',
        content: `Successful digital transformation rarely happens through a single massive software replacement. Organizations achieve the strongest outcomes when they modernize step by step—starting with the highest-friction manual bottlenecks.\n\nWe guide partners through four clear phases:\n\n1. Operational Audit: Map where teams lose hours each week duplicating records.\n2. Core Digitization: Launch a clean, focused internal tool for one priority workflow.\n3. Connected Automation: Link billing, reporting, and notifications to eliminate manual handoffs.\n4. Team Empowerment: Train staff thoroughly so new tools become natural everyday habits.\n\nTechnology succeeds when people understand it, trust it, and feel faster using it.`,
        authorName: 'Ismail Warsame',
        authorRole: 'Applied Technology Researcher',
        readTimeMinutes: 6,
        imageUrl: '/images/about-team-collab.jpg',
        published: true,
        publishedAt: '2026-10-05T09:30:00.000Z',
        updatedAt: '2026-10-05T09:30:00.000Z',
      },
      {
        id: 'post-6',
        title: 'Key Trends Shaping Developer Ecosystems Across Africa in 2027',
        slug: 'developer-ecosystem-trends-africa-2027',
        category: 'Technology News',
        excerpt:
          'From local-language AI tooling and mobile-first fintech APIs to growing open-source collaboration across university hubs.',
        content: `Across East Africa and the wider continent, engineering communities are shifting rapidly from consuming imported software to authoring foundational tools tailored for local markets.\n\nThree momentum shifts stand out heading into 2027:\n\n1. Applied AI over hype: Teams are focused on measurable automation in agriculture, health, logistics, and education.\n2. Stronger open-source culture: Student developers and senior engineers increasingly collaborate publicly on shared libraries and regional language datasets.\n3. Accessible product design: High-contrast, fast-loading, mobile-first interfaces are becoming the expected baseline for digital trust.\n\nHalkar AI Developers remains committed to nurturing this momentum through engineering excellence and community mentorship.`,
        authorName: 'Hodan Farah',
        authorRole: 'Lead UI/UX Product Designer',
        readTimeMinutes: 4,
        imageUrl: '/images/hero-ai-workspace.jpg',
        published: true,
        publishedAt: '2026-09-18T11:00:00.000Z',
        updatedAt: '2026-09-18T11:00:00.000Z',
      },
    ],
    events: [
      {
        id: 'evt-1',
        title: 'Hargeisa Applied AI & RAG Workshop',
        type: 'Workshop',
        date: '2027-01-24',
        location: 'Halkar Innovation Lab, Hargeisa',
        description:
          'A full-day hands-on lab teaching engineers how to evaluate prompts, index local documents, and ship reliable AI assistants.',
        registrationOpen: true,
      },
      {
        id: 'evt-2',
        title: 'Build for Somaliland Civic Hackathon',
        type: 'Hackathon',
        date: '2027-02-14',
        location: 'Hargeisa Tech Center & Virtual',
        description:
          'A 48-hour collaborative sprint bringing together developers, designers, and researchers to prototype solutions in health, education, and commerce.',
        registrationOpen: true,
      },
      {
        id: 'evt-3',
        title: 'Full-Stack TypeScript Engineering Cohort',
        type: 'Training Program',
        date: '2027-03-01',
        location: 'Hybrid — Hargeisa & Online',
        description:
          'Eight weeks of mentored workshops covering React, Node.js, relational modeling, testing, and production deployment best practices.',
        registrationOpen: true,
      },
      {
        id: 'evt-4',
        title: 'Monthly Developers & Designers Roundtable',
        type: 'Community Meetup',
        date: '2027-01-30',
        location: 'Halkar Studio, Hargeisa',
        description:
          'Open lightning talks, project feedback clinics, and networking across students, founders, and practicing engineers.',
        registrationOpen: true,
      },
    ],
    messages: [
      {
        id: 'msg-1',
        fullName: 'Khadar Muse',
        email: 'khadar.muse@example.org',
        subject: 'AI Document Workflow Consultation',
        message:
          'Hello Halkar team, we would like to explore automating document indexing and bilingual search for our operations office in Hargeisa.',
        status: 'New',
        createdAt: '2026-12-22T09:15:00.000Z',
      },
      {
        id: 'msg-2',
        fullName: 'Sahra Ali',
        email: 'sahra.ali@example.org',
        subject: 'University Workshop Collaboration',
        message:
          'We are organizing a student engineering summit this spring and would love to invite your AI engineers for a practical workshop.',
        status: 'Reviewed',
        createdAt: '2026-12-19T14:40:00.000Z',
      },
    ],
    applications: [
      {
        id: 'app-1',
        fullName: 'Yusuf Ahmed',
        email: 'yusuf.ahmed@example.org',
        roleInterest: 'AI & Machine Learning Engineer',
        experienceLevel: 'Intermediate',
        portfolioUrl: 'https://github.com',
        motivation:
          'I want to collaborate on Somali NLP benchmarks and learn production engineering standards with fellow builders in Hargeisa.',
        status: 'Pending',
        createdAt: '2026-12-24T11:20:00.000Z',
      },
      {
        id: 'app-2',
        fullName: 'Nadia Omar',
        email: 'nadia.omar@example.org',
        roleInterest: 'UI/UX Designer',
        experienceLevel: 'Beginner',
        portfolioUrl: 'https://linkedin.com',
        motivation:
          'Passionate about accessible product design and excited to join Halkar workshops and hackathons.',
        status: 'Approved',
        createdAt: '2026-12-17T16:05:00.000Z',
      },
    ],
    activities: [
      {
        id: 'act-1',
        action: 'Published',
        entityType: 'Blog Post',
        entityName: 'Designing Practical AI Systems for Local Languages in East Africa',
        actor: 'System Seed',
        timestamp: '2026-12-12T09:00:00.000Z',
      },
      {
        id: 'act-2',
        action: 'Received',
        entityType: 'Community Application',
        entityName: 'Yusuf Ahmed — AI & Machine Learning Engineer',
        actor: 'Community Form',
        timestamp: '2026-12-24T11:20:00.000Z',
      },
      {
        id: 'act-3',
        action: 'Received',
        entityType: 'Contact Message',
        entityName: 'Khadar Muse — AI Document Workflow Consultation',
        actor: 'Contact Form',
        timestamp: '2026-12-22T09:15:00.000Z',
      },
      {
        id: 'act-4',
        action: 'Updated',
        entityType: 'Project',
        entityName: 'Caafimaad Field Health Companion',
        actor: 'Engineering Team',
        timestamp: now,
      },
    ],
  };
}
