import React from 'react';
import { motion } from 'motion/react';
import { Award, ExternalLink, ShieldCheck, CheckCircle2, Cloud, Database } from 'lucide-react';
import { certifications } from '../data/portfolio';
import { TechBadge } from '../components/common/TechBadge';
import { SectionHeader } from '../components/common/SectionHeader';
import { SEO } from '../components/common/SEO';

export const Certifications: React.FC = () => {
  return (
    <div className="relative min-h-screen pt-28 pb-16 space-y-12">
      <SEO 
        title="Verified Certifications | Oracle Java, AWS & Spring Professional"
        description="Official professional certifications held by Nithish Kumar, including Oracle Certified Java Developer, AWS Certified Developer, and Spring Professional."
      />

      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Verified Credentials"
          title="Professional Industry"
          gradientText="Certifications"
          subtitle="Validated technical qualifications issued by Oracle, Amazon Web Services, VMware Tanzu, and MongoDB."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-3xl glass-card border border-white/10 hover:border-purple-500/40 transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-purple-500/20 text-cyan-400 border border-purple-500/30">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white leading-snug">{cert.title}</h3>
                      <p className="text-xs font-semibold text-purple-400 mt-0.5">{cert.issuer}</p>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                    Verified
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-white/5 font-mono text-xs text-gray-400 space-y-1">
                  <div><span className="text-gray-400">Credential ID:</span> <span className="text-white">{cert.credentialId}</span></div>
                  <div><span className="text-gray-400">Issued:</span> <span className="text-cyan-300">{cert.issueDate}</span></div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono text-gray-400 block">Skills Validated:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((skill, i) => (
                      <TechBadge key={i} name={skill} size="sm" />
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-cyan-300 border border-white/10 text-xs font-bold transition-all group"
                >
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" /> Verify Credential Online
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>

            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
