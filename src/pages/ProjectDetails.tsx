import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  ExternalLink, 
  Github, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Cpu, 
  Layers, 
  ListChecks, 
  Lightbulb,
  ShieldCheck,
  Star,
  Eye
} from 'lucide-react';
import { projects } from '../data/portfolio';
import { TechBadge } from '../components/common/TechBadge';
import { SEO } from '../components/common/SEO';

export const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen pt-32 text-center space-y-4 max-w-md mx-auto px-4">
        <h2 className="text-2xl font-bold text-white">Case Study Not Found</h2>
        <p className="text-gray-400 text-sm">The project you are looking for does not exist or has been moved.</p>
        <button
          onClick={() => navigate('/projects')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 text-white font-bold text-xs"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </button>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pt-28 pb-20 space-y-12">
      <SEO 
        title={`${project.title} | Technical Case Study`}
        description={project.shortDescription}
      />

      <div className="max-w-6xl mx-auto px-4 lg:px-8 space-y-10">
        
        {/* Top Back Navigation */}
        <div>
          <button
            onClick={() => navigate('/projects')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-cyan-400 transition-colors bg-white/5 hover:bg-white/10 px-3.5 py-2 rounded-xl border border-white/10"
          >
            <ArrowLeft className="w-4 h-4" /> Back to All Projects
          </button>
        </div>

        {/* Hero Section */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-600/80 text-white border border-purple-400/30">
              {project.category}
            </span>
            {project.featured && (
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/80 text-white flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Featured Case Study
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            {project.title}
          </h1>

          <p className="text-lg text-cyan-300 font-medium max-w-3xl leading-relaxed">
            {project.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white font-extrabold text-sm shadow-xl hover:scale-105 transition-all"
            >
              <ExternalLink className="w-4 h-4" /> Live Application Demo
            </a>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-panel hover:bg-white/10 text-white font-bold text-sm border border-white/15 hover:scale-105 transition-all"
            >
              <Github className="w-4 h-4" /> View GitHub Repository
            </a>
          </div>
        </div>

        {/* Main Banner Image */}
        <div className="relative rounded-3xl overflow-hidden glass-card p-2 border border-white/15 shadow-2xl">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-[400px] sm:h-[500px] object-cover rounded-2xl"
          />
        </div>

        {/* System Overview & Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-8 space-y-8">
            
            {/* Overview */}
            <div className="p-8 rounded-3xl glass-card border border-white/10 space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-purple-400" /> Executive Overview
              </h3>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                {project.fullDescription}
              </p>
            </div>

            {/* Architecture Details */}
            <div className="p-8 rounded-3xl glass-card border border-white/10 space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-cyan-400" /> System Architecture
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed bg-slate-950/80 p-4 rounded-xl border border-white/10 font-mono text-xs">
                {project.architecture}
              </p>
            </div>

            {/* Key Features List */}
            <div className="p-8 rounded-3xl glass-card border border-white/10 space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <ListChecks className="w-5 h-5 text-emerald-400" /> Core Features & Capabilities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/5 text-xs text-gray-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Engineering Challenges & Solutions */}
            <div className="p-8 rounded-3xl glass-card border border-white/10 space-y-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" /> Technical Challenges & Solutions
              </h3>

              <div className="space-y-4">
                {project.challenges.map((chal, idx) => (
                  <div key={idx} className="space-y-2 p-4 rounded-2xl bg-white/5 border border-white/5">
                    <div className="text-xs font-bold text-amber-400 flex items-center gap-2">
                      <span>Challenge #{idx + 1}:</span> {chal}
                    </div>
                    {project.solutions[idx] && (
                      <div className="text-xs text-gray-300 flex items-start gap-2 pl-4 border-l-2 border-emerald-400">
                        <span className="font-bold text-emerald-400 shrink-0">Solution:</span>
                        <span>{project.solutions[idx]}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Responsibilities & Future Work */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-3xl glass-card border border-white/10 space-y-3">
                <h4 className="font-bold text-white text-sm flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-purple-400" /> My Responsibilities
                </h4>
                <ul className="space-y-2 text-xs text-gray-300">
                  {project.responsibilities.map((res, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-purple-400 font-bold">•</span>
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-3xl glass-card border border-white/10 space-y-3">
                <h4 className="font-bold text-white text-sm flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-amber-400" /> Future Roadmap
                </h4>
                <ul className="space-y-2 text-xs text-gray-300">
                  {project.futureImprovements.map((imp, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-cyan-400 font-bold">•</span>
                      <span>{imp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>

          {/* Sidebar Info */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Tech Stack Summary */}
            <div className="p-6 rounded-3xl glass-card border border-white/10 space-y-4">
              <h4 className="font-bold text-white text-sm">Tech Stack Used</h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, i) => (
                  <TechBadge key={i} name={tech} size="md" />
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="p-6 rounded-3xl glass-card border border-white/10 space-y-3">
              <h4 className="font-bold text-white text-sm">Project Links</h4>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-bold transition-all"
              >
                <span>Visit Live Demo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10 text-xs font-bold transition-all"
              >
                <span>GitHub Source</span>
                <Github className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
