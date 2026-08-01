import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Code2, 
  Github, 
  Linkedin, 
  Mail, 
  ArrowUp, 
  Download, 
  Heart,
  ExternalLink,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { personalInfo } from '../../data/portfolio';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative mt-24 border-t border-white/10 bg-slate-950/80 text-gray-300 overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-purple-600/10 via-blue-600/10 to-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 p-0.5 shadow-lg shadow-purple-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <span className="font-extrabold text-xl tracking-tight gradient-text">
                {personalInfo.name}
              </span>
            </Link>

            <p className="text-sm text-gray-400 leading-relaxed max-w-md">
              {personalInfo.subtitle} Building production-ready Java Spring Boot microservices, high-concurrency Node/Express backend architectures, and AI RAG systems.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/40 text-gray-300 hover:text-white transition-all hover:-translate-y-1"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/40 text-gray-300 hover:text-white transition-all hover:-translate-y-1"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/40 text-gray-300 hover:text-white transition-all hover:-translate-y-1"
                aria-label="Email Me"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/" className="hover:text-cyan-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-cyan-400 transition-colors">About Story</Link></li>
              <li><Link to="/skills" className="hover:text-cyan-400 transition-colors">Technical Skills</Link></li>
              <li><Link to="/experience" className="hover:text-cyan-400 transition-colors">Work Experience</Link></li>
              <li><Link to="/projects" className="hover:text-cyan-400 transition-colors">Projects Portfolio</Link></li>
              <li><Link to="/resume" className="hover:text-cyan-400 transition-colors">Resume & ATS</Link></li>
            </ul>
          </div>

          {/* Quick Expertise Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Specializations</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li className="flex items-center gap-1.5"><Sparkles className="w-3 h-3 text-purple-400" /> Java Spring Boot 3</li>
              <li className="flex items-center gap-1.5"><Sparkles className="w-3 h-3 text-blue-400" /> React 19 & TypeScript</li>
              <li className="flex items-center gap-1.5"><Sparkles className="w-3 h-3 text-cyan-400" /> RAG & Gemini AI</li>
              <li className="flex items-center gap-1.5"><Sparkles className="w-3 h-3 text-emerald-400" /> REST Microservices</li>
              <li className="flex items-center gap-1.5"><Sparkles className="w-3 h-3 text-amber-400" /> PostgreSQL & MongoDB</li>
            </ul>
          </div>

          {/* Resume & Direct Action */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Recruiter Direct</h4>
            <p className="text-xs text-gray-400">
              Looking for a Full Stack Java & AI Developer for your engineering team?
            </p>
            
            <a
              href={personalInfo.resumeUrl}
              download
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-xs transition-all hover:scale-105"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span>Download PDF Resume</span>
            </a>

            <div className="flex items-center gap-1.5 text-[11px] text-gray-400 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>ATS Compliant & Verified</span>
            </div>
          </div>
        </div>

        {/* Bottom Credits & Back To Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p className="flex items-center gap-1">
            © {new Date().getFullYear()} {personalInfo.name}. Crafted with React 19, TypeScript & Tailwind CSS.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all group"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};
