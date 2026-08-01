import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Sparkles, Code2 } from 'lucide-react';
import { personalInfo, skills } from '../data/portfolio';
import { SkillCategory } from '../types';
import { SkillCard } from '../components/common/SkillCard';
import { SectionHeader } from '../components/common/SectionHeader';
import { SEO } from '../components/common/SEO';

const categories: Array<'All' | SkillCategory> = [
  'All',
  'Languages',
  'Backend & Frameworks',
  'Frontend',
  'AI / LLM',
  'Databases',
  'DevOps & Cloud',
  'Tools'
];

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSkills = skills.filter((skill) => {
    const matchesCategory = selectedCategory === 'All' || 
      skill.category === selectedCategory ||
      (selectedCategory === 'Backend' && skill.category.includes('Backend')) ||
      (selectedCategory === 'AI' && skill.category.includes('AI')) ||
      (selectedCategory === 'Database' && skill.category.includes('Database')) ||
      (selectedCategory === 'DevOps' && skill.category.includes('DevOps'));
      
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          skill.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          skill.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="relative min-h-screen pt-28 pb-16 space-y-12">
      <SEO 
        title={`Technical Skills & Mastery | ${personalInfo.name}`}
        description={`Explore the technical capabilities of ${personalInfo.name}, spanning Core Java, Spring Boot, React, Node.js, AI RAG, MySQL, and Docker.`}
      />

      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Technical Expertise"
          title="Skills & System"
          gradientText="Competencies"
          subtitle="Categorized breakdown of technical proficiencies across backend enterprise systems, frontend frameworks, and AI paradigms."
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

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search skills (e.g. Java, React)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>

        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, idx) => (
            <SkillCard key={skill.id} skill={skill} index={idx} />
          ))}
        </div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-16 text-gray-400 space-y-2">
            <Code2 className="w-10 h-10 mx-auto text-purple-400 opacity-60" />
            <p className="text-base font-semibold">No skills matching "{searchQuery}"</p>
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
