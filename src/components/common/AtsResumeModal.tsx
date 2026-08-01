import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Download, 
  Copy, 
  Check, 
  FileText, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Code2,
  ExternalLink
} from 'lucide-react';
import { personalInfo, skills, experience, education, certifications } from '../../data/portfolio';

interface AtsResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AtsResumeModal: React.FC<AtsResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const getPlainTextResume = () => {
    let text = `${personalInfo.name.toUpperCase()}\n`;
    text += `${personalInfo.title}\n`;
    text += `Email: ${personalInfo.email} | Phone: ${personalInfo.phone} | Location: ${personalInfo.location}\n`;
    text += `LinkedIn: ${personalInfo.linkedin} | GitHub: ${personalInfo.github}\n\n`;
    
    text += `SUMMARY\n----------------------------------------\n`;
    text += `${personalInfo.summary}\n\n`;

    text += `TECHNICAL SKILLS\n----------------------------------------\n`;
    text += `Languages: Core Java, Java 8+, JavaScript (ES6+), TypeScript, PHP, HTML5, CSS3\n`;
    text += `Backend & Frameworks: Spring Boot, Spring Security, Spring Data JPA, Hibernate, Node.js, Express.js, Laravel, REST APIs, Microservices, JWT Authentication\n`;
    text += `Frontend: React.js, Next.js, Tailwind CSS, GSAP, React Native, Responsive Design, Redux Toolkit\n`;
    text += `Databases: MySQL, MongoDB, Aggregation Pipelines\n`;
    text += `AI / LLM: LangChain, Retrieval-Augmented Generation (RAG), LLM Integration, Prompt Engineering, AI Chatbot Development\n`;
    text += `DevOps & Cloud: Docker, Kubernetes, Jenkins, Git, GitHub, CI/CD, AWS EC2, GCP (Cloud Run, Secret Manager)\n`;
    text += `Tools: Postman, Maven, npm, GraphQL, React Query, RBAC, Google Drive API\n\n`;

    text += `WORK EXPERIENCE\n----------------------------------------\n`;
    experience.forEach(exp => {
      text += `${exp.role} | ${exp.company} (${exp.period})\n`;
      text += `Location: ${exp.location}\n`;
      exp.responsibilities.forEach(r => text += `• ${r}\n`);
      text += `Key Technologies: ${exp.technologies.join(', ')}\n\n`;
    });

    text += `EDUCATION\n----------------------------------------\n`;
    education.forEach(edu => {
      text += `${edu.degree} - ${edu.institution} (${edu.period})\n`;
      text += `GPA: ${edu.gpa}\n\n`;
    });

    return text;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getPlainTextResume());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-slate-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-10 my-8 max-h-[85vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 bg-slate-950 border-b border-white/10">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-purple-400" />
              <h3 className="font-bold text-lg text-white">ATS-Optimized Resume Preview</h3>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Recruiter Ready
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied Text' : 'Copy Plain Text'}</span>
              </button>

              <a
                href={personalInfo.resumeUrl}
                download
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md transition-all hover:scale-105"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Body content */}
          <div className="p-6 overflow-y-auto space-y-8 bg-slate-950/60 font-sans text-gray-200 text-sm">
            
            {/* Header Info */}
            <div className="border-b border-white/10 pb-6 text-center sm:text-left">
              <h1 className="text-2xl font-bold text-white tracking-tight">{personalInfo.name}</h1>
              <p className="text-purple-400 font-medium text-base mt-1">{personalInfo.title}</p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4 text-xs text-gray-400 mt-3">
                <span>{personalInfo.email}</span>
                <span>•</span>
                <span>{personalInfo.phone}</span>
                <span>•</span>
                <span>{personalInfo.location}</span>
                <span>•</span>
                <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">LinkedIn</a>
                <span>•</span>
                <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline">GitHub</a>
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-2">
              <h4 className="font-bold text-xs uppercase tracking-wider text-purple-400 flex items-center gap-2">
                <FileText className="w-4 h-4" /> Professional Summary
              </h4>
              <p className="text-gray-300 leading-relaxed bg-white/5 p-4 rounded-xl border border-white/5">
                {personalInfo.summary}
              </p>
            </div>

            {/* Technical Skills Breakdown */}
            <div className="space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-purple-400 flex items-center gap-2">
                <Code2 className="w-4 h-4" /> Technical Core Competencies
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white/5 p-3.5 rounded-xl border border-white/5">
                  <span className="font-semibold text-white block mb-1">Backend & Java Architecture</span>
                  <p className="text-xs text-gray-400">Java 17/21, Spring Boot 3, Spring Security, Hibernate, Microservices, Node.js, Express, REST APIs, GraphQL</p>
                </div>
                <div className="bg-white/5 p-3.5 rounded-xl border border-white/5">
                  <span className="font-semibold text-white block mb-1">Frontend & Reactive Web</span>
                  <p className="text-xs text-gray-400">React 19, TypeScript, Next.js, Tailwind CSS, HTML5, CSS3, Framer Motion, Redux Toolkit</p>
                </div>
                <div className="bg-white/5 p-3.5 rounded-xl border border-white/5">
                  <span className="font-semibold text-white block mb-1">AI Engineering & RAG</span>
                  <p className="text-xs text-gray-400">LangChain, Gemini API, RAG Architectures, Vector DBs (Pinecone, PGVector), Embeddings</p>
                </div>
                <div className="bg-white/5 p-3.5 rounded-xl border border-white/5">
                  <span className="font-semibold text-white block mb-1">Databases & DevOps</span>
                  <p className="text-xs text-gray-400">PostgreSQL, MySQL, MongoDB, Redis, Docker, Kubernetes, Jenkins, CI/CD, Git</p>
                </div>
              </div>
            </div>

            {/* Experience */}
            <div className="space-y-4">
              <h4 className="font-bold text-xs uppercase tracking-wider text-purple-400 flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> Professional Experience
              </h4>
              <div className="space-y-4">
                {experience.map(exp => (
                  <div key={exp.id} className="bg-white/5 p-4 rounded-xl border border-white/5 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                      <h5 className="font-bold text-white text-base">{exp.role} <span className="text-purple-400">@ {exp.company}</span></h5>
                      <span className="text-xs text-gray-400 font-mono">{exp.period} | {exp.location}</span>
                    </div>
                    <ul className="list-disc list-inside text-xs text-gray-300 space-y-1 pl-1">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="leading-relaxed">{resp}</li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {exp.technologies.map((t, idx) => (
                        <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-gray-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-purple-400 flex items-center gap-2">
                <GraduationCap className="w-4 h-4" /> Education
              </h4>
              {education.map(edu => (
                <div key={edu.id} className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="flex justify-between items-start">
                    <div>
                      <h5 className="font-bold text-white">{edu.degree}</h5>
                      <p className="text-xs text-gray-400">{edu.institution} | {edu.location}</p>
                    </div>
                    <span className="text-xs font-mono text-purple-300">{edu.gpa}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-purple-400 flex items-center gap-2">
                <Award className="w-4 h-4" /> Certifications
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {certifications.map(cert => (
                  <div key={cert.id} className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <h6 className="font-semibold text-white text-xs">{cert.title}</h6>
                    <p className="text-[11px] text-gray-400">{cert.issuer} • {cert.issueDate}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
