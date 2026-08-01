import React from 'react';
import { motion } from 'motion/react';
import { 
  Server, 
  Sparkles, 
  Atom, 
  Database, 
  CheckCircle2, 
  Clock, 
  DollarSign, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { services } from '../data/portfolio';
import { TechBadge } from '../components/common/TechBadge';
import { SectionHeader } from '../components/common/SectionHeader';
import { SEO } from '../components/common/SEO';
import { Link } from 'react-router-dom';

export const Services: React.FC = () => {
  return (
    <div className="relative min-h-screen pt-28 pb-16 space-y-12">
      <SEO 
        title="Engineering Services & Solutions | Full Stack Java, MERN & AI"
        description="Professional consulting and development services in Java Spring Boot 3 microservices, React 19 web applications, and LangChain Gemini AI RAG pipelines."
      />

      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Solutions & Offerings"
          title="Professional Engineering"
          gradientText="Services & Consulting"
          subtitle="Tailored engineering services for enterprise platforms, startups, and AI-driven SaaS applications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative p-8 rounded-3xl glass-card border flex flex-col justify-between space-y-6 transition-all duration-300 ${
                service.popular
                  ? 'border-purple-500/50 shadow-2xl shadow-purple-500/10'
                  : 'border-white/10 hover:border-purple-500/30'
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3.5 right-6 px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Popular Offering
                </div>
              )}

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-purple-500/20 text-cyan-400 border border-purple-500/30">
                    <Server className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{service.title}</h3>
                    <div className="flex items-center gap-3 text-xs text-gray-400 font-mono mt-0.5">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-cyan-400" /> {service.estimatedTime}</span>
                      <span>•</span>
                      <span className="text-purple-300 font-semibold">{service.priceRange}</span>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-gray-300 leading-relaxed">
                  {service.fullDescription}
                </p>

                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-purple-300">
                    What's Included:
                  </h4>
                  <ul className="grid grid-cols-1 gap-2">
                    {service.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {service.technologies.slice(0, 4).map((tech, i) => (
                    <TechBadge key={i} name={tech} size="sm" />
                  ))}
                </div>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-xs hover:scale-105 transition-all shadow-md"
                >
                  <span>Inquire Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
