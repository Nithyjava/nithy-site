export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  summary: string;
  bio: string[];
  email: string;
  phone: string;
  location: string;
  availability: string;
  github: string;
  linkedin: string;
  portfolio: string;
  resumeUrl: string;
  avatarUrl: string;
  yearsExperience: number;
  projectsCompleted: number;
  satisfiedClients: number;
  codeCommits: string;
}

export type SkillCategory = 
  | 'Languages'
  | 'Core Java'
  | 'Frontend'
  | 'Backend'
  | 'Backend & Frameworks'
  | 'AI'
  | 'AI / LLM'
  | 'Database'
  | 'Databases'
  | 'DevOps'
  | 'DevOps & Cloud'
  | 'Tools';

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  icon: string;
  level: number; // Percentage 0-100
  yearsOfExperience: number;
  featured: boolean;
  description: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  summary: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  logoText: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  gpa: string;
  achievements: string[];
  coursework: string[];
}

export type ProjectCategory = 'All' | 'Full Stack' | 'Java & Spring' | 'AI & RAG' | 'MERN Stack' | 'Cloud & Microservices';

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  featured: boolean;
  image: string;
  gallery?: string[];
  shortDescription: string;
  fullDescription: string;
  overview: string;
  architecture: string;
  features: string[];
  techStack: string[];
  challenges: string[];
  solutions: string[];
  responsibilities: string[];
  futureImprovements: string[];
  githubUrl: string;
  liveUrl: string;
  stars?: number;
  views?: number;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId: string;
  verificationUrl: string;
  badgeIcon: string;
  skills: string[];
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  date: string;
  category: string;
  description: string;
  impactMetric: string;
  icon: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  technologies: string[];
  deliverables: string[];
  priceRange: string;
  estimatedTime: string;
  popular?: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  readTime: string;
  publishedAt: string;
  category: string;
  tags: string[];
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  coverImage: string;
  likes: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  linkedInUrl?: string;
}
