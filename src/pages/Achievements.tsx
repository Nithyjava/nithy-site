import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Star, GitPullRequest, Zap, Award, Sparkles } from 'lucide-react';
import { achievements } from '../data/portfolio';
import { SectionHeader } from '../components/common/SectionHeader';
import { SEO } from '../components/common/SEO';

export const Achievements: React.FC = () => {
  return (
    <div className="relative min-h-screen pt-28 pb-16 space-y-12">
      <SEO 
        title="Awards & Engineering Recognition | Hackathons & Open Source"
        description="Awards, hackathon wins, open source contributions, and competitive coding milestones achieved by Nithish Kumar."
      />

      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Honors & Recognition"
          title="Engineering Awards &"
          gradientText="Milestone Highlights"
          subtitle="Recognition from hackathons, corporate awards, open source contributions, and competitive algorithms."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {achievements.map((ach, idx) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-3xl glass-card border border-white/10 hover:border-purple-500/40 transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-purple-500/10 text-purple-300 border border-purple-500/20">
                    {ach.category}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">{ach.title}</h3>
                  <p className="text-xs font-semibold text-purple-400 mt-0.5">{ach.organization} • {ach.date}</p>
                </div>

                <p className="text-sm text-gray-300 leading-relaxed">
                  {ach.description}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/10 flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-cyan-400 shrink-0" />
                <span className="text-xs font-mono text-cyan-300 font-bold">{ach.impactMetric}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
