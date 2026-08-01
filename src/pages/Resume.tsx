import React from 'react';
import { motion } from 'motion/react';
import { Download, FileText, CheckCircle2, ShieldCheck, ExternalLink, Award, Briefcase, GraduationCap } from 'lucide-react';
import { personalInfo, experience, education, skills, certifications } from '../data/portfolio';
import { SectionHeader } from '../components/common/SectionHeader';
import { SEO } from '../components/common/SEO';

interface ResumePageProps {
  onOpenAtsResume?: () => void;
}

export const ResumePage: React.FC<ResumePageProps> = ({ onOpenAtsResume }) => {
  return (
    <div className="relative min-h-screen pt-28 pb-16 space-y-12">
      <SEO 
        title={`${personalInfo.name} | Verified Resume & CV`}
        description={`Download and inspect the ATS-friendly resume of ${personalInfo.name}, Full Stack Java & JavaScript Developer.`}
      />

      <section className="max-w-5xl mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Curriculum Vitae"
          title="Official Resume &"
          gradientText="ATS Verification"
          subtitle="Recruiter-friendly, verified resume detailing professional software engineering achievements and technical stack."
        />

        {/* Action Banner */}
        <div className="p-8 rounded-3xl glass-card border border-purple-500/40 text-center space-y-6 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4" /> 100% ATS Verified & Machine Readable
          </div>

          <h3 className="text-2xl font-bold text-white">Download or Inspect Resume</h3>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={personalInfo.resumeUrl}
              download
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white font-extrabold text-sm shadow-xl hover:scale-105 transition-all"
            >
              <Download className="w-4 h-4" /> Download PDF Resume
            </a>

            {onOpenAtsResume && (
              <button
                onClick={onOpenAtsResume}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass-panel hover:bg-white/10 text-purple-300 font-bold text-sm border border-purple-500/30 hover:scale-105 transition-all"
              >
                <FileText className="w-4 h-4 text-purple-400" /> Open ATS Text Viewer
              </button>
            )}
          </div>
        </div>

        {/* Interactive Resume Summary Sections */}
        <div className="space-y-10">
          
          {/* Work History */}
          <div className="p-8 rounded-3xl glass-card border border-white/10 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
              <Briefcase className="w-5 h-5 text-purple-400" /> Work Experience
            </h3>

            <div className="space-y-6">
              {experience.map(exp => (
                <div key={exp.id} className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                    <h4 className="font-bold text-white text-base">{exp.role} <span className="text-purple-400">@ {exp.company}</span></h4>
                    <span className="text-xs font-mono text-gray-400">{exp.period}</span>
                  </div>
                  <p className="text-xs text-gray-300">{exp.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="p-8 rounded-3xl glass-card border border-white/10 space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
              <GraduationCap className="w-5 h-5 text-cyan-400" /> Education Background
            </h3>
            {education.map(edu => (
              <div key={edu.id} className="p-5 rounded-2xl bg-white/5 border border-white/5 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-white">{edu.degree}</h4>
                  <p className="text-xs text-gray-400">{edu.institution} | {edu.location}</p>
                </div>
                <span className="text-xs font-mono text-purple-300 font-bold">{edu.gpa}</span>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="p-8 rounded-3xl glass-card border border-white/10 space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
              <Award className="w-5 h-5 text-emerald-400" /> Verified Credentials
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map(cert => (
                <div key={cert.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
                  <h5 className="font-bold text-white text-xs">{cert.title}</h5>
                  <p className="text-[11px] text-gray-400">{cert.issuer} • ID: {cert.credentialId}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </section>
    </div>
  );
};
