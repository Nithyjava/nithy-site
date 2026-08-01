import React from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { Skill } from '../../types';

interface SkillCardProps {
  skill: Skill;
  index?: number;
}

export const SkillCard: React.FC<SkillCardProps> = ({ skill, index = 0 }) => {
  // Dynamically resolve Lucide Icon
  const IconComponent = (Icons as Record<string, any>)[skill.icon] || Icons.Code2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative p-5 rounded-2xl glass-card border border-white/10 hover:border-purple-500/40 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-cyan-500/20 border border-white/10 text-cyan-400 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
              <IconComponent className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-base text-white group-hover:text-cyan-300 transition-colors">
                {skill.name}
              </h4>
              <span className="text-[11px] text-gray-400 font-mono">
                {skill.category} • {skill.yearsOfExperience} yrs exp
              </span>
            </div>
          </div>
          
          <span className="text-xs font-mono font-bold text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-500/20">
            {skill.level}%
          </span>
        </div>

        <p className="text-xs text-gray-400 leading-relaxed line-clamp-2 mb-4">
          {skill.description}
        </p>
      </div>

      {/* Progress Bar Animation */}
      <div className="space-y-1">
        <div className="h-2 w-full bg-slate-800/80 rounded-full overflow-hidden p-0.5 border border-white/5">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 + index * 0.03, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 shadow-sm"
          />
        </div>
      </div>
    </motion.div>
  );
};
