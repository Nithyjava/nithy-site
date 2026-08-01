import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, CheckCircle2, Award, Sparkles } from 'lucide-react';
import { personalInfo, experience } from '../data/portfolio';
import { TechBadge } from '../components/common/TechBadge';
import { SectionHeader } from '../components/common/SectionHeader';
import { SEO } from '../components/common/SEO';

export const Experience: React.FC = () => {
  return (
    <div className="relative min-h-screen pt-28 pb-16 space-y-12">
      <SEO 
        title={`Work Experience & Career Timeline | ${personalInfo.name}`}
        description={`Career track record of ${personalInfo.name} building enterprise Spring Boot microservices, high-concurrency Node.js applications, and AI analytics platforms.`}
      />

      <section className="max-w-5xl mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Career Milestone"
          title="Professional Work"
          gradientText="Experience Timeline"
          subtitle="Track record of engineering impact, architecture migration, and scalable system delivery."
        />

        {/* Vertical Timeline Container */}
        <div className="relative border-l-2 border-purple-500/30 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
          
          {experience.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-7 h-7 rounded-full bg-slate-950 border-2 border-purple-500 flex items-center justify-center text-cyan-400 group-hover:scale-125 transition-transform duration-300">
                <Briefcase className="w-3.5 h-3.5" />
              </div>

              {/* Experience Card */}
              <div className="p-6 sm:p-8 rounded-3xl glass-card border border-white/10 hover:border-purple-500/40 transition-all duration-300 space-y-5">
                
                {/* Header Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <div>
                    <h3 className="text-xl font-extrabold text-white group-hover:text-cyan-300 transition-colors">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 text-sm font-semibold text-purple-400 mt-1">
                      <span>{exp.company}</span>
                      {exp.isCurrent && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          Current Role
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end text-xs text-gray-400 font-mono space-y-1">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" /> {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-purple-400" /> {exp.location}
                    </span>
                  </div>
                </div>

                {/* Role Summary */}
                <p className="text-sm text-gray-300 leading-relaxed font-medium">
                  {exp.summary}
                </p>

                {/* Key Responsibilities */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-purple-300">
                    Key Responsibilities
                  </h4>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-gray-300 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Achievements */}
                {exp.achievements.length > 0 && (
                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5" /> Major Engineering Achievements
                    </h4>
                    <ul className="space-y-1.5">
                      {exp.achievements.map((ach, i) => (
                        <li key={i} className="text-xs text-emerald-300/90 leading-relaxed pl-5 relative before:content-['▹'] before:absolute before:left-1 before:text-emerald-400">
                          {ach}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tech Badges */}
                <div className="pt-3 border-t border-white/10">
                  <span className="text-[11px] font-mono text-gray-400 block mb-2">Technologies Used:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech, i) => (
                      <TechBadge key={i} name={tech} size="sm" />
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}

        </div>
      </section>
    </div>
  );
};
