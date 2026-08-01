import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Download, 
  Send, 
  Code2, 
  Sparkles, 
  Terminal, 
  Cpu, 
  Server, 
  Bot, 
  Database, 
  CheckCircle2, 
  Star, 
  Github, 
  Linkedin, 
  ExternalLink,
  ChevronRight,
  Zap,
  ShieldCheck,
  Award
} from 'lucide-react';
import { personalInfo, projects, skills, testimonials, achievements } from '../data/portfolio';
import { ProjectCard } from '../components/common/ProjectCard';
import { SkillCard } from '../components/common/SkillCard';
import { SectionHeader } from '../components/common/SectionHeader';
import { SEO } from '../components/common/SEO';

const typingTitles = [
  "Full Stack Java Engineer",
  "Spring Boot Microservices Architect",
  "MERN Stack Specialist",
  "AI & RAG Systems Developer"
];

interface HomeProps {
  onOpenAtsResume?: () => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenAtsResume }) => {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prev) => (prev + 1) % typingTitles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const featuredProjects = projects.filter(p => p.featured).slice(0, 3);
  const topSkills = skills.filter(s => s.featured).slice(0, 6);

  return (
    <div className="relative min-h-screen pt-24 pb-16 space-y-24">
      <SEO 
        title={`${personalInfo.name} | ${personalInfo.title}`} 
        description={personalInfo.summary} 
      />

      {/* ==================================================== */}
      {/* HERO SECTION                                         */}
      {/* ==================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 lg:px-8 pt-8 pb-12">
        
        {/* Glow ambient circle */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-purple-600/20 via-blue-600/20 to-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Intro */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left flex flex-col items-center lg:items-start">
            
            {/* Greeting Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[11px] uppercase font-extrabold tracking-widest shadow-lg"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>Available for Senior Engineering Roles • {personalInfo.name}</span>
            </motion.div>

            {/* Dynamic Rotating Title Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="w-full space-y-2"
            >
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-tight font-display uppercase">
                ENGINEERING <br className="hidden sm:inline" />
                <span className="gradient-text transition-all duration-500 inline-block">
                  {typingTitles[currentTitleIndex]}
                </span>
              </h1>
            </motion.div>

            {/* Subtitle / Summary */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-gray-300 max-w-2xl leading-relaxed"
            >
              {personalInfo.summary}
            </motion.p>

            {/* CTA Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white font-extrabold text-sm shadow-xl shadow-purple-500/25 hover:shadow-cyan-500/40 hover:scale-[1.03] transition-all"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass-panel hover:bg-white/10 border border-white/15 text-white font-bold text-sm shadow-md hover:scale-[1.03] transition-all"
              >
                <Send className="w-4 h-4 text-cyan-400" />
                <span>Hire Me</span>
              </Link>

              <a
                href={personalInfo.resumeUrl}
                download
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-purple-500/30 text-purple-300 font-semibold text-sm hover:scale-[1.03] transition-all"
              >
                <Download className="w-4 h-4 text-purple-400" />
                <span>Resume</span>
              </a>
            </motion.div>

            {/* Social Proof Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-gray-400 font-mono"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Java 17/21 Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>RAG AI Engineer</span>
              </div>
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-purple-400" />
                <span>React 19 & MERN</span>
              </div>
            </motion.div>

          </div>

          {/* Right Visual Frame / Profile Card */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Glass Container Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative w-full max-w-md glass-card p-6 rounded-3xl border border-white/15 shadow-2xl space-y-6"
            >
              
              {/* Profile Image & Status Badge */}
              <div className="relative h-72 rounded-2xl overflow-hidden border border-white/10 bg-slate-900 group">
                <img
                  src={personalInfo.avatarUrl}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                
                {/* Floating Tech Badges */}
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-xs font-mono text-cyan-300 border border-white/10 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-purple-400" />
                  <span>Spring Boot + React</span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-white block">{personalInfo.location}</span>
                    <span className="text-gray-400 text-[11px]">{personalInfo.availability}</span>
                  </div>
                  <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                </div>
              </div>

              {/* Code Snippet Accent Card */}
              <div className="p-3.5 rounded-xl bg-slate-950/90 border border-white/10 font-mono text-[11px] text-gray-300 space-y-1">
                <div className="text-purple-400">// System Overview</div>
                <div className="text-gray-400">
                  <span className="text-cyan-400">const</span> developer = &#123;<br />
                  &nbsp;&nbsp;stack: [<span className="text-amber-300">'Java'</span>, <span className="text-amber-300">'Spring'</span>, <span className="text-amber-300">'React'</span>, <span className="text-amber-300">'AI'</span>],<br />
                  &nbsp;&nbsp;status: <span className="text-emerald-400">'Ready to Build'</span><br />
                  &#125;;
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </section>

      {/* ==================================================== */}
      {/* ANIMATED METRICS / STATS                             */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          
          <div className="p-6 rounded-2xl glass-card border border-white/10 text-center space-y-2 hover:border-purple-500/40 transition-colors">
            <span className="block text-4xl font-extrabold gradient-text font-mono">
              {personalInfo.yearsExperience}+
            </span>
            <span className="text-xs uppercase tracking-wider font-semibold text-gray-400">Years Experience</span>
          </div>

          <div className="p-6 rounded-2xl glass-card border border-white/10 text-center space-y-2 hover:border-blue-500/40 transition-colors">
            <span className="block text-4xl font-extrabold gradient-text font-mono">
              {personalInfo.projectsCompleted}+
            </span>
            <span className="text-xs uppercase tracking-wider font-semibold text-gray-400">Projects Completed</span>
          </div>

          <div className="p-6 rounded-2xl glass-card border border-white/10 text-center space-y-2 hover:border-cyan-500/40 transition-colors">
            <span className="block text-4xl font-extrabold gradient-text font-mono">
              {skills.length}+
            </span>
            <span className="text-xs uppercase tracking-wider font-semibold text-gray-400">Tech Stack Tools</span>
          </div>

          <div className="p-6 rounded-2xl glass-card border border-white/10 text-center space-y-2 hover:border-emerald-500/40 transition-colors">
            <span className="block text-4xl font-extrabold gradient-text font-mono">
              {personalInfo.codeCommits}
            </span>
            <span className="text-xs uppercase tracking-wider font-semibold text-gray-400">GitHub Commits</span>
          </div>

        </div>
      </section>

      {/* ==================================================== */}
      {/* TRUSTED TECHNOLOGIES TICKER                          */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
        <div className="text-center mb-6">
          <span className="text-xs uppercase tracking-widest font-mono text-gray-400">
            Core Enterprise & AI Tech Stack
          </span>
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {[
            "Java 21", "Spring Boot 3", "Spring Security", "React 19", 
            "TypeScript", "Next.js", "LangChain", "Gemini API", 
            "Node.js", "Express", "PostgreSQL", "MongoDB", "Redis", "Docker", "Kubernetes"
          ].map((tech, idx) => (
            <span
              key={idx}
              className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-gray-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-all cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* ==================================================== */}
      {/* FEATURED PROJECTS PREVIEW                            */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Featured Works"
          title="Architectural & AI"
          gradientText="Case Studies"
          subtitle="Explore selected enterprise microservices, AI RAG systems, and interactive full-stack web applications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>

        <div className="text-center pt-10">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-panel hover:bg-white/10 text-white font-bold text-sm border border-white/15 hover:scale-105 transition-all"
          >
            <span>Explore All Projects ({projects.length})</span>
            <ChevronRight className="w-4 h-4 text-cyan-400" />
          </Link>
        </div>
      </section>

      {/* ==================================================== */}
      {/* TOP SKILLS PREVIEW                                   */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Core Competencies"
          title="Proficiency &"
          gradientText="Technical Mastery"
          subtitle="Deep expertise across backend Java architecture, reactive frontend design, and generative AI integrations."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topSkills.map((skill, idx) => (
            <SkillCard key={skill.id} skill={skill} index={idx} />
          ))}
        </div>

        <div className="text-center pt-10">
          <Link
            to="/skills"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 font-bold text-sm border border-purple-500/30 hover:scale-105 transition-all"
          >
            <span>View Complete Skills Matrix ({skills.length})</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ==================================================== */}
      {/* TESTIMONIALS                                         */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Recommendations"
          title="What Leaders Say About"
          gradientText="My Engineering Impact"
          subtitle="Feedback from engineering leaders, product managers, and team architects."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test) => (
            <div
              key={test.id}
              className="p-6 rounded-2xl glass-card border border-white/10 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-gray-300 leading-relaxed italic">
                  "{test.content}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="w-10 h-10 rounded-full object-cover border border-purple-500/40"
                />
                <div>
                  <h5 className="font-bold text-white text-sm">{test.name}</h5>
                  <p className="text-[11px] text-gray-400">{test.role} • <span className="text-purple-400">{test.company}</span></p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================================================== */}
      {/* CONTACT CTA BANNER                                   */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="relative p-8 md:p-14 rounded-3xl glass-panel border border-purple-500/30 overflow-hidden text-center space-y-6">
          <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-purple-500/10 text-purple-300 border border-purple-500/20">
            <Zap className="w-3.5 h-3.5 text-cyan-400" /> Ready to Collaborate
          </span>

          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Have a Project or Opening in Mind? <br />
            <span className="gradient-text">Let's Build Something Exceptional.</span>
          </h2>

          <p className="text-gray-300 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            I am currently open for full-time engineering roles, high-impact consulting, and AI system integration opportunities.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white font-extrabold text-sm shadow-xl shadow-purple-500/30 hover:scale-105 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Start a Conversation</span>
            </Link>

            {onOpenAtsResume && (
              <button
                onClick={onOpenAtsResume}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-xl glass-panel hover:bg-white/10 text-gray-200 font-semibold text-sm border border-white/15 hover:scale-105 transition-all"
              >
                <Award className="w-4 h-4 text-purple-400" />
                <span>View ATS Resume</span>
              </button>
            )}
          </div>
        </div>
      </section>

    </div>
  );
};
