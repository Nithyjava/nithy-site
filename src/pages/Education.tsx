import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award, BookOpen, CheckCircle2, Calendar, MapPin } from 'lucide-react';
import { education } from '../data/portfolio';
import { SectionHeader } from '../components/common/SectionHeader';
import { SEO } from '../components/common/SEO';

export const Education: React.FC = () => {
  return (
    <div className="relative min-h-screen pt-28 pb-16 space-y-12">
      <SEO 
        title="Academic Education & Honors | Computer Science & Engineering"
        description="Academic achievements, computer science degree, coursework, and honors of Nithish Kumar."
      />

      <section className="max-w-5xl mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Academic Degree"
          title="Education & Academic"
          gradientText="Excellence"
          subtitle="Strong foundation in computer science theory, algorithm analysis, object-oriented systems design, and AI."
        />

        <div className="space-y-8">
          {education.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-3xl glass-card border border-white/10 hover:border-purple-500/40 transition-all space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 text-cyan-400 border border-purple-500/30">
                    <GraduationCap className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-white">{edu.degree}</h3>
                    <p className="text-sm font-semibold text-purple-400 mt-0.5">{edu.institution}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{edu.field}</p>
                  </div>
                </div>

                <div className="text-right space-y-1">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    GPA: {edu.gpa}
                  </span>
                  <div className="text-xs text-gray-400 font-mono flex items-center justify-end gap-1">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" /> {edu.period}
                  </div>
                </div>
              </div>

              {/* Coursework */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-cyan-400" /> Core Academic Coursework
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {edu.coursework.map((course, i) => (
                    <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/5 text-xs text-gray-300 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      <span>{course}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Honors & Achievements */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <Award className="w-4 h-4" /> Academic Honors & Leadership
                </h4>
                <ul className="space-y-2">
                  {edu.achievements.map((ach, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
