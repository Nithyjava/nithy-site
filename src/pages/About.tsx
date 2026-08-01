import React from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Target, 
  Compass, 
  Sparkles, 
  Award, 
  BookOpen, 
  Coffee, 
  Code2, 
  Terminal, 
  Cpu, 
  HeartHandshake,
  CheckCircle2
} from 'lucide-react';
import { personalInfo, education, achievements } from '../data/portfolio';
import { SectionHeader } from '../components/common/SectionHeader';
import { SEO } from '../components/common/SEO';

const funFacts = [
  { icon: "Coffee", label: "Cups of Coffee / Tea", value: "1,200+" },
  { icon: "Code2", label: "Algorithms Solved", value: "750+" },
  { icon: "Terminal", label: "Docker Containers Built", value: "350+" },
  { icon: "Cpu", label: "Virtual Threads Spawned", value: "10M+" },
];

export const About: React.FC = () => {
  return (
    <div className="relative min-h-screen pt-28 pb-16 space-y-20">
      <SEO 
        title={`About ${personalInfo.name} | Professional Background & Mission`}
        description={`Learn more about ${personalInfo.name}, senior software engineer specializing in Java Spring Boot, React, and AI systems.`}
      />

      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Developer Story"
          title="Engineering with"
          gradientText="Precision & Purpose"
          subtitle="Discover my journey, software engineering philosophy, and passion for distributed systems and AI."
        />

        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden glass-card p-3 border border-white/15 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                alt="Engineering Workspace"
                className="w-full h-96 object-cover rounded-2xl"
              />
              <div className="absolute inset-3 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent rounded-2xl" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-xs">
                <span className="font-bold text-white block text-sm">{personalInfo.name}</span>
                <span className="text-purple-300 font-mono">{personalInfo.title}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <h3 className="text-2xl font-extrabold text-white">
              Hi, I'm <span className="gradient-text">{personalInfo.name}</span>
            </h3>

            {personalInfo.bio.map((paragraph, idx) => (
              <p key={idx} className="text-gray-300 leading-relaxed text-sm md:text-base">
                {paragraph}
              </p>
            ))}

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Enterprise Java Microservices</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-purple-400" />
                <span>Generative AI & RAG Architectures</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span>React 19 & Modern TypeScript</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>High Concurrency & Database Tuning</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="p-8 rounded-3xl glass-card border border-purple-500/30 space-y-4">
            <div className="p-3 w-fit rounded-2xl bg-purple-500/20 text-purple-300">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Engineering Mission</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              To build resilient, maintainable, and highly secure software systems that solve complex business bottlenecks. I aim to merge high-performance backend algorithms with intuitive, accessible user interfaces.
            </p>
          </div>

          <div className="p-8 rounded-3xl glass-card border border-cyan-500/30 space-y-4">
            <div className="p-3 w-fit rounded-2xl bg-cyan-500/20 text-cyan-300">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Vision & AI Outlook</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              To lead the next wave of enterprise software by seamlessly combining distributed microservices with agentic LLM workflows, giving teams sub-second access to intelligent data insights.
            </p>
          </div>

        </div>
      </section>

      {/* Fun Facts */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Highlights"
          title="Engineering by the"
          gradientText="Numbers & Fun Facts"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {funFacts.map((fact, idx) => (
            <div key={idx} className="p-6 rounded-2xl glass-card border border-white/10 text-center space-y-2">
              <span className="text-3xl font-extrabold font-mono gradient-text block">
                {fact.value}
              </span>
              <span className="text-xs text-gray-400 font-semibold">{fact.label}</span>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
