import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ExternalLink, Github, ArrowRight, Star, Eye, Sparkles } from 'lucide-react';
import { Project } from '../../types';
import { TechBadge } from './TechBadge';

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative rounded-2xl glass-card overflow-hidden flex flex-col justify-between border border-white/10 hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300"
    >
      {/* Thumbnail Container */}
      <div className="relative h-52 w-full overflow-hidden bg-slate-950">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        
        {/* Category Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-purple-600/80 backdrop-blur-md text-white border border-purple-400/30 shadow-lg">
            {project.category}
          </span>
          {project.featured && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/80 text-white flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Featured
            </span>
          )}
        </div>

        {/* Floating Quick Action Links */}
        <div className="absolute top-3 right-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl bg-slate-950/80 hover:bg-slate-900 text-white border border-white/20 transition-all"
            title="View Source Code"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl bg-purple-600/90 hover:bg-purple-600 text-white shadow-lg transition-all"
            title="Live Demo"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Metrics Footer Over Image */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-gray-300 font-mono">
          <div className="flex items-center gap-3">
            {project.stars && (
              <span className="flex items-center gap-1 bg-black/40 px-2 py-0.5 rounded backdrop-blur">
                <Star className="w-3 h-3 text-amber-400 fill-amber-400" /> {project.stars}
              </span>
            )}
            {project.views && (
              <span className="flex items-center gap-1 bg-black/40 px-2 py-0.5 rounded backdrop-blur">
                <Eye className="w-3 h-3 text-cyan-400" /> {project.views}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
            {project.title}
          </h3>
          <p className="mt-2 text-xs text-gray-400 line-clamp-2 leading-relaxed">
            {project.shortDescription}
          </p>
        </div>

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.techStack.slice(0, 5).map((tech, i) => (
            <TechBadge key={i} name={tech} size="sm" />
          ))}
          {project.techStack.length > 5 && (
            <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-gray-400">
              +{project.techStack.length - 5} more
            </span>
          )}
        </div>

        {/* Details Link */}
        <div className="pt-2 border-t border-white/10 flex items-center justify-between">
          <Link
            to={`/projects/${project.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 group/link"
          >
            <span>Explore Case Study</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
          </Link>

          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
