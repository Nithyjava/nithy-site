import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, FolderGit2 } from 'lucide-react';
import { personalInfo, projects } from '../data/portfolio';
import { ProjectCategory } from '../types';
import { ProjectCard } from '../components/common/ProjectCard';
import { SectionHeader } from '../components/common/SectionHeader';
import { SEO } from '../components/common/SEO';

const categories: ProjectCategory[] = [
  'All',
  'Full Stack',
  'Java & Spring',
  'AI & RAG',
  'MERN Stack',
  'Cloud & Microservices'
];

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.techStack.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="relative min-h-screen pt-28 pb-16 space-y-12">
      <SEO 
        title={`Projects & Case Studies | ${personalInfo.name}`}
        description={`Detailed portfolio showcase of full-stack projects, enterprise Spring microservices, and AI RAG platforms engineered by ${personalInfo.name}.`}
      />

      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Portfolio Showcase"
          title="Featured Engineering"
          gradientText="Projects & Case Studies"
          subtitle="Comprehensive gallery of real-world backend microservices, AI RAG integrations, and interactive SaaS platforms."
        />

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/20 scale-105'
                    : 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search projects by tech/name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>

        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16 text-gray-400 space-y-2">
            <FolderGit2 className="w-10 h-10 mx-auto text-purple-400 opacity-60" />
            <p className="text-base font-semibold">No projects match your filter criteria.</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="text-xs text-cyan-400 hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}

      </section>
    </div>
  );
};
