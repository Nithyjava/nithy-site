import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { ParticlesBackground } from './components/common/ParticlesBackground';
import { CustomCursor } from './components/common/CustomCursor';
import { ScrollToTop } from './components/common/ScrollToTop';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { AtsResumeModal } from './components/common/AtsResumeModal';

// Pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Skills } from './pages/Skills';
import { Experience } from './pages/Experience';
import { Projects } from './pages/Projects';
import { ProjectDetails } from './pages/ProjectDetails';
import { Services } from './pages/Services';
import { ResumePage } from './pages/Resume';
import { Education } from './pages/Education';
import { Certifications } from './pages/Certifications';
import { Achievements } from './pages/Achievements';
import { Blog } from './pages/Blog';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';

export default function App() {
  const [isAtsResumeOpen, setIsAtsResumeOpen] = useState(false);

  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-slate-950 text-gray-100 flex flex-col selection:bg-purple-500 selection:text-white relative">
          <ParticlesBackground />
          <CustomCursor />
          <ScrollToTop />

          <Navbar onOpenAtsResume={() => setIsAtsResumeOpen(true)} />

          <main className="flex-1 relative z-10">
            <Routes>
              <Route path="/" element={<Home onOpenAtsResume={() => setIsAtsResumeOpen(true)} />} />
              <Route path="/about" element={<About />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<ProjectDetails />} />
              <Route path="/services" element={<Services />} />
              <Route path="/resume" element={<ResumePage onOpenAtsResume={() => setIsAtsResumeOpen(true)} />} />
              <Route path="/education" element={<Education />} />
              <Route path="/certifications" element={<Certifications />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <Footer />

          <AtsResumeModal
            isOpen={isAtsResumeOpen}
            onClose={() => setIsAtsResumeOpen(false)}
          />
        </div>
      </Router>
    </ThemeProvider>
  );
}
