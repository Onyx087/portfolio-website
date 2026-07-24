import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MetricsBar from './components/MetricsBar';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import AboutMe from './components/AboutMe';
import SkillsMatrix from './components/SkillsMatrix';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CvModal from './components/CvModal';

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 selection:bg-teal-500 selection:text-white font-sans relative overflow-hidden">
      
      {/* Global Navbar */}
      <Navbar onOpenCvModal={() => setCvModalOpen(true)} />

      {/* Main Sections */}
      <main>
        <Hero onOpenCvModal={() => setCvModalOpen(true)} />
        <MetricsBar />
        <Projects />
        <Achievements />
        <AboutMe />
        <SkillsMatrix />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenCvModal={() => setCvModalOpen(true)} />

      {/* CV Download / Preview Modal */}
      <CvModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
      />

    </div>
  );
}
