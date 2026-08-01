import React from 'react';

interface TechBadgeProps {
  name: string;
  category?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const TechBadge: React.FC<TechBadgeProps> = ({ name, size = 'md' }) => {
  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3.5 py-1.5'
  };

  return (
    <span className={`inline-flex items-center gap-1.5 font-medium rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all hover:scale-105 hover:border-purple-500/40 cursor-default ${sizeClasses[size]}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
      <span>{name}</span>
    </span>
  );
};
