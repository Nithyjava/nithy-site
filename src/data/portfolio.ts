import { 
  PersonalInfo, 
  Skill, 
  WorkExperience, 
  EducationItem, 
  Project, 
  Certification, 
  Achievement, 
  ServiceItem, 
  BlogPost, 
  Testimonial 
} from '../types';

export const personalInfo: PersonalInfo = {
  name: "Nithyananthan A",
  title: "Full Stack Java & JavaScript Developer",
  subtitle: "Architecting scalable web platforms, JWT-secured microservices, and AI RAG integrations with Java Spring Boot, Node.js, React.js & Next.js.",
  summary: "Full Stack Java and JavaScript Developer with 1.5+ years of experience designing and delivering scalable web applications using Java, Spring Boot, Node.js, React.js, and Next.js. Skilled in building secure REST APIs, JWT-based authentication, and microservices architectures, with hands-on experience integrating AI-driven features using LangChain and Retrieval-Augmented Generation (RAG). Experienced in containerized deployments with Docker and Kubernetes, CI/CD automation, and cloud hosting on AWS EC2 and GCP. Strong problem-solving ability with a track record of improving application performance by up to 40% and reducing API latency by 30% through optimized, production-ready engineering.",
  bio: [
    "I am a Full Stack Java and JavaScript Developer with 1.5+ years of hands-on software engineering experience designing, engineering, and deploying scalable web applications.",
    "My core technology stack spans Java, Spring Boot, Spring Security, Spring Data JPA, Node.js, Express.js, React.js, Next.js, and AI integrations including LangChain and Retrieval-Augmented Generation (RAG).",
    "I have proven expertise across high-concurrency REST APIs, JWT & OAuth role-based access control, sub-100ms database query optimizations, and containerized cloud deployments using Docker, Kubernetes, AWS EC2, and Google Cloud Platform."
  ],
  email: "nithytechh@gmail.com",
  phone: "+91 6374827820",
  location: "Thanjavur, Tamil Nadu, India",
  availability: "Available for Full-Time Software Engineering Roles & Consulting",
  github: "https://github.com/nithytechh",
  linkedin: "https://linkedin.com/in/nithyananthan-a",
  portfolio: "https://nithyananthan.dev",
  resumeUrl: "/resume.pdf",
  avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
  yearsExperience: 1.5,
  projectsCompleted: 10,
  satisfiedClients: 8,
  codeCommits: "1,500+"
};

export const todos = [
  { id: 1, title: "Replace resume URL with actual PDF download link in src/data/portfolio.ts", completed: false },
  { id: 2, title: "Add personalized headshot photo URL in personalInfo", completed: false },
  { id: 3, title: "Update custom domain links if different", completed: false }
];

export const skills: Skill[] = [
  // Languages
  { id: "s1", name: "Core Java & Java 8+", category: "Languages", icon: "Code2", level: 92, yearsOfExperience: 2, featured: true, description: "OOP principles, Multithreading, Streams API, Collections, Exception Handling" },
  { id: "s2", name: "JavaScript (ES6+)", category: "Languages", icon: "Js", level: 94, yearsOfExperience: 2, featured: true, description: "Async/await, ES6+ features, Closures, Event Loop, DOM Manipulation" },
  { id: "s3", name: "TypeScript", category: "Languages", icon: "FileCode", level: 90, yearsOfExperience: 2, featured: true, description: "Strong typing, interfaces, generics, type guards, AST abstractions" },
  { id: "s4", name: "PHP", category: "Languages", icon: "Code", level: 85, yearsOfExperience: 1.5, featured: false, description: "Object-oriented PHP, Laravel integration, server-side execution" },
  { id: "s5", name: "HTML5 & CSS3", category: "Languages", icon: "Layout", level: 96, yearsOfExperience: 2, featured: false, description: "Semantic markup, CSS Grid, Flexbox, media queries, accessibility" },

  // Backend & Frameworks
  { id: "s6", name: "Spring Boot", category: "Backend & Frameworks", icon: "Server", level: 90, yearsOfExperience: 1.5, featured: true, description: "Microservices, REST API development, Auto-configuration, Spring Data JPA" },
  { id: "s7", name: "Spring Security", category: "Backend & Frameworks", icon: "ShieldCheck", level: 88, yearsOfExperience: 1.5, featured: true, description: "JWT authentication, OAuth2 integrations, RBAC security filters" },
  { id: "s8", name: "Node.js & Express.js", category: "Backend & Frameworks", icon: "Cpu", level: 92, yearsOfExperience: 2, featured: true, description: "Non-blocking event loop REST APIs, custom middleware, LRU caching" },
  { id: "s9", name: "Laravel", category: "Backend & Frameworks", icon: "Layers", level: 86, yearsOfExperience: 1.5, featured: false, description: "MVC architecture, Blade templating, Eloquent ORM, middleware" },
  { id: "s10", name: "REST APIs & Microservices", category: "Backend & Frameworks", icon: "Network", level: 94, yearsOfExperience: 2, featured: true, description: "Idempotent API design, JSON serialization, OpenAPI specifications, endpoint security" },

  // Frontend
  { id: "s11", name: "React.js", category: "Frontend", icon: "Atom", level: 95, yearsOfExperience: 2, featured: true, description: "Hooks, Redux Toolkit, Context API, dynamic components, React Query" },
  { id: "s12", name: "Next.js", category: "Frontend", icon: "Globe", level: 90, yearsOfExperience: 1.5, featured: true, description: "App Router, Server-Side Rendering (SSR), SSG, API Routes, middleware" },
  { id: "s13", name: "Tailwind CSS", category: "Frontend", icon: "Palette", level: 95, yearsOfExperience: 2, featured: true, description: "Responsive layouts, utility-first styling, glassmorphism, custom themes" },
  { id: "s14", name: "Redux Toolkit & React Query", category: "Frontend", icon: "Zap", level: 88, yearsOfExperience: 1.5, featured: false, description: "Global state management, caching, server-state fetching, optimistic updates" },
  { id: "s15", name: "GSAP & Framer Motion", category: "Frontend", icon: "Sparkles", level: 85, yearsOfExperience: 1.5, featured: false, description: "Timeline animations, scroll-triggered visual effects, layout transitions" },

  // AI & LLM
  { id: "s16", name: "LangChain", category: "AI / LLM", icon: "Bot", level: 88, yearsOfExperience: 1, featured: true, description: "Prompt templates, agentic chains, document loaders, vector retrievers" },
  { id: "s17", name: "RAG Architectures", category: "AI / LLM", icon: "Brain", level: 90, yearsOfExperience: 1, featured: true, description: "Retrieval-Augmented Generation, chunking algorithms, hybrid vector search" },
  { id: "s18", name: "LLM & Prompt Engineering", category: "AI / LLM", icon: "Sparkles", level: 90, yearsOfExperience: 1, featured: true, description: "Gemini API integrations, structured JSON output, chatbot flows" },

  // Databases
  { id: "s19", name: "MySQL", category: "Databases", icon: "Database", level: 90, yearsOfExperience: 2, featured: true, description: "Relational schema design, query optimization, indexing, sub-100ms tuning" },
  { id: "s20", name: "MongoDB", category: "Databases", icon: "HardDrive", level: 92, yearsOfExperience: 2, featured: true, description: "Document modeling, aggregation pipelines, LRU caching, indexing" },

  // DevOps & Cloud
  { id: "s21", name: "Docker & Kubernetes", category: "DevOps & Cloud", icon: "Container", level: 85, yearsOfExperience: 1.5, featured: true, description: "Containerized application builds, Dockerfile optimization, k8s pod deployments" },
  { id: "s22", name: "AWS EC2 & GCP Cloud Run", category: "DevOps & Cloud", icon: "Cloud", level: 86, yearsOfExperience: 1.5, featured: true, description: "Cloud VM deployment, Secret Manager configuration, cloud server hosting" },
  { id: "s23", name: "CI/CD & Jenkins", category: "DevOps & Cloud", icon: "GitBranch", level: 85, yearsOfExperience: 1.5, featured: false, description: "Automated test runner pipelines, continuous deployment workflows" },
  { id: "s24", name: "Git & GitHub", category: "DevOps & Cloud", icon: "GitCommit", level: 95, yearsOfExperience: 2, featured: false, description: "Version control, branching strategies, code reviews, PR management" },

  // Tools & Open Source
  { id: "s25", name: "GraphQL & React Query", category: "Tools", icon: "Share2", level: 84, yearsOfExperience: 1.5, featured: false, description: "Schema querying, reducing redundant API requests by 50%" },
  { id: "s26", name: "Postman & Maven", category: "Tools", icon: "Send", level: 92, yearsOfExperience: 2, featured: false, description: "API verification, build automation, environment collections" },
  { id: "s27", name: "Google Drive API", category: "Tools", icon: "Box", level: 88, yearsOfExperience: 1, featured: false, description: "Media cloud integration, automated metadata ingestion, OAuth scopes" }
];

export const experience: WorkExperience[] = [
  {
    id: "exp-skattech",
    company: "SKATTECH IT Services",
    role: "Software Engineer – Full Stack",
    location: "Chennai, Tamil Nadu, India",
    period: "Feb 2025 – Jul 2026",
    startDate: "2025-02",
    endDate: "2026-07",
    isCurrent: true,
    summary: "Engineered scalable full-stack web applications, education platforms, recruitment marketplaces, news platforms, and open-source packages using Java, Spring Boot, Node.js, Next.js, Laravel, React.js, and MongoDB/MySQL.",
    responsibilities: [
      "Architected Edeaze Education Platform with JWT-secured REST APIs, reducing API response time by 30% and improving database query performance by 40%.",
      "Engineered TalentForge Freelancing Marketplace serving 100+ test users with JWT and Google OAuth RBAC security, building an LRU-cached search backend that cut lookup time by 35%.",
      "Developed SkatJob Portal admin panel handling 1,000+ records across Users, Companies, and Skills with server-side pagination, cutting page-load time by 25%.",
      "Maintained Tamil Chronicle News Application serving 500+ daily readers, resolving a production asset-leak bug that eliminated page load errors entirely.",
      "Integrated Google Drive API into Legacy Media Flow platform, cutting manual content-upload time by 40% via a MySQL-backed metadata schema.",
      "Delivered an RBAC-secured admin dashboard for Umayal Crackers E-Commerce platform, optimizing MySQL queries to achieve sub-100ms response times.",
      "Published DynamicTable open-source NPM package using GraphQL and React Query to cut redundant API calls by 50% across 10+ adopting projects."
    ],
    achievements: [
      "Improved overall database query performance by up to 40% across production products.",
      "Reduced backend REST API latency by 30% through caching and query optimization.",
      "Published open-source React NPM package adopted by 10+ active engineering projects."
    ],
    technologies: [
      "Java", "Spring Boot", "Node.js", "Express.js", "React.js", "Next.js", 
      "TypeScript", "MongoDB", "MySQL", "Laravel", "PHP", "GraphQL", 
      "React Query", "Google Drive API", "JWT", "Docker", "Tailwind CSS"
    ],
    logoText: "ST"
  }
];

export const education: EducationItem[] = [
  {
    id: "edu-btech",
    degree: "B.Tech in Information Technology",
    field: "Information Technology & Computer Systems Engineering",
    institution: "Excel Engineering College",
    location: "Tamil Nadu, India",
    period: "2022 – 2025",
    gpa: "First Class with Distinction",
    achievements: [
      "Specialized in Software Engineering, Java Web Development, and Database Systems",
      "Led technical workshops on Full Stack JavaScript and Open-Source Web Development",
      "Completed capstone engineering projects in Full Stack Cloud Architecture"
    ],
    coursework: [
      "Core Java & Object-Oriented Programming",
      "Database Management Systems & SQL Optimization",
      "Web Applications Engineering & REST Architecture",
      "Data Structures & Algorithm Analysis",
      "Cloud Computing & Distributed Systems",
      "Software Testing & Quality Assurance"
    ]
  },
  {
    id: "edu-diploma",
    degree: "Diploma in Electronics & Communication Engineering",
    field: "Electronics & Embedded Systems",
    institution: "Pattukkottai Polytechnic College",
    location: "Tamil Nadu, India",
    period: "2019 – 2022",
    gpa: "First Class Distinction",
    achievements: [
      "Graduated in Top Percentile of Electronics & Communication Department",
      "Built hardware-software embedded control projects and circuit logic controllers"
    ],
    coursework: [
      "Microprocessors & Microcontrollers",
      "Digital Electronics & Logic Circuit Design",
      "Computer Networks & Communication Protocols",
      "Embedded Systems Programming"
    ]
  }
];

export const projects: Project[] = [
  {
    id: "edeaze",
    title: "Edeaze – Education Platform",
    tagline: "Scalable enterprise education platform with JWT-secured REST APIs and optimized database query execution.",
    category: "Full Stack",
    featured: true,
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
    ],
    shortDescription: "Architected a scalable education platform with JWT-secured REST APIs, reducing API response time by 30% and improving database query performance by 40%.",
    fullDescription: "Edeaze is an end-to-end digital learning platform designed to connect students with course modules, assignments, and real-time progress tracking. Built with Node.js, Express.js, React.js, and MongoDB, Edeaze enforces strict JWT authentication for role-based access across students, instructors, and administrators. Through strategic database indexing and query refactoring, the platform handles concurrent user loads with ultra-fast latency.",
    overview: "Engineered to deliver seamless educational content delivery with low latency, robust authorization boundaries, and real-time course analytics.",
    architecture: "React 19 Frontend Client ↔ Express.js REST API Layer (JWT Authentication) ↔ MongoDB Atlas Cluster with Index Optimization.",
    features: [
      "JWT-authenticated REST API architecture with role-based access control (RBAC)",
      "Student & Instructor dashboards for course progress and assignment submissions",
      "Optimized MongoDB aggregations reducing API response times by 30%",
      "Sub-100ms course catalog search and filter execution",
      "Responsive, accessible UI components styled with Tailwind CSS"
    ],
    techStack: ["Node.js", "Express.js", "React.js", "MongoDB", "JWT", "Tailwind CSS"],
    challenges: [
      "High database latency when retrieving complex nested course structures with student progress logs.",
      "Securing student API endpoints against unauthorized parameter tampering."
    ],
    solutions: [
      "Refactored MongoDB query pipelines and introduced targeted compound indexes, improving query speed by 40%.",
      "Implemented strict JWT token verification middleware and request payload validation."
    ],
    responsibilities: [
      "Architected backend REST APIs and database schema.",
      "Implemented JWT security filters and role middleware.",
      "Built responsive React UI views for student learning dashboards."
    ],
    futureImprovements: [
      "Integrate AI-powered course summaries using Gemini API and RAG context."
    ],
    githubUrl: "https://github.com/nithytechh/edeaze-education",
    liveUrl: "https://edeaze-demo.example.com",
    stars: 84,
    views: 2150
  },
  {
    id: "talentforge",
    title: "TalentForge – Freelancing Marketplace Platform",
    tagline: "Full-stack freelance marketplace serving 100+ test users with Google OAuth, JWT, & LRU-cached search.",
    category: "Full Stack",
    featured: true,
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80"
    ],
    shortDescription: "Engineered a full-stack freelance marketplace serving 100+ test users, implementing JWT and Google OAuth role-based authentication and an LRU-cached search backend cutting lookup time by 35%.",
    fullDescription: "TalentForge connects clients and freelance developers through job postings, proposal submissions, and secure profile management. Built on Next.js, Node.js, and MongoDB, TalentForge combines dual authentication (Google OAuth2 + JWT) with an in-memory LRU cache to deliver instantaneous freelancer search and skill-matching capabilities.",
    overview: "A modern, high-performance marketplace platform designed for speed, intuitive profile discovery, and secure user onboarding.",
    architecture: "Next.js App Router ↔ Node.js REST API ↔ In-Memory LRU Cache Engine ↔ MongoDB Atlas Database.",
    features: [
      "Dual authentication with Google OAuth2 & JWT for clients and freelancers",
      "Custom LRU-cached search backend reducing query lookup times by 35%",
      "Job posting, proposal submission, and status management dashboard",
      "Role-based authorization for clients, freelancers, and platform admins",
      "Real-time notifications and message indicators"
    ],
    techStack: ["Next.js", "Node.js", "Express.js", "MongoDB", "JWT", "Google OAuth", "Tailwind CSS"],
    challenges: [
      "High search latency during frequent freelancer skill and keyword filters.",
      "Managing session persistence across social OAuth logins and local credentials."
    ],
    solutions: [
      "Built a custom in-memory Least Recently Used (LRU) search cache in Node.js, cutting search latency by 35%.",
      "Unified OAuth tokens and JWT payloads into a single standardized session handler."
    ],
    responsibilities: [
      "Designed full backend search algorithms and cache mechanisms.",
      "Implemented Google OAuth2 integration and JWT token issuance.",
      "Developed interactive Next.js job board interfaces."
    ],
    futureImprovements: [
      "Integrate automated skill badge verification and escrow payment simulation."
    ],
    githubUrl: "https://github.com/nithytechh/talentforge-freelance",
    liveUrl: "https://talentforge-demo.example.com",
    stars: 102,
    views: 2600
  },
  {
    id: "skatjob-portal",
    title: "SkatJob Portal – Job & Recruitment Platform",
    tagline: "Enterprise job recruitment platform with server-side paginated admin panel handling 1,000+ records.",
    category: "Full Stack",
    featured: true,
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80"
    ],
    shortDescription: "Developed an admin panel handling 1,000+ records across Users, Companies, and Skills using server-side pagination, cutting page-load time by 25%.",
    fullDescription: "SkatJob Portal is a recruitment management platform engineered with Next.js, TypeScript, Node.js, and MongoDB. It features a comprehensive recruiter admin panel capable of efficiently sorting, searching, and managing over 1,000+ records of applicants, company profiles, and skill requirements without browser memory bloat.",
    overview: "Built to streamline candidate tracking and job distribution with high-speed server-side pagination and type-safe data pipelines.",
    architecture: "Next.js TypeScript Client ↔ Node.js Server-Side Paginated API ↔ MongoDB Aggregation Engine.",
    features: [
      "Server-side pagination and filter engine handling 1,000+ dataset records seamlessly",
      "Cutting page-load time by 25% compared to client-side data rendering",
      "Type-safe data management built completely with TypeScript",
      "Candidate job application tracking and status update workflows",
      "Responsive admin dashboard with analytical data tables"
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    challenges: [
      "Browser freeze and long render delays when displaying thousands of candidate profiles simultaneously."
    ],
    solutions: [
      "Replaced bulk client-side data fetching with a server-side skip/limit pagination pipeline in MongoDB."
    ],
    responsibilities: [
      "Implemented server-side paginated MongoDB aggregation queries.",
      "Developed type-safe React/Next.js components for recruiter administration."
    ],
    futureImprovements: [
      "Add automated resume parsing with AI keyword matching."
    ],
    githubUrl: "https://github.com/nithytechh/skatjob-portal",
    liveUrl: "https://skatjob-demo.example.com",
    stars: 78,
    views: 1950
  },
  {
    id: "dynamictable-npm",
    title: "DynamicTable – Open-Source NPM Package",
    tagline: "Customizable React table library with dynamic columns, server-side pagination, GraphQL & React Query.",
    category: "Full Stack",
    featured: true,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
    ],
    shortDescription: "Published a customizable React table library with dynamic columns and server-side pagination, using GraphQL and React Query to cut redundant API calls by 50% across 10+ adopting projects.",
    fullDescription: "DynamicTable is a lightweight, highly flexible open-source React component published on NPM. It empowers developers to render complex data tables with customizable column headers, client/server pagination, sorting, and seamless integration with GraphQL and React Query. Adopted by over 10+ active engineering projects, it drastically simplifies data grid development.",
    overview: "Designed for frontend engineers seeking a drop-in, zero-dependency, type-safe data grid solution with built-in API call caching.",
    architecture: "NPM Package (React + TypeScript) ↔ GraphQL Query Cache / React Query Hook Provider.",
    features: [
      "Dynamic column visibility toggles and customizable cell renderers",
      "Built-in integration with GraphQL and React Query cutting API calls by 50%",
      "Server-side and client-side pagination mode support",
      "100% TypeScript typed with zero bloat dependencies",
      "Adopted across 10+ active production software projects"
    ],
    techStack: ["React.js", "TypeScript", "GraphQL", "React Query", "npm", "Tailwind CSS"],
    challenges: [
      "Frequent re-renders causing lag when handling large, rapidly updating GraphQL dataset feeds."
    ],
    solutions: [
      "Leveraged React Query automatic caching and memoized component cell renderers."
    ],
    responsibilities: [
      "Sole creator, author, and maintainer of the NPM library package."
    ],
    futureImprovements: [
      "Add virtualized row rendering support using React Virtual."
    ],
    githubUrl: "https://github.com/nithytechh/dynamictable-react",
    liveUrl: "https://npmjs.com/package/dynamictable-react-example",
    stars: 156,
    views: 3400
  },
  {
    id: "foodhunt",
    title: "FoodHunt – Food Discovery & Delivery App",
    tagline: "Food delivery application with 100+ restaurant listings, Redux Toolkit, and custom fetch error handling.",
    category: "Full Stack",
    featured: false,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80"
    ],
    shortDescription: "Developed a food discovery app covering 100+ restaurant listings, implementing search and filtering that reduced time-to-find by 20%, with Redux Toolkit and custom fetch utilities.",
    fullDescription: "FoodHunt is a full-stack restaurant discovery and online ordering system covering 100+ dining options. Built with Next.js, React, Redux Toolkit, Node.js, and MongoDB, FoodHunt features live cuisine filtering, cart state management, and a custom error-handling HTTP wrapper for seamless transaction flows.",
    overview: "Built to accelerate meal selection with real-time category filtering and centralized Redux state management.",
    architecture: "Next.js Frontend Client ↔ Redux Toolkit Store ↔ Node.js Express Backend ↔ MongoDB Cluster.",
    features: [
      "100+ restaurant listings with instant multi-attribute search and filtering",
      "Reduced average time-to-find meals by 20% through smart index filters",
      "Redux Toolkit global state store with custom error-handling fetch utility",
      "Cart management and checkout order tracking interfaces",
      "Mobile-responsive UI with smooth transitions"
    ],
    techStack: ["Next.js", "React.js", "Redux Toolkit", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    challenges: [
      "Inconsistent error responses during network drops affecting customer checkout states."
    ],
    solutions: [
      "Designed a centralized custom fetch utility with standardized error toasts and retry logic."
    ],
    responsibilities: [
      "Built full frontend client and Redux Toolkit state slice architecture."
    ],
    futureImprovements: [
      "Integrate live Google Maps delivery driver GPS tracking."
    ],
    githubUrl: "https://github.com/nithytechh/foodhunt-delivery",
    liveUrl: "https://foodhunt-demo.example.com",
    stars: 64,
    views: 1800
  },
  {
    id: "hotelstay",
    title: "HotelStay – Hotel Booking Platform",
    tagline: "Hotel room booking system with 50+ listings, live availability search, and admin management dashboard.",
    category: "Full Stack",
    featured: false,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
    ],
    shortDescription: "Built a hotel booking platform handling 50+ room listings with live availability search and an admin dashboard, cutting manual booking entry time by 30%.",
    fullDescription: "HotelStay simplifies hospitality reservation management by providing live date-range room availability queries alongside an intuitive administrator panel. Developed with Next.js, Node.js, Express, and MongoDB, it automated room assignment workflows and reduced manual front-desk record-keeping.",
    overview: "Streamlined reservation platform designed to eliminate double-booking errors and accelerate room booking management.",
    architecture: "Next.js App ↔ Node.js Express Booking API ↔ MongoDB Reservation Collection.",
    features: [
      "Live date-range room availability calendar search for 50+ room listings",
      "Administrator management portal for room status, pricing, and guest records",
      "Reduced manual front-desk entry times by 30%",
      "Automated booking confirmation and status notifications",
      "Clean, modern aesthetic styled with Tailwind CSS"
    ],
    techStack: ["Next.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    challenges: [
      "Overlapping date-range reservations causing double-booking conflicts."
    ],
    solutions: [
      "Created MongoDB query criteria checking date overlap logic prior to transaction confirmation."
    ],
    responsibilities: [
      "Built end-to-end application from database schema to Next.js UI."
    ],
    futureImprovements: [
      "Add automated SMS reservation reminders via Twilio."
    ],
    githubUrl: "https://github.com/nithytechh/hotelstay-booking",
    liveUrl: "https://hotelstay-demo.example.com",
    stars: 52,
    views: 1540
  },
  {
    id: "pg-manager",
    title: "PG Manager – PG & Hostel Management System",
    tagline: "Automated tenant management system for 30+ tenants, automating rent tracking and room allocation.",
    category: "Full Stack",
    featured: false,
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80"
    ],
    shortDescription: "Designed a PG/hostel management system for 30+ tenants, automating rent tracking and room allocation to cut manual record-keeping by 50%.",
    fullDescription: "PG Manager is a tenant record and financial tracking software solution built with Next.js, Node.js, and MongoDB. It digitizes monthly rent collection, room availability allocations, and tenant profile onboarding for residential hostels.",
    overview: "Built to eliminate paper-based hostel ledgers with automated monthly rent status indicators.",
    architecture: "Next.js Web Client ↔ Node.js Tenant API ↔ MongoDB Database.",
    features: [
      "Automated rent payment tracking and overdue alert flags for 30+ tenants",
      "Room allocation visual grid and tenant assignment workflows",
      "Cut manual administrative record-keeping time by 50%",
      "Tenant profile management and ID documentation attachment",
      "Exportable financial summary reports"
    ],
    techStack: ["Next.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    challenges: [
      "Manual monthly balance calculations leading to record errors."
    ],
    solutions: [
      "Implemented automated cron schedule logic recalculating due balances on the 1st of every month."
    ],
    responsibilities: [
      "Sole engineer designing database models and Next.js interfaces."
    ],
    futureImprovements: [
      "Integrate Razorpay payment gateway for instant online rent collection."
    ],
    githubUrl: "https://github.com/nithytechh/pg-manager",
    liveUrl: "https://pgmanager-demo.example.com",
    stars: 48,
    views: 1320
  },
  {
    id: "tamil-chronicle",
    title: "Tamil Chronicle – News Application",
    tagline: "Regional news platform serving 500+ daily readers with Laravel, MySQL, PHP, and Blade.",
    category: "Full Stack",
    featured: false,
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80"
    ],
    shortDescription: "Maintained a Tamil-language news platform serving 500+ daily readers; resolved a production asset-leak bug that eliminated page load errors entirely.",
    fullDescription: "Tamil Chronicle is a high-traffic regional media platform publishing daily breaking news and articles. Built with Laravel, PHP, MySQL, Blade, and Vite, it delivers fast localized content to over 500+ daily active readers.",
    overview: "Maintained and optimized for seamless news article delivery, robust editorial publishing, and zero page load errors.",
    architecture: "Laravel MVC Server ↔ MySQL Database ↔ Blade Templates + Vite Asset Bundler.",
    features: [
      "Serving 500+ daily active readers with fast server-rendered news layouts",
      "Resolved production asset-leak bugs, eliminating page load errors entirely",
      "Editorial content management system for journalists and publishers",
      "Category article filtering and breaking news marquee banner",
      "SEO optimized metadata tags for search engine indexing"
    ],
    techStack: ["Laravel", "PHP", "MySQL", "Blade", "Vite", "Tailwind CSS"],
    challenges: [
      "Production asset leaks causing missing CSS/JS bundle errors during peak traffic."
    ],
    solutions: [
      "Refactored Vite build configurations and static asset caching directives in Laravel."
    ],
    responsibilities: [
      "Maintained production server codebase and resolved critical bugs."
    ],
    futureImprovements: [
      "Add RSS feed syndication and push notification subscriptions."
    ],
    githubUrl: "https://github.com/nithytechh/tamil-chronicle",
    liveUrl: "https://tamilchronicle-demo.example.com",
    stars: 45,
    views: 1210
  },
  {
    id: "legacy-media-flow",
    title: "Legacy Media Flow – Media Management System",
    tagline: "Media platform with Google Drive API integration, cutting manual upload time by 40%.",
    category: "Cloud & Microservices",
    featured: false,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
    ],
    shortDescription: "Integrated the Google Drive API into a media management platform, cutting manual content-upload time by 40% via a MySQL-backed metadata schema.",
    fullDescription: "Legacy Media Flow streamlines enterprise media asset storage by connecting cloud storage repositories with a structured relational database. Built on Laravel, MySQL, and the Google Drive API, it automates video/image uploads and metadata cataloging.",
    overview: "Automated media management pipeline bridging Google Cloud Storage APIs with custom web dashboards.",
    architecture: "Laravel Engine ↔ Google Drive API v3 ↔ MySQL Metadata Schema.",
    features: [
      "Google Drive API integration for direct cloud media streaming and upload",
      "Cut manual content-upload time by 40% via automated metadata ingestion",
      "MySQL-backed media tagging and categorical search index",
      "Role-based file access permissions and secure download links"
    ],
    techStack: ["Laravel", "PHP", "MySQL", "Google Drive API", "Tailwind CSS"],
    challenges: [
      "Slow multi-gigabyte file upload bottlenecks freezing the web server process."
    ],
    solutions: [
      "Implemented chunked resumable upload pipelines via Google Drive API v3."
    ],
    responsibilities: [
      "Integrated Google Drive API endpoints and MySQL metadata tables."
    ],
    futureImprovements: [
      "Add automated video thumbnail generation using FFmpeg."
    ],
    githubUrl: "https://github.com/nithytechh/legacy-media-flow",
    liveUrl: "https://legacymedia-demo.example.com",
    stars: 58,
    views: 1420
  },
  {
    id: "umayal-crackers",
    title: "Umayal Crackers – E-Commerce Admin Panel",
    tagline: "RBAC-secured e-commerce admin dashboard with sub-100ms MySQL response times.",
    category: "Full Stack",
    featured: false,
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80"
    ],
    shortDescription: "Delivered an RBAC-secured admin dashboard for products, orders, and inventory, optimizing MySQL queries to achieve sub-100ms response times.",
    fullDescription: "Umayal Crackers is an e-commerce administration and order management portal built with Laravel, PHP, MySQL, and Blade. Enforcing strict Role-Based Access Control (RBAC), it allows managers to track inventory stock, fulfill orders, and monitor sales metrics with sub-100ms database response speeds.",
    overview: "High-performance e-commerce management dashboard built for rapid order fulfillment and inventory control.",
    architecture: "Laravel Backend ↔ RBAC Authorization Middleware ↔ MySQL Database.",
    features: [
      "RBAC-secured administrator dashboard for inventory, orders, and products",
      "Optimized MySQL queries achieving sub-100ms execution times",
      "Real-time order status tracking and invoice generation",
      "Sales analytics and daily inventory audit logs"
    ],
    techStack: ["Laravel", "PHP", "MySQL", "Blade", "RBAC", "Tailwind CSS"],
    challenges: [
      "Unindexed relational joins slowing order management screens during peak season."
    ],
    solutions: [
      "Optimized MySQL indexing and query joins, bringing latency down to sub-100ms."
    ],
    responsibilities: [
      "Engineered database schemas, query optimizations, and RBAC policies."
    ],
    futureImprovements: [
      "Integrate automated inventory alert webhooks."
    ],
    githubUrl: "https://github.com/nithytechh/umayal-crackers-admin",
    liveUrl: "https://umayalcrackers-demo.example.com",
    stars: 42,
    views: 1100
  }
];

export const certifications: Certification[] = [
  {
    id: "cert-1",
    title: "Oracle Certified Professional: Java Developer",
    issuer: "Oracle Corporation",
    issueDate: "2024-05",
    credentialId: "OCP-JAVA-637482",
    verificationUrl: "https://oracle.com/verify/OCP-JAVA-637482",
    badgeIcon: "Award",
    skills: ["Core Java", "Java 8+", "OOP", "Concurrency", "Collections API", "JVM Tuning"]
  },
  {
    id: "cert-2",
    title: "Spring Boot Microservices & Security Certification",
    issuer: "Spring Academy",
    issueDate: "2024-08",
    credentialId: "SPRING-SEC-99201",
    verificationUrl: "https://spring.io/verify/SPRING-SEC-99201",
    badgeIcon: "ShieldCheck",
    skills: ["Spring Boot", "Spring Security", "JWT Authentication", "REST APIs", "Microservices"]
  },
  {
    id: "cert-3",
    title: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services",
    issueDate: "2024-11",
    expiryDate: "2027-11",
    credentialId: "AWS-DEV-773820",
    verificationUrl: "https://aws.amazon.com/verification/AWS-DEV-773820",
    badgeIcon: "Cloud",
    skills: ["AWS EC2", "Docker", "S3", "Cloud Hosting", "IAM Roles"]
  }
];

export const achievements: Achievement[] = [
  {
    id: "ach-1",
    title: "Published Open-Source NPM Library (DynamicTable)",
    organization: "NPM Registry & Developer Community",
    date: "2025-04",
    category: "Open Source",
    description: "Authored and published DynamicTable, a customizable React table library with GraphQL and React Query integration adopted by 10+ engineering teams.",
    impactMetric: "Cut redundant API calls by 50% across adopting projects",
    icon: "GitPullRequest"
  },
  {
    id: "ach-2",
    title: "System Performance Optimization Milestone",
    organization: "SKATTECH IT Services",
    date: "2025-06",
    category: "Engineering Achievement",
    description: "Refactored backend REST APIs and database query execution, reducing latency by 30% and improving query performance by 40% on production platforms.",
    impactMetric: "Achieved sub-100ms response times on core databases",
    icon: "Zap"
  },
  {
    id: "ach-3",
    title: "First Class Distinction Academic Honor",
    organization: "Excel Engineering College",
    date: "2025-05",
    category: "Academic Excellence",
    description: "Graduated with First Class Distinction in B.Tech Information Technology, specializing in Full Stack Engineering and Cloud Systems.",
    impactMetric: "Top percentile academic performer",
    icon: "Trophy"
  }
];

export const services: ServiceItem[] = [
  {
    id: "serv-1",
    title: "Full Stack Java & Spring Boot Development",
    icon: "Server",
    shortDescription: "Building secure, high-concurrency Spring Boot REST APIs, JWT microservices, and database query optimizations.",
    fullDescription: "Complete backend development using Java, Spring Boot, Spring Security, Spring Data JPA, and Hibernate. I engineer secure, production-grade microservices with JWT/OAuth role-based authentication, liquid-fast REST APIs, and sub-100ms MySQL/MongoDB query execution.",
    features: [
      "Spring Boot REST API architecture & JWT security setup",
      "Spring Data JPA & Hibernate ORM query optimization",
      "Role-Based Access Control (RBAC) & OAuth2 integrations",
      "Microservices containerization with Docker & Kubernetes",
      "Swagger OpenAPI documentation & unit testing"
    ],
    technologies: ["Java", "Spring Boot", "Spring Security", "MySQL", "MongoDB", "Docker"],
    deliverables: ["Clean, documented backend source code", "OpenAPI Swagger Specs", "Docker Compose setup", "Database schema migrations"],
    priceRange: "$1,500 - $5,000",
    estimatedTime: "2 - 4 weeks",
    popular: true
  },
  {
    id: "serv-2",
    title: "Node.js, React & Next.js SaaS Engineering",
    icon: "Atom",
    shortDescription: "Developing fast, responsive full-stack applications with React.js, Next.js, Redux Toolkit, and Tailwind CSS.",
    fullDescription: "End-to-end full-stack web application development combining responsive Next.js/React frontends with Node.js/Express backends. Features include LRU search caching, server-side pagination, dark themes, and smooth Framer Motion animations.",
    features: [
      "Next.js App Router & Server-Side Rendering (SSR)",
      "Redux Toolkit & React Query global state architecture",
      "Tailwind CSS custom responsive UI design systems",
      "Server-side pagination cutting page loads by 25%",
      "RESTful API route integration with error-handling fetchers"
    ],
    technologies: ["React.js", "Next.js", "TypeScript", "Node.js", "Express.js", "Tailwind CSS"],
    deliverables: ["Production-ready web application", "Responsive mobile drawer UI", "SEO meta setup", "Component documentation"],
    priceRange: "$1,200 - $4,500",
    estimatedTime: "2 - 4 weeks",
    popular: true
  },
  {
    id: "serv-3",
    title: "AI Integration & RAG Development",
    icon: "Sparkles",
    shortDescription: "Integrating LangChain, Gemini API, and Retrieval-Augmented Generation (RAG) into business applications.",
    fullDescription: "Supercharge your web platforms with intelligent generative AI capabilities. I build custom RAG pipelines, LangChain agent workflows, document chunking algorithms, and smart AI chatbot interfaces powered by the Google Gemini API.",
    features: [
      "LangChain agent workflows & prompt engineering",
      "Document retrieval & vector embeddings generation",
      "Gemini API integrations with structured JSON outputs",
      "Secure server-side API key proxy routes",
      "Interactive streaming markdown chat interfaces"
    ],
    technologies: ["LangChain", "RAG", "Gemini API", "Node.js", "TypeScript", "React.js"],
    deliverables: ["RAG Engine Backend", "AI Chatbot Frontend", "Prompt Templates", "API Key Proxy Layer"],
    priceRange: "$2,000 - $6,000",
    estimatedTime: "2 - 3 weeks",
    popular: false
  },
  {
    id: "serv-4",
    title: "Database Tuning & API Latency Optimization",
    icon: "Database",
    shortDescription: "Optimizing slow MySQL & MongoDB queries, building LRU caches, and reducing API response latency by 30-40%.",
    fullDescription: "Dedicated performance optimization service for slow web backends and databases. I analyze query plans, implement targeted compound indexes, introduce LRU caching, and eliminate latency bottlenecks to achieve sub-100ms response times.",
    features: [
      "MySQL & MongoDB query profiling and index tuning",
      "LRU search cache implementation in Node.js",
      "Reducing REST API response latency by up to 30%",
      "Sub-100ms database response time optimization"
    ],
    technologies: ["MySQL", "MongoDB", "Node.js", "Spring Boot", "Redis"],
    deliverables: ["Performance Audit Report", "Refactored SQL & MongoDB queries", "Benchmark load test results"],
    priceRange: "$1,000 - $3,000",
    estimatedTime: "1 - 2 weeks",
    popular: false
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: "post-1",
    slug: "building-scalable-rest-apis-spring-boot-jwt",
    title: "Building Scalable & Secure REST APIs with Spring Boot 3 and JWT Authentication",
    excerpt: "Learn how to architect high-performance Spring Boot REST services with JWT token authentication, role-based access control, and optimized database queries.",
    content: `
Building secure and scalable backend APIs is crucial for modern enterprise applications. In this article, I share my experience designing REST APIs in Spring Boot 3 that reduced latency by 30% while maintaining strict JWT role-based security.

### Key Practices Covered:
1. **Stateless JWT Security Filters:** Enforcing authentication without database session locks.
2. **Spring Data JPA Query Refactoring:** Avoiding N+1 select problems with custom JPQL joins.
3. **Optimized Compound Indexes:** Achieving sub-100ms response times on relational tables.
4. **Clean Layered Architecture:** Separating Controllers, Services, Repositories, and DTOs.
    `,
    readTime: "6 min read",
    publishedAt: "2025-05-12",
    category: "Java & Spring Boot",
    tags: ["Java", "Spring Boot", "JWT", "REST APIs", "Security"],
    author: {
      name: "Nithyananthan A",
      role: "Full Stack Java & JavaScript Developer",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
    },
    coverImage: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1200&q=80",
    likes: 240
  },
  {
    id: "post-2",
    slug: "optimizing-mongodb-server-side-pagination-nextjs",
    title: "Optimizing MongoDB Performance and Server-Side Pagination in Next.js",
    excerpt: "How server-side pagination and targeted aggregation pipelines cut page load times by 25% when handling over 1,000+ database records.",
    content: `
Rendering thousands of records on the frontend can quickly cause memory bloat and UI lagging. In SkatJob Portal, I replaced bulk client fetching with server-side pagination.

### Architecture Highlights:
- **MongoDB Skip/Limit Pipeline:** Querying only the required page slice directly at the database level.
- **LRU In-Memory Caching:** Caching frequent skill and user search terms to reduce DB read strain.
- **Next.js App Router API Routes:** Serving paginated JSON payloads with clean TypeScript interfaces.
    `,
    readTime: "5 min read",
    publishedAt: "2025-04-18",
    category: "Next.js & Databases",
    tags: ["Next.js", "MongoDB", "Node.js", "TypeScript", "Performance"],
    author: {
      name: "Nithyananthan A",
      role: "Full Stack Java & JavaScript Developer",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
    },
    coverImage: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1200&q=80",
    likes: 185
  },
  {
    id: "post-3",
    slug: "integrating-langchain-rag-in-fullstack-web-apps",
    title: "Integrating LangChain RAG Pipelines into Modern JavaScript Web Applications",
    excerpt: "A practical guide to connecting LangChain, Google Gemini API, and document vector search into React and Node.js applications.",
    content: `
Generative AI features are becoming standard across web platforms. Learn how Retrieval-Augmented Generation (RAG) allows applications to answer questions grounded in custom document context.

### What You Will Learn:
1. Setting up LangChain loaders and semantic document chunking.
2. Generating vector embeddings using Google Gemini API.
3. Proxying API requests through Node.js to keep credentials secret.
4. Rendering streaming AI responses in React 19 with real-time feedback.
    `,
    readTime: "7 min read",
    publishedAt: "2025-03-22",
    category: "AI & RAG",
    tags: ["LangChain", "RAG", "Gemini API", "React.js", "Node.js"],
    author: {
      name: "Nithyananthan A",
      role: "Full Stack Java & JavaScript Developer",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
    },
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    likes: 310
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "Engineering Lead",
    role: "Technical Project Manager",
    company: "SKATTECH IT Services",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    content: "Nithyananthan is an exceptional full-stack developer. His work on Edeaze and TalentForge reduced backend response times by 30% and delivered rock-solid JWT security. He learns new technologies rapidly and writes high-quality, production-ready code.",
    rating: 5,
    linkedInUrl: "https://linkedin.com/in/nithyananthan-a"
  },
  {
    id: "test-2",
    name: "Senior Software Architect",
    role: "Full Stack Consultant",
    company: "Tech Solutions",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    content: "Nithyananthan's open-source DynamicTable NPM library dramatically cut our GraphQL API redundant calls by 50%. His problem-solving skills in query optimization and React state management are top-tier.",
    rating: 5,
    linkedInUrl: "https://linkedin.com/in/nithyananthan-a"
  }
];
